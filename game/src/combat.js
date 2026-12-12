// The battle engine. Pure state transitions with an event log the renderer
// turns into floating numbers and shakes; no DOM in here, so the same engine
// can be driven by the autopilot test and the screenshot scenes.

import { cardDef } from './cards.js';
import { rollIntent, spawnEnemy } from './enemies.js';
import { hasRelic } from './relics.js';

export const BASE_ENERGY = 3;
export const BASE_DRAW = 5;

export function createCombat(run, rng, enemyIds, kind) {
  const combat = {
    kind, // 'battle' | 'elite' | 'boss'
    turn: 0,
    energy: 0,
    maxEnergy: BASE_ENERGY,
    block: 0,
    strength: 0,
    vulnerable: 0,
    weak: 0,
    ember: 0,
    powers: { blockPerTurn: 0, emberOnAttack: 0, drawPerTurn: 0 },
    drawPile: rng.shuffle(run.deck),
    hand: [],
    discardPile: [],
    exhaustPile: [],
    enemies: enemyIds.map((id) => spawnEnemy(rng, id, run.floor)),
    events: [],
    over: false,
    won: false,
    firstAttackDone: false,
    cardsPlayed: 0,
  };
  if (hasRelic(run, 'brass-key')) combat.block += 6;
  if (hasRelic(run, 'ember-heart')) combat.strength += 1;
  if (hasRelic(run, 'salt-pouch')) for (const e of combat.enemies) e.weak += 1;
  for (const enemy of combat.enemies) rollIntent(rng, enemy);
  startTurn(run, rng, combat);
  return combat;
}

function log(combat, event) {
  combat.events.push(event);
}

export function aliveEnemies(combat) {
  return combat.enemies.filter((e) => e.hp > 0);
}

function drawCards(rng, combat, count) {
  for (let i = 0; i < count; i += 1) {
    if (combat.hand.length >= 10) return;
    if (combat.drawPile.length === 0) {
      if (combat.discardPile.length === 0) return;
      combat.drawPile = rng.shuffle(combat.discardPile);
      combat.discardPile = [];
      log(combat, { k: 'shuffle' });
    }
    combat.hand.push(combat.drawPile.pop());
  }
}

function startTurn(run, rng, combat) {
  combat.turn += 1;
  // Ember burns at the start of the keeper's turn, then fades by one.
  if (combat.ember > 0) {
    hurtKeeper(run, combat, combat.ember, 'Ember');
    combat.ember -= 1;
  }
  combat.block = combat.powers.blockPerTurn;
  combat.energy = combat.maxEnergy;
  if (combat.turn === 1 && hasRelic(run, 'oil-flask')) combat.energy += 1;
  let draw = BASE_DRAW + combat.powers.drawPerTurn;
  if (combat.turn === 1 && hasRelic(run, 'gull-feather')) draw += 1;
  drawCards(rng, combat, draw);
  log(combat, { k: 'turn', turn: combat.turn });
}

function hurtKeeper(run, combat, amount, source) {
  const blocked = Math.min(combat.block, amount);
  combat.block -= blocked;
  const through = amount - blocked;
  if (through > 0) run.hp = Math.max(0, run.hp - through);
  log(combat, { k: 'keeperHit', amount: through, blocked, source });
  if (run.hp <= 0) {
    combat.over = true;
    combat.won = false;
  }
  return through;
}

function hurtEnemy(combat, enemy, amount) {
  const blocked = Math.min(enemy.block, amount);
  enemy.block -= blocked;
  const through = amount - blocked;
  enemy.hp = Math.max(0, enemy.hp - through);
  log(combat, { k: 'enemyHit', enemy, amount: through, blocked, died: enemy.hp === 0 });
  return through;
}

/** Damage after Strength, Weak and Vulnerable have had their say. */
export function attackDamage(base, attacker, defender) {
  let dmg = base + (attacker.strength || 0);
  if (attacker.weak > 0) dmg = Math.floor(dmg * 0.75);
  if (defender.vulnerable > 0) dmg = Math.floor(dmg * 1.5);
  return Math.max(0, dmg);
}

function dealDamage(run, combat, enemy, base) {
  let total = base;
  if (!combat.firstAttackDone && hasRelic(run, 'wick-knife')) {
    total += 6;
    log(combat, { k: 'relic', text: 'Wick Knife +6' });
  }
  combat.firstAttackDone = true;
  const dmg = attackDamage(total, combat, enemy);
  hurtEnemy(combat, enemy, dmg);
  if (combat.powers.emberOnAttack > 0 && enemy.hp > 0) {
    enemy.ember += combat.powers.emberOnAttack;
  }
}

export function canPlay(combat, card) {
  return !combat.over && cardDef(card).cost <= combat.energy;
}

