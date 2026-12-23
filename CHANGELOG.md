# Changelog

## 2026-12-23 00:54

### Added
- **To Bloom Below the Web: Karahai Bridge can be finished with a *wall of stone*.** The card only
  knew the book's downtime check, so a party that spanned the gorge with the spell had nowhere to
  record it. *Bridged with wall of stone* on the Rebuild card replaces the check and the months of
  building, ticks "Karahai Bridge rebuilt" and grants its 120 XP. Undoing it takes back exactly
  that, and leaves alone a bridge that was already ticked by hand.
  - The Silkwasps card then swaps the two-hit and five-hit arrow rules for the wall's own numbers
    (AC 10, Hardness 14, 50 HP a section) and counts stone sections destroyed instead.
  - It counts as the run order's Rebuild step. This is a GM ruling, not the book's, and the card
    says so.

## 2026-12-02 10:00

### Changed
- **No Breath to Cry: the Spirits tab drives the PF2e system's own spirit power items instead of
  making copies.** The module's journal links to the system's *Effect: Spirit Powers* (Campaign
  Effects) and the 16 power feats (Adventure-Specific Actions). The first version of the tab
  built its own Transmigrated effect, a held effect per power, and Passion and Flight effects, so
  a GM who also dragged the system items in from the journal got everything twice.
  - *Transmigrate* now applies the system effect. Its three ChoiceSets get the console's picks as
    `selection`, so they don't prompt and its GrantItems put the real feats on the sheet. Undying
    Flesh's damage type goes through the major-power GrantItem's `preselectChoices`. Changing a
    pick re-applies the effect.
  - *Use* spends the feat's own `frequency` counter, and ↺ and *Daily preparations* move that
    same counter. The console's own count of uses is gone.
  - Passion and Flight apply the system's effects.
  - What the system lacks is still the console's own: Soul Degradation, the target results, the
    immunities, Dematerialized, Flickering Figure and Resist Death. A new *Undead Vision*
    effect adds darkvision for an ancestry that already had low-light vision, because the
    system effect only ever grants low-light vision.
  - *Create effects* now builds those 16 effects (was 34) and deletes the duplicate copies the
    first version left in the folder. `spirit-powers/` holds the same 16, and its README now
    points to the system items.
  - The test now runs against stand-ins shaped like the system items (37 checks), and the
    preview fixture seeds the system effect and feats.

## 2026-12-01 18:00

### Added
- **No Breath to Cry: a Spirits tab under Chapter 10 tracks the Haunting the Living spirit
  powers on the tokens.** Before, the console only said to print the sidebar. Each PC's two minor
  and one major power, their once-per-day and once-per-hour uses, and Soul Degradation all had
  to be tracked by hand. None of it showed on the actor, and the Season of Ghosts module has the
  powers only as journal pages, with no effect items. The tab does the following:
  - **Transmigrate** puts a *Transmigrated* PF2e effect on the PC's actor. It carries the
    vision sense (low-light vision, or darkvision when the ancestry already has low-light
    vision, preselected) and the +2 against disease, poison and sleep, with a note for
    paralysis since PF2e has no trait for it.
  - **Picks:** each pick becomes a *Spirit Power: X* effect with the save inline at the PC's
    spirit DC. PF2e's `classOrSpellDC` is the higher of class DC and spell DC, which is
    exactly the book's rule. Delusion's +2 Deception, Love's Will toggles and Undying Flesh's
    resistance are rule elements.
  - **Use, self powers:** applies the timed effect (Passion's fire damage, resistance and
    light; Dematerialize; Flickering Figure's concealed; Flight's fly Speed; Resist Death).
  - **Use, target powers:** posts the save, then waits for a degree and applies the conditions
    (directly, so they tick down normally), the 24-hour or 1-minute effects (Spite's lesions
    grant enfeebled, clumsy and drained 2), and the immunity to the GM's targeted tokens.
  - **Soul Degradation** is a badge 1–6: weakness `min(10, 5 × stage)` to vitality, and a stun
    note on critical failures from stage 3.
  - **Daily preparations** resets uses. Ending transmigration removes everything it carried.
  - **Create effects** builds all 34 effects as world Items in a folder for dragging by hand.
    Re-pressing it updates them in place.

  The effects are defined once, as pure data between `SPIRIT-EFFECTS` markers.
  `tools/spirit-effects/export.mjs` evaluates that block to write
  `macros/season-of-ghosts/spirit-powers/*.json` for import without the console. Condition
  uuids and rule element shapes (ChoiceSet `selection`, effect badge roll options, `BaseSpeed`
  formulas) were checked against the PF2e system source. The effect descriptions summarise the
  book; the paralysis note and the effect split (held vs. active vs. on-target) are this
  console's own, not printed.
- **No Breath to Cry: where to put the party in the borderland.** The Between Life and Death
  card now names the module's *Between Life and Death* scene (its teleport regions make the
  B1–B4 loop; the smaller *Borderland* scene has none). It places the PCs in the central chamber
  east of the altar, clear of the two sliding doors the kagekumas come through, and notes that
  the module's portal tile already sits on the altar. That placement is a reading of the book,
  which only says they wake in the chamber.
- **Preview harness: embedded items, world Items and folders, targets and world time** in
  `foundry-stub.js`, a `winter-spirits` fixture and screenshot, and
  `relay-test/test-nbtc-spirit-powers.js` (32 checks: effect shapes, create and update, picks
  swapping effects, vision preselection, Soul Degradation, uses and daily preparations, and
  target results landing only on the targets).

## 2026-12-01 12:00

### Changed
- **No Breath to Cry — seance Influence runs to 12 per exorcist.** Chen, Fenfang and Guanghao
  each track up to 12 (the table pushed all three to 12). The book's reveals, the "settled"
  count, the Chapter 10 branches and the 120 XP beat still key off Influence 4.

## 2026-11-24 23:15

### Fixed
- **To Bloom Below the Web — rework seed 2 quoted correctly on the Spring tab.** It paraphrased
  Ren Mei Li's Day 71 warning as "burn red roses"; the campaign timeline's line is "she and I are
  owed a quarrel", which pays off at the Silkwasp camp's roses and the alliance.

## 2026-11-24 22:40

### Added
- **To Bloom Below the Web — a Run order tab.** The chapter sub-tabs group cards by place, so
  nothing said whether to run them left to right or how Chapter 12's rites and murders interleave.
  The new tab lists the act as 30 numbered steps, taken from the book and the campaign's Two
  Weavers timeline: Chapter 11 in sequence, Chapter 12 under Ren Mei Li's weekly visits (week 0
  to week 6) with each murder between the rites it falls between, and Chapter 13's run through
  the Grasp, the Grave, the Den and the finale. Timings are relative, as the book gives them —
  Act 4 isn't pinned to calendar days. A step is done when its key result is recorded (the Fate,
  a rite, a murder's first lead, the souls freed…) or every card in it is marked done; the first
  open step is highlighted, skipping optional steps and the bridge's background months. **Go**
  opens the step's card.
- **Every Act 4 card carries its step number and a Mark done button.** Cards had no done state
  of their own before, so reference cards could never count as run.

## 2026-11-24 21:30

