"use strict";
/* No Breath to Cry: the Spirits tab drives the PF2e system's own spirit power
   items, and adds only what the system lacks.

   Drives the real console engine against actors whose embedded items behave
   like Foundry's (create/delete/update write through), with fromUuid serving
   stand-ins for the system's Effect: Spirit Powers and Passion/Flight effects
   shaped like the real ones (same ChoiceSet flags and GrantItem uuids).
   It checks:

     1. The console's own effects are well-formed, and none duplicates a
        system item: no Transmigrated, no per-power held effects, no Passion
        or Flight copies.
     2. "Create effects" makes one world Item per effect in its folder, a
        second press updates instead of duplicating, and copies left by the
        first version of the tab are deleted.
     3. Transmigrate puts the system effect on with the three picks
        preselected as feat uuids (Undying Flesh's damage type preselected
        through GrantItem), adds Undead Vision only for a low-light ancestry,
        and changing a pick re-applies it. Ending it removes the effect, ours
        and the system's timed effects, but not immunities on others.
     4. Uses are the feat's frequency counter: Use spends it, a spent power
        refuses, ↺ gives it back, Daily preparations refills it.
     5. Passion and Flight apply the system's effects; Dematerialize ours.
     6. A target power waits for a degree and applies conditions, effects and
        the immunity to the targeted tokens' actors only.
     7. Soul Degradation's stage is the effect's badge; 0 removes it.

       node tools/preview/relay-test/test-nbtc-spirit-powers.js
 */
const path = require("path");
const { loadMacro, getGame } = require("./harness.js");

const M = path.join(__dirname, "../../../macros/season-of-ghosts/no-breath-to-cry-console.js");
let failed = 0;
const ok = (cond, msg) => { if (cond) console.log("  ok  ", msg); else { failed++; console.log("  FAIL", msg); } };

const SYS = "Compendium.pf2e.campaign-effects.Item.";
const FEAT = "Compendium.pf2e.adventure-specific-actions.Item.";
const SPIRIT = SYS + "Rzlo3kvFUavFQJ3S", PASSION = SYS + "ECCyLvt5uRw8Qv8V", FLIGHT = SYS + "UQmizjvdBfSVYoZe";
const SYSTEM_DOCS = {
  [SPIRIT]: { name: "Effect: Spirit Powers", type: "effect", system: { rules: [
    { key: "Sense", selector: "low-light-vision" },
    { key: "ChoiceSet", flag: "minorPowerOne", choices: { filter: ["item:tag:minor-spirit-power"] } },
    { key: "GrantItem", uuid: "{item|flags.pf2e.rulesSelections.minorPowerOne}" },
    { key: "ChoiceSet", flag: "minorPowerTwo", choices: { filter: ["item:tag:minor-spirit-power"] } },
    { key: "GrantItem", uuid: "{item|flags.pf2e.rulesSelections.minorPowerTwo}" },
    { key: "ChoiceSet", flag: "majorPower", choices: { filter: ["item:tag:major-spirit-power"] } },
    { key: "GrantItem", uuid: "{item|flags.pf2e.rulesSelections.majorPower}" }] } },
  [PASSION]: { name: "Effect: Spirit Power (Passion)", type: "effect", system: { rules: [] } },
  [FLIGHT]: { name: "Effect: Spirit Power (Flight)", type: "effect", system: { rules: [] } }
};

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
/* What the system's GrantItem would add: the picked feats, with a frequency
   counter where the real feat has one. */
function grantFeat(actor, id, freq) {
  actor.items.push(embed(actor, { type: "feat", name: id, _stats: { compendiumSource: FEAT + id },
    system: freq ? { frequency: { value: freq, max: freq, per: "day" } } : {} }));
}
const src = (it) => it._stats?.compendiumSource ?? "";
const ours = (a) => a.items.filter(i => i.system?.slug).map(i => i.system.slug.replace("effect-nbtc-", "")).sort();

