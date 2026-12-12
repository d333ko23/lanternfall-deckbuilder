// Lanternfall — boot, screen state machine, and input. The rules live in
// combat.js / run.js; this file only routes clicks and keys into them and
// turns combat events into sound and floating numbers.

import { makeCard, needsTarget } from './cards.js';
import { createCombat, endTurn, playCard } from './combat.js';
import { rollElite, rollEncounter, BOSS } from './enemies.js';
import { floater, setMuted, shake, sfx } from './fx.js';
import { makeRng, seedFromQuery } from './rng.js';
import { render } from './render.js';
import {
  createRun, gainRelic, heal, removeCardFromDeck, restHealAmount,
  rollEvent, rollRewards, rollShop, takeRewardCard, upgradeCard,
} from './run.js';
import { applyShot } from './shots.js';

const stage = document.getElementById('stage');

const state = {
  screen: 'title',
  rng: makeRng(seedFromQuery()),
  run: null,
  combat: null,
  combatKind: 'battle',
  selectedCard: null,
  selectedCardUid: null,
  reward: null,
  shop: null,
  event: null,
  eventOutcome: null,
  overlay: null,
  banner: null,
  muted: false,
  won: false,
};

function draw() {
  stage.innerHTML = render(state);
}

/** Play back the combat event log as floaters, shakes and sounds. */
function presentEvents() {
  const combat = state.combat;
  if (!combat) return;
  const events = combat.events.splice(0);
  events.forEach((event, i) => {
    setTimeout(() => {
      const enemyEl = event.enemy
        ? document.getElementById(`enemy-${combat.enemies.indexOf(event.enemy)}`) : null;
      const keeperEl = document.getElementById('keeper');
      switch (event.k) {
        case 'play': sfx.play(); break;
        case 'enemyHit':
          sfx.hit(); shake(enemyEl);
          floater(enemyEl, event.amount > 0 ? `-${event.amount}` : 'Blocked',
            event.amount > 0 ? 'damage' : 'block');
          break;
        case 'keeperHit':
          if (event.amount > 0) { sfx.hurt(); shake(keeperEl); }
          floater(keeperEl, event.amount > 0 ? `-${event.amount}` : 'Blocked',
            event.amount > 0 ? 'hurt' : 'block');
          break;
        case 'block': sfx.block(); floater(keeperEl, `+${event.amount} Block`, 'block'); break;
        case 'heal': floater(keeperEl, `+${event.amount} HP`, 'heal'); break;
        case 'energy': floater(keeperEl, `+${event.amount} Energy`, 'energy'); break;
        case 'strength': floater(keeperEl, `+${event.amount} Strength`, 'energy'); break;
        case 'emberTick': floater(enemyEl, `Ember -${event.amount}`, 'ember'); break;
        case 'relic': floater(keeperEl, event.text, 'energy'); break;
        case 'enemyMove': floater(enemyEl, event.label, 'move'); break;
        case 'turn': sfx.turn(); break;
        case 'victory': sfx.win(); break;
        default: break;
      }
    }, i * 90);
  });
}

function newRun() {
  const seed = seedFromQuery();
  state.rng = makeRng(seed);
  state.run = createRun(state.rng, seed);
  state.combat = null;
  state.selectedCard = null;
  state.selectedCardUid = null;
  state.overlay = null;
  state.screen = 'map';
  sfx.click();
  draw();
}

function startCombat(kind) {
  const { run, rng } = state;
  const ids = kind === 'boss' ? [BOSS.id]
    : kind === 'elite' ? rollElite(rng)
    : rollEncounter(rng, run.floor);
  state.combatKind = kind;
  state.combat = createCombat(run, rng, ids, kind);
  state.selectedCard = null;
  state.selectedCardUid = null;
  state.banner = kind === 'boss' ? 'The Hollow Keeper'
    : kind === 'elite' ? 'Elite!' : null;
  state.screen = 'battle';
  draw();
  presentEvents();
  if (state.banner) setTimeout(() => { state.banner = null; if (state.screen === 'battle') draw(); }, 1600);
}

function enterNode(nodeId) {
  const { run, rng } = state;
  const node = run.map.byId[nodeId];
  if (!node) return;
  node.visited = true;
  run.currentNodeId = nodeId;
  run.floor = node.floor;
  run.stats.roomsVisited += 1;
  sfx.click();
  if (node.type === 'battle' || node.type === 'elite' || node.type === 'boss') {
    startCombat(node.type);
  } else if (node.type === 'rest') {
    state.screen = 'rest'; draw();
  } else if (node.type === 'shop') {
    state.shop = rollShop(rng, run);
    state.screen = 'shop'; draw();
  } else {
    state.event = rollEvent(rng);
    state.eventOutcome = null;
    state.screen = 'event'; draw();
  }
}

function afterCombat() {
  const { run, rng, combat } = state;
  if (!combat.won) {
    state.won = false;
    state.screen = 'end';
    sfx.lose();
    draw();
    return;
  }
  run.stats.battlesWon += 1;
  if (state.combatKind === 'elite') run.stats.elitesWon += 1;
  if (state.combatKind === 'boss') {
    state.won = true;
    state.screen = 'end';
    sfx.win();
    draw();
    return;
  }
  state.reward = rollRewards(rng, run, state.combatKind);
  run.gold += state.reward.gold;
  run.stats.goldEarned += state.reward.gold;
  if (state.reward.relic) gainRelic(run, state.reward.relic);
  sfx.coin();
  state.screen = 'reward';
  draw();
}