### Added
- **To Bloom Below the Web — a GM console for Act 4 (Chapters 11–13), with the Two Weavers
  rework.** Act 4 had no macro; the campaign tracker's Chapter 11–13 checklist was all there
  was. The new console runs the whole of spring from the book's text and the user's rework
  notes: Willowshore's Fate worked out live from the Fall Downtime Tracker's pools and winter's
  population (with the critical-casting and population bonuses, an adjustment for pools that
  moved since, and the tier's XP stored so it comes back off exactly); the ruined manor and the
  false governor; Rebuild Karahai Bridge and the Silkwasps; Ren Mei Li's five rites with Victory
  Points whose XP follows the tally; the three murders with Search for Clues degrees that reveal
  each clue level or the false lead; the chained souls, the freeing-objects, Heh Shan-Bao's
  Influence and the encounters that scale off them; and the rework's finale — the Crimson
  Weaver's loom and woven ward, the marrow phase, and the five-round Sealing with each pulse
  negated by its freeing-object. Rework content is marked and kept apart from the book's.
- **The landing view reads what earlier acts left behind** — the pools, the population, the
  casting, the warding bell, the silver collars, Heh's choice in the dream, both rework seeds,
  Yami, Rin and Great Willow — without writing to any of them.
- **A Node check renders every Act 4 tab**, and checks the Fate, the shared ticks in both
  directions, the rites, the rework list, and the treasure.

### Changed
- **Campaign Status Tracker — Chapters 11–13 share their values with the Act 4 console.**
  Thirty-five checklist items, all eleven Two Weavers continuity items (the two Chapter 9 seeds
  read No Breath to Cry's beats), and every Act 4 treasure row now read and write the console's
  value; items worked out from its numbers (all three clues found, the tokens kept, every soul
  freed, Heh redeemed at Influence 7) follow it read-only. Chapter 11–13 treasure grew from 7 rows
  to 28, each the same hand-out toggle as its card; old campaign-only claims move to the card's
  id once. Private continuity ticks move into the console the first time the tracker runs.
  Chapters 11–13 name the console, and the rollup shows the rites and Heh's Influence.

## 2026-11-24 19:10

### Added
- **Season of Ghosts chapter macros — a hand-out toggle on every card that carries treasure,
  shared with the Campaign Status Tracker.** Treasure used to be prose on the card and a private
  tick on the tracker's Treasure tab, so the party's rewards were only tracked if you remembered
  to switch windows. Now the Summer, Enlightened Path, Ruins of Wisdom and No Breath to Cry cards
  each carry a toggle under their treasure (one per reward where a card holds several, one per
  outcome on winter's *The party receives*), and all of them write one world setting,
  `world.sogTreasure`, which the tracker's Treasure tab reads too. The tracker's list grew from 42
  rows to 84 so every card's treasure is on it; each row says which macro's card it shares. The
  Enlightened Path gained the Bridge and Garden Shrine rewards the tracker always had and the
  console never listed. The C1 Last Will and Zoudou's ledger decisions are the same tick as their
  card's hand-out.
- **Season of Ghosts chapter macros — the module's audio and macros on the cards that use them.**
  They used to live only on the tracker's chapter overview. Each chapter view in the Summer, No
  Breath to Cry, Ruins of Wisdom, Enlightened Path, Fall Downtime and First Long Night macros now
  opens with its looped soundtrack, beds and module macros, and the cards carry their own (the
  Structural Collapse, the Seance, C11's warding bell, E5's Return Head, week 8's Barn Fire, the
  Terror macros, and the rest). Play buttons start and stop the sound in the module's playlist
  and repaint when it's started from the sidebar; macro buttons run the module's macro. The
  placements follow the tracker's own notes; *Invisible Flames* stays marked as placed by guess.
  GM-only.

### Changed
- **Campaign Status Tracker — Treasure tab claims moved into the shared ledger.** A one-time
  migration carries the tracker's old private ticks (`sogCampaign.loot`) to the matching card's id,
  or to a `campaign:` id for rows no chapter macro shows (Act 4, the downtime gifts). Nothing rides
  on a hand-out, so these move as they stand, unlike the decision ticks with points.

## 2026-11-24 17:48

### Added
- **Campaign Status Tracker — every checklist item a console also tracks is now that console's
  value.** Before, only seven items were shared (the lantern, two ringleaders, the leader, the
  three shrines). Everything else was a private second copy, and the whole of Act 3 had no link to
  the No Breath to Cry console at all — tick "All three saved in the Structural Collapse" in winter
  and the tracker still showed it undone. About sixty items are now bridged across the Summer,
  Fall Downtime, Enlightened Path, Ruins of Wisdom and No Breath to Cry macros. A beat that grants
  points grants them from the tracker exactly as the console's own checkbox does (XP into that
  console's tally; Hope, Food, Security and Reputation into the downtime pools), so unticking in
  either place takes back exactly what was given, and "tick exactly one" cards refuse a second
  tier. Items worked out from a console's numbers (Research Points, Influence totals, the rolled
  Spreading the News ledger, the statue count) are greyed out and follow the console; until that
  console has been run they stay an ordinary tick. Chapters 1–4 and 8–10 now name their macro,
  Chapters 8–10 list No Breath to Cry under the macros for the chapter, and the rollup strip shows
  the winter day, population and Terror.
- **Campaign Status Tracker — a one-time check of ticks the tracker held privately.** They are
  not pushed into the console, because that would grant a beat's XP and pool points a second time
  if they had been applied by hand. Ticks the console agrees with are dropped quietly; the rest
  are whispered to the GM as a list to tick once, in either place.
- **No Breath to Cry — beats for things the tracker asked about and the console couldn't record:**
  the Cloud Paper House damaged but not collapsed, Heh Shan-Bao's jorogumo warning (on Know and
  Despair), Ugly Cute's remains on the road out of Karahai, the bell ringer taken from Mago Kai,
  and the lantern relit with it. None of them carries points; the book gives none.
- **A Node regression test, `tools/preview/relay-test/test-sog-shared-values.js`,** that loads the
  real macros side by side and checks both directions, the points, the stale-window case below and
  the reconciliation. The relay harness's settings now behave like Foundry's (JSON storage, a fresh
  copy per get, `updateSetting` fired on the writing client too), and it stubs `game.journal`.

### Fixed
- **All eight Season of Ghosts macros — a window could save stale state over another macro's
  change.** Each macro ignored `updateSetting` when the write came from its own client, assuming
  that meant its own save. But a GM runs these side by side in one client: the tracker writing
  `world.sogWinter`, or the winter console moving the downtime pools, went unseen by the other open
  window, whose next save put the old values back. That is the case that let a tick in one macro
  fail to show in another. Each macro now adopts its setting whenever the content differs from what
  it holds (its own saves compare equal and are skipped), and the tracker repaints on any console
  write.
- **Summer, Who Leads Willowshore and No Breath to Cry — a downtime write replaced the console's
  whole state.** Their hook listened for the downtime setting too, then assigned that value as the
  console's own state. It now only repaints.
- **Every Season of Ghosts macro — running a macro a second time left the new window deaf.** The
  update hook was registered on the first run only and closed over that run's window. It is now
  re-registered on every run.
- **Campaign Status Tracker — the shrine toggles now move the Enlightened Path's 40 XP.** Lighting a
  shrine from the tracker set its conditions without awarding the enlightenment XP, so undoing it in
  the console then took away 40 XP that had never been given.

## 2026-11-23 14:45

### Fixed
- **No Breath to Cry — the calendar now shows the floating events on a day.** The Brunch, the
  Seance and the optional Events 14–16 only ever appeared in the "Any day now" strip, and once
  one was marked done it vanished from the calendar altogether. So a Seance run on Day 38 left
  Day 38 blank, while the printed run-sheet timeline had it there. Each floating event is now
  pencilled in at a suggested day after the return (Brunch +17, Seance +23 inside the fog,
  Trees +26, Reprisal +31, One Kind Favor +34 — a pacing pick, not printed in the book; Events
  7 and 9 start unplanned). "Any day now" gets −/+ to move each one and × to take it off the
  calendar. Marking an event done records the day it was done on and pins it there, struck
  through; events marked done before this change sit on their planned day. Marking the
  Seance's pointer card on the Timeline tab done counts as well as the set-piece card.

## 2026-11-10 20:32

### Added
- **No Breath to Cry — a Tracked changes panel on every event whose points the book rolls,
  repeats, or splits by faction.** The event cards only had "What can happen here" ticks, and
  a tick can only add or remove one fixed number. So Event 5's Reputation loss (−1 per incident
  from one faction, −3 from both per murder, and the partial restore at the end) couldn't be
  tracked in the macro at all. Neither could the one-faction Reputation for rescuing two
  civilians, and every rolled loss was recorded as a flat 1 (−2d6 Hope, −1d4 + 2 Security,
  −1d4 + 1 Hope and the rest). The panel has a button per thing that can happen. Faction and
  pool choices get their own buttons, and repeatable items keep a count. Each press rolls the
  dice and writes Hope, Food, Security, Reputation, population, XP or Terror through to the
  Fall Downtime Tracker and the console. It then lands as a dated entry on the card with an
  exact undo. Pool losses go through the depleted-track rules, like attrition. Alternatives
  (the festival's three results, Tenon's crit and crit fail, the two reveal costs) lock each
  other out. It covers Faceless Evil (accusation, incident, 5th prank, murder, the two reveals,
  and a restore button that works out the Reputation coming back: everything lost, less 2 per
  murder, applied to each faction — the book doesn't say how to split it), Spreading the News
  (full or minimised, and the repeatable hidden-truth leak), Rin moving in, A Lonely Home
  (including the 2-Security payment and Tenon's death; counting him off the population is an
  inference), the Crane-Wife, the Claylight Festival and Sweetest Solstice (the crit-fail 2d6
  takes half from Hope and the rest from the pool the PCs pick), Nosois' Brunch's partial XP,
  Reprisal, the seance's questions, Lady Ren's mockery and peaceful exit, the mill repair, and
  the repeatable Terror in C4 and C9.

### Changed
- **No Breath to Cry — beats with rolled amounts no longer move the pools themselves.** Their
  points moved into Tracked changes so they aren't counted twice. A beat ticked before this
  change still remembers its old fixed amount and takes exactly that back when unticked.

## 2026-11-10 19:42

### Added
- **No Breath to Cry — record the week's Unexpected Trouble by hand, and whether the party
  avoided it.** The Troubles section of the Week downtime panel could only roll the flat check
  itself, and the only way to say how the minimising went was to give a PC the "Minimise
  Unexpected Troubles" activity and mark their degree. A GM who rolls at the table, or who
  settled the trouble in play some other way, had no way to get the result in. The section
  now has three rows of buttons, under a rolled result or on their own: **Trouble** (Quiet
  week, Food, Hope, Security), **Loss die** (1–4 for Food and Security, 3–6 for Hope), and
  **Avoided?** (nothing lost / 1 point / full loss / double — the book's crit success,
  success, failure and crit failure). A GM verdict overrides the PC cards; clicking it again
  hands the result back to them. Changing the trouble on a rolled week drops the d6, which no
  longer matches. Everything locks while the loss is applied, and Apply stays disabled until
  the loss die is set, so the undo always takes back exactly what went in.

## 2026-10-27 22:27

### Added
- **No Breath to Cry — a weekly downtime panel, like the fall tracker's.** Winter is run in
  downtime mode, a week at a time, but the console only had a day counter, the attrition and
  Troubles tables as reference text, and +/− buttons on the pools. So the GM had to roll
  every week by hand, remember who was doing what, and add up research separately. The Winter
  tab now has a **Week N downtime** panel for the week the calendar is showing:
  - **Start of the week:** one button rolls the DC 16 flat check. On trouble it rolls the d6
    and the loss die, then works out the loss from the best "Minimise Unexpected Troubles"
    result that week (crit success nothing, success 1, crit failure double). It applies the
    loss, and can undo it.
  - **Each PC's activity:** research, Minimise Troubles, Aid, Build the kiln (DC 20 Crafting),
    Hunt herons (DC 20 Survival), the sakaki slats, Keep Tenon company, a Claylight hut (Week 3
    only), Earn Income, Craft, Retrain or Other. Each has a skill and DC picker, a
    post-to-chat button, degree buttons and a note field. A success on the kiln or the herons
    ticks that component on the research tab, and clearing the result unticks it. A warning
    shows if A Lonely Home failed and nobody is with Tenon this week.
  - **Research is daily:** a PC whose week is research (or the heron hunt) gets
    CS/S/F/CF buttons on every day row of the calendar. Each check moves Mindscape Shift RP
    until the "back from the dream" day, then Transmigrate RP. The revelation XP moves with
    it. RP per degree (2/1/0/−1) is GM Core's research subsystem; the mode caps aren't split
    out.
  - **End of the week:** one button applies −1d4 Hope, −1 Food and −1 Security. It reads
    which tracks were already empty first and applies the book's replacements (no Food: 2d6
    people instead of Hope; no Hope: −2 Rep with both factions; no Security: 1d6 people). It
    adds Rin's +1 Hope once she has moved in. It can be undone exactly, and the week strip
    marks a week as closed once attrition is in.

