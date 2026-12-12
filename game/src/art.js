// All art is hand-drawn inline SVG: silhouetted drowned things with lantern
// eyes, the keeper, and a glyph set for cards, relics and map rooms.

const EYE = (x, y, r = 4) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="#ffd97a"/><circle cx="${x}" cy="${y}" r="${r * 2.2}" fill="#ffb84d" opacity="0.25"/>`;

export const ENEMY_ART = {
  moth: `<svg viewBox="0 0 200 200"><ellipse cx="52" cy="86" rx="48" ry="30" fill="#3d4a6b" transform="rotate(-28 52 86)"/><ellipse cx="148" cy="86" rx="48" ry="30" fill="#46557a" transform="rotate(28 148 86)"/><ellipse cx="60" cy="128" rx="36" ry="20" fill="#2e3a57" transform="rotate(24 60 128)"/><ellipse cx="140" cy="128" rx="36" ry="20" fill="#354465" transform="rotate(-24 140 128)"/><circle cx="52" cy="80" r="9" fill="#7fd4c1" opacity="0.7"/><circle cx="148" cy="80" r="9" fill="#7fd4c1" opacity="0.7"/><ellipse cx="100" cy="112" rx="17" ry="42" fill="#232c44"/><circle cx="100" cy="66" r="15" fill="#2b3654"/>${EYE(94, 64)}${EYE(106, 64)}<path d="M92 54 Q78 34 64 30 M108 54 Q122 34 136 30" stroke="#8fa3c8" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`,
  husk: `<svg viewBox="0 0 200 200"><path d="M100 26 a24 24 0 1 1 -0.1 0 M64 66 Q100 48 136 66 L146 168 Q100 182 54 168 Z" fill="#33415e"/><path d="M64 84 Q34 104 40 140 M136 84 Q166 104 160 140" stroke="#33415e" stroke-width="17" fill="none" stroke-linecap="round"/><path d="M72 96 Q100 108 128 96 M70 126 Q100 138 130 126" stroke="#7fd4c1" stroke-width="3" fill="none" opacity="0.55"/><circle cx="100" cy="50" r="23" fill="#3d4d6e"/>${EYE(91, 48, 3.5)}${EYE(109, 48, 3.5)}<path d="M90 62 Q100 67 110 62" stroke="#10182b" stroke-width="3" fill="none"/></svg>`,
  imp: `<svg viewBox="0 0 200 200"><path d="M100 18 Q122 52 112 84 Q132 74 128 104 Q124 140 100 146 Q76 140 72 104 Q68 74 88 84 Q78 52 100 18Z" fill="#e8843a"/><path d="M100 58 Q114 82 108 104 Q100 122 92 104 Q86 82 100 58Z" fill="#ffd97a"/><ellipse cx="100" cy="158" rx="34" ry="16" fill="#e8e0cc"/><path d="M66 158 q34 14 68 0 l-4 18 q-30 10 -60 0Z" fill="#d8cdb2"/>${EYE(90, 112, 4)}${EYE(110, 112, 4)}<path d="M88 128 Q100 136 112 128" stroke="#7a3a10" stroke-width="3.5" fill="none" stroke-linecap="round"/></svg>`,
  wraith: `<svg viewBox="0 0 200 200"><path d="M100 22 Q142 40 140 96 Q152 140 128 172 Q116 142 102 170 Q88 140 74 172 Q50 140 60 96 Q58 40 100 22Z" fill="#2c5f5a" opacity="0.92"/><path d="M70 60 Q56 110 66 150 M130 60 Q144 110 134 150" stroke="#57b8a2" stroke-width="5" fill="none" opacity="0.6" stroke-linecap="round"/><circle cx="100" cy="66" r="24" fill="#1e4742"/>${EYE(90, 62, 4.5)}${EYE(110, 62, 4.5)}<ellipse cx="100" cy="84" rx="7" ry="11" fill="#0d2422"/><path d="M62 104 Q40 118 34 142 M138 104 Q160 118 166 142" stroke="#2c5f5a" stroke-width="13" fill="none" stroke-linecap="round"/></svg>`,
  gull: `<svg viewBox="0 0 200 200"><ellipse cx="100" cy="118" rx="44" ry="38" fill="#c9d4e2"/><path d="M62 104 Q22 78 12 40 Q52 52 78 84Z" fill="#aebdd2"/><path d="M138 104 Q178 78 188 40 Q148 52 122 84Z" fill="#bccadb"/><circle cx="100" cy="72" r="24" fill="#dde6f0"/><path d="M118 74 L152 84 L118 92Z" fill="#e8843a"/>${EYE(108, 66, 4)}<path d="M84 150 l-4 26 M116 150 l4 26" stroke="#e8843a" stroke-width="5" stroke-linecap="round"/><path d="M70 118 Q100 134 130 118" stroke="#8fa3c8" stroke-width="4" fill="none" opacity="0.7"/></svg>`,
  crab: `<svg viewBox="0 0 200 200"><ellipse cx="100" cy="124" rx="58" ry="40" fill="#8a4a3a"/><path d="M48 108 Q100 84 152 108 M52 132 Q100 112 148 132" stroke="#6e382b" stroke-width="5" fill="none"/><circle cx="38" cy="82" r="24" fill="#a3563f"/><circle cx="162" cy="82" r="24" fill="#a3563f"/><path d="M38 58 L30 38 M162 58 L170 38" stroke="#a3563f" stroke-width="10" stroke-linecap="round"/><path d="M84 92 V66 M116 92 V66" stroke="#6e382b" stroke-width="6" stroke-linecap="round"/>${EYE(84, 60, 5)}${EYE(116, 60, 5)}<circle cx="100" cy="118" r="13" fill="#ffd97a" opacity="0.9"/><circle cx="100" cy="118" r="24" fill="#ffb84d" opacity="0.22"/><path d="M52 156 l-22 18 M76 162 l-12 20 M148 156 l22 18 M124 162 l12 20" stroke="#8a4a3a" stroke-width="8" stroke-linecap="round"/></svg>`,
  eel: `<svg viewBox="0 0 200 200"><path d="M36 168 Q20 96 72 84 Q128 72 122 40 Q160 44 158 84 Q156 128 104 132 Q60 136 58 168Z" fill="#7fb8c9" opacity="0.75"/><path d="M36 168 Q20 96 72 84 Q128 72 122 40" stroke="#bfe6f2" stroke-width="4" fill="none" opacity="0.8"/><circle cx="140" cy="66" r="17" fill="#9fd0de" opacity="0.85"/>${EYE(146, 60, 4)}<path d="M150 78 l6 10 l6 -9 M138 82 l5 9 l6 -8" stroke="#eaf7fb" stroke-width="3" fill="none"/><circle cx="88" cy="104" r="6" fill="#eaf7fb" opacity="0.5"/><circle cx="70" cy="126" r="4" fill="#eaf7fb" opacity="0.5"/></svg>`,
  choir: `<svg viewBox="0 0 200 200"><path d="M100 30 Q132 30 136 74 L146 140 Q100 156 54 140 L64 74 Q68 30 100 30Z" fill="#5a4a72"/><path d="M54 140 Q100 156 146 140 L150 158 Q100 176 50 158Z" fill="#463a5c"/><circle cx="100" cy="148" r="11" fill="#c9a84c"/><circle cx="72" cy="84" r="15" fill="#6b5a88"/><circle cx="128" cy="84" r="15" fill="#6b5a88"/><circle cx="100" cy="66" r="17" fill="#77669a"/>${EYE(94, 62, 3.5)}${EYE(106, 62, 3.5)}${EYE(72, 82, 3)}${EYE(128, 82, 3)}<ellipse cx="100" cy="80" rx="5" ry="8" fill="#241c38"/><ellipse cx="72" cy="96" rx="4" ry="6" fill="#241c38"/><ellipse cx="128" cy="96" rx="4" ry="6" fill="#241c38"/></svg>`,
  golem: `<svg viewBox="0 0 200 200"><path d="M100 16 v34 M76 30 h48" stroke="#54627f" stroke-width="11" stroke-linecap="round"/><circle cx="100" cy="66" r="21" fill="#46536e"/>${EYE(92, 64, 4)}${EYE(108, 64, 4)}<path d="M58 92 Q100 76 142 92 L150 160 Q100 176 50 160Z" fill="#3a4763"/><path d="M58 100 Q24 120 30 158 M142 100 Q176 120 170 158" stroke="#3a4763" stroke-width="20" fill="none" stroke-linecap="round"/><path d="M30 158 q-16 4 -12 20 q14 8 26 -2 M170 158 q16 4 12 20 q-14 8 -26 -2" stroke="#54627f" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M74 116 h52 M78 138 h44" stroke="#7fd4c1" stroke-width="3" opacity="0.5"/></svg>`,
  widow: `<svg viewBox="0 0 200 200"><path d="M100 18 Q138 34 134 92 L150 178 Q100 192 50 178 L66 92 Q62 34 100 18Z" fill="#2a2438"/><path d="M100 18 Q126 40 122 96 Q100 108 78 96 Q74 40 100 18Z" fill="#3a3350" opacity="0.85"/><circle cx="100" cy="62" r="19" fill="#cfc4b8"/>${EYE(93, 60, 3.5)}${EYE(107, 60, 3.5)}<path d="M92 76 Q100 72 108 76" stroke="#5a4a52" stroke-width="3" fill="none"/><path d="M66 110 Q42 128 38 156 M134 110 Q158 128 162 156" stroke="#2a2438" stroke-width="14" fill="none" stroke-linecap="round"/><circle cx="162" cy="162" r="9" fill="#ffd97a"/><circle cx="162" cy="162" r="18" fill="#ffb84d" opacity="0.25"/></svg>`,
  keeper: `<svg viewBox="0 0 200 200"><path d="M100 14 L126 44 H74Z" fill="#1c2438"/><rect x="72" y="44" width="56" height="34" rx="6" fill="#141b2c"/><circle cx="100" cy="61" r="13" fill="#ffd97a"/><circle cx="100" cy="61" r="26" fill="#ffb84d" opacity="0.3"/><path d="M64 86 Q100 72 136 86 L148 182 Q100 196 52 182Z" fill="#232c44"/><path d="M64 96 Q30 118 36 156 M136 96 Q170 118 164 156" stroke="#232c44" stroke-width="19" fill="none" stroke-linecap="round"/><path d="M78 118 Q100 130 122 118 M76 146 Q100 158 124 146" stroke="#c9a84c" stroke-width="3.5" fill="none" opacity="0.8"/><circle cx="164" cy="162" r="10" fill="#ffd97a"/><circle cx="164" cy="162" r="20" fill="#ffb84d" opacity="0.28"/></svg>`,
};

