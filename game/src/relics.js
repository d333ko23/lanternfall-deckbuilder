// Relics: small permanent rules that bend a run. The combat and run engines
// ask `hasRelic(run, id)` at the moment each one matters.

const R = (id, name, icon, text) => ({ id, name, icon, text });

export const RELICS = [
  R('brass-key', 'Brass Key', 'key', 'Start each combat with 6 Block.'),
  R('oil-flask', 'Oil Flask', 'flask', 'Gain 1 Energy on the first turn of each combat.'),
  R('gull-feather', 'Gull Feather', 'feather', 'Draw 1 extra card on the first turn of each combat.'),
  R('iron-lung', 'Iron Lung', 'lung', 'Heal 4 HP after each combat.'),
  R('tide-coin', 'Tide Coin', 'coin', 'Gain 25% more gold from combats.'),
  R('ember-heart', 'Ember Heart', 'heart', 'Start each combat with 1 Strength.'),
  R('salt-pouch', 'Salt Pouch', 'pouch', 'Enemies start combat with 1 Weak.'),
  R('deep-pockets', 'Deep Pockets', 'pocket', 'Card removal at shops is free.'),
  R('second-lantern', 'Second Lantern', 'lantern', '+12 Max HP, and heal 12.'),
  R('storm-glass', 'Storm Glass', 'glass', 'Rest sites heal 50% more.'),
  R('wick-knife', 'Wick Knife', 'knife', 'The first Attack each combat deals 6 extra damage.'),
  R('tide-chart', 'Tide Chart', 'chart', 'See one extra card choice after elites.'),
];

export const RELICS_BY_ID = Object.fromEntries(RELICS.map((r) => [r.id, r]));

export function hasRelic(run, id) {
  return run.relics.includes(id);
}

/** A relic the run does not own yet, or null when the shelf is full. */
export function rollRelic(rng, run) {
  const owned = new Set(run.relics);
  const pool = RELICS.filter((r) => !owned.has(r.id));
  return pool.length ? rng.pick(pool) : null;
}

export function relicPrice() {
  return 140;
}