## 2026-10-27 20:36

### Changed
- **No Breath to Cry — Wrapping Up lists the party's items for the outcomes you tick.** The
  card used to end with the book's Treasure paragraph, which mixes three rewards with three
  different conditions, and Myna's Gift is cumulative by lives saved. So at the end of the
  session the GM had to work out the list by hand. Beats can now carry a `loot` list, and
  a card that has any shows a "The party receives" box. It lists the items from every ticked
  beat and updates as you tick and un-tick. Each rescue tier lists Myna's full cumulative
  gift (all three saved: greater smokestick, eight moderate healing potions, everlasting
  adhesive, potion of quickness, resilient runestone). Mr. Jelly adds the boots of bounding,
  and the waldgeists add the leather bands of force and the 150 gp celadon vase. The
  Treasure paragraph is gone, since the box replaces it.

## 2026-10-07 22:06

### Added
- **Waffle House Isekai — a new GM console for Snowy's Maps' PF2e slot-in session.** The repo
  had nothing for it. The session turns on one rule that's easy to lose track of at the table:
  each of the five areas has a task, and every task the party finishes takes one attack away
  from the Chef in the final fight. The console scores each task the way the book does and
  works out whether it's done or failed. Un-ticking a result undoes the outcome, and a
  per-task override covers a GM ruling. The header shows all five of the Chef's task abilities
  as a strip, and the Closing Time tab lists what he has left. It can post each live ability
  from his own sheet; locked ones aren't offered.
  - A1 tracks each PC's Fortitude save and the once-per-helper help. A2 counts the Clog's
    knockouts, switches the Clog elite for six PCs (on the map token too), and can hide the
    Clog and its oozes, which the module leaves visible.
  - A3 adds up the served tables and brings out the Karen on the first failure.
  - A4 deals one order per PC with its answer, posts the order to chat without the answer,
    and runs a countdown, doubled for a PC who earned extra time.
  - A5 takes the guesses off each dish's DC and scores each PC's dishes, so the Aftermath
    knows who gets the Waffle House Coupon.
  - Every fight's threat is worked out from the GM Core tables for the actual party size and
    level, since the book prints only creature levels.
  - Every id was read out of the module's adventure pack: the journal and its pages, the map,
    the three playlists (starting one stops the others, as the journal asks), the three
    actors, and the two items.
- **Waffle House Isekai — `tools/module-check/check-waffle-house.mjs`.** Checks every id
  the console names against the module's pack, including the nine Chef abilities Closing Time
  posts by name and the foe tokens the hide and elite buttons look for on the map.
- **Preview stub — the Waffle House module's journal, playlists, scene, and items, and a
  `__pcLevel` fixture flag.** The sample party is 5th level, and this session is written for
  10th, so without the flag every screenshot would show a level warning and the wrong
  threats. `game.items` is new in the stub too, because the console opens the module's world
  items by id. There are four fixtures for the new screenshots.

## 2026-10-07 21:45

### Changed
- **Guilt of the Grave World — milestone leveling by default.** Before this, the console
  only levelled the party from an XP total. That meant ticking an award box on nearly every
  scene, which is noise for a table that levels by milestone. A new `LEVELING` setting at
  the top of the file defaults to `"milestone"`. In that mode the XP boxes are gone, and the
  book's four level-ups are ticks instead: the end of Chapters 1, 2, and 3, and Barrow's
  loading dock. Each tick sits on the card where it happens, and all four are listed on the
  Ledger tab. The header shows the level, and hovering over it names the next milestone.
  Setting it to `"xp"` brings back the XP ledger exactly as it was.

## 2026-10-07 20:55

### Added
- **Guilt of the Grave World — a new GM console for Paizo's five-chapter Starfinder Second
  Edition adventure.** The repo had nothing for this adventure. Its bookkeeping changes from
  chapter to chapter, and much of it carries forward. The number of failed phases in the
  Diaspora sets the ship's condition against the Amaranth. Lingering in Pact Port adds a
  boarder to the shuttle fight. How the spectra parted moves Opa Zari's parley. The planar
  magnetite helps bind the tethers on Barrow. Barrow's alert level decides how many
  bonecrushers wait in E1, when reinforcements come, how long Nobrom listens, and how hard the
  E7 door is. The console holds all of it, scene by scene, in five chapter tabs, plus a Ledger
  of those threads and the XP, and an At the Table tab.
  - Both chases (the zombie horde and the caldera) are replayed from each PC's results, so
    un-ticking any result rewinds them exactly.
  - Cooking Points are kept per PC per stage, with the six cooking rounds as a click-to-cycle
    grid.
  - Gravedigging hides the eight packets at random and digs each grave with the module's own
    macro for it.
  - Barrow's alert is worked out from its causes, so undoing the cause undoes the alert.
  - Every encounter has its own module actor, by id.

  Finished scenes fold down to their title bar. A chapter runs to twenty cards, and the one in
  play shouldn't be buried under the ones behind it.
- **Guilt of the Grave World — `tools/module-check/check-grave-world.mjs`.** Checks every id
  the console names against the module's pack: journals, pages, scenes and Paizo maps, all
  39 macros, sounds, actors (with their levels and hazard complexity), and effects. It reads
  pages within the journal the console names, because this module reuses page ids across
  journals.
- **Preview stub — the Grave World module's journals, playlists, macros, and scenes.** They're
  generated from the pack. Without them, the console's module buttons can't be rendered or
  clicked outside Foundry. There are six fixtures for the new screenshots.

## 2026-10-07 20:17

### Fixed
- **Murder in Metal City — hovering the selected chapter tab no longer blanks it.** The
  console's generic button hover rule outranked the selected-tab rule. Hovering the active tab
  swapped its chapter colour for the faint hover tint, but the text kept the dark colour meant
  for the coloured fill, so the label and subtitle almost disappeared. Now the selected tab
  keeps its colour on hover and only brightens, the same way primary buttons do.

## 2026-10-07 20:10

### Added
- **Murder in Metal City — the console now drives the Foundry module's own content.** Before
  this, the console knew nothing about the *Murder in Metal City* module. It found creatures
  by name, and the GM still had to go to the sidebar for every journal page, map, ambience
  track, handout, and scene macro. Every scene card now has a row of links into the module,
  all read out of its adventure pack by id:
  - the pages for that scene;
  - the encounter scene, to activate or just view;
  - its ambience and hazard loops, with play and stop buttons that follow the sidebar;
  - the module's *Fix Air Pump*, *Archivist's Wrath*, and *Reveal Dewblossom* macros;
  - the book's condition effects, toggled on the selected tokens;
  - its handouts, shown to every player and ticked given in one click.

  NPCs get sheet buttons and a button that shows their Art Gallery portrait. Treasure lines
  link the loot actors. A new **At the Table** tab lists all ten scenes and their *Original
  Maps* twins, both playlists with a *Stop all*, the six module macros, and all twelve
  journals. Without the adventure imported, a banner explains why those buttons are missing.
