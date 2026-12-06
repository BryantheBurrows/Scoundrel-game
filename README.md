# Scoundrel

Open `index.html` to play. Dungeon Duel and Cursed Rooms are demo matches against the fictional Warden; neither mode requires a server or another player. Choose the weapon or monster side before starting. Matches are saved in the current browser when local storage is available.

The atmospheric light uses Aceternity UI's Spotlight component. The included bundle works without a build step; to rebuild it after editing `effects.jsx`, run `npm install` and `npm run build:effects`.

Dungeon Duel is first to three round wins. Each player gets one +2 ability per match; ties award no points. In Cursed Rooms, the monster selects a curse and hidden monster; the explorer fights for 3 points, draws for 1, or retreats for 1. Wither subtracts 2 from the weapon, Dread adds 1 to the monster, and Thorns reduces a victory to 2 points. Players swap sides after the first room, and the higher total wins.

Run the tests with:

```sh
node --test *.test.js
```