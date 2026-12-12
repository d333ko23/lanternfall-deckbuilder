// Rendering: every screen is an HTML string built from game state; main.js
// owns the state and wires clicks through data-action attributes.

import { cardDef, cardText } from './cards.js';
import { incomingDamage } from './combat.js';
import { intentKind, intentText } from './enemies.js';
import { NODE_TYPES, reachableNodes } from './map.js';
import { RELICS_BY_ID } from './relics.js';
import { restHealAmount, runScore } from './run.js';
import { KEEPER_ART, enemyArt, icon } from './art.js';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export function hpBar(hp, maxHp, cls = '') {
  const pct = Math.max(0, Math.min(100, (hp / maxHp) * 100));
  return `<div class="hpbar ${cls}"><div class="hpfill" style="width:${pct}%"></div>
    <span class="hptext">${hp} / ${maxHp}</span></div>`;
}

function statusChips(unit) {
  const chips = [];
  if (unit.block > 0) chips.push(`<span class="chip chip-block">${icon('shield', 'chip-icon')}${unit.block}</span>`);
  if (unit.strength > 0) chips.push(`<span class="chip chip-str">${icon('up', 'chip-icon')}${unit.strength} Str</span>`);
  if (unit.vulnerable > 0) chips.push(`<span class="chip chip-vuln">Vulnerable ${unit.vulnerable}</span>`);
  if (unit.weak > 0) chips.push(`<span class="chip chip-weak">Weak ${unit.weak}</span>`);
  if (unit.ember > 0) chips.push(`<span class="chip chip-ember">${icon('flame', 'chip-icon')}Ember ${unit.ember}</span>`);
  return chips.length ? `<div class="chips">${chips.join('')}</div>` : '';
}

export function cardEl(card, opts = {}) {
  const def = cardDef(card);
  const classes = ['card', `rarity-${def.rarity}`, `type-${def.type}`];
  if (opts.selected) classes.push('selected');
  if (opts.unplayable) classes.push('unplayable');
  if (opts.small) classes.push('card-small');
  const attrs = opts.action
    ? `data-action="${opts.action}" data-uid="${card.uid}" role="button" tabindex="0"`
    : '';
  return `<div class="${classes.join(' ')}" ${attrs} title="${esc(def.name)}">
    <div class="card-cost">${def.cost}</div>
    <div class="card-name">${esc(def.name)}${card.upgraded ? '<span class="up-mark">+</span>' : ''}</div>
    <div class="card-art art-${def.type}">${icon(def.icon, 'card-icon')}</div>
    <div class="card-type">${def.type} · ${def.rarity}</div>
    <div class="card-text">${cardText(card)}</div>
  </div>`;
}

export function relicRow(run) {
  if (!run.relics.length) return '<div class="relics relics-empty">No relics yet</div>';
  return `<div class="relics">${run.relics.map((id) => {
    const relic = RELICS_BY_ID[id];
    return `<span class="relic" title="${esc(relic.name)} — ${esc(relic.text)}">${icon(relic.icon, 'relic-icon')}</span>`;
  }).join('')}</div>`;
}

export function topBar(state) {
  const { run } = state;
  return `<header class="topbar">
    <div class="brand">${icon('lantern', 'brand-icon')} LANTERNFALL</div>
    <div class="top-stats">
      <span class="stat stat-hp">${icon('heart', 'stat-icon')} ${run.hp}/${run.maxHp}</span>
      <span class="stat stat-gold">${icon('coin', 'stat-icon')} ${run.gold}</span>
      <span class="stat">${icon('chart', 'stat-icon')} Floor ${Math.max(1, run.floor)}</span>
      <button class="stat stat-btn" data-action="view-deck">${icon('star', 'stat-icon')} Deck ${run.deck.length}</button>
      <button class="stat stat-btn" data-action="toggle-mute">${state.muted ? 'Sound off' : 'Sound on'}</button>
    </div>
    ${relicRow(run)}
  </header>`;
}

export function renderTitle(state) {
  return `<div class="screen title-screen">
    <div class="title-lantern">${icon('lantern', 'title-icon')}</div>
    <h1 class="game-title">LANTERNFALL</h1>
    <p class="tagline">The lighthouse drowned. The light did not.<br>
    Descend nine floors with a deck of sparks and tides, and put the Hollow Keeper out.</p>
    <button class="btn btn-big" data-action="new-run">Begin the descent</button>
    <div class="title-how">
      <div><b>Build</b> — win battles, draft 1 of 3 cards, hunt relics from elites.</div>
      <div><b>Read intents</b> — every enemy shows its next move. Block the big ones.</div>
      <div><b>Choose the road</b> — rest, shop, gamble on strange rooms, face the boss.</div>
    </div>
    <p class="title-keys">Click a card, then a target · Keys 1–9 play cards · Space ends turn</p>
  </div>`;
}

