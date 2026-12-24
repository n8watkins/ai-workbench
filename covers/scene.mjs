// Shared pieces for the AI Workbench event covers.
// Everything is drawn as SVG, so covers stay sharp and need no stock art.
// Add an event in draw.mjs. Add a new scene or background here.

export const C = {
  midnight: '#061a3a',
  deep: '#0a2a66',
  blue: '#1d5bff',
  cyan: '#19dbf4',
  glass: '#93efdb',
  ice: '#e2f4fb',
  white: '#ffffff',
  coral: '#ff7d68',
  sand: '#ffd9a8',
};

// A bench with splayed legs, like the table in the logo.
const bench = (top, legs) => `
  <g>
    <path d="M250 902 L322 902 L268 1100 L182 1100 Z" fill="${legs}"/>
    <path d="M758 902 L830 902 L898 1100 L812 1100 Z" fill="${legs}"/>
    <rect x="70" y="856" width="940" height="62" rx="31" fill="${top}"/>
  </g>`;

const line = (x, y, w, fill, h = 16) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${fill}"/>`;

const star = (cx, cy, r, fill) => {
  const pts = Array.from({ length: 10 }, (_, i) => {
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const d = i % 2 ? r * 0.44 : r;
    return `${(cx + d * Math.cos(a)).toFixed(1)},${(cy + d * Math.sin(a)).toFixed(1)}`;
  });
  return `<polygon points="${pts.join(' ')}" fill="${fill}" stroke="${fill}" stroke-width="5" stroke-linejoin="round"/>`;
};

const SOFT = '#9fb6cf';

