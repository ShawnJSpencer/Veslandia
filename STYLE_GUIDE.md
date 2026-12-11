# Veslandia: Visual Style Guide

**Style guide v1.0** · written by the graphics Advisor with Shawn, December 2026 · based on game v1.9.0
Companion to LORE.md (the story) and ROADMAP.md (the plan). This guide covers how Veslandia *looks*.

> **This is a guide, not a rulebook.** Shawn likes outside-the-box ideas. Break any line here when you have a better idea; just say in your proposal which line you're breaking and why, and show it.

---

## 1. The north star

**A lived-in Norse settlement that happens to be a game.** People live, work, trade, eat, build and survive here, and you can tell from what they leave lying around.

- **Calm, not busy.** The calmer of the two ChatGPT concept mockups is the target; the busier one is too much. Leave empty ground between things. One good cluster beats three crowded ones.
- **The world is the star, not the interface.** The ornate gold-and-parchment UI stays, but it frames the world; it doesn't compete with it.
- **Warm and earthy.** Sunlit wood, soil, wool, stone and smoke. Bright colour is something people *made* (dyed cloth, painted shields, banners), not the ground itself.
- **Magic is rare, so it matters.** Most of the world is ordinary. When something glows, it should mean something.
- **Everything is drawn in code.** No painted image files. That's what gives us moving sun shadows, real night lighting, free recolours and fast loading on the iPad. Keep it that way.

---

## 2. Palette (warm and earthy)

Starting values, not law. Shift toward warmer and a little less saturated than v1.9.0, especially the grass.

| Family | Colours (hex) | Notes |
|---|---|---|
| **Grass** | `#5b8638` today → aim warmer `#6a8a3c`, shadows `#4a6a2a`, dry `#8a8a4a` | Vary in big soft patches, not speckle |
| **Soil and mud** | `#6b4a2c` `#7c6242` `#4e463c` | Paths, gardens, worn edges, cobble joints |
| **Stone** | `#8f8778` `#9a9080` `#7c7466` `#a39a88` | Warm grey-browns, never blue-grey |
| **Timber** | new `#a07a4e` · weathered `#6b4a2c` · old/tarred `#3a2a1e` | Age shows in the wood |
| **Roofs** | turf `#5a7a36` · thatch `#c8a060` · shingle `#6b4a32` · slate `#4a5466` | |
| **Plaster and paint** | lime white `#ece4d0` · falu red `#8e2a22` · tar black `#2a2018` | Never pure white |
| **Dyed cloth** | madder red `#a8302a` · woad blue `#2f5597` · weld yellow `#d8b040` · walnut `#5a3a20` · undyed wool `#e4dccb` · lichen green `#6a7a3a` | Where saturated colour lives |
| **Metal** | iron `#3a3a40` · steel `#aab4c0` · bronze `#b8862a` · gold `#e9b949` | |
| **Hearth light** | flame `#ffc95a` · ember `#ff8a30` · lantern `#ffbe6e` | The everyday light |

**Light means something** (keep these distinct):
- **Gold and amber:** home, hearth, Vesla, the Sunsworn, safety.
- **Violet:** learned magic (the mage, galdr, enchantment).
- **Pale ice-blue on black:** the Hollow King and his works only (draugr, the Rime Gate, frost wraiths). Never decorative, never friendly.
- **Black ring:** the Unlit, only as vandalism.

---

## 3. Light and time of day

- The sun is Vesla carrying the Ember across the sky (LORE.md). **Shadows move** with it, and every new object should cast a sun shadow (`shFurn`, `shPoly`, `shBox`).
- **Night is when the world glows:** hearths, lanterns, lit windows, ljóri, the Hearth-Flame. Anything that burns or shines at night goes into the light pass (`m.lights` or the per-frame `ljL` list) so it lights its surroundings, not just itself.
- Sparks and embers are small lights too; they should make nearby surfaces flicker.
- Indoors is lit by fire and candles, never by daylight through walls.

---

## 4. Ground

