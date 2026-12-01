# Changelog

Newest first. Every push adds a line (see CLAUDE.md).

- **1.3.4** (lore 1.1): All story text moved out of `index.html` into `lore.js` (`LORE.world`): place names and signs, shopkeepers, townsfolk titles, boss names and death lines, casting words, spell words of power, Frostbite, and welcome/travel/revive messages. No change in what players see.
- **1.3.3**: Walking looks natural: leg swing now follows distance covered, so slow walkers step slowly instead of shuffling in place. Townsfolk walk to a chosen spot along a path without stopping between tiles, then pause. (Gameplay: moveTick/startStep stride timing, NPC wander logic.)
- **1.3.2**: Graphics fixes: embers rise from the actual flame of hearths, the forge and the Hearth-Flame (they followed the tile, not the fire); the mage's cauldron gives off green bubbles and lost its wavy steam lines; people and monsters now cast a body-shaped shadow from their feet instead of a floating blob.
- **1.3.1**: Graphics fixes: town palisade corners now meet at the corner post instead of overshooting; object shadows match their shape (round barrels and hay, statue, board, stalls, cairns, benches) and furniture indoors no longer casts sun shadows; embers from indoor fires no longer rise through roofs (only shown when you're inside that building).
- **1.3.0**: NPC ambient chatter from `LORE.chatter` (banker and shopkeepers as merchants, Sigrun as tavern, Ellen as kindler). New wandering townsfolk: four Ember Warden guards at the gates, farmers at Holt Farm and the market, and children around the square; tap them to talk. Long speech now wraps onto several lines and stays up longer. (Gameplay: NPC logic, speech bubbles.)
- **1.2.1**: Furniture that belongs against a wall (bookcases, potion and cloth shelves, beds, hearths, the bank vault, forge, weapon racks, looms, chests) now turns to face the room and sits flush against the nearest back wall. Moved three pieces that had no wall to stand against.
- **1.2.0**: Lore props in Brightvale: the Sun-Bearer statue (her Ember burns after dark) and the Hearth-Flame in the square, realm banners on all four town gates and the bank, ten Sun-Cairns along the roads, and a town notice board with the lore.js posters. Tap the statue, Hearth-Flame, a cairn or the board to read it.
- **1.1.0**: Version number added to the game (title screen and Menu). `lore.js` loaded into the game. Lore v1.0 (`LORE.md`, `lore.js`). Agent rules in `CLAUDE.md`.
- **1.0.0**: Veslandia v1 and everything up to the furnished town of Brightvale.
