// The drowned things that haunt the lighthouse. Each enemy is a small intent
// machine: a weighted move list the combat engine rolls from, never repeating
// a heavy move twice in a row. Move kinds: attack (v, optional times),
// defend (block), buff (strength), debuff (weak/vulnerable on the keeper),
// ember (burns the keeper), summon is boss-only via phases.

const E = (id, name, art, hp, moves, flavor) => ({ id, name, art, hp, moves, flavor });

export const ENEMIES = {
  moth: E('moth', 'Drowned Moth', 'moth', [22, 27], [
    { k: 'attack', v: 6, w: 3, label: 'Wing Buffet' },
    { k: 'attack', v: 3, times: 2, w: 2, label: 'Frantic Flap' },
    { k: 'defend', v: 6, w: 1, label: 'Fold Wings' },
  ], 'It still circles a light that went out years ago.'),
  husk: E('husk', 'Brine Husk', 'husk', [34, 40], [
    { k: 'attack', v: 8, w: 3, label: 'Salt Slam' },
    { k: 'defend', v: 9, w: 2, label: 'Crust Over' },
    { k: 'buff', v: 2, w: 1, label: 'Soak Brine' },
  ], 'A keeper-shaped shell, full of seawater.'),
  imp: E('imp', 'Candle Imp', 'imp', [20, 25], [
    { k: 'attack', v: 7, w: 2, label: 'Wax Spit' },
    { k: 'ember', v: 2, w: 2, label: 'Light the Wick' },
    { k: 'attack', v: 4, times: 2, w: 2, label: 'Twin Flames' },
  ], 'It wants your lantern. It wants every lantern.'),
  wraith: E('wraith', 'Kelp Wraith', 'wraith', [28, 34], [
    { k: 'attack', v: 9, w: 2, label: 'Cold Grasp' },
    { k: 'debuff', weak: 2, w: 2, label: 'Drowning Song' },
    { k: 'attack', v: 6, w: 2, label: 'Drift Strike' },
    { k: 'defend', v: 7, w: 1, label: 'Sink Away' },
  ], 'The tide sings through it, badly.'),
  gull: E('gull', 'Gull Revenant', 'gull', [24, 30], [
    { k: 'attack', v: 5, times: 2, w: 3, label: 'Double Peck' },
    { k: 'debuff', vulnerable: 1, w: 1, label: 'Shriek' },
    { k: 'attack', v: 10, w: 2, label: 'Dive Bomb' },
  ], 'It remembers every chip you ever owed it.'),
  crab: E('crab', 'Lantern Crab', 'crab', [38, 46], [
    { k: 'attack', v: 11, w: 2, label: 'Claw Crush' },
    { k: 'defend', v: 12, w: 2, label: 'Shell Up' },
    { k: 'attack', v: 6, w: 2, label: 'Snap' },
  ], 'Its shell glows with stolen lamplight.'),
  eel: E('eel', 'Glass Eel', 'eel', [26, 32], [
    { k: 'attack', v: 4, times: 3, w: 2, label: 'Triple Bite' },
    { k: 'buff', v: 2, w: 1, label: 'Coil' },
    { k: 'attack', v: 9, w: 2, label: 'Lunge' },
  ], 'Transparent, except for the teeth.'),
  choir: E('choir', 'Sunken Choir', 'choir', [30, 36], [
    { k: 'debuff', weak: 1, vulnerable: 1, w: 2, label: 'Hymn of Rust' },
    { k: 'attack', v: 8, w: 3, label: 'Tolling Blow' },
    { k: 'buff', v: 1, w: 1, label: 'Harmonize' },
  ], 'Four voices, one drowned bell.'),
};

