/**
 * 向量插畫（SVG）。
 *
 * 專案沒有任何圖片檔，所有視覺都在這裡用程式畫出來：
 * 零版權疑慮、零外部請求、放大不失真，整份加起來也只有幾十 KB。
 * 日後若有實拍照片，把對應的 art* 函式換成 <img> 即可。
 *
 * 每次呼叫都會產生獨一無二的漸層 id，所以同一頁放很多張也不會互相干擾。
 */

const C = {
  skyTop: "#bfe6ff",
  skyLow: "#eaf7fb",
  sun: "#ffd978",
  cloud: "#ffffff",
  seaDeep: "#0a5f70",
  seaMid: "#11919b",
  seaLight: "#49c7c7",
  foam: "#e9fbfa",
  landDark: "#2f7d4f",
  landMid: "#46a06a",
  landLight: "#8fd0a0",
  sand: "#f4e3bf",
  sandShade: "#e4cd9e",
  rock: "#8e9c9c",
  rockDark: "#6a7a7b",
  shell: "#3d7a59",
  shellDark: "#2a5a42",
  skin: "#74b394",
  white: "#ffffff",
  red: "#e0594a",
  coralA: "#ff8f6d",
  coralB: "#f0a63f",
  coralC: "#e4698a",
  ink: "#10262c"
};

let seq = 0;
const uid = () => `a${(seq += 1).toString(36)}${Math.random().toString(36).slice(2, 6)}`;

/** 共用的天空＋海＋遠島背景。小張插畫都疊在這之上。 */
function backdrop(id, { horizon = 96, sand = false } = {}) {
  return `
    <defs>
      <linearGradient id="sky${id}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${C.skyTop}" />
        <stop offset="1" stop-color="${C.skyLow}" />
      </linearGradient>
      <linearGradient id="sea${id}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${C.seaLight}" />
        <stop offset="1" stop-color="${C.seaDeep}" />
      </linearGradient>
    </defs>
    <rect width="320" height="180" fill="url(#sky${id})" />
    <circle cx="268" cy="34" r="20" fill="${C.sun}" opacity="0.85" />
    <ellipse cx="70" cy="36" rx="34" ry="12" fill="${C.cloud}" opacity="0.75" />
    <ellipse cx="96" cy="30" rx="22" ry="10" fill="${C.cloud}" opacity="0.6" />
    <path d="M150 ${horizon} q34 -26 70 -2 q22 -14 48 2 Z" fill="${C.landMid}" opacity="0.55" />
    <rect y="${horizon}" width="320" height="${180 - horizon}" fill="url(#sea${id})" />
    <path d="M0 ${horizon + 12} q40 -8 80 0 t80 0 t80 0 t80 0 v8 H0 Z" fill="${C.foam}" opacity="0.4" />
    ${sand ? `<path d="M0 142 q80 -16 160 -4 t160 -6 v48 H0 Z" fill="${C.sand}" />` : ""}
  `;
}

/** 海龜。可指定位置、大小與左右翻轉。 */
function turtle(x, y, scale = 1, flip = false) {
  return `
    <g transform="translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})">
      <ellipse cx="-30" cy="-14" rx="15" ry="8" fill="${C.skin}" transform="rotate(-28 -30 -14)" />
      <ellipse cx="-28" cy="16" rx="13" ry="7" fill="${C.skin}" transform="rotate(26 -28 16)" />
      <ellipse cx="26" cy="14" rx="10" ry="6" fill="${C.skin}" transform="rotate(-24 26 14)" />
      <ellipse cx="0" cy="0" rx="34" ry="25" fill="${C.shell}" />
      <ellipse cx="0" cy="0" rx="34" ry="25" fill="none" stroke="${C.shellDark}" stroke-width="2.5" />
      <path d="M-16 -8 l10 -9 l11 7 l-3 12 l-13 2 Z" fill="${C.shellDark}" opacity="0.45" />
      <path d="M8 -12 l12 5 l1 12 l-12 3 l-4 -13 Z" fill="${C.shellDark}" opacity="0.35" />
      <path d="M-20 8 l12 1 l3 11 l-11 4 Z" fill="${C.shellDark}" opacity="0.3" />
      <circle cx="40" cy="-8" r="11" fill="${C.skin}" />
      <circle cx="45" cy="-11" r="2.2" fill="${C.ink}" />
    </g>
  `;
}