export const KEEPER_ART = `<svg viewBox="0 0 200 200"><path d="M100 22 a20 20 0 1 1 -0.1 0" fill="#e8c39a"/><path d="M82 40 Q100 18 118 40Z" fill="#c9a84c"/><ellipse cx="100" cy="42" rx="34" ry="8" fill="#a8842f"/><path d="M66 72 Q100 58 134 72 L144 176 Q100 190 56 176Z" fill="#2e6b62"/><path d="M66 72 Q100 58 134 72 L138 104 Q100 92 62 104Z" fill="#378075"/><path d="M70 88 Q42 108 48 142" stroke="#2e6b62" stroke-width="17" fill="none" stroke-linecap="round"/><path d="M130 88 Q156 104 152 132" stroke="#2e6b62" stroke-width="17" fill="none" stroke-linecap="round"/><rect x="138" y="128" width="30" height="38" rx="5" fill="#3a2f1c"/><rect x="144" y="134" width="18" height="26" rx="3" fill="#ffd97a"/><circle cx="153" cy="147" r="26" fill="#ffb84d" opacity="0.35"/><path d="M146 128 q7 -10 14 0" stroke="#3a2f1c" stroke-width="4" fill="none"/><circle cx="92" cy="40" r="3" fill="#24303f"/><circle cx="108" cy="40" r="3" fill="#24303f"/><path d="M92 52 Q100 57 108 52" stroke="#8a5a3a" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`;