export const ELITES = {
  golem: E('golem', 'Anchor Golem', 'golem', [70, 78], [
    { k: 'attack', v: 14, w: 2, label: 'Anchor Swing' },
    { k: 'defend', v: 16, w: 2, label: 'Rust Armour' },
    { k: 'buff', v: 3, w: 1, label: 'Drag the Deep' },
    { k: 'attack', v: 7, times: 2, w: 2, label: 'Chain Lash' },
  ], 'It holds the tower down. Or the tower holds it.'),
  widow: E('widow', 'Widow of the Stairs', 'widow', [62, 70], [
    { k: 'attack', v: 12, w: 2, label: 'Veil Slash' },
    { k: 'debuff', weak: 2, vulnerable: 1, w: 2, label: 'Mourning' },
    { k: 'ember', v: 3, w: 1, label: 'Funeral Candle' },
    { k: 'attack', v: 6, times: 2, w: 2, label: 'Stair Dance' },
  ], 'She climbs one stair a year. She is nearly here.'),
};

export const BOSS = E('keeper', 'The Hollow Keeper', 'keeper', [118, 118], [
  { k: 'attack', v: 11, w: 3, label: 'Lantern Smash' },
  { k: 'attack', v: 5, times: 3, w: 2, label: 'Three Bells' },
  { k: 'defend', v: 18, w: 1, label: 'Shutter the Light' },
  { k: 'buff', v: 2, w: 1, label: 'Drink the Oil' },
  { k: 'debuff', weak: 2, vulnerable: 1, w: 1, label: 'Last Entry' },
], 'The keeper before you. The logbook ends mid-sentence.');

/** Encounter tables by depth: early floors are gentle, later ones stack up. */
export function rollEncounter(rng, floor) {
  const early = [['moth'], ['imp'], ['husk'], ['moth', 'imp'], ['gull']];
  const mid = [['wraith'], ['crab'], ['moth', 'moth'], ['eel', 'imp'], ['choir'], ['gull', 'moth'], ['husk', 'imp']];
  const late = [['crab', 'eel'], ['choir', 'wraith'], ['gull', 'gull'], ['eel', 'eel', 'imp'], ['wraith', 'choir'], ['crab', 'moth']];
  const table = floor <= 2 ? early : floor <= 5 ? mid : late;
  return rng.pick(table);
}

export function rollElite(rng) {
  return [rng.pick(Object.keys(ELITES))];
}

export function enemyDef(id) {
  return ENEMIES[id] || ELITES[id] || (id === BOSS.id ? BOSS : null);
}

/** A live enemy in a combat: rolled HP, statuses, and its telegraphed move. */
export function spawnEnemy(rng, id, floor) {
  const def = enemyDef(id);
  const scale = id === BOSS.id ? 1 : 1 + Math.max(0, floor - 1) * 0.025;
  const hp = Math.round(rng.int(def.hp[0], def.hp[1]) * scale);
  return {
    id, name: def.name, art: def.art, flavor: def.flavor,
    hp, maxHp: hp, block: 0, strength: 0,
    vulnerable: 0, weak: 0, ember: 0,
    intent: null, lastMove: null,
  };
}

/** Roll the next intent, avoiding the same heavy move twice running. */
export function rollIntent(rng, enemy) {
  const def = enemyDef(enemy.id);
  const options = def.moves.filter((m) =>
    !(enemy.lastMove === m.label && (m.v >= 12 || m.k === 'buff')));
  const move = rng.weighted(options.map((m) => [m, m.w]));
  enemy.intent = move;
  enemy.lastMove = move.label;
  return move;
}

export function intentText(enemy) {
  const m = enemy.intent;
  if (!m) return '';
  if (m.k === 'attack') {
    const each = Math.max(0, m.v + enemy.strength);
    return m.times ? `${each}×${m.times}` : `${each}`;
  }
  if (m.k === 'defend') return `${m.v}`;
  if (m.k === 'buff') return `+${m.v} Str`;
  if (m.k === 'ember') return `${m.v} Ember`;
  if (m.k === 'debuff') {
    const parts = [];
    if (m.weak) parts.push(`${m.weak} Weak`);
    if (m.vulnerable) parts.push(`${m.vulnerable} Vuln`);
    return parts.join(' · ');
  }
  return '';
}

export function intentKind(enemy) {
  const k = enemy.intent?.k;
  return k === 'attack' ? 'attack' : k === 'defend' ? 'defend' : 'special';
}