/** Play a card from hand. `target` is an enemy for targeted effects. */
export function playCard(run, rng, combat, card, target) {
  const def = cardDef(card);
  if (!canPlay(combat, card)) return false;
  const handIndex = combat.hand.indexOf(card);
  if (handIndex < 0) return false;
  combat.energy -= def.cost;
  combat.hand.splice(handIndex, 1);
  combat.cardsPlayed += 1;
  log(combat, { k: 'play', card, name: def.name });
  let exhaust = def.type === 'power';

  for (const effect of def.effects) {
    switch (effect.k) {
      case 'damage': {
        const times = effect.times || 1;
        for (let i = 0; i < times && target && target.hp > 0; i += 1) {
          dealDamage(run, combat, target, effect.v);
        }
        break;
      }
      case 'damageIfEmber':
        if (target && target.hp > 0 && target.ember > 0) {
          hurtEnemy(combat, target, attackDamage(effect.v, combat, target));
        }
        break;
      case 'damageAll':
        for (const enemy of aliveEnemies(combat)) dealDamage(run, combat, enemy, effect.v);
        break;
      case 'damagePerCardInHand':
        if (target && target.hp > 0) {
          dealDamage(run, combat, target, effect.v * (combat.hand.length + 1));
        }
        break;
      case 'block':
        combat.block += effect.v;
        log(combat, { k: 'block', amount: effect.v });
        break;
      case 'blockPerCardInHand': {
        const gained = effect.v * (combat.hand.length + 1);
        combat.block += gained;
        log(combat, { k: 'block', amount: gained });
        break;
      }
      case 'draw': drawCards(rng, combat, effect.v); break;
      case 'energy':
        combat.energy += effect.v;
        log(combat, { k: 'energy', amount: effect.v });
        break;
      case 'strength':
        combat.strength += effect.v;
        log(combat, { k: 'strength', amount: effect.v });
        break;
      case 'ember': if (target) target.ember += effect.v; break;
      case 'vulnerable': if (target) target.vulnerable += effect.v; break;
      case 'weak': if (target) target.weak += effect.v; break;
      case 'vulnerableAll': for (const e of aliveEnemies(combat)) e.vulnerable += effect.v; break;
      case 'weakAll': for (const e of aliveEnemies(combat)) e.weak += effect.v; break;
      case 'vulnerableSelf': combat.vulnerable += effect.v; break;
      case 'heal': {
        const healed = Math.min(run.maxHp - run.hp, effect.v);
        run.hp += healed;
        log(combat, { k: 'heal', amount: healed });
        break;
      }
      case 'blockPerTurn': combat.powers.blockPerTurn += effect.v; break;
      case 'emberOnAttack': combat.powers.emberOnAttack += effect.v; break;
      case 'drawPerTurn': combat.powers.drawPerTurn += effect.v; break;
      case 'exhaustSelf': exhaust = true; break;
      default: break;
    }
  }
  (exhaust ? combat.exhaustPile : combat.discardPile).push(card);
  checkVictory(run, combat);
  return true;
}

function checkVictory(run, combat) {
  if (!combat.over && aliveEnemies(combat).length === 0) {
    combat.over = true;
    combat.won = true;
    if (hasRelic(run, 'iron-lung')) {
      const healed = Math.min(run.maxHp - run.hp, 4);
      run.hp += healed;
      if (healed > 0) log(combat, { k: 'heal', amount: healed, source: 'Iron Lung' });
    }
    log(combat, { k: 'victory' });
  }
}

/** End the keeper's turn: enemies act on their intents, then a fresh hand. */
export function endTurn(run, rng, combat) {
  if (combat.over) return;
  combat.discardPile.push(...combat.hand);
  combat.hand = [];
  // The keeper's debuffs tick down as their turn ends, so a Weak applied by
  // an enemy still dulls the keeper's next turn of attacks.
  if (combat.vulnerable > 0) combat.vulnerable -= 1;
  if (combat.weak > 0) combat.weak -= 1;
  log(combat, { k: 'enemyTurn' });

  for (const enemy of aliveEnemies(combat)) {
    // Ember ticks before the enemy moves.
    if (enemy.ember > 0) {
      hurtEnemy(combat, enemy, enemy.ember);
      log(combat, { k: 'emberTick', enemy, amount: enemy.ember });
      enemy.ember -= 1;
      if (enemy.hp <= 0) continue;
    }
    enemy.block = 0;
    const move = enemy.intent;
    log(combat, { k: 'enemyMove', enemy, label: move.label });
    if (move.k === 'attack') {
      const times = move.times || 1;
      for (let i = 0; i < times && !combat.over; i += 1) {
        hurtKeeper(run, combat, attackDamage(move.v, enemy, combat), move.label);
      }
    } else if (move.k === 'defend') {
      enemy.block += move.v;
    } else if (move.k === 'buff') {
      enemy.strength += move.v;
    } else if (move.k === 'ember') {
      combat.ember += move.v;
    } else if (move.k === 'debuff') {
      if (move.weak) combat.weak += move.weak;
      if (move.vulnerable) combat.vulnerable += move.vulnerable;
    }
    if (enemy.vulnerable > 0) enemy.vulnerable -= 1;
    if (enemy.weak > 0) enemy.weak -= 1;
    rollIntent(rng, enemy);
    if (combat.over) return;
  }
  checkVictory(run, combat);
  if (!combat.over) startTurn(run, rng, combat);
}

/** Total damage the keeper faces next enemy turn, for the intent summary. */
export function incomingDamage(combat) {
  let total = 0;
  for (const enemy of aliveEnemies(combat)) {
    if (enemy.intent?.k === 'attack') {
      total += attackDamage(enemy.intent.v, enemy, combat) * (enemy.intent.times || 1);
    }
  }
  return total;
}