export const objects = {
  // Phone with a customer question and a finished reply, plus a five-star review and a tear-off pad.
  customer: () => `
    <g transform="translate(384 474) rotate(-5) scale(.9)">
      <rect x="0" y="0" width="286" height="430" rx="44" fill="${C.midnight}"/>
      <rect x="16" y="16" width="254" height="398" rx="32" fill="${C.white}"/>
      <rect x="104" y="30" width="78" height="14" rx="7" fill="${C.midnight}"/>
      <path d="M36 74 h150 a24 24 0 0 1 24 24 v30 a24 24 0 0 1 -24 24 h-126 l-24 20 z" fill="${C.ice}"/>
      ${line(60, 92, 118, C.deep)}${line(60, 120, 80, C.deep)}
      <path d="M250 196 h-168 a24 24 0 0 0 -24 24 v92 a24 24 0 0 0 24 24 h144 l24 20 z" fill="${C.cyan}"/>
      ${line(82, 218, 140, C.midnight)}${line(82, 246, 116, C.midnight)}${line(82, 274, 132, C.midnight)}${line(82, 302, 64, C.midnight)}
    </g>
    <g transform="translate(724 641) rotate(6)">
      <rect width="238" height="194" rx="24" fill="${C.white}"/>
      ${[0, 1, 2, 3, 4].map((i) => star(41 + i * 39, 50, 16, C.coral)).join('')}
      ${line(26, 92, 186, C.midnight, 14)}${line(26, 122, 138, SOFT, 14)}${line(26, 152, 162, SOFT, 14)}
    </g>
    <g transform="translate(150 714)">
      <rect x="0" y="0" width="150" height="142" rx="18" fill="${C.sand}"/>
      <rect x="0" y="0" width="150" height="36" rx="18" fill="${C.midnight}"/>
      <rect x="0" y="18" width="150" height="18" fill="${C.midnight}"/>
      ${line(24, 58, 100, C.midnight, 12)}${line(24, 84, 72, C.midnight, 12)}${line(24, 110, 88, C.midnight, 12)}
    </g>`,
  // A voice note on a phone, and the written estimate it turns into.
  voice: () => `
    <g transform="translate(206 474) rotate(-5) scale(.9)">
      <rect x="0" y="0" width="286" height="430" rx="44" fill="${C.midnight}"/>
      <rect x="16" y="16" width="254" height="398" rx="32" fill="${C.deep}"/>
      <rect x="104" y="30" width="78" height="14" rx="7" fill="${C.midnight}"/>
      ${[42, 86, 128, 70, 150, 104, 58, 118, 46].map((h, i) => `<rect x="${41 + i * 24}" y="${150 - h / 2}" width="12" height="${h}" rx="6" fill="${C.cyan}"/>`).join('')}
      <circle cx="143" cy="318" r="58" fill="${C.coral}"/>
      <rect x="128" y="284" width="30" height="48" rx="15" fill="${C.white}"/>
      <path d="M116 318 a27 27 0 0 0 54 0 M143 345 v12" fill="none" stroke="${C.white}" stroke-width="8" stroke-linecap="round"/>
    </g>
    <g transform="translate(566 454) rotate(4) scale(.96)">
      <rect width="306" height="400" rx="28" fill="${C.midnight}"/>
      <rect x="18" y="30" width="270" height="352" rx="14" fill="${C.white}"/>
      <rect x="98" y="-14" width="110" height="60" rx="18" fill="${C.blue}"/><circle cx="153" cy="10" r="11" fill="${C.white}"/>
      ${[86, 142, 198].map((y) => `${line(42, y, 118, C.midnight, 15)}${line(42, y + 24, 78, SOFT, 13)}<rect x="196" y="${y - 6}" width="68" height="34" rx="9" fill="none" stroke="${SOFT}" stroke-width="6" stroke-dasharray="9 9"/>`).join('')}
      <rect x="42" y="256" width="222" height="7" rx="3.5" fill="${SOFT}"/>
      ${line(42, 294, 82, C.midnight, 20)}<rect x="162" y="282" width="102" height="44" rx="11" fill="${C.cyan}"/>
    </g>
    <g transform="translate(905 647) rotate(16) scale(.88)">
      <path d="M0 0 a62 62 0 0 1 32 -56 v58 l28 18 l28 -18 v-58 a62 62 0 0 1 -28 116 v152 a28 28 0 0 1 -56 0 v-152 a62 62 0 0 1 -4 -60 z" transform="translate(-10 0)" fill="${C.blue}"/>
      <circle cx="22" cy="206" r="10" fill="${C.midnight}" opacity=".55"/>
    </g>`,
  // A grant form with one answer finished, and a cup of pencils.
  grant: () => `
    <g transform="translate(262 478) rotate(-4) scale(.92)">
      <rect width="372" height="414" rx="28" fill="${C.white}"/>
      ${line(38, 44, 176, C.midnight, 20)}
      ${line(38, 92, 250, SOFT, 14)}
      <rect x="38" y="124" width="296" height="138" rx="18" fill="${C.cyan}"/>
      ${line(60, 148, 246, C.midnight, 14)}${line(60, 176, 214, C.midnight, 14)}${line(60, 204, 232, C.midnight, 14)}${line(60, 232, 128, C.midnight, 14)}
      ${line(38, 290, 214, SOFT, 14)}
      <rect x="41" y="321" width="290" height="56" rx="15" fill="none" stroke="${SOFT}" stroke-width="6" stroke-dasharray="12 11"/>
      <circle cx="334" cy="124" r="40" fill="${C.blue}"/><path d="M315 125 l13 14 l25 -30" fill="none" stroke="${C.white}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g transform="translate(728 606)">
      <g transform="translate(34 -56) rotate(-9 16 180)"><rect width="32" height="180" rx="6" fill="${C.coral}"/><path d="M0 6 l16 -44 l16 44 z" fill="${C.sand}"/><path d="M10 -22 l6 -16 l6 16 z" fill="${C.midnight}"/></g>
      <g transform="translate(92 -26) rotate(12 16 160)"><rect width="32" height="160" rx="6" fill="${C.blue}"/><path d="M0 6 l16 -44 l16 44 z" fill="${C.sand}"/><path d="M10 -22 l6 -16 l6 16 z" fill="${C.midnight}"/></g>
      <path d="M0 92 h158 l-14 136 a24 24 0 0 1 -24 22 h-82 a24 24 0 0 1 -24 -22 z" fill="${C.midnight}"/>
      <path d="M79 196 c-34 -20 -44 -40 -34 -54 c10 -13 27 -9 34 5 c7 -14 24 -18 34 -5 c10 14 0 34 -34 54 z" fill="${C.coral}"/>
    </g>`,
  // An appointment book with one open slot, and a polish bottle.
  slots: () => `
    <g transform="translate(227 472) scale(.95)">
      <rect width="500" height="404" rx="30" fill="${C.white}"/>
      <path d="M0 30 a30 30 0 0 1 30 -30 h440 a30 30 0 0 1 30 30 v50 h-500 z" fill="${C.midnight}"/>
      <rect x="96" y="-22" width="22" height="58" rx="11" fill="${C.blue}"/><rect x="382" y="-22" width="22" height="58" rx="11" fill="${C.blue}"/>
      ${[0, 1, 2].map((r) => [0, 1, 2].map((c) => {
        const x = 32 + c * 150; const y = 108 + r * 94;
        if (r === 1 && c === 1) return `<rect x="${x - 4}" y="${y - 4}" width="144" height="82" rx="18" fill="#fff0ec" stroke="${C.coral}" stroke-width="9" stroke-dasharray="17 12"/><path d="M${x + 68} ${y + 19} v36 M${x + 50} ${y + 37} h36" stroke="${C.coral}" stroke-width="11" stroke-linecap="round"/>`;
        return `<rect x="${x}" y="${y}" width="136" height="74" rx="16" fill="${C.ice}"/>${line(x + 18, y + 20, 74, C.blue, 13)}${line(x + 18, y + 43, 52, SOFT, 13)}`;
      }).join('')).join('')}
    </g>
    <g transform="translate(778 644)">
      <rect x="36" y="-34" width="54" height="124" rx="16" fill="${C.midnight}"/>
      <rect x="0" y="78" width="126" height="134" rx="30" fill="${C.blue}"/>
      <rect x="20" y="104" width="18" height="74" rx="9" fill="${C.white}" opacity=".45"/>
    </g>`,
  // Megaphone with one notice turning into several formats.
  megaphone: () => `
    <g transform="translate(140 542)">
      <path d="M0 118 h86 l210 -112 v288 l-210 -112 h-86 z" fill="${C.midnight}" stroke="${C.midnight}" stroke-width="20" stroke-linejoin="round"/>
      <rect x="296" y="-14" width="30" height="328" rx="15" fill="${C.blue}"/>
      <path d="M34 188 h62 l24 100 a16 16 0 0 1 -16 12 h-40 a16 16 0 0 1 -16 -12 z" fill="${C.blue}"/>
    </g>
    <g transform="translate(536 470) rotate(-7)">
      <rect width="170" height="214" rx="20" fill="${C.white}"/><rect x="22" y="24" width="126" height="78" rx="10" fill="${C.cyan}"/>
      ${line(22, 122, 126, C.midnight, 13)}${line(22, 148, 90, C.midnight, 13)}${line(22, 174, 108, C.midnight, 13)}
    </g>
    <g transform="translate(742 452) rotate(6)">
      <path d="M0 24 a24 24 0 0 1 24 -24 h172 a24 24 0 0 1 24 24 v94 a24 24 0 0 1 -24 24 h-118 l-40 36 v-36 h-14 a24 24 0 0 1 -24 -24 z" fill="${C.blue}"/>
      ${line(32, 36, 152, C.white, 14)}${line(32, 64, 116, C.white, 14)}${line(32, 92, 134, C.white, 14)}
    </g>
    <g transform="translate(716 692)">
      <rect width="240" height="164" rx="20" fill="${C.midnight}"/><path d="M20 26 l100 78 l100 -78" fill="none" stroke="${C.white}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <circle cx="936" cy="688" r="34" fill="${C.coral}"/>`,
  // Laptop with the first box checked, next to a coffee mug.
  laptop: () => `
    <g transform="translate(206 482)">
      <rect x="0" y="0" width="556" height="344" rx="34" fill="${C.midnight}"/>
      <rect x="22" y="22" width="512" height="300" rx="18" fill="${C.white}"/>
      <rect x="-60" y="336" width="676" height="38" rx="19" fill="${C.deep}"/>
      <rect x="62" y="64" width="86" height="86" rx="20" fill="${C.blue}"/>
      <path d="M84 108 l17 18 l30 -36" fill="none" stroke="${C.white}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>
      ${line(176, 84, 292, C.midnight, 18)}${line(176, 116, 206, SOFT, 18)}
      <rect x="62" y="186" width="86" height="86" rx="20" fill="none" stroke="${SOFT}" stroke-width="9"/>
      ${line(176, 206, 250, SOFT, 18)}${line(176, 238, 162, SOFT, 18)}
    </g>
    <g transform="translate(842 716) scale(.9)">
      <path d="M0 0 h112 v116 a40 40 0 0 1 -40 40 h-32 a40 40 0 0 1 -40 -40 z" fill="${C.coral}"/>
      <path d="M108 30 h16 a34 34 0 0 1 0 68 h-16" fill="none" stroke="${C.coral}" stroke-width="17"/>
    </g>`,
  // Resume and a practice conversation.
  resume: () => `
    <g transform="translate(244 480) rotate(-5) scale(.94)">
      <rect width="300" height="404" rx="26" fill="${C.white}"/>
      ${line(36, 52, 172, C.blue, 30)}
      ${line(36, 102, 122, SOFT, 15)}${line(36, 132, 152, SOFT, 15)}
      ${line(36, 196, 228, C.midnight, 15)}${line(36, 226, 196, SOFT, 15)}${line(36, 256, 214, SOFT, 15)}
      ${line(36, 300, 228, C.midnight, 15)}${line(36, 330, 172, SOFT, 15)}${line(36, 360, 204, SOFT, 15)}
    </g>
    <g transform="translate(596 474)">
      <path d="M0 34 a34 34 0 0 1 34 -34 h238 a34 34 0 0 1 34 34 v84 a34 34 0 0 1 -34 34 h-176 l-52 46 v-46 h-10 a34 34 0 0 1 -34 -34 z" fill="${C.blue}"/>
      ${line(42, 44, 222, C.white, 18)}${line(42, 82, 154, C.white, 18)}
    </g>
    <g transform="translate(636 672)">
      <path d="M306 28 a28 28 0 0 0 -28 -28 h-222 a28 28 0 0 0 -28 28 v70 a28 28 0 0 0 28 28 h166 l48 40 v-40 h8 a28 28 0 0 0 28 -28 z" fill="${C.midnight}"/>
      ${line(66, 38, 200, C.cyan, 16)}${line(66, 72, 128, C.cyan, 16)}
    </g>`,
  // Laptop with code on the screen, next to a wrapped gift.
  build: () => `
    <g transform="translate(196 482)">
      <rect x="0" y="0" width="520" height="344" rx="34" fill="${C.white}"/>
      <rect x="22" y="22" width="476" height="300" rx="18" fill="${C.deep}"/>
      <rect x="-54" y="336" width="628" height="38" rx="19" fill="#b9d4ee"/>
      <path d="M178 112 l-70 62 l70 62 M342 112 l70 62 l-70 62 M288 92 l-56 164" fill="none" stroke="${C.cyan}" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g transform="translate(792 640)">
      <rect x="0" y="66" width="164" height="150" rx="24" fill="${C.coral}"/>
      <rect x="0" y="66" width="164" height="50" rx="24" fill="${C.sand}"/><rect x="0" y="92" width="164" height="24" fill="${C.sand}"/>
      <rect x="66" y="66" width="32" height="150" fill="${C.white}"/>
      <path d="M82 66 c-52 -8 -66 -62 -30 -64 c28 0 30 40 30 64 c0 -24 2 -64 30 -64 c36 2 22 56 -30 64 z" fill="${C.white}"/>
    </g>`,
};