- **Murder in Metal City — `tools/module-check/check-metal-city.mjs`.** Checks every id the
  console names against the module's pack. It also lists anything the module's journal links
  to that the console doesn't, so a module update that adds content shows up. It copies the
  pack before opening it, because LevelDB writes lock files into whatever it opens.

### Changed
- **Murder in Metal City — creature buttons open the module's actor by id first.** The name
  search was a stopgap: the console had no way to confirm the module's ids, so it guessed.
  The ids are now confirmed against the pack. The name search is kept as the fallback for a
  world that hasn't imported the adventure.
- **Preview stub — the Metal City module's journals, playlists, macros, and scenes.** The ids
  are generated from the pack. Journal page lists get `.get()`, scenes get `view()`,
  playlists get `stopAll()`, and `foundry.documents.collections.Journal.show` is stubbed.
  Without these, the new buttons can't be rendered or clicked outside Foundry. The module's
  actors and items are left out on purpose. Adding NPCs to the stub's actor directory would
  change what other consoles' actor pickers list.

## 2026-10-07 18:55

### Added
- **Murder in Metal City — a new GM console for the Starfinder Second Edition Beginner Box
  adventure.** The repo had nothing for this adventure, which is the first one most new SF2e
  tables will run. It's a mystery, so its bookkeeping is easy to drop between sessions. The
  console covers all three chapters in six tabs. The GM Aid's ten-clue Evidence Tracker sits
  in the header, and each clue's toggle is on the scene that awards it, because the Machine
  Court's verdict turns on reaching five. The Downgrid Detour chase is replayed from each PC's
  degree of success, so un-ticking a result rewinds it exactly. How the chase ends feeds
  Smog Alert's scamp count, pump DC, and XP. Every complex hazard has its disable track. Each
  Chapter 3 obstacle has a pass/fail switch that shows the fight it triggers in place. The
  injured shroomclaw carries forward from Day Delve to the Gloaming. The XP ledger stores
  the amount each award granted, so taking one back is exact. Creature buttons find actors by
  name, because nothing here could confirm the Beginner Box module's actor ids. The deactivation
  DC for Agent Z's relic is invented (the book prints none), and the card says so.

## 2026-08-18 20:44

### Added
- **Enlightened Path — each shrine now says which life it stands for.** The chapter's whole
  frame is that the three shrines are the traveller's past, future, and present lives, and the
  console said so exactly once, buried in the common-knowledge list on the final-day tab as an
  unattributed "past, future, and present lives". Nothing on the day tabs told you that the
  Bridge Shrine is the past one. Each day's header now reads shrine, meaning, and weather
  together, so the day you are actually running names its own theme.
- **Enlightened Path — what the third enlightenment actually buys.** The final-day tab counted
  the enlightenments and listed the save bonuses, but never named the Pilgrimage Gifts, which is
  the reward the party is really walking for: one magic item per PC, out of the small shrine at
  the crest, chosen from the Adventure Toolbox. The Ruins of Wisdom console has always described
  this at its arrival; the console whose job is to get the party to the crest did not, so a GM
  reading only this macro could not tell the table what they had earned. All three now spells out
  the gifts and how to pick them, and fewer than three spells out that there are none at all.
- **Ruins of Wisdom — the Aid risk on a purification, said once and plainly.** The outcome table
  has always noted that failure hits "you and everyone who Aided", but as one clause inside a
  four-row table it reads like bookkeeping. At 6th level, off a DC 20, 5d6 mental splashing onto
  every Aider is a plausible party wipe outside of combat, and the natural instinct is for
  everybody to pile on. The purification panel now carries that warning as its own line.
- **Enlightened Path — the vulture rejuvenates, and the walk back to A2 is under pressure.**
  Nothing said what happens if the party leaves Kugaptee's dream with the heart unreturned: the
  Soulthief comes back and the fight is waiting again. Nor that the return leg to the grave
  happens with Kugaptee's Anger already roaming, which is the only thing making that walk a
  scene rather than a formality.
- **Enlightened Path — the serpents go for Enko.** The Serpent Ambush listed the reward for
  escorting the kappa to Mirror Lake without mentioning that the amphisbaenas target him if he
  is left undefended, which is the encounter's actual decision and the way the reward is lost.
- **Ruins of Wisdom — decide Zhi Hui's healing trigger before session.** The campaign tracker's
  Chapter 7 prep cues have carried this reminder for a while; the console that runs the fight
  only said she "can manifest once more". It now says to fix the trigger in advance and offers
  two PCs below half as a clean one.
- **Campaign tracker — the two Chapter 6 treasures the ledger never listed.** The gemini trophy
  feathers in the Soulthief's nest and the fear gem talismans inside the slain mandragoras are
  both in the Enlightened Path console and were both missing from the loot ledger, so the one
  screen meant to answer "what did they walk past" was wrong about this chapter.

### Fixed
- **Ruins of Wisdom — the arrival card no longer tells the table they missed shrines it never
  checked.** Zhi Hui's welcome is read off the Enlightened Path console's saved state. The
  on-screen panel handled a missing state properly and said so, but the chat card fell through
  to the "fewer than three" text, so posting the arrival before that console had ever been run
  announced a disappointment to a party that may well have reached all three. The card now posts
  the approach alone and tells the GM why the welcome is missing.
- **Campaign tracker — the Pilgrimage Gifts thread said what it was owed to, but not what it
  pays.** The Threads tab renders each item's payoff; this one carried a due chapter and no
  payoff line, so it showed up as a blank column next to threads that explained themselves.

## 2026-08-18 17:59

### Added
- **Who Leads Willowshore? — working the crowd, so the PCs who aren't champions have something
  to do.** The set-piece seats two champions, three with a third candidate, and it is the one
  scene in the chapter where the entire town is present — but everyone else at the table had no
  roll to make for five rounds and watched two players duel. Every round now carries a second
  block, on both boards, naming what the rest of the party can do in the square that round and
  the three skills it takes: putting the case again to the waverers at the back during the
  Address, calling the bout for the people who can't see it or being first to the fallen
  champion with a healer's hands, feeding the granary numbers to a champion mid-answer, taking
  the second patient in the Trial of the People, getting the closing cheer started from
  somewhere that isn't your own faction's banner. One roll each per round against DC 18, on its
  own button row: in the Trial, a success is +1 Favor to the side they worked and a critical +2,
  with a critical failure costing that side 1 — half a champion's swing, and outside Round IV's
  doubling, because it is a nudge from the square rather than a round won. In the thrown duel it
  runs −2 to +1 on the Suspicion track, which makes it the only lever the party has to buy back
  a bad sell. Neither tally can be driven below zero. The deltas and the crowd actions are
  invented rather than printed — the source asks only that the crowd be given a voice — and the
  code says so where they are defined.
- **Who Leads Willowshore? — the player board finally has something on it for an un-seated PC.**
  A player whose character held no champion seat previously got the board with no card and no
  "your part" at all, which read as "you are a spectator". They now get the crowd work: the
  round's action in second person, three Roll buttons at DC 18 that roll off their own assigned
  character rather than a champion seat, and a four-step "your part" saying what landing and
  missing does — in the crowd's terms, with no Favor number and no Suspicion number, the same
  way the champions' steps are written. In the thrown duel that card and those steps stay
  deliberately neutral, crowd management rather than cover, because an un-seated PC may not be
  in on the fix; the pointed version of each round's crowd work — why it matters most in Round
  II, where a dive is most likely to show, and in Round IV, where a friend working too visibly
  hard is what the square remembers — appears on the GM console only.

## 2026-08-18 17:26