export function renderMap(state) {
  const { run } = state;
  const map = run.map;
  const reachable = new Set(reachableNodes(map, run.currentNodeId).map((n) => n.id));
  const rows = [...map.rows].reverse();
  const pos = (node) => ({ x: node.x * 100, y: 6 + (map.rows.length + 1 - node.floor) * 10.4 });
  let edges = '';
  for (const node of [...map.rows.flat()]) {
    for (const nextId of node.next) {
      const target = map.byId[nextId];
      const a = pos(node); const b = pos(target);
      const walked = node.visited && target.visited;
      edges += `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" class="edge${walked ? ' edge-walked' : ''}"/>`;
    }
  }
  const bossPos = pos(map.boss);
  const nodeBtn = (node) => {
    const p = pos(node);
    const meta = NODE_TYPES[node.type];
    const stateCls = node.id === run.currentNodeId ? 'node-current'
      : reachable.has(node.id) ? 'node-open'
      : node.visited ? 'node-done' : 'node-locked';
    const action = reachable.has(node.id) ? `data-action="enter-node" data-node="${node.id}"` : '';
    return `<button class="map-node node-${node.type} ${stateCls}" style="left:${p.x}%;top:${p.y}%"
      ${action} title="${meta.label}">${icon(meta.icon, 'node-icon')}
      <span class="node-label">${meta.label}</span></button>`;
  };
  return `<div class="screen map-screen">
    ${topBar(state)}
    <h2 class="screen-title">The Descent</h2>
    <p class="screen-sub">${run.currentNodeId ? 'Choose your next room.' : 'Pick a door to begin. Every road ends at the Hollow Keeper.'}</p>
    <div class="map-board">
      <svg class="map-edges" viewBox="0 0 100 100" preserveAspectRatio="none">${edges}</svg>
      <div class="map-boss" style="left:${bossPos.x}%;top:${bossPos.y}%">${nodeBtn(map.boss)}</div>
      ${rows.flat().map(nodeBtn).join('')}
    </div>
    <div class="map-legend">${Object.values(NODE_TYPES).map((m) =>
      `<span>${icon(m.icon, 'legend-icon')} ${m.label}</span>`).join('')}</div>
  </div>`;
}

function enemyEl(state, enemy, index) {
  const dead = enemy.hp <= 0;
  const kind = intentKind(enemy);
  const intentIcon = kind === 'attack' ? 'sword' : kind === 'defend' ? 'shield' : 'star';
  return `<div class="enemy${dead ? ' enemy-dead' : ''}${state.selectedCard ? ' enemy-targetable' : ''}"
      data-action="target-enemy" data-index="${index}" id="enemy-${index}">
    ${dead ? '' : `<div class="intent intent-${kind}" title="${esc(enemy.intent?.label || '')}">
      ${icon(intentIcon, 'intent-icon')}<span>${intentText(enemy)}</span>
      <small>${esc(enemy.intent?.label || '')}</small></div>`}
    <div class="enemy-art">${enemyArt(enemy.art)}</div>
    <div class="enemy-name">${esc(enemy.name)}</div>
    ${hpBar(enemy.hp, enemy.maxHp, 'hpbar-enemy')}
    ${statusChips(enemy)}
  </div>`;
}

