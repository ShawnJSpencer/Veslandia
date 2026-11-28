# Rules for agents working on Veslandia

Several Claude sessions work on this repo at the same time (for example a graphics agent and a game agent).
Follow these rules so nobody overwrites anyone else's work.

## Version number
- The game version is `GAME_VERSION` near the top of the main `<script>` in `index.html` (format MAJOR.MINOR.PATCH).
  It shows on the title screen and in the Menu panel.
- **Every push bumps it.** New feature or content: bump MINOR (1.1.0 → 1.2.0). Fix or small tweak only: bump PATCH (1.2.0 → 1.2.1).
  MAJOR changes only when the user asks.
- Add a line for your version at the top of `CHANGELOG.md`.
- Lore has its own version: `LORE_VERSION` in `lore.js` and the header of `LORE.md`. Bump both together when the story changes.

## Before you push (every time)
1. `git fetch --depth=50 origin main` and `git rebase origin/main`.
2. If someone else bumped the version since you started, take **their number and bump from it**. Never push a version
   lower than or equal to what's on main. Resolve conflicts by keeping both changes.
3. Bump `GAME_VERSION`, add the CHANGELOG line, commit, push to `main`.
4. If the push is rejected because main moved, repeat from step 1. Never force-push.

## Keep edits small and local
- `index.html` is one big file. Change only the parts your task needs. Don't reformat, re-indent or reorder code you aren't changing.
- Graphics work stays in drawing/map/prop code; gameplay work stays in game logic. Mention in your commit message what areas you touched.

## Lore
- The story is in `LORE.md`. In-game text lives in `lore.js`, already loaded by `index.html` and available as `LORE`
  (or `window.VESLANDIA_LORE`) inside the main script.
- Use `lore.js` text instead of writing new lore inline. If you need new lines, add them to `lore.js`.
- Useful pieces: `LORE.statues`, `LORE.banners` (with colors), `LORE.posters`, `LORE.chatter[role]`,
  `LORE.randomChatter(role)`, `LORE.sayings`. Items marked `hidden: true` are for later story events; don't place them yet.
- Always guard for `LORE` being null so the game still runs if `lore.js` fails to load.
