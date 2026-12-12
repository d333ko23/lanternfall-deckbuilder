// One descent of the lighthouse: HP, gold, deck, relics, the map, and the
// rooms that are not battles (rest, shop, strange events) plus rewards.

import { cardPrice, makeCard, rollRewardCards, starterDeck } from './cards.js';
import { generateMap } from './map.js';
import { hasRelic, relicPrice, rollRelic } from './relics.js';

export function createRun(rng, seed) {
  return {
    seed,
    hp: 78,
    maxHp: 78,
    gold: 60,
    deck: starterDeck(),
    relics: [],
    map: generateMap(rng),
    currentNodeId: null,
    floor: 0,
    startedAt: Date.now(),
    stats: {
      battlesWon: 0, elitesWon: 0, cardsTaken: 0, goldEarned: 0,
      damageDealt: 0, turnsTaken: 0, roomsVisited: 0,
    },
  };
}

export function heal(run, amount) {
  const healed = Math.min(run.maxHp - run.hp, amount);
  run.hp += healed;
  return healed;
}

export function gainRelic(run, relic) {
  if (!relic || run.relics.includes(relic.id)) return false;
  run.relics.push(relic.id);
  if (relic.id === 'second-lantern') {
    run.maxHp += 12;
    heal(run, 12);
  }
  return true;
}

/** What a won battle pays out: gold, a card choice, and a relic from elites. */
export function rollRewards(rng, run, kind) {
  let gold = kind === 'boss' ? 0 : rng.int(14, 26) + (kind === 'elite' ? 22 : 0);
  if (hasRelic(run, 'tide-coin')) gold = Math.round(gold * 1.25);
  const choices = kind === 'elite' && hasRelic(run, 'tide-chart') ? 4 : 3;
  const cards = [];
  while (cards.length < choices) {
    for (const card of rollRewardCards(rng, kind !== 'battle')) {
      if (cards.length < choices && !cards.some((c) => c.id === card.id)) cards.push(card);
    }
  }
  return {
    gold,
    cards,
    relic: kind === 'elite' || kind === 'boss' ? rollRelic(rng, run) : null,
  };
}

export function takeRewardCard(run, cardDefId) {
  run.deck.push(makeCard(cardDefId));
  run.stats.cardsTaken += 1;
}

/** Rest site: mend by the brazier, or hone one card in the flame. */
export function restHealAmount(run) {
  const base = Math.round(run.maxHp * 0.3);
  return hasRelic(run, 'storm-glass') ? Math.round(base * 1.5) : base;
}

export function upgradeableCards(run) {
  return run.deck.filter((card) => !card.upgraded);
}

export function upgradeCard(run, card) {
  const owned = run.deck.find((c) => c.uid === card.uid);
  if (owned) owned.upgraded = true;
  return Boolean(owned);
}

/** A peddler's stall: three cards, maybe a relic, and a card-removal knife. */
export function rollShop(rng, run) {
  const cards = rollRewardCards(rng, true).map((def) => ({
    def, price: Math.round(cardPrice(def) * rng.next() * 0.3 + cardPrice(def) * 0.85), sold: false,
  }));
  const relic = rollRelic(rng, run);
  return {
    cards,
    relic: relic ? { def: relic, price: relicPrice(), sold: false } : null,
    removalPrice: hasRelic(run, 'deep-pockets') ? 0 : 50,
    removalUsed: false,
  };
}

export function removeCardFromDeck(run, card) {
  const index = run.deck.findIndex((c) => c.uid === card.uid);
  if (index >= 0) run.deck.splice(index, 1);
  return index >= 0;
}

