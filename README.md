# Scoundrel

**A card-based dungeon crawl with three ways to face the dark.**

Explore a dungeon on your own, or challenge the Warden in two local demo modes. Choose your cards before their values are revealed, then watch the battle unfold with animated artwork and synthesized sound.

## Play

Play online at [Scoundrel on GitHub Pages](https://bryantheburrows.github.io/Scoundrel-game/).

Run `npm install` and `npm run dev`, then open the address Vite prints. The game is built with Vite; `npm run build` writes a static site to `dist/` that any static host can serve. All three modes run locally; Dungeon Duel and Cursed Rooms are demos against a fictional opponent, not online multiplayer.

Use the mode selector to switch between games. Illustrated cards show their suit and category while keeping their values hidden until the encounter. Solo adventures and demo matches automatically resume in the current browser when local storage is available. New players can choose a guided first fight, which can also be started from **Settings** when a monster is available.

In **Settings**, save or restore a separate solo checkpoint; adjust volume, sound effects, optional ambient music, and spoken boasts; reduce motion or graphics effects; and enable larger text, higher contrast, and colorblind-friendly suit borders. Challenging difficulty starts new solo adventures with 15 health instead of 20. Spanish navigation and core guidance are available as a partial translation; detailed game text remains in English.

Gamepad controls can be enabled in Settings. On a standard controller, use the D-pad or left stick to move focus, A to activate, and B to close a dialog. Left and right adjust focused sliders and menus. Gamepad support depends on browser and controller compatibility.

**Progress** shows achievements, earned titles, and the ten best completed solo scores on this device. These are local records, not an online leaderboard. Optional usage counts are disabled by default, stored only on this device, never sent, and can be cleared in Progress. Clearing browser storage removes saves, settings, and progress. Spoken boasts depend on browser speech support. Google Fonts requires an internet connection; fallback fonts are provided.

**Replay** lets you step through recorded solo game actions without changing the current adventure. You can export replay data, import it on another device, or share a text highlight. Recordings begin when the feature first sees an adventure, store up to 500 actions, and include the shuffled deck, so exported data reveals hidden cards. The most recent completed replay is retained locally. Demo matches are not recorded.

When served over HTTPS or localhost, Scoundrel can be installed from a compatible browser's install menu. Visit once online to cache the game for offline use. Opening the HTML file directly still works, but installation and service-worker caching are unavailable on `file:` URLs.

## Game Modes

### Solo Adventure

Start with 20 health (15 on challenging difficulty) and clear the dungeon. Each newly dealt room has four cards, including a weapon, a monster, and a potion; when cards run out, cards can be copied into new rooms.

- Select a monster and a weapon to reveal their values in battle. The higher value wins; a draw causes no damage. A stronger monster deals the difference in damage.
- Use one potion per room to restore health, up to 20. Choose an equipped weapon or a weapon in the room; fight barehanded when none is available.
- After a fight, select **Next adventure** to deal a fresh room while returning unplayed cards to the deck. You can also complete three encounters and carry a remaining card forward.
- You can avoid a room at its start, but not two rooms in succession. Once the deck is empty, finish the remaining cards in the final room.
- Clear the dungeon to win with your remaining health as your score. If your health reaches zero, your score is the negative sum of the remaining monsters' values.

### Dungeon Duel

Choose the weapon or monster side and face the Warden. Each side picks one hidden card; the higher total wins the round. Potion and Fury each add 2 once per match. Ties award no points, and the first side to win three rounds wins the match.

### Cursed Rooms

The monster sets a hidden card and curse. The explorer can fight, earning 3 points for a victory, 1 for a draw, or 0 for a defeat; retreat earns 1 point without a fight. After the first room, the sides swap. The higher explorer score after two rooms wins.

| Curse | Effect |
| --- | --- |
| Wither | Subtracts 2 from the weapon total. |
| Dread | Adds 1 to the monster total. |
| Thorns | Reduces an explorer's victory to 2 points. |

## Publish On GitHub Pages

The repository root is no longer the site: publish the `dist/` folder that `npm run build` creates, for example with a GitHub Actions Pages workflow. The build uses root-relative paths, so serve it from a domain root or set Vite's `base` to the repository path.

Exclude `node_modules`, `dist`, `.DS_Store`, and `.scoundrel-matches.json` (which can contain private match credentials) from anything you upload manually. These are excluded by `.gitignore` when using Git.

## Publish On Vercel

Import the repository in Vercel and keep the defaults: `vercel.json` selects the Vite preset, runs `npm run build` and serves `dist/`, with the service worker and manifest uncached so updates reach players.

## Development

Use Node 22 or newer.

```sh
npm install
npm run dev      # Vite dev server with hot reload
npm test         # builds, then runs the tests
npm run build    # static site in dist/
npm start        # serves dist/ plus the development match API
```

`index.html` loads `src/main.js`, which imports the game scripts in order; static files (card art, icons, manifest, service worker) live in `public/`. The local server defaults to `http://localhost:3000`; set `PORT` to use another port.

The game logic is in `src/game.js`, the demo match rules are in `src/multiplayer.js` and `src/demo-opponent.js`, and the browser interface is in `src/app.js` and `src/online.js`. Settings and local progress live in `src/experience.js` and `src/progress.js`; `src/replay.js` validates and replays inputs, `src/controller.js` handles gamepads, `src/locale.js` contains the partial Spanish translations, and `src/effects.jsx` is the React lighting effect. `server.js` retains a separate match API for development; the current interface does not use it for multiplayer. GitHub Actions runs the build and tests on Node 22 and 24.

## Credits

The atmospheric lighting is adapted from [Aceternity UI's Spotlight](https://ui.aceternity.com/components/spotlight) and bundled with React. The authorized card artwork in the `assets` directory is included for this demo.

No project-wide license is specified in this repository.