export function renderBattle(state) {
  const { run, combat } = state;
  const incoming = incomingDamage(combat);
  const energyPips = Array.from({ length: Math.max(combat.maxEnergy, combat.energy) }, (_, i) =>
    `<span class="energy-pip${i < combat.energy ? ' lit' : ''}">${icon('flame', 'pip-icon')}</span>`).join('');
  const hand = combat.hand.map((card, i) => {
    const def = cardDef(card);
    return `<div class="hand-slot" style="--i:${i};--n:${combat.hand.length}">
      ${cardEl(card, {
        action: 'select-card',
        selected: state.selectedCardUid === card.uid,
        unplayable: def.cost > combat.energy,
      })}
      <div class="hand-key">${i + 1}</div>
    </div>`;
  }).join('');
  const banner = state.banner ? `<div class="turn-banner">${esc(state.banner)}</div>` : '';
  return `<div class="screen battle-screen">
    ${topBar(state)}
    ${banner}
    <div class="battle-field">
      <div class="keeper" id="keeper">
        <div class="keeper-art">${KEEPER_ART}</div>
        <div class="enemy-name">The Keeper</div>
        ${hpBar(run.hp, run.maxHp)}
        ${statusChips(combat)}
        ${combat.powers.blockPerTurn || combat.powers.emberOnAttack || combat.powers.drawPerTurn
          ? `<div class="chips">
              ${combat.powers.blockPerTurn ? `<span class="chip chip-power">Barnacle +${combat.powers.blockPerTurn} Block/turn</span>` : ''}
              ${combat.powers.emberOnAttack ? `<span class="chip chip-power">Kindled +${combat.powers.emberOnAttack} Ember</span>` : ''}
              ${combat.powers.drawPerTurn ? `<span class="chip chip-power">Oath +${combat.powers.drawPerTurn} draw</span>` : ''}
            </div>` : ''}
      </div>
      <div class="enemies">${combat.enemies.map((e, i) => enemyEl(state, e, i)).join('')}</div>
    </div>
    <div class="battle-hud">
      <div class="pile pile-draw" title="Draw pile">${icon('star', 'pile-icon')}<b>${combat.drawPile.length}</b><small>draw</small></div>
      <div class="energy-box">
        <div class="energy-pips">${energyPips}</div>
        <div class="energy-text">${combat.energy} / ${combat.maxEnergy} energy</div>
        ${incoming > 0 ? `<div class="incoming">Incoming ${incoming}${combat.block ? ` · Block ${combat.block}` : ''}</div>` : '<div class="incoming incoming-safe">No attack incoming</div>'}
      </div>
      <button class="btn btn-end" data-action="end-turn">End Turn<br><small>Space</small></button>
      <div class="pile pile-discard" title="Discard pile">${icon('fog', 'pile-icon')}<b>${combat.discardPile.length}</b><small>discard</small></div>
    </div>
    <div class="hand">${hand || '<div class="hand-empty">No cards in hand — end your turn.</div>'}</div>
    <div class="battle-hint">${state.selectedCard
      ? 'Choose a target…' : 'Click a card to play it. Turn ' + combat.turn + '.'}</div>
  </div>`;
}

export function renderReward(state) {
  const { reward } = state;
  return `<div class="screen reward-screen">
    ${topBar(state)}
    <h2 class="screen-title">Victory</h2>
    <p class="screen-sub">The room goes quiet. Take what the tide left:
      <b class="gold-text">${reward.gold} gold</b>${reward.relic
        ? ` and the <b>${esc(reward.relic.name)}</b> relic` : ''}.</p>
    ${reward.relic ? `<div class="reward-relic">${icon(reward.relic.icon, 'reward-relic-icon')}
      <div><b>${esc(reward.relic.name)}</b><br>${esc(reward.relic.text)}</div></div>` : ''}
    <h3 class="reward-heading">Add a card to your deck</h3>
    <div class="card-row">${reward.cards.map((def) =>
      cardEl({ uid: -1, id: def.id, upgraded: false }, { action: 'take-card' })
        .replace('data-uid="-1"', `data-card="${def.id}"`)).join('')}</div>
    <button class="btn" data-action="skip-card">Skip — keep the deck lean</button>
  </div>`;
}

export function renderRest(state) {
  const { run } = state;
  return `<div class="screen rest-screen">
    ${topBar(state)}
    <div class="rest-art">${icon('flame', 'rest-icon')}</div>
    <h2 class="screen-title">A Dry Landing</h2>
    <p class="screen-sub">A brazier still burns here, against all reason. Rest, or hone a card in its flame.</p>
    <div class="choice-row">
      <button class="btn btn-choice" data-action="rest-heal">Rest<br><small>Heal ${restHealAmount(run)} HP (${run.hp}/${run.maxHp})</small></button>
      <button class="btn btn-choice" data-action="rest-upgrade">Hone a card<br><small>Upgrade one card permanently</small></button>
    </div>
  </div>`;
}

export function renderShop(state) {
  const { run, shop } = state;
  const cardBtn = (item, i) => `<div class="shop-item${item.sold ? ' sold' : ''}">
      ${cardEl({ uid: -1, id: item.def.id, upgraded: false }, {})}
      <button class="btn btn-buy" data-action="buy-card" data-index="${i}"
        ${item.sold || run.gold < item.price ? 'disabled' : ''}>
        ${item.sold ? 'Sold' : `${icon('coin', 'stat-icon')} ${item.price}`}</button>
    </div>`;
  return `<div class="screen shop-screen">
    ${topBar(state)}
    <h2 class="screen-title">The Peddler's Stall</h2>
    <p class="screen-sub">"Dry goods," the peddler says, standing in ankle-deep water. "Mostly."</p>
    <div class="card-row">${shop.cards.map(cardBtn).join('')}</div>
    <div class="shop-extras">
      ${shop.relic ? `<div class="shop-relic${shop.relic.sold ? ' sold' : ''}">
        ${icon(shop.relic.def.icon, 'reward-relic-icon')}
        <div><b>${esc(shop.relic.def.name)}</b><br>${esc(shop.relic.def.text)}</div>
        <button class="btn btn-buy" data-action="buy-relic"
          ${shop.relic.sold || run.gold < shop.relic.price ? 'disabled' : ''}>
          ${shop.relic.sold ? 'Sold' : `${shop.relic.price} gold`}</button>
      </div>` : ''}
      <button class="btn btn-choice" data-action="shop-remove"
        ${shop.removalUsed || run.gold < shop.removalPrice ? 'disabled' : ''}>
        Card removal<br><small>${shop.removalUsed ? 'Already used' : `${shop.removalPrice} gold — thin the deck`}</small></button>
    </div>
    <button class="btn btn-big" data-action="leave-room">Back to the stairs</button>
  </div>`;
}

