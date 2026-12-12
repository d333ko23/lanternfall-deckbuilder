// The descent: FLOORS rows of rooms between the keeper and the Hollow Keeper.
// Each row holds 3-4 nodes; edges only run to the row below, so the road
// ahead is always readable and every route ends at the boss.

export const FLOORS = 8;

export const NODE_TYPES = {
  battle: { icon: 'swords', label: 'Battle' },
  elite: { icon: 'skull', label: 'Elite' },
  rest: { icon: 'flame', label: 'Rest' },
  shop: { icon: 'coin', label: 'Shop' },
  event: { icon: 'question', label: 'Unknown' },
  boss: { icon: 'crown', label: 'The Hollow Keeper' },
};

function rollNodeType(rng, floor) {
  if (floor === 1) return 'battle';
  if (floor === FLOORS) return rng.weighted([['rest', 3], ['elite', 1], ['battle', 2]]);
  return rng.weighted([
    ['battle', 46], ['event', 16], ['elite', 12], ['rest', 13], ['shop', 13],
  ]);
}

export function generateMap(rng) {
  const rows = [];
  for (let floor = 1; floor <= FLOORS; floor += 1) {
    const count = floor === 1 ? 3 : rng.int(3, 4);
    const row = [];
    for (let i = 0; i < count; i += 1) {
      row.push({
        id: `f${floor}n${i}`,
        floor,
        index: i,
        type: rollNodeType(rng, floor),
        x: (i + 1) / (count + 1),
        next: [],
        visited: false,
      });
    }
    // Guarantee at least one rest and one shop somewhere in the middle rows.
    rows.push(row);
  }
  const middle = rows.slice(2, 6).flat();
  if (!middle.some((n) => n.type === 'rest')) rng.pick(middle).type = 'rest';
  if (!middle.some((n) => n.type === 'shop')) rng.pick(middle).type = 'shop';

  for (let f = 0; f < FLOORS - 1; f += 1) {
    const row = rows[f];
    const below = rows[f + 1];
    for (const node of row) {
      // Connect to the nearest node below, plus a branch when the dice agree.
      const sorted = below.slice().sort((a, b) =>
        Math.abs(a.x - node.x) - Math.abs(b.x - node.x));
      node.next.push(sorted[0].id);
      if (sorted[1] && rng.chance(0.55)) node.next.push(sorted[1].id);
    }
    // No orphan rooms: every node below keeps at least one road in.
    for (const target of below) {
      if (!row.some((n) => n.next.includes(target.id))) {
        const nearest = row.slice().sort((a, b) =>
          Math.abs(a.x - target.x) - Math.abs(b.x - target.x))[0];
        nearest.next.push(target.id);
      }
    }
  }
  const boss = {
    id: 'boss', floor: FLOORS + 1, index: 0, type: 'boss', x: 0.5, next: [], visited: false,
  };
  for (const node of rows[FLOORS - 1]) node.next.push(boss.id);
  return { rows, boss, byId: Object.fromEntries([...rows.flat(), boss].map((n) => [n.id, n])) };
}

/** Nodes the keeper may step to right now. */
export function reachableNodes(map, currentId) {
  if (!currentId) return map.rows[0];
  const current = map.byId[currentId];
  return current.next.map((id) => map.byId[id]);
}