// Strange rooms. Each event resolves through apply(run, rng) and reports a
// line of outcome text; choices that cost HP or gold say so up front.
export const EVENTS = [
  {
    id: 'logbook',
    title: 'The Waterlogged Logbook',
    body: 'A logbook floats open at the last entry: "Day 412. The light is hungry tonight. Fed it a page." The next page is blank, and waiting.',
    choices: [
      {
        label: 'Write your name', detail: 'Gain a random relic. Lose 6 HP.',
        apply(run, rng) {
          run.hp = Math.max(1, run.hp - 6);
          const relic = rollRelic(rng, run);
          if (relic) { gainRelic(run, relic); return `The ink drinks deep. You gain ${relic.name}.`; }
          run.gold += 60; return 'The page was already full. Someone left 60 gold as a bookmark.';
        },
      },
      {
        label: 'Close it gently', detail: 'Heal 8 HP.',
        apply(run) { heal(run, 8); return 'Some stories keep better shut. You rest a moment.'; },
      },
    ],
  },
  {
    id: 'shrine',
    title: 'Shrine of Salt',
    body: 'A shrine of packed salt holds a bowl of clear water. Offerings of gold coins ring the base, green with age.',
    choices: [
      {
        label: 'Offer 40 gold', detail: 'Upgrade a random card.',
        can(run) { return run.gold >= 40; },
        apply(run, rng) {
          run.gold -= 40;
          const pool = upgradeableCards(run);
          if (pool.length) { const c = rng.pick(pool); upgradeCard(run, c); return 'The salt hums. One of your cards comes back sharper.'; }
          return 'The shrine accepts. Nothing changes, which feels like an answer.';
        },
      },
      {
        label: 'Drink', detail: 'Heal 12 HP. 50% chance to lose 5 HP instead.',
        apply(run, rng) {
          if (rng.chance(0.5)) { heal(run, 12); return 'Cold, clean, kind. You heal 12 HP.'; }
          run.hp = Math.max(1, run.hp - 5); return 'It was seawater. Of course it was seawater.';
        },
      },
      {
        label: 'Leave it be', detail: 'Nothing happens.',
        apply() { return 'You bow to nobody and move on.'; },
      },
    ],
  },
  {
    id: 'gull-nest',
    title: 'The Gull Nest',
    body: 'A nest of rope, brass and stolen cutlery blocks the stair. Something glitters under the eggs. The owner is watching from the rail.',
    choices: [
      {
        label: 'Grab the glitter', detail: 'Gain 55 gold. Lose 7 HP.',
        apply(run) {
          run.gold += 55; run.stats.goldEarned += 55;
          run.hp = Math.max(1, run.hp - 7);
          return 'Worth it. Probably. The gull files a formal complaint on your scalp.';
        },
      },
      {
        label: 'Trade a card', detail: 'Remove a random card from your deck, gain 30 gold.',
        apply(run, rng) {
          if (run.deck.length > 5) removeCardFromDeck(run, rng.pick(run.deck));
          run.gold += 30; run.stats.goldEarned += 30;
          return 'The gull accepts your offering with suspicious dignity.';
        },
      },
    ],
  },
  {
    id: 'mirror',
    title: 'The Drowned Mirror',
    body: 'Your reflection is a half-second slow, and it is holding a card you do not own. It mouths: "trade you."',
    choices: [
      {
        label: 'Trade', detail: 'Lose a random card, gain a random rare card.',
        apply(run, rng) {
          if (run.deck.length > 5) removeCardFromDeck(run, rng.pick(run.deck));
          const rare = rollRewardCards(rng, true).find((c) => c.rarity === 'rare')
            || rollRewardCards(rng, true)[0];
          takeRewardCard(run, rare.id);
          return `Your reflection grins with your teeth. You gain ${rare.name}.`;
        },
      },
      {
        label: 'Cover the mirror', detail: 'Gain 20 gold.',
        apply(run) {
          run.gold += 20; run.stats.goldEarned += 20;
          return 'Under the cloth, coins. The tower provides, strangely.';
        },
      },
    ],
  },
];

export function rollEvent(rng) {
  return rng.pick(EVENTS);
}

/** End-of-run score, shown on the victory and defeat screens. */
export function runScore(run, won) {
  const s = run.stats;
  return Math.round(
    run.floor * 40 + s.battlesWon * 25 + s.elitesWon * 60
    + s.cardsTaken * 10 + run.relics.length * 35
    + run.gold + (won ? 300 + run.hp * 2 : 0),
  );
}