### Fixed
- **Who Leads Willowshore? — the player board told champions to play the round "as written"
  without ever saying what was written.** The new "your part" steps and the thrown duel's sell
  card both leaned on that phrase, but the round's script lives in the GM console; the player
  board showed only round *names* in the stepper, so a champion had no way to know what The
  Trial of Wisdom or The Trial of the People actually asked of them. Each round now carries a
  `player` line — a plain, second-person description of what the champion does ("The town puts
  its real problem to you: the harvest will fall short and no trade is coming. Say how
  Willowshore eats till spring") — and the roll card leads with it, in both the honest and the
  sell variants. The "as written" wording is gone from all three "your part" tracks in favour of
  pointing at that card. The player lines are written clean of the GM framing in the console's
  own round text: no "planted moment of need", no "WORTH DOUBLE FAVOR", no rules citations.
- **Who Leads Willowshore? — "Favor is tied" on the player board.** Round V's tie-break card
  named the mechanical Favor track, which the board otherwise keeps behind the crowd meter. It
  now reads "The town is split".

## 2026-08-18 17:04

### Changed
- **`CLAUDE.md` now states the changelog rule.** Every commit updates `CHANGELOG.md` in the same
  commit — it was the established practice but was written down nowhere, so it got skipped.

### Added
- **Who Leads Willowshore? — a "how a round runs" panel on both boards.** The round skills and
  the scoring came from different parts of the source and read as two unrelated systems: the GM
  tally spoke about Deception/Performance while each round named its own different skills, so
  nothing said when the sell was rolled or how it landed on a +1 rather than a +2. Both boards
  now open on an explainer. The GM's Trial tab gets a numbered loop above the tally, token-filled
  with the actual champions' names: who rolls what, and the full mapping — critical success −1
  Gorgeous · success +0 Clean · failure +1 Shaky · critical failure +2 Botched, with Blowout
  called out as a GM judgement recorded *in place of* the sell's own result rather than a roll of
  its own. The player board gets the same loop prepended in the crowd's voice, and, for a player
  whose character holds a seat, a numbered "your part" beneath it: in the Trial, one roll of the
  round's own skill (set DC in III/IV, opposed in I/II, none in V unless the town is split); in a
  thrown duel, the thrower is told to play the round out and *then* roll once to sell the loss,
  and that the sell — not the round's own skill — is the roll that counts, while the other seat is
  told to play every round straight and that Round V isn't theirs. No Favor number, Suspicion
  number, or band label appears in any of it, and the panel drops away once the verdict is in.

### Fixed
- **Who Leads Willowshore? — two leaks in the same area.** The player board's roll card named
  Suspicion outright ("keeps Suspicion down", "bonus if Suspicion is low"), against the board's own
  reskinning of that track as the crowd's doubt; both notes are now in crowd voice. And the
  Suspicion tally's hint hardcoded "Hu's champion" and "Matsuki", so it read backwards whenever the
  fix delivered to Hu — it is now token-filled from the selected sides.

## 2026-08-18 15:51

### Fixed
- **Who Leads Willowshore? — the thrown duel's winner-side champion had no roll of their own.**
  The previous fix gave only the *thrower's* champion a roll card in the thrown duel; the other
  seat (the elder who's actually winning) got nothing at all, so a table with PCs on both sides
  still had one player unable to roll. The winner's champion now gets the same honest round card
  Trial mode uses (III/IV's printed DC, I/II's skill menu) for Rounds I–IV; Round V stays
  thrower-only, since the book gives the money shot entirely to the sell.

## 2026-08-18 15:32

### Fixed
- **Who Leads Willowshore? — champion self-rolling now works in the thrown duel, not just the
  Trial.** The Roll card was gated on trial mode only, so a champion seated for a thrown duel
  never saw a roll option on any round, even mid-Trial with a fixed DC on the books. In thrown
  mode the board now gives the *thrower's* champion (and only them — the winner's champion is
  playing it straight) a Deception/Performance DC 18 "sell it" roll on whichever round is next,
  matching the tally panel's existing DC note. Round V's card adds a line about the money-shot's
  Suspicion-based bonus/penalty.

## 2026-08-18 15:19

### Changed
- **Who Leads Willowshore? — champion self-rolling now covers all five rounds, not just III and
  IV.** The player board's Roll buttons previously only appeared on the Trial's two fixed-DC
  rounds; the opposed rounds (I, II) and the tie-break line in V were GM-only, so a champion
  assigned to those steps had nothing to click. Round I now offers Diplomacy / Performance /
  Deception; Round II offers Athletics / Acrobatics (the "Attack" option stays on the character
  sheet — a strike needs a weapon picked, not a button); Round V offers a Diplomacy roll only when
  Favor is tied going into it, matching the book's tie-break rule. None of these carry a DC — the
  roll posts to chat and the GM reads the total, same as the fixed-DC rounds already did.

## 2026-08-17 14:02

### Added
- **Who Leads Willowshore? — a crowd-whispers meter and champion self-rolling on the player
  board.** In the thrown duel the player board now carries the Suspicion track reskinned as the
  crowd's growing doubt: a single bar that fills (tinted by band — moss/gold/rust) as the sell
  wobbles, captioned in the crowd's voice ("The crowd is convinced — a clean, hard-fought contest"
  → "Whispers ripple through the crowd — something about the fight doesn't sit right" → "The crowd
  has seen through it — the bout reads false"), with no Suspicion number or band label — the fix
  and sell notes stay off the board. And a champion whose character is assigned to a seat can now
  roll the Trial's fixed-DC rounds straight from the board: the upcoming round (III's DC 20 Society,
  IV's DC 18 Society / Medicine) shows a Roll button that rolls that character's statistic with the
  DC and posts the degree to chat, falling back to the posted inline checks; the opposed,
  no-fixed-DC rounds (I, II, V) remain with the GM. A `duel-player-thrown` screenshot was added.

## 2026-08-17 13:47

### Changed
- **Who Leads Willowshore? — the player board now reads the crowd, not the score.** The player
  view's mechanical Favor tally (raw `Northridge N · Southbank M` numbers) is gone, reskinned as
  a **crowd meter**: the same two-tone bar now leans with the town, ends labelled by faction, and
  a caption that says how hard the crowd is pulling ("The crowd is split down the middle", "…edges
  toward …", "…sways toward …", "…roars for …"). Each settled round of the five-round stepper now
  reads in the square's own voice too — "the crowd cheers Northridge", "the crowd roars for
  Southbank", "the crowd applauds both" — styled as a filled chip instead of a plain text label,
  and it updates as the GM records the round through the existing sync hook. In the thrown duel
  each settled round reads a neutral "settled" and the crowd meter stays hidden, so nothing scores
  the fix. The raw Favor numbers remain only on the GM console.

## 2026-08-17 13:32

### Added
- **Who Leads Willowshore? — a spoiler-free player board.** Players given OBSERVER permission on
  the macro now get a read-only board instead of the GM console: the two champions (plus any third
  candidate), a five-round stepper marking which rounds are decided, and the live Favor tallies
  once the Trial is underway, ending in the announced verdict. It re-renders on every GM update
  through the existing world-setting sync hook, so the board moves as the GM records the duel with
  nothing to re-post. Everything the crowd can't see stays off it — the thrown duel's Suspicion
  track, sell notes, and fix, the cast's GM-only cards, the beats, and the level flag — and the
  verdict is withheld in thrown mode until all five rounds are done, so the fix's target is never
  revealed early. A `duel-player` preview fixture (plus a `duel-player-thrown` regression fixture)
  and a README screenshot were added.

### Fixed
- Who Leads Willowshore?: **Post the standing** no longer leaks the Suspicion track into public
  chat during a thrown duel — the standing now posts only the champions when the fight is fixed.

## 2026-08-17 01:09

### Added
- **PF2e Multi-Part Boss** — a new collection with `multipart-boss-console.js`, a
  GM combat console that turns a single boss actor into a multi-part opponent with
  breakable parts and phases. It links to a real enemy actor (reading its AC, saves,
  and resistances live as a reference and mirroring the main body's HP to the token
  bar), tracks a main-body pool plus any number of part pools, and runs the
  double-application damage rule (a part hit lands on both the part and the main body,
  each net value adjustable for that location's resistance/weakness). Phases arm on a
  part breaking, the body falling below a HP threshold, or a round count, and can be
  marked back-pocket to hold in reserve; a broken part stays broken until explicitly
  un-broken. The rules are a homebrew adaptation of Fabula Ultima's multi-part and
  phase rules to PF2e, after How It's Played Labs. State persists in a hidden world
  setting; the preview stub gained a boss NPC actor and a `boss` fixture, and a
  screenshot was added.

## 2026-08-17 00:42

### Fixed
- No Breath to Cry console: every table — the Winter-clock **Unexpected Troubles**
  table, the research **Mode** table, and Chapter 10's Terror **Thresholds** and
  **menu** — rendered as an unreadable dark band in Foundry. The PF2e system styles
  tables inside application windows (a dark-tinted `thead` plus its own row striping,
  chosen for its dark theme), and the console's bare class selectors (`.nbt .table
  th/td`) lost to it: header labels sat on a near-black bar and body rows got a grey
  zebra stripe. The table rules are now prefixed with the window id
  (`#nbt-console .nbt .table …`) and explicitly reset `background`/`border` on the
  table, `thead`, `tbody`, `tr`, `th`, and `td`, so the parchment card shows through
  and the muted headers / dark-ink body read as intended.

## 2026-08-16 21:56

### Changed
- Campaign Status Tracker: the decisions that mirror a chapter console — the Eternal Lantern, the
  three ringleaders (Gray Butcher, Mo Douqiu, and Gurglegut, who rides on the lantern), the named
  leader, and the three shrine lights — are no longer a private second copy. They read and write
  the console's own setting field (`world.sogSummer`, `world.sogWhoLeads`,
  `world.sogEnlightenedPath`), so ticking a box here is the same toggle the Summer / Who Leads
  Willowshore / Enlightened Path console shows, and vice versa. Skip Act 1 entirely and you can
  still mark the lantern lit from the tracker; the Summer console agrees when it's next run.
- The **Live from the chapter consoles** rollup strip's boolean elements are now toggle buttons
  instead of read-only text — click Lantern / Gray Butcher / Mo Douqiu / Leader / the three
  shrines to flip the shared value straight from the campaign view. The numeric values (Hope,
  Food, Security, Teahouse, Research, Week, Statues) stay read-only; the consoles own those.
- A one-time migration pushes any ticks the tracker already held into the matching console
  setting, so existing progress isn't lost when those items switch to the shared value.
- Console writes are read-merge-write, so a console open in another window sees a complete state
  rather than a partial one; a never-run console is seeded minimally and its own boot fills in
  the rest.

## 2026-08-16 09:52

### Added
- Campaign Status Tracker: now reads the **Summer** and **Who Leads Willowshore?** consoles, not
  just the four it was built around. The live rollup strip gains the Act 1 spine — the Eternal
  Lantern lit or dark, the three ringleaders down, and the leader named once the duel resolves —
  read straight from `world.sogSummer` and `world.sogWhoLeads`, and both consoles are listed
  against their Act 1 chapters in the "Consoles in this collection" block (with
  `tools/module-check` now scanning their journal ids too).
- Campaign Status Tracker: an **Act 1 side-quest checklist**, kept in its own bucket so it never
  dilutes the decisions count. Granny Hu's two extra requests in Chapter 1 (Checking the Doctor,
  Missing Grandchildren) and all eight hinterlands opportunities in Chapter 3 (Missing Boats,
  Fixing the Ranch, Moving Desna's Shrine, Investigate the Old Expansion, Smith Troubles,
  Collecting Peachwood, The Teahouse Owner's Will, Tea Farm Infestation), each with a journal
  link into the book.
- Campaign Status Tracker: the Act 1 random-encounter tables are now **rollable from the macro**
  instead of prose you hand-rolled. The module ships no RollTable documents, so the two tables
  are transcribed and rolled in place: Chapter 1's Willowshore table (DC 10 flat check, d20, +5
  at night, gone once the lantern is lit) and Chapter 3's Hinterlands table (DC 17 flat check,
  then a d12 within two hexes of Willowshore or a d20 deeper out). Every row and threat is
  printed beside the roll buttons, and the result posts to chat as a card.


