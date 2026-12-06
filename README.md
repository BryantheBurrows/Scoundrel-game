# Scoundrel

**A card-based dungeon crawl with three ways to face the dark.**

Explore a dungeon on your own, or challenge the Warden in two local demo modes. Choose your cards before their values are revealed, then watch the battle unfold with animated artwork and synthesized sound.

## Play

Open [index.html](index.html) in a modern browser with JavaScript enabled. No installation, account, server, or build step is required. All three modes run locally; Dungeon Duel and Cursed Rooms are demos against a fictional opponent, not online multiplayer.

Use the mode selector to switch between games. Demo match progress is saved in the current browser when local storage is available; solo adventures start fresh on reload. Battle audio can be muted in the game. Spoken boasts depend on browser speech support, and the game remains playable without sound. Google Fonts requires an internet connection; fallback fonts are provided.

## Game Modes

### Solo Adventure

Start with 20 health and clear the dungeon. Each room includes a weapon, a monster, and a potion; when a category runs out, previously seen cards can be copied into new rooms.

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

1. Push the project files to a GitHub repository.
2. In the repository's **Settings > Pages**, choose **Deploy from a branch**.
3. Select the branch to publish and the `/ (root)` folder, then save. GitHub will provide the site URL once deployment completes.

The included effects bundle and card artwork are static files and must remain alongside the HTML, styles, and scripts.

If uploading files manually, exclude `node_modules`, `.DS_Store`, and `.scoundrel-matches.json` (which can contain private match credentials). These are excluded by `.gitignore` when using Git.

## Development

Node.js is only needed to run tests or rebuild the optional lighting effect. Use a current Node.js release (Node 18 or newer).

```sh
npm install
npm test
```

After changing `effects.jsx`, rebuild its committed browser bundle:

```sh
npm run build:effects
```

The game logic is in `game.js`, the demo match rules are in `multiplayer.js` and `demo-opponent.js`, and the browser interface is in `app.js` and `online.js`. `server.js` retains a separate match API for development; the current interface does not use it for multiplayer.

## Credits

The atmospheric lighting is adapted from [Aceternity UI's Spotlight](https://ui.aceternity.com/components/spotlight) and bundled with React. The authorized card artwork in the `assets` directory is included for this demo.

No project-wide license is specified in this repository.