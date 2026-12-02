"use strict";
/* No Breath to Cry: the Spirits tab puts spirit powers on the actors as PF2e
   effects, and builds the same effects as world Items.

   Drives the real console engine against actors whose embedded items behave
   like Foundry's (create/delete/update write through), and checks:

     1. Every effect source is well-formed: unique slugs, known rule element
        keys, valid duration units, and GrantItem uuids that point at real
        PF2e condition ids.
     2. "Create effects" makes one world Item per effect in its folder, and a
        second press updates them instead of making duplicates.
     3. Transmigrate adds the Transmigrated effect with the vision choice
        preselected from the ancestry, plus one effect per pick; changing a
        pick swaps exactly that effect; ending it removes them all, Soul
        Degradation included, but not immunities on other creatures.
     4. Soul Degradation's stage is the effect's badge; 0 removes it.
     5. A self power applies its timed effect and spends its daily use; daily
        preparations give it back.
     6. A target power waits for a degree and applies conditions, effects and
        the immunity to the targeted tokens' actors only.

       node tools/preview/relay-test/test-nbtc-spirit-powers.js
 */
const path = require("path");
const { loadMacro, getGame } = require("./harness.js");

const M = path.join(__dirname, "../../../macros/season-of-ghosts/no-breath-to-cry-console.js");
let failed = 0;
const ok = (cond, msg) => { if (cond) console.log("  ok  ", msg); else { failed++; console.log("  FAIL", msg); } };

/* Embedded items the way the console uses them. */
let seq = 0;
function embed(actor, data) {
  const doc = JSON.parse(JSON.stringify(data));
  doc.id = `e${++seq}`;
  doc.update = async (changes) => {
    for (const [p, v] of Object.entries(changes)) { const k = p.split("."), l = k.pop(); k.reduce((o, x) => (o[x] ??= {}), doc)[l] = v; }
    return doc;
  };
  doc.delete = () => actor.deleteEmbeddedDocuments("Item", [doc.id]);
  return doc;
}
function equip(actor, { vision = "normal", dc = 26 } = {}) {
  actor.items = [];
  actor.conditions = [];
  actor.ancestry = { system: { vision } };
  (actor.system ??= {}).attributes = { classOrSpellDC: { value: dc }, hp: { value: 40, max: 80 } };
  actor.createEmbeddedDocuments = async (_t, list) => { const d = list.map(x => embed(actor, x)); actor.items.push(...d); return d; };
  actor.deleteEmbeddedDocuments = async (_t, ids) => { actor.items = actor.items.filter(i => !ids.includes(i.id)); return []; };
  actor.increaseCondition = async (slug, { value } = {}) => { actor.conditions.push(value ? `${slug} ${value}` : slug); };
  actor.update = async (data) => { if ("system.attributes.hp.value" in data) actor.system.attributes.hp.value = data["system.attributes.hp.value"]; };
}
const slugs = (a) => a.items.map(i => i.system.slug.replace("effect-nbtc-", "")).sort();

