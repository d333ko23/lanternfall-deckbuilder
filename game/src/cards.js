// The card pool. Every card is data plus an effect list the combat engine
// reads; `up` is the upgraded version rest sites and some events grant.
// Effect verbs: damage, damageAll, block, draw, energy, strength, ember,
// vulnerable, weak, heal, gold, blockPerTurn, emberOnAttack, drawPerTurn,
// damagePerCardInHand, exhaustSelf (flag), retain (flag).

export const RARITY_WEIGHTS = [['common', 62], ['uncommon', 30], ['rare', 8]];
export const RARITY_WEIGHTS_ELITE = [['common', 34], ['uncommon', 46], ['rare', 20]];

const C = (id, name, type, rarity, cost, icon, text, effects, up) =>
  ({ id, name, type, rarity, cost, icon, text, effects, up });

export const CARD_POOL = [
  // ---- starter kit (also in the reward pool at common) ----
  C('spark-strike', 'Spark Strike', 'attack', 'common', 1, 'spark',
    'Deal {dmg} damage.', [{ k: 'damage', v: 6 }],
    { text: 'Deal {dmg} damage.', effects: [{ k: 'damage', v: 9 }] }),
  C('tide-guard', 'Tide Guard', 'skill', 'common', 1, 'wave',
    'Gain {block} Block.', [{ k: 'block', v: 5 }],
    { text: 'Gain {block} Block.', effects: [{ k: 'block', v: 8 }] }),
  C('flare', 'Flare', 'attack', 'common', 2, 'flare',
    'Deal {dmg} damage. Apply {vuln} Vulnerable.',
    [{ k: 'damage', v: 10 }, { k: 'vulnerable', v: 1 }],
    { text: 'Deal {dmg} damage. Apply {vuln} Vulnerable.',
      effects: [{ k: 'damage', v: 13 }, { k: 'vulnerable', v: 2 }] }),
  C('steady-hands', 'Steady Hands', 'skill', 'common', 1, 'hands',
    'Gain {block} Block. Draw {draw} card.',
    [{ k: 'block', v: 3 }, { k: 'draw', v: 1 }],
    { text: 'Gain {block} Block. Draw {draw} cards.',
      effects: [{ k: 'block', v: 5 }, { k: 'draw', v: 2 }] }),

  // ---- common attacks ----
  C('gull-peck', 'Gull Peck', 'attack', 'common', 0, 'gull',
    'Deal {dmg} damage.', [{ k: 'damage', v: 4 }],
    { text: 'Deal {dmg} damage.', effects: [{ k: 'damage', v: 6 }] }),
  C('brine-splash', 'Brine Splash', 'attack', 'common', 1, 'splash',
    'Deal {dmg} damage to ALL enemies. Apply {weak} Weak to ALL.',
    [{ k: 'damageAll', v: 4 }, { k: 'weakAll', v: 1 }],
    { text: 'Deal {dmg} damage to ALL enemies. Apply {weak} Weak to ALL.',
      effects: [{ k: 'damageAll', v: 6 }, { k: 'weakAll', v: 1 }] }),
  C('anchor-drop', 'Anchor Drop', 'attack', 'common', 2, 'anchor',
    'Deal {dmg} damage.', [{ k: 'damage', v: 14 }],
    { text: 'Deal {dmg} damage.', effects: [{ k: 'damage', v: 19 }] }),
  C('ember-toss', 'Ember Toss', 'attack', 'common', 1, 'ember',
    'Deal {dmg} damage. Apply {ember} Ember.',
    [{ k: 'damage', v: 5 }, { k: 'ember', v: 2 }],
    { text: 'Deal {dmg} damage. Apply {ember} Ember.',
      effects: [{ k: 'damage', v: 7 }, { k: 'ember', v: 3 }] }),
  C('double-spark', 'Double Spark', 'attack', 'common', 1, 'twin',
    'Deal {dmg} damage twice.', [{ k: 'damage', v: 4, times: 2 }],
    { text: 'Deal {dmg} damage twice.', effects: [{ k: 'damage', v: 5, times: 2 }] }),

  // ---- common skills ----
  C('kelp-wrap', 'Kelp Wrap', 'skill', 'common', 1, 'kelp',
    'Gain {block} Block. Apply {weak} Weak.',
    [{ k: 'block', v: 6 }, { k: 'weak', v: 1 }],
    { text: 'Gain {block} Block. Apply {weak} Weak.',
      effects: [{ k: 'block', v: 9 }, { k: 'weak', v: 2 }] }),
  C('lamp-oil', 'Lamp Oil', 'skill', 'common', 0, 'oil',
    'Gain {energy} Energy. Exhaust.',
    [{ k: 'energy', v: 1 }, { k: 'exhaustSelf' }],
    { text: 'Gain {energy} Energy. Draw {draw} card. Exhaust.',
      effects: [{ k: 'energy', v: 1 }, { k: 'draw', v: 1 }, { k: 'exhaustSelf' }] }),
  C('deep-breath', 'Deep Breath', 'skill', 'common', 1, 'breath',
    'Draw {draw} cards.', [{ k: 'draw', v: 2 }],
    { cost: 0, text: 'Draw {draw} cards.', effects: [{ k: 'draw', v: 2 }] }),
  C('salt-ward', 'Salt Ward', 'skill', 'common', 2, 'ward',
    'Gain {block} Block.', [{ k: 'block', v: 13 }],
    { text: 'Gain {block} Block.', effects: [{ k: 'block', v: 17 }] }),
  C('candle-glow', 'Candle Glow', 'skill', 'common', 1, 'candle',
    'Heal {heal} HP. Exhaust.',
    [{ k: 'heal', v: 4 }, { k: 'exhaustSelf' }],
    { text: 'Heal {heal} HP. Exhaust.',
      effects: [{ k: 'heal', v: 7 }, { k: 'exhaustSelf' }] }),

  // ---- uncommon ----
  C('storm-lantern', 'Storm Lantern', 'attack', 'uncommon', 2, 'storm',
    'Deal {dmg} damage to ALL enemies.', [{ k: 'damageAll', v: 9 }],
    { text: 'Deal {dmg} damage to ALL enemies.', effects: [{ k: 'damageAll', v: 12 }] }),
  C('harpoon', 'Harpoon', 'attack', 'uncommon', 1, 'harpoon',
    'Deal {dmg} damage. If the target has Ember, deal {dmg2} more.',
    [{ k: 'damage', v: 7 }, { k: 'damageIfEmber', v: 6 }],
    { text: 'Deal {dmg} damage. If the target has Ember, deal {dmg2} more.',
      effects: [{ k: 'damage', v: 9 }, { k: 'damageIfEmber', v: 8 }] }),
  C('kindle', 'Kindle', 'power', 'uncommon', 1, 'kindle',
    'Your attacks apply {ember} Ember.', [{ k: 'emberOnAttack', v: 1 }],
    { cost: 0, text: 'Your attacks apply {ember} Ember.',
      effects: [{ k: 'emberOnAttack', v: 1 }] }),
  C('iron-tide', 'Iron Tide', 'skill', 'uncommon', 1, 'iron',
    'Gain {block} Block. Gain {str} Strength.',
    [{ k: 'block', v: 7 }, { k: 'strength', v: 1 }],
    { text: 'Gain {block} Block. Gain {str} Strength.',
      effects: [{ k: 'block', v: 10 }, { k: 'strength', v: 1 }] }),
  C('fog-bank', 'Fog Bank', 'skill', 'uncommon', 2, 'fog',
    'Apply {weak} Weak and {vuln} Vulnerable to ALL enemies.',
    [{ k: 'weakAll', v: 2 }, { k: 'vulnerableAll', v: 1 }],
    { text: 'Apply {weak} Weak and {vuln} Vulnerable to ALL enemies.',
      effects: [{ k: 'weakAll', v: 2 }, { k: 'vulnerableAll', v: 2 }] }),
  C('second-wind', 'Second Wind', 'skill', 'uncommon', 1, 'wind',
    'Gain {block} Block for each card in your hand.',
    [{ k: 'blockPerCardInHand', v: 3 }],
    { text: 'Gain {block} Block for each card in your hand.',
      effects: [{ k: 'blockPerCardInHand', v: 4 }] }),
  C('wick-trimmer', 'Wick Trimmer', 'attack', 'uncommon', 1, 'wick',
    'Deal {dmg} damage. Draw {draw} card.',
    [{ k: 'damage', v: 6 }, { k: 'draw', v: 1 }],
    { text: 'Deal {dmg} damage. Draw {draw} cards.',
      effects: [{ k: 'damage', v: 8 }, { k: 'draw', v: 2 }] }),
  C('tide-turns', 'The Tide Turns', 'skill', 'uncommon', 0, 'turns',
    'Gain {energy} Energy. Apply {vuln} Vulnerable to yourself.',
    [{ k: 'energy', v: 2 }, { k: 'vulnerableSelf', v: 1 }],
    { text: 'Gain {energy} Energy.',
      effects: [{ k: 'energy', v: 2 }] }),
  C('barnacle-shell', 'Barnacle Shell', 'power', 'uncommon', 2, 'shell',
    'At the start of your turn, gain {block} Block.',
    [{ k: 'blockPerTurn', v: 4 }],
    { text: 'At the start of your turn, gain {block} Block.',
      effects: [{ k: 'blockPerTurn', v: 6 }] }),
  C('gale-force', 'Gale Force', 'attack', 'uncommon', 2, 'gale',
    'Deal {dmg} damage {times} times.', [{ k: 'damage', v: 3, times: 4 }],
    { text: 'Deal {dmg} damage {times} times.', effects: [{ k: 'damage', v: 4, times: 4 }] }),

  // ---- rare ----
  C('sunken-bell', 'Sunken Bell', 'attack', 'rare', 3, 'bell',
    'Deal {dmg} damage to ALL enemies. Apply {vuln} Vulnerable to ALL.',
    [{ k: 'damageAll', v: 16 }, { k: 'vulnerableAll', v: 2 }],
    { cost: 2, text: 'Deal {dmg} damage to ALL enemies. Apply {vuln} Vulnerable to ALL.',
      effects: [{ k: 'damageAll', v: 16 }, { k: 'vulnerableAll', v: 2 }] }),
  C('keepers-oath', "Keeper's Oath", 'power', 'rare', 2, 'oath',
    'Gain {str} Strength. Draw {draw} extra card each turn.',
    [{ k: 'strength', v: 2 }, { k: 'drawPerTurn', v: 1 }],
    { text: 'Gain {str} Strength. Draw {draw} extra card each turn.',
      effects: [{ k: 'strength', v: 3 }, { k: 'drawPerTurn', v: 1 }] }),
  C('phoenix-oil', 'Phoenix Oil', 'skill', 'rare', 1, 'phoenix',
    'Heal {heal} HP. Gain {energy} Energy. Exhaust.',
    [{ k: 'heal', v: 8 }, { k: 'energy', v: 1 }, { k: 'exhaustSelf' }],
    { text: 'Heal {heal} HP. Gain {energy} Energy. Exhaust.',
      effects: [{ k: 'heal', v: 12 }, { k: 'energy', v: 1 }, { k: 'exhaustSelf' }] }),
  C('maelstrom', 'Maelstrom', 'attack', 'rare', 2, 'maelstrom',
    'Deal {dmg} damage for each card in your hand.',
    [{ k: 'damagePerCardInHand', v: 4 }],
    { text: 'Deal {dmg} damage for each card in your hand.',
      effects: [{ k: 'damagePerCardInHand', v: 5 }] }),
  C('last-light', 'Last Light', 'skill', 'rare', 3, 'lastlight',
    'Gain {block} Block. Draw {draw} cards. Gain {energy} Energy.',
    [{ k: 'block', v: 15 }, { k: 'draw', v: 3 }, { k: 'energy', v: 1 }],
    { cost: 2, text: 'Gain {block} Block. Draw {draw} cards. Gain {energy} Energy.',
      effects: [{ k: 'block', v: 15 }, { k: 'draw', v: 3 }, { k: 'energy', v: 1 }] }),
  C('inferno-heart', 'Inferno Heart', 'power', 'rare', 2, 'inferno',
    'Your attacks apply {ember} Ember. Gain {str} Strength.',
    [{ k: 'emberOnAttack', v: 2 }, { k: 'strength', v: 1 }],
    { text: 'Your attacks apply {ember} Ember. Gain {str} Strength.',
      effects: [{ k: 'emberOnAttack', v: 2 }, { k: 'strength', v: 2 }] }),
];