- **Paths show use.** Cobbles are hand-laid field stones in packed mud, with moss in the joints, a few missing stones, mud and puddles where people stand. Where a path meets grass, the grass is worn back.
- **Variety in big gentle patches**, not noise. Ground should read as calm from a distance.
- **Wealthier places are paved; poorer places are dirt.** Brightvale's square is cobbled; a farm yard is mud and straw.

---

## 5. Buildings

**Every building has its own outline.** From across the square you should be able to tell the bank from the smithy from the hall by shape alone.

**A building should say:**
1. **What it's for:** a smithy has a forge glow and a woodshed; a hall is long and low; a mage has a tower.
2. **Who owns it and how wealthy they are** (see the wealth ladder in section 10).
3. **How old it is:** moss, sag, dark timber and runestones for old; pale wood and straight lines for new.

**The toolbox in the code** (from proposal #36 onward; options on `bld()`):

| Option | Changes |
|---|---|
| `pitch` | roof steepness |
| `oh`, `drop` | deep overhang; eaves hanging below the wall top (heavy longhouse roof) |
| `hip` | hipped ends instead of gables |
| `tower` | round stone tower with a cone roof |
| `leans` | lean-to sheds (woodsheds, work sheds) |
| `porch` | gabled porch over a door, hanging sign, lantern |
| `lj` | ljóri (roof opening over the fire), six varieties |
| `chimney`, `dragons` | stone chimney; carved dragon heads on the gables |
| wall style, roof material | log, falu red, white plaster, tar; turf, thatch, shingle, slate |

**Norse first.** Longhouses, turf and shingle roofs, carved gables, ljóri over the hearth, shutters instead of glass on poorer houses, stone foundations. A few later-medieval touches (half-timbering, chimneys) are fine where the story says the town is richer or newer, but they're the exception.

**When in doubt, give it a story.** A cracked roof that was patched, a lean-to added later, a porch carved by a proud owner.

---

## 6. Props: tell the story of the work

Props come in **story kits** that show what happens there. Pick a few, not all.

| Place | Kit ideas |
|---|---|
| Smithy | woodshed, charcoal heap, quench barrel, anvil stump, scrap pile, forge glow |
| Farm | hay, carts, fences, gardens, drying racks, chickens, cows, sheep |
| Hall / tavern | kegs, benches outside, a fire pit, a dog asleep by the door |
| Market | different stalls per trader: produce, bread and cheese, pottery and cloth, furs |
| Bank | strongbox, ledger, a guard, iron-banded doors |
| Mage | crystals, herbs drying, a glowing window, a tower |
| Shrine | candles, offerings (coins, flowers, a carved wolf), a Sun-Cairn |
| Coast (future) | fish racks, nets, boats pulled up, rope, gulls |

**Density:** roughly one prop cluster per building side, and open space between. If a screenshot looks like the busier mockup, take something out.

---

## 7. Greenery

Plant the feet of walls and fences (shrubs, ferns, foxglove, yarrow, harebell). Trees frame the town rather than fill it. Gardens grow in rows inside fences. Keep ground plants low so they never hide people or props.

---

## 8. Characters and creatures

- **Pixel "style C"**: about 64 px tall, hand-shaded with a 6-step ramp per material, thin dark-brown outlines, light from the upper left.
- **Palette swap, not redraw:** every part (skin, hair, cloth, metal) recolours at draw time. New *shapes* need drawing once; new *colours* are free.
- 8 directions (front and back three-quarter, mirrored), a real 8-frame walk cycle, weapon swings.
- **Clothing tells the town:** undyed wool and leather for farm folk, dyed cloth and brooches for merchants, mail and the Warden blue and gold for guards, white and gold for the Sunsworn.
- **Every monster comes from the Hollow King's dreams** (LORE.md). Frost, bone and pale blue light mark his creatures; ordinary animals (wolves, bears, boars) look natural.

---

## 9. Signs, banners and writing

- **All story text lives in `lore.js`**, never in `index.html` (CLAUDE.md).
- Shop signs can be **pictures** (UO-style), carved with runes and/or English per the rune setting. Signs hang from porches and brackets where they can.
- Banners follow LORE.md section 9 (realm on gates and the bank, Sunsworn by the Hearth-Flame, Wardens at guard posts).
- Sacred or ancient things use Long Staves (Elder Futhark); everyday things use Dawn-staves.

---

## 10. Every town is its own place

Shawn's direction: **future towns should feel, look and act like distinct locations, each with its own purpose, modernity and wealth.**

### Give every new town a "town card" before building it

| Field | Question | Brightvale (example) |
|---|---|---|
| **Purpose** | Why does this town exist? | One of the Seven Hearths; market town and crossroads |
| **Wealth** | Poor, modest, comfortable, rich? | Comfortable |
| **Modernity** | Old ways or newest building? | Mixed: old longhouse hall, newer half-timbered bank |
| **Climate and terrain** | Where is it? | Temperate river valley |
| **Faith and mood** | How do people feel? | Hopeful, busy, a little superstitious |
| **Signature** | One thing seen nowhere else | The Sun-Bearer statue and Hearth-Flame |
| **Sounds and life** | What do you hear, who's around? | Chickens, the smithy, market chatter |

### Wealth ladder (how to show it)

| | Poor | Modest | Comfortable | Rich |
|---|---|---|---|---|
| Roofs | turf, patched thatch | thatch, turf | shingle | slate, carved gables, towers |
| Walls | wattle, rough log | log | falu red, plaster | stone foundations, painted, carved |
| Windows | shutters only | shutters | some glass | glass, lit at night |
| Ground | mud and straw | dirt paths | cobbled square | paved streets |
| Fences | wattle | split rail | split rail and stone | stone walls, gates |
| Signs | none or chalk | painted board | carved and hung | gilded, bannered |

### Modernity (how to show age)
- **Old ways:** longhouses, turf, runestones, dark tarred timber, moss, ljóri instead of chimneys.
- **Newer:** pale fresh timber, straight lines, chimneys, half-timbering, glazed windows, painted signs.

### Region seeds (from LORE.md; names and stories are the lore side's call)

| Region | Look | Feel |
|---|---|---|
| **The frozen north, near the Rime Gate** | snow, stone, palisades, fur, smoke, ice-blue danger at the edges | poor, grim, a Warden fort; old ways |
| **The coast of the Sundering Sea** | fish racks, nets, longships pulled up, tar-black boathouses, gulls, dunes | trade-rich, salty, newest ideas arrive here first |
| **Himmelfjall's foothills** | stone houses, terraces, waterfalls, mines, a pilgrim shrine on the climb | sacred and hard-working, pilgrims |
| **A forest settlement** | mossy roofs, carved posts, mushrooms, wooden shrines, deep shade | quiet, old, hunters and woodcarvers |
| **A Sunsworn temple town** | ordered streets, white and gold, braziers, a great Hearth-Flame | wealthy, devout, watchful (Unlit graffiti?) |
| **The lost town of the Grey Winter (AD 340)** | ruins, frost, a dead Hearth-Flame, the black ring | a dungeon or ruin, not a town |

**Make towns *act* different too:** different critters, market goods, NPC routines and chatter (lore.js), weather, ambient sound, and what's lit at night.

---

## 11. Interface

Keep the ornate gold-and-parchment frame, numbered ability slots and portrait panel. Over time: Norse knotwork in the corners, carved-wood and aged-bronze textures, consistent typography, better icons, a little less ornament. The world is the star.

---

## 12. Before you propose a visual change

- [ ] Does it look like it belongs in this world (Norse, warm, earthy, calm)?
- [ ] Does it say who lives here, what they do, and how well off they are?
- [ ] Is it calmer than the busy mockup? Is there still breathing room?
- [ ] Does it cast a sun shadow, and does it light up at night if it should?
- [ ] Is magic still rare, and is the colour of any glow the right one?
- [ ] Is all story text in `lore.js`?
- [ ] Did you test it in the real game, day and night, on iPad and phone sizes?
- [ ] Did you show a before/after picture?

**And if your idea breaks a line in this guide:** great, if it's better. Say so in the proposal and show it.
