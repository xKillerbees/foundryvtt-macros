/* Writes the No Breath to Cry spirit power effects as importable Foundry Item JSON.

     node tools/spirit-effects/export.mjs

   The effects are defined once, in the console macro, between the
   SPIRIT-EFFECTS:BEGIN / END markers. That block is pure data, so it is
   evaluated here as-is and each effect written to
   macros/season-of-ghosts/spirit-powers/<slug>.json. Never hand-edit the
   JSON; change the macro and re-run this. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, "../..");
const macro = fs.readFileSync(path.join(root, "macros/season-of-ghosts/no-breath-to-cry-console.js"), "utf8");
const m = macro.match(/\/\* SPIRIT-EFFECTS:BEGIN \*\/([\s\S]*?)\/\* SPIRIT-EFFECTS:END \*\//);
if (!m) throw new Error("SPIRIT-EFFECTS markers not found in the console macro");
const { sources, folder } = new Function(`${m[1]}\nreturn { sources: spiritEffectSources(), folder: SPIRIT_FOLDER };`)();

const out = path.join(root, "macros/season-of-ghosts/spirit-powers");
fs.mkdirSync(out, { recursive: true });
for (const f of fs.readdirSync(out)) if (f.endsWith(".json")) fs.rmSync(path.join(out, f));
for (const src of sources) {
  const file = `${src.system.slug.replace(/^effect-nbtc-/, "")}.json`;
  fs.writeFileSync(path.join(out, file), JSON.stringify(src, null, 2) + "\n");
}
console.log(`${sources.length} effects → ${path.relative(root, out)}/ (folder in Foundry: ${folder})`);
