# No Breath to Cry: spirit power effects

These are PF2e **effect items** for Chapter 10 of *No Breath to Cry* (Haunting the Living):
the transmigrated state, Soul Degradation, one held effect per spirit power, the timed
effects a power puts on the PC, the results it puts on a target, and the immunities.
You drag them onto tokens.

**The easy way:** run the [No Breath to Cry console](../no-breath-to-cry-console.js) and press
**Create effects** on Chapter 10 › Spirits. All 34 are created in the Items directory under
*No Breath to Cry — Spirit Powers*. Pressing it again updates them in place, so a newer
macro fixes the items too. The console can also apply them for you: Transmigrate, the picks,
Use and the result buttons.

**Without the console:** create an empty Effect item, right-click it in the Items directory,
choose *Import Data*, and pick one of these files. Repeat for each effect you want.

| File | What it is |
|---|---|
| `transmigrated.json` | Low-light vision or darkvision (asks which), +2 against disease, poison and sleep, plus a note for paralysis |
| `soul-degradation.json` | Badge = stage 1–6: weakness 5/10 to vitality, and the stage 3+ stun note on critical failures |
| `power-*.json` | One per spirit power, held until daily preparations. Its description has the save at the PC's spirit DC. Delusion, Love and Undying Flesh carry their bonuses |
| `passion-active`, `dematerialized`, `flickering-figure`, `spirit-flight`, `resist-death` | What a self power does once used |
| `spite-*`, `duty-compelled`, `chilling-*` | What lands on a target, with conditions granted for the duration |
| `immune-*.json` | The target's immunity after it faces Curiosity, Duty, Spite or Grudge |

**Needs:** a PF2e system with the remaster damage types (`vitality`/`void`). The effects
reference the system's own condition items.

These files are generated. Don't edit them; change `spiritEffectSources()` in the console and
run `node tools/spirit-effects/export.mjs`.