export const CARDS_BY_ID = Object.fromEntries(CARD_POOL.map((c) => [c.id, c]));

let instanceCounter = 0;
/** A card in a deck: a pool id plus whether it is upgraded. */
export function makeCard(id, upgraded = false) {
  instanceCounter += 1;
  return { uid: instanceCounter, id, upgraded };
}

export function cardDef(card) {
  const base = CARDS_BY_ID[card.id];
  if (!card.upgraded) return base;
  return { ...base, cost: base.up.cost ?? base.cost, text: base.up.text, effects: base.up.effects };
}

export function starterDeck() {
  return [
    ...Array.from({ length: 4 }, () => makeCard('spark-strike')),
    ...Array.from({ length: 4 }, () => makeCard('tide-guard')),
    makeCard('flare'),
    makeCard('steady-hands'),
  ];
}

/** Three distinct reward choices, rarity rolled per slot. */
export function rollRewardCards(rng, elite = false) {
  const weights = elite ? RARITY_WEIGHTS_ELITE : RARITY_WEIGHTS;
  const chosen = [];
  let guard = 0;
  while (chosen.length < 3 && guard < 60) {
    guard += 1;
    const rarity = rng.weighted(weights);
    const pool = CARD_POOL.filter((c) => c.rarity === rarity);
    const card = rng.pick(pool);
    if (!chosen.some((c) => c.id === card.id)) chosen.push(card);
  }
  return chosen;
}

