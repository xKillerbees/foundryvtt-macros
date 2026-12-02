# No Breath to Cry: spirit power effects

The PF2e system already ships the spirit powers from Chapter 10 of *No Breath to Cry*
(Haunting the Living), and the module's journal links to them:

- *Effect: Spirit Powers*, in Campaign Effects. It gives low-light vision and +2 against
  disease, poison, sleep and paralysis, then asks for 2 minor and 1 major power and grants
  them as feats.
- The 16 power feats, in Adventure-Specific Actions. They carry Delusion's, Love's and Undying
  Flesh's bonuses and the once-per-day and once-per-hour counters.
- *Effect: Spirit Power (Passion)* and *(Flight)*.

Use those for the powers. The 16 effects here are only what the system doesn't have, so
nothing lands on a sheet twice:

| File | What it is |
|---|---|
| `soul-degradation.json` | Badge = stage 1–6: weakness 5/10 to vitality, and the stage 3+ stun note on critical failures |
| `undead-vision.json` | Darkvision for a PC whose ancestry already has low-light vision (the system effect only grants low-light) |
| `dematerialized`, `flickering-figure`, `resist-death` | What those powers do once used (Passion and Flight have system effects) |
| `spite-*`, `duty-compelled`, `chilling-*` | What lands on a target, with conditions granted for the duration |
| `immune-*.json` | The target's immunity after it faces Curiosity, Duty, Spite or Grudge |

**The easy way:** run the [No Breath to Cry console](../no-breath-to-cry-console.js) and press
**Create effects** on Chapter 10 › Spirits. These 16 are created in the Items directory under
*No Breath to Cry — Spirit Powers*. Pressing it again updates them, and removes the duplicate
copies the first version of the console made. The console also drives the system's items:
Transmigrate puts *Effect: Spirit Powers* on with the picks already chosen, and Use spends the
feats' counters.

**Without the console:** create an empty Effect item, right-click it in the Items directory,
choose *Import Data*, and pick one of these files.

**Needs:** a PF2e system with the remaster damage types (`vitality`/`void`) and the Season of
Ghosts campaign effects. The effects reference the system's own condition items.

These files are generated. Don't edit them; change `spiritEffectSources()` in the console and
run `node tools/spirit-effects/export.mjs`.