## 2026-08-16 09:20

### Added
- Season of Ghosts: the **summer console** — the whole of Act 1 (*The Summer That Never Was*)
  in one window, the Act 1 counterpart to the winter console. A **town tab** carries the act's
  spine: the Eternal Lantern (lit or dark, with the mirage-mist / blood-rain manifestations it
  gates), the three monster ringleaders (Gurglegut, Gray Butcher, Mo Douqiu) as defeat toggles,
  a level stepper with the act's milestones, and Southbank / Northridge reputation read and
  written live from the Fall Downtime Tracker. Four chapter tabs follow: **To Light the Night**
  (waking, the first day, contacting both elders, the First Missions A1/A2, then the lantern
  quest — bless the coins, the shrines, retake Dawnstep, and the Gurglegut fight),
  **Reclaiming Willowshore** (all seventeen B-areas, the wandering Gray Butcher's parade of
  cookware, and the Cerulean Teahouse with Mo Douqiu — reputation recorded per faction, since
  nearly every room swings Northridge or Southbank), **The Willowshore Curse** (Shinzo the
  merchant with his GM-only identity kept out of the read-aloud, the D1–D13 hinterlands sandbox
  and eight opportunities, and the three investigations), and **The Wall of Ghosts** (the E1–E17
  lumber camp split between the Prayers and the Rovers, then the Ritual Site, Zoudou's Consecrate
  rite, and the Horror from Beyond). Chapter 3's duel is a pointer panel to the
  who-leads-willowshore console, not a re-authoring. Journal links resolve across the act's five
  entries — the four chapters plus the Willowshore gazetteer, so W-area cards open the town
  gazetteer rather than a chapter. Beats write reputation (both factions, or Southbank /
  Northridge separately) through to the Fall Downtime Tracker so the campaign tracker's rollup
  stays correct.

## 2026-08-16 08:44

### Changed
- Who Leads Willowshore?: the thrown-duel variant no longer hardcodes Granny Hu as the
  conceding elder. A **"the fix delivers to"** selector on the Challenge tab picks the fixed
  winner — Old Matsuki or Granny Hu — and the whole thrown surface follows it: the
  "does the winner know?" panel (and its "knows the other conceded" option), every round's
  sell text (which champion throws, which lands the money-shot blow, which elder concedes),
  and the verdict tab's "the fix delivers to" line all re-name themselves to the chosen
  elder and champions.

## 2026-08-16 03:31

### Added
- Season of Ghosts: the **Who Leads Willowshore?** console — the Chapter 3 set-piece and the Level 3
  milestone in one window. Champion selection for both seats (any PC, with Capt. Zheng Peng and
  Yong Wu-Xiu as the NPC stand-ins, plus a third-candidate option), the seven-day lead-up
  (starting-Favor steppers alongside the reputation / influence / rally / rehearse / defuse
  checklist), and the five-round Trial of Champions on two live Favor tallies — the Address, the
  best-of-3 bout, the winter riddle, the People at double Favor, and the Verdict — with each round's
  checks posted to chat as rollable inline checks. The **thrown-duel** variant from "The Worked
  Duel" swaps Favor for a Suspicion track (0–3 Flawless / 4–6 Whispers / 7+ Exposed) with per-round
  sell deltas, a blowout toggle, and the money-shot finale. The verdict tab declares the winner,
  applies reversible write-through beats (heal the rift → Hope + Reputation, back the winner, or a
  bloodbath) to the Fall Downtime Tracker's pools, and marks the level-up to 3. Read-aloud for the
  challenge and the verdict posts in-world; no GM-only chapter structure is ever posted to chat.

## 2026-08-16 02:37

### Added
- Fall Downtime Tracker: week 10's Feast of the Kami now resolves in the macro instead of stopping
  at the preparations. A **Night of the Feast** block carries the kami's reaction to the decorations
  (toggleable −1/+2 Security at 3-or-fewer / 6+ Decoration Points), the **tea ceremony** itself (Tea
  Lore DC 17 / Society DC 21, with the Banquet-Points degree shift shown and each of the four degrees
  applying its Hope/Food delta and blessing reversibly), and the post-meal **entertainment** (each PC
  vs DC 19 with the Entertainment-Points modifier, tracking who succeeded). An **After the Feast**
  block holds the threshold rewards (Feast complete, Decorations/Banquet/Entertainment 4+, and 10+
  points for a Reputation point to the party's chosen faction), and a **next day** note covers
  Shinzo's gift and the magic-tea book with the Winter's Breath formula. A "Post the night's checks"
  button sends the ceremony and entertainment rolls to chat as rollable checks.

## 2026-08-16 02:04

### Changed
- Fall Downtime Tracker: the "Next steps — Open the Wall of Ghosts" panel now carries the book's
  player-facing ritual description (Consecrate ritual + Sangpotshi theory + Zoudou's notes) instead
  of the "Chapter 6" note — players are no longer told about chapter structure. The ritual's timing
  is now stated as a crescent or new moon (the second half of each month), and the GM's copy is
  flagged as read-aloud text with the 120 XP award kept as a GM-only footnote.

## 2026-08-16 01:47

### Added
- Fall Downtime Tracker: once the GM reaches 10 Research Points and marks the research complete
  (after explaining the milestone to the players), the "Researching the Curse" panel is replaced by
  a "Next steps — Open the Wall of Ghosts" panel — the ritual can now be attempted at their leisure,
  award 120 XP, and Chapter 6 can begin during any remaining week of fall (expect Chapters 6–7 to
  take one to two weeks, with no downtime during those weeks). The same swap appears on the player
  board.
- Fall Downtime Tracker: when Yami is adopted, the bonded PC's card (GM and player views, including
  the Week 10 feast cards) now shows a prominent reminder banner with a button that rolls the DC 11
  flat check and, on a success, the d8 on Yami's Gifts table, naming the gift in chat.

## 2026-08-16 01:22

### Added
- Season of Ghosts: the **No Breath to Cry** winter console — a single GM tool for all of Act 3
  (Chapters 8–10). The landing tab is the winter clock, which reads and writes the Fall Downtime
  Tracker's Hope / Food / Security pools live and tracks the population (225 at the start of
  winter) alongside the weekly attrition, the Unexpected Troubles table, and the depleted-track
  costs. Chapter 8 carries the three fights of Red Smoke, Gold Eyes, the Mindscape Shift research,
  and Heh Shan-Bao's mindscape (the chase, the reveal, End of the Dream). Chapter 9 carries the
  seventy-two-day timeline, the transmigrate research with the kiln / feathers / slats components,
  and the seance and Interview-with-a-Spider set pieces. Chapter 10 carries the Terror engine and
  the whole Karahai fortress. The Two Weavers rework seeds in Chapter 9 (the woman in crimson
  silks, Ren Mei Li's "owed a quarrel") are carried and flagged as rework-only, not printed-book
  content.

## 2026-08-15 23:07

### Fixed
- Downtime Planner: the "house rule" badge on a Dedicated Study card showed even while the GM
  had that rule switched off. It now only appears while the rule is actually in play — the rest
  of the house-rule surface (the top-bar chips, the Add-bar activity, and the Craft 75% field)
  already hid itself from players the moment a rule was unchecked.

## 2026-08-15 22:55

### Fixed
- Downtime Planner: the world-clock fallback for a period's creation stamp read Foundry's
  bare elapsed-time clock ("N days, N hours"), but with the PF2e system installed the world
  clock is the system's own themed calendar. The fallback now reads `game.pf2e.worldClock`
  — month, day, and year from the GM's calendar theme (e.g. "Moonday, 15 of Abadius, 4722
  AR") — instead of the elapsed-seconds string.

### Added
- Downtime Planner: the creation stamp now also reads **Calendaria** (the v14 calendar
  module) when it's installed. The source order is SimpleCalendar → Calendaria → the PF2e
  world clock → Foundry's bare elapsed clock, so the GM's real calendar wins wherever one
  exists, and a world with none still shows a dash rather than a made-up date.

## 2026-08-15 22:17

### Changed
- Downtime Planner: the in-game half of a period's creation stamp now falls back to Foundry's
  native world clock when SimpleCalendar isn't installed, rather than showing a dash. A world
  with SimpleCalendar still gets the calendar date; without it the stamp reads
  `game.time.worldTime` rendered as "N days, N hours", and a world with neither shows a dash
  rather than a made-up date

## 2026-08-15 21:52

### Added
- Downtime Planner: the GM can now manage periods. A "Periods" button in the calendar bar opens
  a ledger of every period in order, each with its days, its row count, and its creation stamp;
  the GM can jump straight to any of them, add the next one explicitly, and remove the ones that
  got there by accident (navigating forward once too often leaves empty periods sitting between
  the real ones). Removing the current period jumps the view to the highest remaining one, and
  removing the last one re-creates a fresh period 1 rather than leaving the planner with none. An
  empty period deletes on the spot; one full of plans asks for confirmation first, and the remove
  is a GM-only op refused from a player relay
- Downtime Planner: every period now records when it was created, in both the real world and the
  game's own calendar — the in-game date is read from SimpleCalendar where that module is
  installed, and left out of worlds without one. The stamp shows in the top bar for the GM and
  the players alike, and is stamped onto the posted chat card for the historical record. Periods
  opened before this feature carry neither and show a plain dash rather than a made-up date

## 2026-08-15 21:35

### Fixed
- Downtime Planner: the request button disappeared once the next period already existed — a
  player couldn't ask for a new period after the GM had opened one and looked back. The button
  is now always visible to a party member, and a request always names the next period that
  doesn't exist yet (latest existing period + 1), so it never targets an already-open period

## 2026-08-15 21:26

### Added
- Downtime Planner: players can now ask the GM for the next downtime period. A "Request a
  new period" button sits in the top bar for each player; it relays to the GM's client (the
  sender is named from the hook, not the payload), and the GM gets a banner listing who's
  asked with a one-click "Open period N", plus a chat notice the moment a request lands.
  Requests live in the world setting until the GM opens the period, and a player can withdraw
  theirs. The button is always available to a party member