// Stroke glyphs, drawn in a 48x48 box, currentColor.
const GLYPHS = {
  spark: 'M26 4 L12 28 h10 L18 44 L38 18 H27 Z',
  wave: 'M4 30 Q14 16 24 30 T44 30 M4 40 Q14 28 24 40 T44 40',
  flare: 'M24 4 v10 M24 34 v10 M4 24 h10 M34 24 h10 M10 10 l7 7 M38 10 l-7 7 M10 38 l7 -7 M38 38 l-7 -7',
  hands: 'M14 42 V20 a5 5 0 0 1 10 0 V14 a5 5 0 0 1 10 0 v16 q0 12 -10 12 Z',
  gull: 'M6 30 Q18 14 30 26 Q38 16 44 18 Q36 24 34 32 Q20 40 6 30Z',
  splash: 'M24 6 Q36 22 36 30 a12 12 0 1 1 -24 0 Q12 22 24 6Z',
  anchor: 'M24 6 v30 M14 16 h20 M8 28 a16 14 0 0 0 32 0 M8 28 l-3 -8 M8 28 l8 -3 M40 28 l3 -8 M40 28 l-8 -3',
  ember: 'M24 4 Q34 18 32 28 a9 10 0 1 1 -16 0 Q16 18 24 4Z M24 24 q5 6 3 11 a4 5 0 1 1 -6 0 q-1 -5 3 -11Z',
  twin: 'M16 6 L8 24 h7 L12 42 L28 20 h-8 Z M34 6 L28 20 h6 L30 38 L42 18 h-7 Z',
  kelp: 'M16 44 Q10 30 18 20 Q26 10 18 4 M32 44 Q26 30 34 20 Q42 10 34 4',
  oil: 'M18 14 h12 M20 14 v-6 h8 v6 M16 22 q8 -6 16 0 v18 a4 4 0 0 1 -4 4 h-8 a4 4 0 0 1 -4 -4Z',
  breath: 'M6 18 h22 a7 7 0 1 0 -7 -7 M6 28 h28 a7 7 0 1 1 -7 7',
  ward: 'M24 4 L40 10 v14 q0 14 -16 20 Q8 38 8 24 V10Z M24 14 v18 M15 22 h18',
  candle: 'M24 6 q6 8 0 14 q-6 -6 0 -14Z M16 26 h16 v16 h-16Z M16 32 h16',
  storm: 'M14 34 a10 10 0 1 1 4 -19 a12 12 0 0 1 22 4 a9 9 0 0 1 -2 15Z M24 34 L18 44 h8 L20 48',
  harpoon: 'M8 40 L34 14 M34 6 l6 2 -2 6 M28 12 l8 8 M14 26 l6 6',
  kindle: 'M10 40 Q24 30 38 40 M16 40 Q14 26 24 16 Q34 26 32 40 M24 30 q4 4 0 8 q-4 -4 0 -8Z',
  iron: 'M10 38 Q10 16 24 8 Q38 16 38 38 M16 38 Q16 22 24 16 Q32 22 32 38',
  fog: 'M8 16 h32 M4 26 h40 M10 36 h28',
  wind: 'M4 20 q16 -12 30 -4 M8 32 q18 -8 34 0 M14 42 q12 -6 22 -2',
  wick: 'M14 42 h20 M18 42 V26 h12 v16 M24 26 q7 -8 0 -16 q-7 8 0 16Z',
  turns: 'M10 16 a15 15 0 0 1 26 -4 M38 32 a15 15 0 0 1 -26 4 M36 4 v9 h-9 M12 44 v-9 h9',
  shell: 'M8 38 a18 16 0 0 1 32 0Z M14 38 a12 10 0 0 1 20 0 M24 22 v16',
  gale: 'M6 14 h26 a6 6 0 1 0 -6 -6 M4 26 h34 a6 6 0 1 1 -6 6 M8 38 h20',
  bell: 'M24 8 a14 14 0 0 1 14 14 q0 10 4 14 H6 q4 -4 4 -14 a14 14 0 0 1 14 -14Z M19 42 a5 5 0 0 0 10 0',
  oath: 'M24 42 V18 M14 28 l10 -12 10 12 M10 42 h28',
  phoenix: 'M24 44 Q10 32 14 16 Q20 24 24 20 Q22 8 32 4 Q30 16 36 22 Q42 34 24 44Z',
  maelstrom: 'M24 8 a16 16 0 1 1 -16 16 a12 12 0 1 0 12 -12 a8 8 0 1 1 -8 8',
  lastlight: 'M24 4 l4 12 12 -4 -8 10 10 8 -13 1 2 13 -7 -10 -7 10 2 -13 -13 -1 10 -8 -8 -10 12 4Z',
  inferno: 'M24 44 Q8 34 12 18 Q18 26 22 20 Q20 6 32 2 Q30 14 38 20 Q44 36 24 44Z M24 36 q6 -6 2 -14 q8 6 4 14 q-3 4 -6 0Z',
  key: 'M30 8 a10 10 0 1 0 6 16 L44 32 M36 26 l6 -6 M40 30 l5 -5',
  flask: 'M20 6 h8 M22 6 v10 L12 36 a4 4 0 0 0 4 6 h16 a4 4 0 0 0 4 -6 L26 16 V6 M16 30 h16',
  feather: 'M38 6 Q16 10 10 34 L6 44 M38 6 Q40 28 18 38 M14 30 h12 M20 22 h12',
  lung: 'M24 6 v16 M24 22 q-14 -4 -16 10 q-1 10 8 10 q8 0 8 -12 M24 22 q14 -4 16 10 q1 10 -8 10 q-8 0 -8 -12',
  coin: 'M24 6 a18 18 0 1 0 0.1 0 M24 14 v20 M30 18 q-6 -4 -10 0 q-3 4 4 6 q8 2 5 7 q-3 4 -10 0',
  heart: 'M24 42 Q6 28 8 16 a9 9 0 0 1 16 -4 a9 9 0 0 1 16 4 q2 12 -16 26Z',
  pouch: 'M16 14 h16 M18 14 q-6 8 -4 18 q2 10 10 10 q8 0 10 -10 q2 -10 -4 -18 M16 20 h16',
  pocket: 'M10 10 h28 v14 q0 14 -14 18 Q10 38 10 24Z M10 18 h28',
  lantern: 'M18 8 h12 M20 8 q4 -5 8 0 M16 14 h16 l3 24 h-22Z M24 20 q6 6 0 12 q-6 -6 0 -12Z',
  glass: 'M16 6 h16 M18 6 q0 12 6 18 q6 -6 6 -18 M18 42 q0 -12 6 -18 q6 6 6 18 M14 42 h20',
  knife: 'M10 38 Q8 16 30 6 Q34 24 18 34 L12 42Z M14 32 l6 6',
  chart: 'M8 8 h32 v32 h-32Z M8 30 Q18 20 26 28 T40 24 M14 14 l4 4 M18 14 l-4 4',
  swords: 'M10 6 l22 22 M38 6 L16 28 M8 34 l6 6 M40 34 l-6 6 M30 30 l8 8 M18 30 l-8 8',
  skull: 'M24 6 a15 14 0 0 1 15 14 q0 8 -6 11 v7 h-18 v-7 q-6 -3 -6 -11 a15 14 0 0 1 15 -14Z M17 26 a3.5 4 0 1 0 0.1 0 M31 26 a3.5 4 0 1 0 0.1 0 M21 38 v5 M27 38 v5',
  flame: 'M24 4 Q36 18 34 30 a10 11 0 1 1 -20 0 Q12 18 24 4Z M24 26 q5 6 2 11 a4 5 0 1 1 -5 -1 q0 -5 3 -10Z',
  question: 'M16 16 a8 8 0 1 1 12 6 q-4 2 -4 8 M24 40 h.1',
  crown: 'M8 36 L6 16 l12 8 6 -14 6 14 12 -8 -2 20Z M10 42 h28',
  shield: 'M24 4 L40 10 v14 q0 14 -16 20 Q8 38 8 24 V10Z',
  sword: 'M36 6 L14 28 M12 22 l10 10 M10 34 l4 4 M8 40 l-2 2',
  up: 'M24 42 V10 M12 22 l12 -12 12 12',
  drop: 'M24 6 Q36 22 36 30 a12 12 0 1 1 -24 0 Q12 22 24 6Z',
  star: 'M24 6 l5 12 13 1 -10 9 3 13 -11 -7 -11 7 3 -13 -10 -9 13 -1Z',
};

export function icon(name, cls = 'icon') {
  const path = GLYPHS[name] || GLYPHS.star;
  return `<svg class="${cls}" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="${path}"/></svg>`;
}

export function enemyArt(art) {
  return ENEMY_ART[art] || ENEMY_ART.husk;
}