export function cardPrice(card) {
  return { common: 45, uncommon: 75, rare: 150 }[card.rarity];
}

/** Fill {dmg}-style placeholders from the effect list for display. */
export function cardText(card) {
  const def = cardDef(card);
  const values = {};
  for (const e of def.effects) {
    if (e.k === 'damage' || e.k === 'damageAll' || e.k === 'damagePerCardInHand') {
      values.dmg = e.v;
      if (e.times) values.times = e.times;
    }
    if (e.k === 'damageIfEmber') values.dmg2 = e.v;
    if (e.k === 'block' || e.k === 'blockPerTurn' || e.k === 'blockPerCardInHand') values.block = e.v;
    if (e.k === 'draw' || e.k === 'drawPerTurn') values.draw = e.v;
    if (e.k === 'energy') values.energy = e.v;
    if (e.k === 'strength') values.str = e.v;
    if (e.k === 'ember' || e.k === 'emberOnAttack') values.ember = e.v;
    if (e.k === 'vulnerable' || e.k === 'vulnerableAll') values.vuln = e.v;
    if (e.k === 'weak' || e.k === 'weakAll') values.weak = e.v;
    if (e.k === 'heal') values.heal = e.v;
  }
  return def.text.replace(/\{(\w+)\}/g, (_, key) =>
    values[key] !== undefined ? `<b>${values[key]}</b>` : '');
}

export function needsTarget(card) {
  return cardDef(card).effects.some((e) =>
    ['damage', 'ember', 'vulnerable', 'weak'].includes(e.k));
}
