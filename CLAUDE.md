# Veslandia — how work is divided

Every Claude session working on this repo must follow these rules.

## Roles
- **Builder** (exactly one session at a time): the ONLY agent allowed to edit files, commit or push.
- **Advisors** (graphics, gameplay, lore, audio, etc.): never edit files, commit or push.
  They read the code and open a GitHub Issue labeled `proposal` for every recommended change.

If your role wasn't stated at the start of the session, ask before doing anything.

## Advisor rules
- Pull/read the latest code before proposing, so proposals match the current version.
- One issue per change (don't bundle unrelated ideas).
- Search open `proposal` issues first; comment on an existing one instead of duplicating it.
- Never open a pull request or push a branch.

### Proposal format
- **Title:** `[area] short description` — e.g. `[graphics] Swaying pine trees in Nordhavn`
- **Why:** what it improves for the player
- **Files/functions touched**
- **Change:** exact code snippets or a precise spec
- **Test:** how to check it on iPad and on a computer
- **Priority:** now / soon / later
- **Style:** which part of STYLE_GUIDE.md this follows (or bends), for visual changes
- **Based on version:** the game version number you read

## Builder rules
1. Pull latest, then read all open `proposal` issues.
2. Decide the order. Merge overlapping proposals; if two conflict, pick one or blend them and say why
   in an issue comment. Ask on the issue if a proposal is unclear.
3. Implement, test, and bump the game version number (only the Builder changes the version).
4. Commit with `Closes #<issue>` for each proposal shipped, then push.
5. Comment on each issue with the version it shipped in; close rejected ones with a short reason.
6. "Later" ideas go into ROADMAP.md (Builder only).

## Lore (critical: protect it)
Story and world details live in LORE.md / the Veslandia Project docs. Proposals that add
statues, banners, posters or NPC chatter should stay consistent with it.

- **No lore is written in `index.html`.** All in-game story text (names, inscriptions, posters,
  chatter, sayings, boss lines, place descriptions) lives in `lore.js`. The game only reads it.
- `index.html` loads `lore.js`; inside the main script it is `LORE` (or `window.VESLANDIA_LORE`).
- Need new lines? Add them to `lore.js` (and to LORE.md if they change the story), never inline.
- Available data: `LORE.statues`, `LORE.banners` (with colors), `LORE.posters`, `LORE.chatter[role]`,
  `LORE.randomChatter(role)`, `LORE.sayings`, `LORE.randomSaying()`,
  `LORE.names` + `LORE.randomName(body, rnd)` (body `'f'`/`'m'`), `LORE.world.roleTitles`.
- **Runes:** new signs, plaques, sayings and spell words get an Old Norse line in `LORE.tongue.phrases`, keyed by the exact
  English (`script: 'elder'` for sacred or ancient things, `galdr: true` + `en` for spell words). See LORE.md section 16.
- **Any role can be held by anyone** (LORE.md section 15). Never tie a job to a gender in new towns.
- Items marked `hidden: true` are reserved for later story events. Don't place them in the world yet.
- Always guard for `LORE` being null so the game still runs if `lore.js` fails to load.
- Lore has its own version: `LORE_VERSION` in `lore.js` and the header of LORE.md. Bump both together
  whenever the story changes (Builder only).

## Style (how Veslandia looks)
The visual direction lives in STYLE_GUIDE.md (and the Veslandia Project docs).
- Read it before proposing or shipping any graphics, town, prop, character or UI change.
- It is a guide, not a rulebook: a proposal may break a line if the result is better. Say which line and why.
- New towns get a "town card" (purpose, wealth, modernity, climate, mood, signature feature, sounds) in the proposal.
- Glow colours carry meaning: gold = home/hearth/Vesla, violet = learned magic, ice-blue on black = the Hollow King only.
- Changes to STYLE_GUIDE.md itself go through a `[docs]` proposal like any other change (Builder edits it).