function fish(x, y, size, color) {
  return `
    <g transform="translate(${x} ${y}) scale(${size})">
      <ellipse cx="0" cy="0" rx="9" ry="5.5" fill="${color}" />
      <path d="M-9 0 l-7 -6 v12 Z" fill="${color}" />
      <circle cx="4" cy="-1.5" r="1.3" fill="${C.white}" />
    </g>
  `;
}

function coral(x, y, scale = 1) {
  return `
    <g transform="translate(${x} ${y}) scale(${scale})">
      <path d="M0 0 v-18 M0 -10 l-9 -9 M0 -12 l10 -10" stroke="${C.coralA}" stroke-width="5" stroke-linecap="round" fill="none" />
      <path d="M16 0 v-12 M16 -7 l7 -7" stroke="${C.coralC}" stroke-width="4" stroke-linecap="round" fill="none" />
      <path d="M-15 0 v-9" stroke="${C.coralB}" stroke-width="4" stroke-linecap="round" fill="none" />
    </g>
  `;
}

function lighthouse(x, y, scale = 1) {
  return `
    <g transform="translate(${x} ${y}) scale(${scale})">
      <path d="M-16 0 l5 -52 h22 l5 52 Z" fill="${C.white}" />
      <path d="M-13 -34 h26 l1 11 h-28 Z" fill="${C.red}" opacity="0.9" />
      <rect x="-11" y="-64" width="22" height="13" rx="2" fill="${C.rockDark}" />
      <path d="M-14 -64 h28 l-5 -8 h-18 Z" fill="${C.red}" />
      <circle cx="0" cy="-57" r="3.4" fill="${C.sun}" />
      <rect x="-19" y="-2" width="38" height="5" rx="2" fill="${C.white}" />
    </g>
  `;
}

// ---------------------------------------------------------------- 首頁主視覺

export function heroArt() {
  const id = uid();
  return `
    <svg class="hero-art" viewBox="0 0 1200 440" preserveAspectRatio="xMidYMid slice" role="img"
         aria-label="小琉球海岸插畫：白燈塔、珊瑚礁海域與悠游的綠蠵龜">
      <defs>
        <linearGradient id="sky${id}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#9fdcf7" />
          <stop offset="0.6" stop-color="#cfeeff" />
          <stop offset="1" stop-color="#eaf8fb" />
        </linearGradient>
        <linearGradient id="sea${id}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#5fd0cd" />
          <stop offset="0.45" stop-color="#11919b" />
          <stop offset="1" stop-color="#084f61" />
        </linearGradient>
        <radialGradient id="glow${id}" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stop-color="${C.sun}" stop-opacity="0.75" />
          <stop offset="1" stop-color="${C.sun}" stop-opacity="0" />
        </radialGradient>
        <linearGradient id="cliff${id}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="${C.landLight}" />
          <stop offset="1" stop-color="${C.landDark}" />
        </linearGradient>
      </defs>

      <rect width="1200" height="260" fill="url(#sky${id})" />
      <circle cx="950" cy="86" r="150" fill="url(#glow${id})" />
      <circle cx="950" cy="86" r="40" fill="${C.sun}" />

      <g opacity="0.8" fill="${C.cloud}">
        <ellipse cx="300" cy="66" rx="70" ry="20" />
        <ellipse cx="350" cy="56" rx="46" ry="18" />
        <ellipse cx="700" cy="44" rx="54" ry="16" />
        <ellipse cx="1080" cy="80" rx="48" ry="15" />
      </g>

      <path d="M640 260 q60 -56 132 -10 q46 -34 96 10 Z" fill="${C.landMid}" opacity="0.5" />

      <rect y="250" width="1200" height="190" fill="url(#sea${id})" />
      <path d="M0 268 q60 -14 120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 v14 H0 Z"
            fill="${C.foam}" opacity="0.35" />
      <path d="M0 300 q90 -12 180 0 t180 0 t180 0 t180 0 t180 0 t180 0 v10 H0 Z"
            fill="${C.foam}" opacity="0.18" />

      <path d="M0 260 q70 -120 190 -96 q70 14 96 96 Z" fill="url(#cliff${id})" />
      <path d="M0 260 q44 -46 96 -34 q40 10 54 34 Z" fill="${C.landDark}" opacity="0.4" />
      ${lighthouse(128, 176, 1.25)}

      <path d="M1040 440 q-40 -70 24 -110 q66 -40 136 -6 v116 Z" fill="${C.rock}" opacity="0.55" />

      ${turtle(880, 330, 2.1)}
      ${turtle(360, 388, 0.95, true)}
      ${fish(620, 352, 1.5, C.coralB)}
      ${fish(676, 384, 1.2, C.coralC)}
      ${fish(560, 404, 1.1, C.foam)}
      ${coral(160, 436, 1.6)}
      ${coral(300, 440, 1.2)}
      ${coral(1120, 438, 1.4)}
    </svg>
  `;
}