(async () => {
  await loadMacro(M, { expose: ["spiritEffectSources", "SPIRIT_POWERS", "CONDITION_IDS"] });
  const game = getGame();
  const { spiritEffectSources, SPIRIT_POWERS, CONDITION_IDS } = globalThis.__macro;
  const t = globalThis.__apps.at(-1).t;

  /* a Foundry-shaped world for items, folders, time and targets */
  const world = [];
  game.items = { find: (f) => world.find(f), filter: (f) => world.filter(f), [Symbol.iterator]: () => world[Symbol.iterator]() };
  game.folders = [];
  game.time = { worldTime: 1000 };
  game.user.targets = new Set();
  globalThis.Folder = { create: async (d) => { const f = { ...d, id: "f1" }; game.folders.push(f); return f; } };
  globalThis.Item = {
    createDocuments: async (list) => { for (const d of list) world.push({ ...JSON.parse(JSON.stringify(d)), id: `w${++seq}`, toObject() { return JSON.parse(JSON.stringify(this)); } }); },
    updateDocuments: async (list) => { for (const u of list) Object.assign(world.find(w => w.id === u._id), u); }
  };
  globalThis.ChatMessage = { create: async () => ({}) };
  const [aiko, daizen, miyu] = [...game.actors];
  equip(aiko); equip(daizen, { vision: "low-light-vision" }); equip(miyu);
  const npc = { name: "Kagekuma" }; equip(npc);

  console.log("1. effect sources");
  const src = spiritEffectSources();
  const known = new Set(["ChoiceSet", "Sense", "FlatModifier", "RollNote", "Weakness", "RollOption", "Resistance", "DamageDice",
    "TokenLight", "ActorTraits", "GrantItem", "BaseSpeed"]);
  const ids = new Set(Object.values(CONDITION_IDS));
  ok(new Set(src.map(s => s.system.slug)).size === src.length, `${src.length} effects, slugs unique`);
  ok(src.every(s => s.type === "effect" && s.system.slug.startsWith("effect-nbtc-")), "all are effects with the nbtc slug prefix");
  ok(src.every(s => s.system.rules.every(r => known.has(r.key))), "only known rule element keys");
  ok(src.every(s => ["unlimited", "rounds", "minutes", "hours", "days"].includes(s.system.duration.unit)), "valid duration units");
  ok(src.flatMap(s => s.system.rules).filter(r => r.key === "GrantItem").every(r => ids.has(r.uuid.split(".").pop())), "GrantItem uuids are PF2e condition ids");
  ok(SPIRIT_POWERS.every(p => src.some(s => s.system.slug === `effect-nbtc-power-${p.key}`)), "a held effect for every power");
  ok(SPIRIT_POWERS.filter(p => p.effect).every(p => src.some(s => s.system.slug === `effect-nbtc-${p.effect}`)), "every self power's effect exists");
  ok(SPIRIT_POWERS.flatMap(p => Object.values(p.on ?? {})).filter(o => o.effect).every(o => src.some(s => s.system.slug === `effect-nbtc-${o.effect}`)), "every target result's effect exists");
  ok(src.every(s => !/@actor\.attributes/.test(JSON.stringify(s))), "roll data paths go through @actor.system");

  console.log("2. create effects");
  await t.createSpiritEffects();
  ok(world.length === src.length && world.every(w => w.folder === "f1"), `${world.length} world items in the folder`);
  await t.createSpiritEffects();
  ok(world.length === src.length && game.folders.length === 1, "second press updates, no duplicates");

  console.log("3. transmigrate and picks");
  await t.setPick(0, "0", "passion"); await t.setPick(0, "1", "love"); await t.setPick(0, "major", "flight");
  ok(aiko.items.length === 0, "picks alone touch nothing before transmigrating");
  await t.toggleTransmigrated(0);
  ok(JSON.stringify(slugs(aiko)) === JSON.stringify(["power-flight", "power-love", "power-passion", "transmigrated"]), "transmigrated + three held powers");
  const vis = (a) => a.items.find(i => i.system.slug === "effect-nbtc-transmigrated").system.rules.find(r => r.key === "ChoiceSet").selection;
  ok(vis(aiko) === "low-light-vision", "normal vision → low-light vision");
  await t.toggleTransmigrated(1);
  ok(vis(daizen) === "darkvision", "low-light ancestry → darkvision");
  await t.setPick(0, "1", "passion");
  ok(JSON.stringify(t.picks(0).minor) === JSON.stringify(["", "passion"]), "a minor can't be picked twice");
  await t.setPick(0, "0", "spite");
  ok(JSON.stringify(slugs(aiko)) === JSON.stringify(["power-flight", "power-passion", "power-spite", "transmigrated"]), "changing a pick swaps exactly that effect");
  await t.setPick(0, "major", "undying"); await t.setPick(0, "undying", "piercing");
  const und = aiko.items.find(i => i.system.slug === "effect-nbtc-power-undying");
  ok(und?.system.rules.find(r => r.key === "ChoiceSet").selection === "piercing", "Undying Flesh's damage type is preselected");

  console.log("4. soul degradation");
  await t.setSoul(0, 1); await t.setSoul(0, 1);
  ok(t.soulStage(0) === 2, "stage 2 on the badge");
  await t.setSoul(0, -1); await t.setSoul(0, -1);
  ok(t.soulStage(0) === 0 && !slugs(aiko).includes("soul-degradation"), "stage 0 removes the effect");

  console.log("5. self powers and daily preparations");
  await t.setPick(0, "major", "flight");
  await t.usePower(0, "flight");
  ok(slugs(aiko).includes("spirit-flight") && !t.available(0, "flight"), "Flight applied and spent");
  await t.usePower(0, "flight");
  ok(aiko.items.filter(i => i.system.slug === "effect-nbtc-spirit-flight").length === 1, "a spent power can't be used again");
  await t.dailyPrep();
  ok(t.available(0, "flight"), "daily preparations give the use back");

  console.log("6. target powers");
  await t.setPick(2, "0", "spite"); await t.setPick(2, "major", "grudge");
  await t.toggleTransmigrated(2);
  await t.usePower(2, "grudge");
  ok(t.sp.pending?.power === "grudge", "Grudge waits for a result");
  await t.resolvePower("f");
  ok(t.sp.pending?.power === "grudge", "no targets: still waiting");
  game.user.targets = new Set([{ actor: npc }]);
  await t.resolvePower("f");
  ok(JSON.stringify(npc.conditions) === JSON.stringify(["frightened 2", "prone", "fleeing"]), "failure: frightened 2, prone, fleeing");
  ok(slugs(npc).includes("immune-grudge") && !t.sp.pending, "immunity applied, nothing pending");
  await t.usePower(2, "spite"); await t.resolvePower("cf");
  ok(slugs(npc).includes("spite-lesions-crit") && slugs(npc).includes("immune-spite"), "Spite crit failure: lesions effect + immunity");
  ok(slugs(miyu).every(s => !s.startsWith("spite") && !s.startsWith("immune")), "nothing landed on the caster");

  console.log("7. ending transmigration");
  await t.setSoul(2, 1);
  await t.toggleTransmigrated(2);
  ok(miyu.items.length === 0, "all of Miyu's spirit effects gone, Soul Degradation included");
  ok(slugs(npc).includes("immune-grudge"), "the target's immunities stay");

  console.log(failed ? `\n${failed} failed` : "\nall passed");
  process.exit(failed ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