export const palettes = {
  cyan: { bg: C.cyan, title: C.midnight, sub: '#04324f', bench: C.white, legs: C.midnight, wave: '#5ce7f8' },
  blue: { bg: '#1448e0', title: C.white, sub: '#d6e6ff', bench: C.white, legs: '#0a2a86', wave: '#2a5ff2' },
  glass: { bg: C.glass, title: C.midnight, sub: '#0b4a4d', bench: C.white, legs: C.midnight, wave: '#b2f6e7' },
  sand: { bg: '#ffd08f', title: C.midnight, sub: '#5a3a12', bench: C.white, legs: C.midnight, wave: '#ffe0b3' },
  violet: { bg: '#b7adff', title: C.midnight, sub: '#2f2a6b', bench: C.blue, legs: C.midnight, wave: '#cdc6ff' },
  coral: { bg: '#ffb4a4', title: C.midnight, sub: '#5f2417', bench: C.midnight, legs: C.blue, wave: '#ffcabd' },
  ice: { bg: C.ice, title: C.midnight, sub: '#24506f', bench: C.midnight, legs: C.blue, wave: '#cdebf7' },
  midnight: { bg: C.midnight, title: C.white, sub: '#a9d8ef', bench: C.white, legs: C.blue, wave: '#0b2a5c' },
};