// ---------------------------------------------------------------- 功能卡插圖

const CARD_SCENES = {
  carbon: (id) => `
    ${backdrop(id, { horizon: 112, sand: true })}
    <path d="M40 150 q46 -36 96 -24 q52 12 104 -22" stroke="${C.white}" stroke-width="5"
          stroke-linecap="round" stroke-dasharray="2 16" fill="none" opacity="0.95" />
    <g transform="translate(222 86)">
      <path d="M0 26 C-30 16 -30 -16 2 -26 C26 -6 20 18 0 26 Z" fill="${C.landMid}" />
      <path d="M0 26 C-8 8 -4 -8 2 -26" stroke="${C.landDark}" stroke-width="2.5" fill="none" />
    </g>
    ${fish(66, 136, 1.1, C.coralB)}
  `,
  turtle: (id) => `
    ${backdrop(id, { horizon: 56 })}
    ${turtle(170, 104, 1.5)}
    ${fish(58, 70, 1.2, C.coralC)}
    ${fish(86, 134, 1, C.coralB)}
    ${coral(36, 176, 1.3)}
    ${coral(292, 178, 1.1)}
  `,
  plastic: (id) => `
    ${backdrop(id, { horizon: 118, sand: true })}
    <g transform="translate(112 96)">
      <path d="M-26 -22 h52 l-7 44 h-38 Z" fill="${C.white}" stroke="${C.seaMid}" stroke-width="3" />
      <rect x="-30" y="-29" width="60" height="9" rx="4" fill="${C.seaLight}" />
      <path d="M-10 -10 v20 M8 -10 v20" stroke="${C.seaLight}" stroke-width="3" stroke-linecap="round" />
    </g>
    <g transform="translate(214 110)">
      <path d="M-30 -8 h60 a30 30 0 0 1 -60 0 Z" fill="${C.coralA}" />
      <rect x="-34" y="-14" width="68" height="8" rx="4" fill="${C.white}" stroke="${C.coralA}" stroke-width="2" />
    </g>
    <g transform="translate(272 48)" opacity="0.95">
      <path d="M0 -16 l12 20 h-24 Z" fill="${C.landMid}" />
      <path d="M14 6 l-12 20 h24 Z" fill="${C.landMid}" transform="rotate(120 0 0)" />
      <path d="M-14 6 l12 20 h-24 Z" fill="${C.landMid}" transform="rotate(240 0 0)" />
    </g>
  `,
  route: (id) => `
    ${backdrop(id, { horizon: 104 })}
    <path d="M-10 178 q90 -40 150 -56 q66 -18 190 -44" stroke="${C.sandShade}" stroke-width="22"
          fill="none" stroke-linecap="round" />
    <path d="M-10 178 q90 -40 150 -56 q66 -18 190 -44" stroke="${C.white}" stroke-width="3"
          fill="none" stroke-dasharray="10 12" />
    <g transform="translate(118 112)">
      <circle cx="-18" cy="10" r="12" fill="none" stroke="${C.ink}" stroke-width="3.5" />
      <circle cx="20" cy="10" r="12" fill="none" stroke="${C.ink}" stroke-width="3.5" />
      <path d="M-18 10 l12 -22 h14 l12 22 M-6 -12 h16" stroke="${C.landDark}" stroke-width="3.5"
            fill="none" stroke-linecap="round" />
    </g>
    <g transform="translate(250 54)">
      <path d="M0 0 c-10 -14 -10 -24 0 -24 s10 10 0 24 Z" fill="${C.red}" />
      <circle cx="0" cy="-16" r="3.4" fill="${C.white}" />
    </g>
  `,
  shop: (id) => `
    ${backdrop(id, { horizon: 120, sand: true })}
    <g transform="translate(160 104)">
      <rect x="-64" y="-16" width="128" height="56" rx="5" fill="${C.white}" stroke="${C.sandShade}" stroke-width="2" />
      <path d="M-72 -16 h144 l-12 -24 h-120 Z" fill="${C.landMid}" />
      <path d="M-60 -40 h24 v24 h-24 Z M-12 -40 h24 v24 h-24 Z M36 -40 h24 v24 h-24 Z" fill="${C.landLight}" opacity="0.65" />
      <rect x="-20" y="4" width="40" height="36" rx="3" fill="${C.seaLight}" opacity="0.6" />
      <circle cx="-42" cy="18" r="9" fill="${C.coralA}" />
      <circle cx="44" cy="18" r="9" fill="${C.coralB}" />
    </g>
  `,
  news: (id) => `
    ${backdrop(id, { horizon: 110 })}
    <g transform="translate(160 100)">
      <path d="M-62 -34 q30 -10 60 0 v62 q-30 -10 -60 0 Z" fill="${C.white}" stroke="${C.seaMid}" stroke-width="2.5" />
      <path d="M62 -34 q-30 -10 -60 0 v62 q30 -10 60 0 Z" fill="${C.white}" stroke="${C.seaMid}" stroke-width="2.5" />
      <path d="M-50 -18 h32 M-50 -6 h32 M-50 6 h24" stroke="${C.seaLight}" stroke-width="3" stroke-linecap="round" />
      <path d="M18 -18 h32 M18 -6 h32 M18 6 h24" stroke="${C.seaLight}" stroke-width="3" stroke-linecap="round" />
    </g>
    ${turtle(272, 150, 0.7)}
  `
};