(async () => {
  await loadMacro(M, { expose: ["spiritEffectSources", "SPIRIT_POWERS", "CONDITION_IDS"] });
  const game = getGame();
  const { spiritEffectSources, SPIRIT_POWERS, CONDITION_IDS } = globalThis.__macro;
  const t = globalThis.__apps.at(-1).t;

  const world = [];
  game.items = { find: (f) => world.find(f), filter: (f) => world.filter(f), [Symbol.iterator]: () => world[Symbol.iterator]() };
  game.folders = [];
  game.user.targets = new Set();
  globalThis.fromUuid = async (uuid) => SYSTEM_DOCS[uuid] ? { toObject: () => JSON.parse(JSON.stringify(SYSTEM_DOCS[uuid])) } : null;
  globalThis.Folder = { create: async (d) => { const f = { ...d, id: "f1" }; game.folders.push(f); return f; } };
  const mk = (d) => ({ ...JSON.parse(JSON.stringify(d)), id: `w${++seq}`, toObject() { return JSON.parse(JSON.stringify(this)); } });
  globalThis.Item = {
    createDocuments: async (list) => { for (const d of list) world.push(mk(d)); },
    updateDocuments: async (list) => { for (const u of list) Object.assign(world.find(w => w.id === u._id), u); },
    deleteDocuments: async (ids) => { for (const id of ids) world.splice(world.findIndex(w => w.id === id), 1); }
  };
  globalThis.ChatMessage = { create: async () => ({}) };
  const [aiko, daizen, miyu] = [...game.actors];
  equip(aiko); equip(daizen, { vision: "low-light-vision" }); equip(miyu);
  const npc = { name: "Kagekuma" }; equip(npc);

  console.log("1. the console's own effects");
  const fx = spiritEffectSources(), slugs = fx.map(s => s.system.slug);
  const known = new Set(["Sense", "FlatModifier", "RollNote", "Weakness", "RollOption", "ActorTraits", "GrantItem"]);
  const ids = new Set(Object.values(CONDITION_IDS));
  ok(new Set(slugs).size === fx.length, `${fx.length} effects, slugs unique`);
  ok(fx.every(s => s.type === "effect" && s.system.slug.startsWith("effect-nbtc-")), "all effects with the nbtc slug prefix");
  ok(!slugs.some(s => /transmigrated|power-|passion|spirit-flight/.test(s)), "nothing that duplicates a system item");
  ok(fx.every(s => s.system.rules.every(r => known.has(r.key))), "only known rule element keys");
  ok(fx.every(s => ["unlimited", "rounds", "minutes", "hours", "days"].includes(s.system.duration.unit)), "valid duration units");
  ok(fx.flatMap(s => s.system.rules).filter(r => r.key === "GrantItem").every(r => ids.has(r.uuid.split(".").pop())), "GrantItem uuids are PF2e condition ids");
  ok(SPIRIT_POWERS.every(p => /^[A-Za-z0-9]{16}$/.test(p.feat)), "every power names its system feat");
  ok(SPIRIT_POWERS.filter(p => p.effect).every(p => slugs.includes(`effect-nbtc-${p.effect}`)), "every self effect of ours exists");
  ok(SPIRIT_POWERS.flatMap(p => Object.values(p.on ?? {})).filter(o => o.effect).every(o => slugs.includes(`effect-nbtc-${o.effect}`)), "every target result's effect exists");

  console.log("2. create effects");
  world.push(mk({ type: "effect", name: "Transmigrated", system: { slug: "effect-nbtc-transmigrated" } }));
  world.push(mk({ type: "effect", name: "Spirit Power: Love", system: { slug: "effect-nbtc-power-love" } }));
  await t.createSpiritEffects();
  ok(world.length === fx.length && world.every(w => w.folder === "f1"), `${world.length} world items in the folder, old duplicates gone`);
  await t.createSpiritEffects();
  ok(world.length === fx.length && game.folders.length === 1, "second press updates, no duplicates");

  console.log("3. transmigrate and picks");
  await t.setPick(0, "0", "passion"); await t.setPick(0, "1", "love"); await t.setPick(0, "major", "flight");
  ok(aiko.items.length === 0, "picks alone touch nothing before transmigrating");
  await t.toggleTransmigrated(0);
  const eff = () => aiko.items.find(i => src(i) === SPIRIT);
  const sel = (flag) => eff().system.rules.find(r => r.key === "ChoiceSet" && r.flag === flag).selection;
  ok(!!eff() && t.isTransmigrated(0), "the system's Effect: Spirit Powers is on the actor");
  ok(sel("minorPowerOne") === FEAT + "w1nzN61S6NfkDH7Y" && sel("minorPowerTwo") === FEAT + "w4t0ElpqNQRFCaPJ" && sel("majorPower") === FEAT + "SnIvcCNASDzgevQK",
    "the three picks are preselected as the system feats");
  ok(!ours(aiko).includes("undead-vision"), "normal vision: no Undead Vision (the system grants low-light)");
  await t.toggleTransmigrated(1);
  ok(ours(daizen).includes("undead-vision"), "low-light ancestry: Undead Vision darkvision added");
  await t.setPick(0, "1", "passion");
  ok(JSON.stringify(t.picks(0).minor) === JSON.stringify(["", "passion"]), "a minor can't be picked twice");
  await t.setPick(0, "0", "spite"); await t.setPick(0, "1", "love");
  ok(aiko.items.filter(i => src(i) === SPIRIT).length === 1 && sel("minorPowerOne") === FEAT + "YdG3UwVBia5AyLjO", "changing a pick re-applies the one effect");
  await t.setPick(0, "major", "undying"); await t.setPick(0, "undying", "piercing");
  const major = eff().system.rules.find(r => r.key === "GrantItem" && /majorPower/.test(r.uuid));
  ok(major.preselectChoices?.resistance === "piercing", "Undying Flesh's damage type is preselected through GrantItem");

  console.log("4. uses are the feat's counter");
  await t.setPick(0, "major", "flight");
  grantFeat(aiko, "SnIvcCNASDzgevQK", 1);
  ok(t.usesLeft(0, "flight") === 1, "Flight shows its counter");
  await t.usePower(0, "flight");
  ok(t.usesLeft(0, "flight") === 0 && aiko.items.some(i => src(i) === FLIGHT), "Use spends it and applies the system's Flight effect");
  const before = aiko.items.length;
  await t.usePower(0, "flight");
  ok(aiko.items.length === before, "a spent power can't be used again");
  await t.refundUse(0, "flight");
  ok(t.usesLeft(0, "flight") === 1, "↺ gives the use back");
  await t.usePower(0, "flight"); await t.dailyPrep();
  ok(t.usesLeft(0, "flight") === 1, "daily preparations refill it");
  ok(t.usesLeft(0, "love") === null, "a power with no frequency has no counter");

  console.log("5. self effects");
  await t.usePower(0, "passion");
  ok(aiko.items.some(i => src(i) === PASSION), "Passion applies the system's effect");
  await t.setPick(1, "major", "dematerialize");
  await t.usePower(1, "dematerialize");
  ok(ours(daizen).includes("dematerialized"), "Dematerialize applies ours");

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
  ok(ours(npc).includes("immune-grudge") && !t.sp.pending, "immunity applied, nothing pending");
  await t.usePower(2, "spite"); await t.resolvePower("cf");
  ok(ours(npc).includes("spite-lesions-crit") && ours(npc).includes("immune-spite"), "Spite crit failure: lesions effect + immunity");
  ok(!ours(miyu).some(s => /^spite|^immune/.test(s)), "nothing landed on the caster");

  console.log("7. soul degradation and ending it");
  await t.setSoul(2, 1); await t.setSoul(2, 1);
  ok(t.soulStage(2) === 2, "stage 2 on the badge");
  await t.setSoul(2, -1); await t.setSoul(2, -1);
  ok(t.soulStage(2) === 0, "stage 0 removes the effect");
  await t.setSoul(0, 1);
  await t.toggleTransmigrated(0);
  ok(aiko.items.every(i => src(i) !== SPIRIT && src(i) !== PASSION && src(i) !== FLIGHT && !i.system?.slug), "Aiko's spirit effects all gone, Soul Degradation included");
  ok(ours(npc).includes("immune-grudge"), "the target's immunities stay");

  console.log(failed ? `\n${failed} failed` : "\nall passed");
  process.exit(failed ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
