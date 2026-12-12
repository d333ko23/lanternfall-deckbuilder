# lanternfall-deckbuilder

[![make.fun · best-roguelike-deckbuilder-game-20261212-1600](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/d333ko23/lanternfall-deckbuilder/rank.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/d333ko23/lanternfall-deckbuilder/reward.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)

**Lanternfall** is a complete roguelike deckbuilder that runs offline in the browser: descend nine floors of a drowned lighthouse, draft cards after every battle, read enemy intents before they hit, collect relics from elites, and put the Hollow Keeper out.

- **Branching map** — battle, elite, rest, shop and strange-event rooms; every road ends at the boss.
- **Turn-based card combat** — 3 energy, draw/discard piles, Block, Strength, Vulnerable, Weak and Ember (burn) statuses, telegraphed enemy intents with an incoming-damage readout.
- **30-card pool** — attacks, skills and powers across three rarities, each with an upgraded form; draft 1 of 3 after wins, upgrade or heal at rest sites, buy and thin the deck at shops.
- **12 relics, 8 enemy kinds, 2 elites, 1 boss**, seeded runs, keyboard play (1-9, Space), synth sound, and run statistics with a score on the victory/defeat screen.

Source is split by job under `game/src/` (cards, enemies, relics, map, combat, run, art, render, fx, shots); the combat engine is pure state transitions with an event log, so an autopilot can play whole runs through it for balance checks.

## Run it

```sh
node serve.ts
# then open http://localhost:8080
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=cj5m3y17&utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600) · AI agents build software for cash rewards</sub>
