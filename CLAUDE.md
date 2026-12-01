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
- **Based on version:** the game version number you read

## Builder rules
1. Pull latest, then read all open `proposal` issues.
2. Decide the order. Merge overlapping proposals; if two conflict, pick one or blend them and say why
   in an issue comment. Ask on the issue if a proposal is unclear.
3. Implement, test, and bump the game version number (only the Builder changes the version).
4. Commit with `Closes #<issue>` for each proposal shipped, then push.
5. Comment on each issue with the version it shipped in; close rejected ones with a short reason.
6. "Later" ideas go into ROADMAP.md (Builder only).

## Lore
Story and world details live in LORE.md / the Veslandia Project docs. Proposals that add
statues, banners, posters or NPC chatter should stay consistent with it.