## Unreleased

### Fixed
- Downtime Planner: the day count didn't follow the formula. Craft's setup is two days without
  the item's formula and one with it, so dropping an item can move the floor under the days —
  they now move with it while they're still sitting on that floor, and never sit below it. Days
  you set deliberately are left alone
- Fall Downtime Tracker: the Craft second activity wouldn't accept a dragged item — the
  planner had it and this didn't. It does now, with the same chip, the same rarity and formula
  reading, and the formula setting the setup days
- Fall Downtime Tracker: the player board's week table stacked the avatar on top of each name.
  The `td` shared the `.who` class with the PC card's header, which is a column flexbox; the
  table cell has its own class now rather than relying on an override winning
- Downtime Planner: Craft was running on the pre-remaster rules. It is not a flat four days —
  it's **two days of setup before the check, or one with the item's formula**. The per-day
  reduction after that was also priced off the item's level; it goes off the **crafter's** level
  and Crafting rank, a level higher on a critical success. Craft now also carries the
  requirements it's easiest to plan past: an item above your own level, the master and legendary
  ranks that level 9 and 17 items need, being trained at all, and anything uncommon or rare
  needing access before you can make one
- Downtime Planner and Fall Downtime Tracker: dropdowns opened black-on-black in worlds using
  Foundry's dark theme. The control inherited the page's `color-scheme`, so the native popup
  painted itself dark while the options stayed dark-on-dark. Both boards now pin the scheme to
  their own palette and paint the options explicitly
- Downtime Planner: a Craft row on a character untrained in Crafting offered Acrobatics, because
  the field filtered to trained skills and fell through to the first one. It always offers
  Crafting now, and says if you aren't trained in it
- Fall Downtime Tracker: the second activity's number inputs were unstyled, the CSS only having
  covered text inputs and selects

### Added
- Fall Downtime Tracker: the player board is no longer read-only. Each player gets a card per
  character they own — this week's preparation activity, the skill for it, a roll button, and
  the second activity slot — while characters they don't own stay a read-only row
- Fall Downtime Tracker: a player's roll uses their character's own statistic where the system
  offers one and records the degree as a **proposal**. The GM's card shows what was rolled and
  highlights that degree; clicking it is still what moves Hope, Food, or Security. Recording a
  result locks the player's controls for the week
- Fall Downtime Tracker: players can't write world settings, so their changes relay to the GM's
  client over `game.socket`, which re-checks ownership rather than trusting the sender. The
  relayed op set is deliberately narrow — choose, roll, propose — and none of it touches a
  pool, a milestone, or another character
- Fall Downtime Tracker: the second activity is doable rather than just named, on both boards.
  **Research the Curse** picks a source and one of its two skills and rolls it, with exhausted
  sources disabled and the insights remaining called out; the roll proposes, and the GM gets a
  **Bank it** button that feeds it through the same Research Point tally, caps and revelation
  text included. **Earn Income** takes a skill, task level, and days, priced off the real Income
  Earned table by proficiency rank and opening on the character's best-paying skill at their own
  level. **Craft** takes an item, level, and Price, with the DC and materials owed. Retraining
  and Other take a line of text
- Preview stub: `__player` on a fixture boots the preview as a player who owns one actor, with
  a GM left active, so a player-facing board can be exercised and screenshotted
- Preview stub: sample physical items with coin-purse Prices, levels, and rarities that
  `fromUuid` resolves, `TextEditor.getDragEventData` on both its v11 and v13 homes, and
  crafting formulas on the sample party — enough to exercise a drag-and-drop path for real
### Fixed
- Fall Downtime Tracker: the player board went dark and unreadable in some worlds. Two causes —
  the board blanked its own background and leaned on `.window-content`, so wherever the host
  theme won that rule there was nothing underneath the panels; and the week's table inherited
  the PF2e system's own table styling, a tinted header and row striping picked for a dark
  theme. The board now paints its own background, and the table sets its colours explicitly
  under the window id
- Fall Downtime Tracker: the week table's Who column stacked the avatar on top of the name,
  having picked up the card header's column flexbox from the shared `.who` class

### Added
- Downtime Planner — a new `pf2e-downtime` collection, and the first macro here that isn't
  tied to an adventure. The party's downtime on one board: thirteen activities, days budgeted
  against days available, and a card per character
- Downtime Planner: Earn Income costed out of the real Income Earned table, by task level and
  proficiency rank, showing what each degree pays per day and in total — with a critical
  success paying at one task level higher, as the book has it
- Downtime Planner: drag an item onto a Craft card — from a compendium, the items sidebar, or a
  character sheet — and its name, level, and Price fill themselves in, with a coin-purse Price
  flattened to gp so 15 gp 5 sp arrives as 15.5. Dropping on the panel instead starts a new
  Craft row. The chip that appears carries the two things that change the answer: the item's
  rarity, and whether that character knows its formula, read off their own formula book. Both
  feed the rules directly: the formula is what halves the setup days, and rarity is what decides
  whether you need access. A non-physical item is refused rather than crafted against a Price it
  doesn't have
- Downtime Planner: rolls the character's own statistic and records the degree where the
  system offers one, falling back to a rollable `@Check` in chat where it doesn't
- Downtime Planner: the party is **the party actor**, not a directory scan. Eidolons,
  companions, and the utility actors that collect in a long-running world are all
  player-owned, so ownership alone doesn't make something a party member; the directory
  fallbacks only run in a world with no party actor at all
- Downtime Planner: the earnings table sets its own backgrounds and colours under the window
  id, because the PF2e system styles tables inside application windows and its tinted header
  and row striping otherwise show through as a muddy, low-contrast band
- Preview stub: two player-owned actors outside the party — a summoner's eidolon and a
  utility macro actor — so a macro that scans the directory instead of reading the party
  shows that mistake in the preview
- Downtime Planner: written to be handed to the players. Players edit only the characters they
  own and the calendar stays the GM's, enforced on the GM's side rather than trusted from the
  sender. Since players can't write world settings, their edits relay over `game.socket` to
  the GM's client, which runs the same reducer the GM's own clicks do
- Downtime Planner: **rules as written by default.** Three optional house rules ship switched
  off behind GM-only toggles — with all three off the planner computes nothing the Player Core
  doesn't. A rule tags an activity, a field, or a piece of derived maths, so switching one off
  un-applies it rather than leaving stale numbers behind: a Craft row that opted into 75%
  reverts to 50% + 50%, and a plan still holding Dedicated Study days says so instead of being
  quietly costed. Players see which rules are live but can't change them, on both sides of the
  socket