export function cardArt(theme) {
  const id = uid();
  const scene = (CARD_SCENES[theme] || CARD_SCENES.news)(id);
  return `<svg class="card-art" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${scene}</svg>`;
}

// ---------------------------------------------------------------- 文章縮圖

const ARTICLE_SCENES = {
  海龜保育: (id) => `${backdrop(id, { horizon: 48 })}${turtle(168, 108, 1.5)}${fish(56, 78, 1.1, C.coralB)}${coral(40, 176, 1.2)}`,
  生態保育: (id) => `${backdrop(id, { horizon: 112, sand: true })}
    <g transform="translate(150 118)">
      <ellipse cx="0" cy="0" rx="26" ry="18" fill="${C.coralA}" />
      <path d="M-24 -12 l-14 -14 M24 -12 l14 -14" stroke="${C.coralA}" stroke-width="6" stroke-linecap="round" />
      <path d="M-26 8 l-16 10 M26 8 l16 10 M-14 16 l-8 16 M14 16 l8 16" stroke="${C.coralA}" stroke-width="5" stroke-linecap="round" />
      <circle cx="-9" cy="-6" r="3" fill="${C.ink}" /><circle cx="9" cy="-6" r="3" fill="${C.ink}" />
    </g>`,
  海洋守護: (id) => `${backdrop(id, { horizon: 60 })}${fish(90, 86, 1.6, C.coralB)}${fish(220, 120, 1.3, C.coralC)}${coral(60, 178, 1.5)}${coral(252, 176, 1.3)}${turtle(170, 60, 0.75)}`,
  淨灘行動: (id) => `${backdrop(id, { horizon: 104, sand: true })}
    <g transform="translate(196 118)">
      <path d="M-20 -10 h40 l-5 42 h-30 Z" fill="${C.landMid}" />
      <path d="M-11 -10 v-9 a11 11 0 0 1 22 0 v9" fill="none" stroke="${C.landDark}" stroke-width="3.5" />
    </g>
    <path d="M60 150 l8 -10 M86 156 l6 -12 M112 148 l9 -9" stroke="${C.sandShade}" stroke-width="4" stroke-linecap="round" />`,
  低碳運具: (id) => `${backdrop(id, { horizon: 112 })}
    <path d="M-10 172 q110 -34 170 -48 q70 -16 170 -36" stroke="${C.sandShade}" stroke-width="20" fill="none" stroke-linecap="round" />
    <g transform="translate(150 112)">
      <circle cx="-20" cy="12" r="13" fill="none" stroke="${C.ink}" stroke-width="4" />
      <circle cx="22" cy="12" r="13" fill="none" stroke="${C.ink}" stroke-width="4" />
      <path d="M-20 12 l14 -24 h14 l14 24 M-6 -12 h18" stroke="${C.landDark}" stroke-width="4" fill="none" stroke-linecap="round" />
    </g>
    <g transform="translate(252 56)"><path d="M6 -22 l-18 26 h12 l-4 20 l18 -26 h-12 Z" fill="${C.sun}" stroke="${C.coralB}" stroke-width="2" /></g>`,
  永續旅遊: (id) => `${backdrop(id, { horizon: 118, sand: true })}
    <path d="M70 142 q50 -30 110 -12 q40 12 86 -14" stroke="${C.white}" stroke-width="4" stroke-dasharray="2 14" stroke-linecap="round" fill="none" />
    <g transform="translate(226 84)"><path d="M0 24 C-28 14 -28 -16 2 -24 C24 -6 18 16 0 24 Z" fill="${C.landMid}" /></g>
    ${turtle(86, 150, 0.7)}`,
  責任旅遊: (id) => `${backdrop(id, { horizon: 108, sand: true })}
    <g transform="translate(158 104)">
      <path d="M-26 -14 h52 l-6 48 h-40 Z" fill="${C.white}" stroke="${C.seaMid}" stroke-width="3" />
      <rect x="-30" y="-21" width="60" height="9" rx="4" fill="${C.seaLight}" />
    </g>
    <path d="M250 60 l6 14 l15 2 l-11 11 l3 15 l-13 -8 l-13 8 l3 -15 l-11 -11 l15 -2 Z" fill="${C.sun}" />`,
  環境教育: (id) => `${backdrop(id, { horizon: 106 })}
    <g transform="translate(150 96)">
      <circle cx="0" cy="0" r="30" fill="none" stroke="${C.white}" stroke-width="7" />
      <circle cx="0" cy="0" r="30" fill="${C.foam}" opacity="0.4" />
      <path d="M22 22 l24 24" stroke="${C.white}" stroke-width="9" stroke-linecap="round" />
    </g>
    ${turtle(146, 96, 0.52)}${coral(272, 176, 1.2)}`,
  島嶼風貌: (id) => `${backdrop(id, { horizon: 92 })}
    <path d="M60 94 q56 -46 118 -12 q44 -26 86 12 Z" fill="${C.landMid}" />
    <path d="M60 94 q40 -30 84 -16 Z" fill="${C.landDark}" opacity="0.5" />
    ${lighthouse(104, 92, 0.52)}${turtle(230, 140, 0.85)}`,
  廢棄物治理: (id) => `${backdrop(id, { horizon: 116, sand: true })}
    <g transform="translate(160 104)"><path d="M-24 -8 h48 l-6 46 h-36 Z" fill="${C.landMid}" /><rect x="-28" y="-16" width="56" height="9" rx="4" fill="${C.landDark}" /></g>`,
  潮間帶保育: (id) => `${backdrop(id, { horizon: 96, sand: true })}${coral(90, 164, 1.6)}${coral(230, 168, 1.3)}${fish(170, 120, 1.3, C.coralC)}`,
  觀光管理: (id) => `${backdrop(id, { horizon: 100, sand: true })}${turtle(160, 128, 1.1)}
    <path d="M40 60 l0 48 M40 60 h46 l-10 11 l10 11 h-46" fill="${C.coralA}" stroke="${C.coralA}" stroke-width="4" stroke-linejoin="round" />`
};