export function cover({ title, sub, palette, object, base = '', icon = 'icon.png', place = 'Los Angeles' }) {
  const p = palettes[palette];
  const lines = title.map((t) => `<span>${t}</span>`).join('');
  return `<!doctype html><html><head><meta charset="utf-8"><style>
  @font-face{font-family:"Space Grotesk";src:url("${base}node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2") format("woff2");font-weight:300 700}
  @font-face{font-family:"DM Sans";src:url("${base}node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2") format("woff2");font-weight:100 1000}
  *{box-sizing:border-box;margin:0}
  body{width:1080px;height:1080px;position:relative;overflow:hidden;background:${p.bg};font-family:"DM Sans",sans-serif}
  svg{position:absolute;inset:0;width:1080px;height:1080px}
  h1{position:absolute;left:70px;top:124px;font:700 118px/1.0 "Space Grotesk";letter-spacing:-.035em;color:${p.title}}
  h1 span{display:block;white-space:nowrap}
  .brand{position:absolute;left:70px;right:70px;top:50px;display:flex;align-items:center;gap:16px;font:700 30px/1 "Space Grotesk";color:${p.title}}
  .brand img{width:52px;height:52px;border-radius:13px;display:block}
  .brand em{margin-left:auto;font:600 28px/1 "DM Sans";font-style:normal;color:${p.sub}}
  .sub{position:absolute;left:74px;font:600 38px/1.2 "DM Sans";color:${p.sub}}
  </style></head><body>
  <svg viewBox="0 0 1080 1080" aria-hidden="true">
    <path d="M0 470 C 220 380 420 560 660 470 S 960 380 1080 440 V1080 H0 Z" fill="${p.wave}"/>
    ${bench(p.bench, p.legs)}
    ${objects[object]()}
  </svg>
  <div class="brand"><img src="${base}${icon}" alt=""><span>AI Workbench</span><em>${place}</em></div>
  <h1>${lines}</h1>
  <div class="sub" style="top:${124 + title.length * 118 + 18}px">${sub}</div>
  </body></html>`;
}