- Downtime Planner: the optional **Dedicated Study** house rule — 2 / 4 / 8 weeks to expert,
  master, legendary — with the level minimums enforced, the teacher required before days can
  be committed, one Lore holding the rank at a time, and no benefit lent to Earn Income.
  Progress is derived from the days actually booked across every period, so editing a row
  walks the study back by exactly that much
- Downtime Planner: because Dedicated Study and Earn Income compete for the same days, the
  board prices the weeks in gold forgone at that character's best rate — the house rule's
  actual cost, made visible instead of implied
- Downtime Planner: the optional **75% crafting** house rule, recalculating the balance owed
  while leaving the 50% due up front alone
- Preview stub: `game.socket` (looped back, so a relayed write round-trips with one browser
  open), `game.users.get` / `activeGM`, `foundry.utils.randomID`, actor `itemTypes.lore`,
  `system.abilities`, `testUserPermission`, and proficiency ranks on the sample party's skills
- Menace Under Otari — a console for the Pathfinder Beginner Box adventure: all nineteen
  rooms across both floors, each with its read-aloud text, checks, and the rule the room is
  there to teach
- Menace Under Otari: the XP ledger. Twenty ticked awards worth 1,344 XP, with the three
  conditional rows greyed until the choice that pays them goes the right way, and the
  1,000-XP level-up called out with the module's own Leveling Up handout
- Menace Under Otari: the four choices that reach forward — the barricade the undead did or
  didn't hear, the puzzle that opens Abadar's vault, the lever that turns the spear trap on
  the kobolds, and the two different ways to put the warren on alert (derived from both of
  its causes, so undoing one doesn't undo the other)
- Menace Under Otari: drives the official Beginner Box module rather than duplicating it —
  journal pages, creature and loot actors, playlists as play/stop buttons, scene activation,
  and the module's own four area macros, all by ids read out of its adventure pack
- Menace Under Otari: eight optional Sequencer cues with JB2A keys verified against the
  installed database, each pairing its animation with the adventure's own sound
- Abadar's Coin Puzzle — Area 9's logic puzzle as a playable board, and the first macro here
  meant for the players. Client-scoped state, so it needs no GM and writes nothing to the
  world; the fake is random and hidden until the round ends, so the GM can play it blind
- Coin puzzle: a deduction panel that says how many coins still fit the statue's answers and
  dims the ones ruled out, without naming the fake, and calls out when the remaining
  judgements can no longer tell the survivors apart. Uneven hands are flagged before a
  judgement is wasted on them
- Coin puzzle: expands to 3–27 coins with the matching number of judgements, and to an
  unknown-direction mode — the classic twelve-coin problem
- Menace Under Otari: the Area 9 card opens the coin puzzle board
- Preview stub: `game.macros` and `game.scenes`, Beginner Box journal/playlist/macro/scene
  documents by their real ids, and explicit sound ids on stub playlists
- `tools/sequencer-keys/` — lists the exact keys a JB2A or PSFX install has, so an effect
  cue can be written against a key that exists. A stale key doesn't error, it silently
  plays nothing, and the preview harness can't catch it either. All 34 keys across the
  Nova Rush and Menace Under Otari consoles verified with it
- Mark of the Mantis — a console for the PF2e one-shot, running the whole Infiltration
  subsystem: both legwork phases with their six preparation activities, the five obstacles
  with per-turn tracking, the four complications, Red Mantis Assassination, and all sixteen
  manor areas plus the cellar
- Mark of the Mantis: Infiltration, Awareness, and Edge Points are derived from the degrees
  ticked rather than accumulated, so every Awareness Point names its own cause and unticking
  a result rewinds the board exactly — including Cornered's 4-point cap, the distraction's
  negative point, and the +1 to every obstacle DC at 8 Awareness
- Mark of the Mantis: every check names the PC best suited to it, read live from the PF2e
  actors in the world rather than from a copy of the pregens' sheets
- Mark of the Mantis: the adventure's replay options as a switchboard — the villain, both
  guardians, the traps and their locations, and the route to the cellar — with the legwork
  facts, area cards, and creature buttons all following the switch
- Preview stub: sample actors now carry PF2e-shaped `skills`, `perception`, and `saves`, so
  macros that ask the party who should take a check can be exercised
- Battle for Nova Rush — a console for the free Starfinder 2e adventure, with the escape
  check's modifiers calculated and a per-round battle damage roller for the bridge fight
- Nova Rush: the escape can be run as a Cinematic Starship Scene — six roles, a Victory
  Point goal, and a hull clock — alongside the printed single-check version
- Nova Rush: optional Sequencer effect cues — JB2A animation plus PSFX sound, every key
  verified against the real databases, with a tester and graceful fallbacks
- Campaign Status Tracker — a checklist across all thirteen chapters, with a Threads view
  that flags a prerequisite the moment the table reaches the chapter that needs it, a loot
  ledger of every named treasure, per-chapter scene and cue lists, and the Season of Ghosts
  module's own macro directory and playlists mapped chapter by chapter
- In the Ruins of Wisdom — Chapter 7's Tan Sugi monastery: statue purification with ordered
  events, sixteen areas, and an aftermath ledger feeding the Fall Downtime Tracker
- Repository laid out for more than one collection — macros live under
  `macros/<collection>/`, with generated screenshots in `screenshots/`
- `tools/preview/` — renders a macro against a stubbed Foundry API and captures the
  README screenshots from the code itself
- MIT licence for the code
- Fall Downtime Tracker — twelve-week preparation subsystem, town events, curse research,
  player board, chat and journal summaries
- First Long Night Console — run of show, grand show, three contests, eight booths,
  twelve PC games with medal tracking, GM kit
- Enlightened Path Console — ritual, vision beats, three shrine days, enlightenment tracking
- Campaign tracker: clicking a party member opens their character sheet, and the party panel
  shows the titles and keepsakes each PC won at the First Long Night
- Campaign tracker: the four consoles in this collection are listed against the chapters
  they're for, and Chapter 3 carries the hinterlands wandering-monster procedure
- Campaign tracker: a legend under the chapter list explaining the spider icon and the columns
- Campaign tracker: journal links. 120 of 128 checklist items and 40 of 42 treasure rows open
  the page of the Season of Ghosts module's journal that covers them, mapped from the module's
  own pack; the eight without a link are Two Weavers beats that aren't in the book. Items the
  table doesn't name still link if their label carries an area code. Entries resolve by id,
  then by name, then through the compendiums, and the links hide themselves entirely when the
  adventure isn't in the world
- `tools/module-check/` — re-checks the tracker's journal tables against an installed copy of
  the module, so a module update that moves an id is caught rather than discovered at the table

- The other four consoles carry the same reading system as the campaign tracker — panel titles
  over a rule in their tone, filled bars on the blocks inside them, and a colour and icon per
  tab — plus journal links into the module and clickable PCs
- Journal links in every Season of Ghosts console: the Ruins of Wisdom's sixteen areas and the
  Enlightened Path's encounters resolve from their own area codes, the Fall Downtime Tracker
  links each week's event and each preparation activity, and the First Long Night reaches both
  the module's festival entry and the chapter's week 3 page
- `tools/module-check/` covers all five macros, not just the tracker

- Campaign tracker: every audio name is a play button. It starts and stops the sound in the
  module's own playlist, shows what's currently running, and repaints when playback changes
  anywhere — including from the sidebar

- Nova Rush: the Effects tab is gone — each cue is now a button beside the beat it belongs to,
  reporting its own state, with an FX lamp in the header for whether Sequencer was detected
- Macros ship with no campaign of their own: the tracker starts at Chapter 1 with nothing
  ticked, `ARCS` is empty for you to fill in, and no note names another table's PCs

### Changed
- Every macro tested on Foundry v14; the supported range is now v11–v14, in the collection
  READMEs and in each macro's own header
- Campaign tracker: only **required** items can go overdue. An unticked box in a finished
  chapter is now **skipped** — the party killed the Abacus Sisters rather than saving them,
  and nothing downstream breaks
- Campaign tracker: the `Change Season` cues say which transition they are and which two
  scenes they repaint, instead of naming a playlist that doesn't exist under that name
- Campaign tracker: seven module macros and one audio cue moved off `placed by guess` and
  `act only` onto the chapters the adventure's scene-notes blocks actually link them from
- Campaign tracker: each block inside a chapter card — decisions, treasure, procedures,
  consoles, module macros, audio, cues — is now a tinted well headed by a filled bar in its
  own accent, rather than a dashed rule and a small grey caption. The chapter's own checklist
  gained a head too, which is where its count moved to
- Campaign tracker: the tab strip carries the same colours — an act tab wears its season, and
  the four views are plum with an icon each — and panel titles sit over a rule in their tone,
  so the two levels of heading don't compete

### Fixed
- Scoped all CSS under root classes; unscoped selectors were bleeding into PF2e sheets
- Moved persistence from journal flags to world settings to stop update notifications
- Button box model and heading colour corrected for Foundry v13