export function articleArt(category) {
  const id = uid();
  const scene = (ARTICLE_SCENES[category] || ARTICLE_SCENES.島嶼風貌)(id);
  return `<svg class="article-art" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${scene}</svg>`;
}

// ---------------------------------------------------------------- 景點縮圖

const PLACE_SCENES = {
  beach: (id) => `${backdrop(id, { horizon: 92, sand: true })}${turtle(228, 118, 0.8)}
    <path d="M44 150 q10 -12 20 0" stroke="${C.sandShade}" stroke-width="3" fill="none" />`,
  landmark: (id) => `${backdrop(id, { horizon: 108 })}
    <path d="M110 112 q24 -56 54 -56 q30 0 52 56 Z" fill="${C.rock}" />
    <path d="M110 112 q18 -40 42 -48 Z" fill="${C.rockDark}" opacity="0.5" />
    <path d="M134 60 q14 -22 30 -6 q14 14 2 22 Z" fill="${C.landMid}" />`,
  trail: (id) => `${backdrop(id, { horizon: 104 })}
    <path d="M-10 176 q100 -34 160 -46 q70 -14 180 -30" stroke="${C.sandShade}" stroke-width="18" fill="none" stroke-linecap="round" />
    <path d="M44 150 q10 -34 28 -34 q20 0 24 34 Z" fill="${C.landDark}" />
    <path d="M232 128 q10 -30 26 -30 q18 0 22 30 Z" fill="${C.landMid}" />`,
  forest: (id) => `${backdrop(id, { horizon: 112 })}
    <path d="M70 150 q14 -46 36 -46 q24 0 36 46 Z" fill="${C.landDark}" />
    <path d="M180 156 q12 -40 30 -40 q20 0 30 40 Z" fill="${C.landMid}" />
    <rect x="100" y="146" width="8" height="18" fill="${C.rockDark}" />`,
  viewpoint: (id) => `${backdrop(id, { horizon: 96 })}
    <circle cx="252" cy="44" r="24" fill="${C.sun}" />
    <path d="M86 150 h108 l-10 -22 h-88 Z" fill="${C.sandShade}" />
    <path d="M96 128 v-26 M184 128 v-26 M86 102 h108 l-12 -16 h-84 Z" stroke="${C.rockDark}" stroke-width="5" fill="${C.red}" />`,
  intertidal: (id) => `${backdrop(id, { horizon: 84, sand: true })}${coral(96, 158, 1.5)}${coral(214, 162, 1.2)}${fish(160, 112, 1.2, C.coralC)}`,
  port: (id) => `${backdrop(id, { horizon: 104 })}
    <path d="M60 136 h200 l-18 28 h-164 Z" fill="${C.white}" />
    <rect x="128" y="96" width="60" height="40" rx="4" fill="${C.seaLight}" />
    <path d="M152 96 v-30 h8 v30 M140 72 h32" stroke="${C.rockDark}" stroke-width="5" fill="none" />`,
  culture: (id) => `${backdrop(id, { horizon: 112 })}
    <rect x="96" y="104" width="128" height="52" fill="${C.white}" />
    <path d="M84 104 h152 l-20 -26 h-112 Z" fill="${C.red}" />
    <rect x="148" y="124" width="24" height="32" fill="${C.coralB}" />`,
  shopping: (id) => `${backdrop(id, { horizon: 116 })}
    <rect x="104" y="98" width="112" height="58" rx="5" fill="${C.white}" />
    <path d="M96 98 h128 l-12 -22 h-104 Z" fill="${C.coralA}" />
    <path d="M142 156 v-34 h36 v34" fill="${C.seaLight}" opacity="0.7" />`
};

export function placeArt(category) {
  const id = uid();
  const scene = (PLACE_SCENES[category] || PLACE_SCENES.landmark)(id);
  return `<svg class="place-art" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${scene}</svg>`;
}