function tryPlayCard(card, target) {
  const { run, rng, combat } = state;
  if (!combat || combat.over) return;
  if (needsTarget(card) && !target) {
    state.selectedCard = card;
    state.selectedCardUid = card.uid;
    sfx.click();
    draw();
    return;
  }
  const before = combat.enemies.reduce((sum, e) => sum + e.hp, 0);
  if (playCard(run, rng, combat, card, target)) {
    const after = combat.enemies.reduce((sum, e) => sum + e.hp, 0);
    run.stats.damageDealt += Math.max(0, before - after);
    state.selectedCard = null;
    state.selectedCardUid = null;
    draw();
    presentEvents();
    if (combat.over) setTimeout(afterCombat, 900);
  }
}

function doEndTurn() {
  const { run, rng, combat } = state;
  if (!combat || combat.over) return;
  state.selectedCard = null;
  state.selectedCardUid = null;
  run.stats.turnsTaken += 1;
  endTurn(run, rng, combat);
  draw();
  presentEvents();
  if (combat.over) setTimeout(afterCombat, 1100);
}

const actions = {
  'new-run': newRun,
  'enter-node': (el) => enterNode(el.dataset.node),
  'select-card': (el) => {
    const card = state.combat.hand.find((c) => c.uid === Number(el.dataset.uid));
    if (!card) return;
    if (state.selectedCardUid === card.uid) {
      state.selectedCard = null; state.selectedCardUid = null; draw(); return;
    }
    const alive = state.combat.enemies.filter((e) => e.hp > 0);
    tryPlayCard(card, needsTarget(card) && alive.length === 1 ? alive[0] : null);
  },
  'target-enemy': (el) => {
    const enemy = state.combat?.enemies[Number(el.dataset.index)];
    if (state.selectedCard && enemy && enemy.hp > 0) tryPlayCard(state.selectedCard, enemy);
  },
  'end-turn': doEndTurn,
  'take-card': (el) => {
    takeRewardCard(state.run, el.dataset.card);
    state.reward = null;
    state.screen = 'map';
    sfx.draw();
    draw();
  },
  'skip-card': () => { state.reward = null; state.screen = 'map'; draw(); },
  'rest-heal': () => {
    heal(state.run, restHealAmount(state.run));
    state.screen = 'map'; sfx.coin(); draw();
  },
  'rest-upgrade': () => { state.overlay = 'upgrade'; draw(); },
  'buy-card': (el) => {
    const item = state.shop.cards[Number(el.dataset.index)];
    if (item.sold || state.run.gold < item.price) return;
    state.run.gold -= item.price;
    item.sold = true;
    state.run.deck.push(makeCard(item.def.id));
    state.run.stats.cardsTaken += 1;
    sfx.coin(); draw();
  },
  'buy-relic': () => {
    const item = state.shop.relic;
    if (!item || item.sold || state.run.gold < item.price) return;
    state.run.gold -= item.price;
    item.sold = true;
    gainRelic(state.run, item.def);
    sfx.coin(); draw();
  },
  'shop-remove': () => { state.overlay = 'remove'; draw(); },
  'pick-card': (el) => {
    const card = state.run.deck.find((c) => c.uid === Number(el.dataset.uid));
    if (!card) return;
    if (state.overlay === 'upgrade') {
      upgradeCard(state.run, card);
      state.overlay = null;
      state.screen = 'map';
    } else if (state.overlay === 'remove') {
      if (state.run.gold < state.shop.removalPrice) return;
      state.run.gold -= state.shop.removalPrice;
      state.shop.removalUsed = true;
      removeCardFromDeck(state.run, card);
      state.overlay = null;
    }
    sfx.coin(); draw();
  },
  'event-choice': (el) => {
    const choice = state.event.choices[Number(el.dataset.index)];
    state.eventOutcome = choice.apply(state.run, state.rng);
    sfx.coin(); draw();
  },
  'leave-room': () => { state.screen = 'map'; draw(); },
  'view-deck': () => { state.overlay = 'deck'; draw(); },
  'close-overlay': () => { state.overlay = null; draw(); },
  'toggle-mute': () => {
    state.muted = !state.muted;
    setMuted(state.muted);
    draw();
  },
  noop: () => {},
};

stage.addEventListener('click', (event) => {
  const el = event.target.closest('[data-action]');
  if (!el || el.disabled) return;
  const action = actions[el.dataset.action];
  if (action) action(el, event);
});

document.addEventListener('keydown', (event) => {
  if (state.screen !== 'battle' || state.overlay) {
    if (event.key === 'Escape' && state.overlay) { state.overlay = null; draw(); }
    return;
  }
  if (event.key === ' ' || event.key === 'Enter' || event.key.toLowerCase() === 'e') {
    event.preventDefault();
    doEndTurn();
    return;
  }
  const index = Number(event.key) - 1;
  if (index >= 0 && state.combat.hand[index]) {
    const card = state.combat.hand[index];
    const alive = state.combat.enemies.filter((e) => e.hp > 0);
    tryPlayCard(card, needsTarget(card) && alive.length === 1 ? alive[0] : null);
  }
  if (event.key === 'Escape') {
    state.selectedCard = null; state.selectedCardUid = null; draw();
  }
});

// Screenshot scenes (?shot=battle|map|reward|boss) build a real mid-run
// state through the same engine, so the frame is the game as played.
const shot = new URLSearchParams(location.search).get('shot');
if (shot) {
  applyShot(state, shot, { newRun, enterNode, startCombat });
  draw();
} else {
  draw();
}
