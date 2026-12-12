// Screenshot scenes (?shot=battle|map|reward|boss&seed=N). Each builds a
// genuine mid-run state through the real engine — a drafted deck, relics,
// statuses, telegraphed intents — so the frame is the game as it plays,
// and the same seed always gives the same frame.

import { makeCard } from './cards.js';
import { createCombat } from './combat.js';
import { RELICS_BY_ID } from './relics.js';
import { gainRelic, rollRewards } from './run.js';

function midRunDeck(run) {
  run.deck.push(
    makeCard('ember-toss'), makeCard('storm-lantern'), makeCard('kindle'),
    makeCard('harpoon'), makeCard('kelp-wrap', true), makeCard('deep-breath'),
    makeCard('iron-tide'), makeCard('gale-force'),
  );
  const guard = run.deck.find((c) => c.id === 'tide-guard');
  if (guard) guard.upgraded = true;
}

function dressRun(state, floor, hp, gold) {
  const { run } = state;
  midRunDeck(run);
  run.floor = floor;
  run.hp = hp;
  run.gold = gold;
  gainRelic(run, RELICS_BY_ID['brass-key']);
  gainRelic(run, RELICS_BY_ID['ember-heart']);
  gainRelic(run, RELICS_BY_ID['gull-feather']);
}

function setHand(combat, ids) {
  combat.hand = ids.map(([id, upgraded]) => makeCard(id, Boolean(upgraded)));
}

export function applyShot(state, shot, helpers) {
  helpers.newRun();
  const { run, rng } = state;

  if (shot === 'map') {
    dressRun(state, 3, 54, 132);
    // Walk a real road down the first three floors.
    let node = run.map.rows[0][1];
    for (let f = 0; f < 3; f += 1) {
      node.visited = true;
      run.currentNodeId = node.id;
      run.floor = node.floor;
      const next = node.next.map((id) => run.map.byId[id]);
      node = next[Math.min(1, next.length - 1)];
    }
    state.screen = 'map';
    return;
  }

  if (shot === 'reward') {
    dressRun(state, 5, 47, 96);
    state.reward = rollRewards(rng, run, 'elite');
    state.reward.gold = 38;
    state.reward.cards = ['sunken-bell', 'kindle', 'maelstrom']
      .map((id) => ({ id, rarity: id === 'kindle' ? 'uncommon' : 'rare' }));
    if (!state.reward.relic) state.reward.relic = RELICS_BY_ID['wick-knife'];
    state.screen = 'reward';
    return;
  }

  if (shot === 'boss') {
    dressRun(state, 9, 41, 210);
    gainRelic(run, RELICS_BY_ID['iron-lung']);
    gainRelic(run, RELICS_BY_ID['tide-coin']);
    state.combatKind = 'boss';
    state.combat = createCombat(run, rng, ['keeper'], 'boss');
    const combat = state.combat;
    combat.turn = 4;
    combat.enemies[0].hp = 96;
    combat.enemies[0].ember = 3;
    combat.enemies[0].vulnerable = 1;
    combat.enemies[0].intent = { k: 'attack', v: 5, times: 3, label: 'Three Bells' };
    combat.block = 11;
    combat.strength = 2;
    combat.powers.emberOnAttack = 1;
    combat.powers.blockPerTurn = 4;
    combat.energy = 3;
    setHand(combat, [['keepers-oath'], ['gale-force'], ['tide-guard', 1], ['harpoon'], ['deep-breath']]);
    state.screen = 'battle';
    return;
  }

  // Default: a mid-descent battle against two drowned things.
  dressRun(state, 4, 58, 147);
  state.combatKind = 'battle';
  state.combat = createCombat(run, rng, ['wraith', 'imp'], 'battle');
  const combat = state.combat;
  combat.turn = 2;
  combat.enemies[0].hp = 21;
  combat.enemies[0].ember = 2;
  combat.enemies[0].vulnerable = 1;
  combat.enemies[0].intent = { k: 'attack', v: 9, label: 'Cold Grasp' };
  combat.enemies[1].intent = { k: 'ember', v: 2, label: 'Light the Wick' };
  combat.block = 5;
  combat.energy = 3;
  setHand(combat, [['storm-lantern'], ['ember-toss'], ['tide-guard', 1], ['steady-hands'], ['harpoon']]);
  state.screen = 'battle';
}