export function renderEvent(state) {
  const { event, run } = state;
  if (state.eventOutcome) {
    return `<div class="screen event-screen">
      ${topBar(state)}
      <h2 class="screen-title">${esc(event.title)}</h2>
      <p class="event-body">${esc(state.eventOutcome)}</p>
      <button class="btn btn-big" data-action="leave-room">Onward</button>
    </div>`;
  }
  return `<div class="screen event-screen">
    ${topBar(state)}
    <div class="rest-art">${icon('question', 'rest-icon')}</div>
    <h2 class="screen-title">${esc(event.title)}</h2>
    <p class="event-body">${esc(event.body)}</p>
    <div class="choice-col">${event.choices.map((choice, i) => {
      const blocked = choice.can && !choice.can(run);
      return `<button class="btn btn-choice btn-wide" data-action="event-choice" data-index="${i}" ${blocked ? 'disabled' : ''}>
        ${esc(choice.label)}<br><small>${esc(choice.detail)}</small></button>`;
    }).join('')}</div>
  </div>`;
}

export function renderEnd(state) {
  const { run, won } = state;
  const s = run.stats;
  const minutes = Math.max(1, Math.round((Date.now() - run.startedAt) / 60000));
  const rows = [
    ['Floors descended', run.floor],
    ['Battles won', s.battlesWon],
    ['Elites felled', s.elitesWon],
    ['Cards drafted', s.cardsTaken],
    ['Relics carried', run.relics.length],
    ['Gold earned', s.goldEarned],
    ['Deck size', run.deck.length],
    ['Time', `${minutes} min`],
  ];
  return `<div class="screen end-screen">
    <div class="title-lantern">${icon(won ? 'lantern' : 'flame', 'title-icon')}</div>
    <h1 class="game-title ${won ? '' : 'title-dim'}">${won ? 'THE LIGHT HOLDS' : 'THE LIGHT GOES OUT'}</h1>
    <p class="tagline">${won
      ? 'The Hollow Keeper sets down its lantern at last. Yours burns on, nine floors down, steady as a heartbeat.'
      : `The water closes over floor ${run.floor}. Somewhere above, a new keeper is lighting the lamp.`}</p>
    <div class="end-stats">${rows.map(([k, v]) =>
      `<div class="end-stat"><span>${k}</span><b>${v}</b></div>`).join('')}
      <div class="end-stat end-score"><span>Score</span><b>${runScore(run, won)}</b></div>
    </div>
    ${relicRow(run)}
    <button class="btn btn-big" data-action="new-run">Descend again</button>
  </div>`;
}

/** Overlay: full deck list, or a pick-one-card mode (upgrade / remove). */
export function renderOverlay(state) {
  if (!state.overlay) return '';
  const { run, overlay } = state;
  const title = overlay === 'deck' ? `Your deck (${run.deck.length} cards)`
    : overlay === 'upgrade' ? 'Choose a card to upgrade'
    : 'Choose a card to remove';
  const cards = run.deck.slice()
    .sort((a, b) => cardDef(a).name.localeCompare(cardDef(b).name));
  const action = overlay === 'deck' ? null : 'pick-card';
  return `<div class="overlay" data-action="close-overlay">
    <div class="overlay-panel" data-action="noop">
      <h3>${title}</h3>
      <div class="deck-grid">${cards.map((card) => {
        const dim = overlay === 'upgrade' && card.upgraded;
        return `<div class="${dim ? 'card-dim' : ''}">${cardEl(card, { action: dim ? null : action, small: true })}</div>`;
      }).join('')}</div>
      <button class="btn" data-action="close-overlay">Close</button>
    </div>
  </div>`;
}

export function render(state) {
  const screens = {
    title: renderTitle, map: renderMap, battle: renderBattle,
    reward: renderReward, rest: renderRest, shop: renderShop,
    event: renderEvent, end: renderEnd,
  };
  return (screens[state.screen] || renderTitle)(state) + renderOverlay(state);
}
