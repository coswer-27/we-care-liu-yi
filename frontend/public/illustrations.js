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


/**
 * 景點縮圖是正式視覺（團隊評估 23 個點位拍不到照片），所以這裡比其他插畫講究一些：
 *
 * - 以景點名稱當亂數種子，讓太陽位置、雲、海浪相位、地平線高度各自不同，
 *   23 張並排時不會看起來像同一張。
 * - 名稱含「落日」用夕陽色盤、「旭日」用晨曦色盤，其餘為白天。
 */

const SKIES = {
  day: { top: "#8fd3f4", low: "#e6f6fb", sun: "#ffd978", glow: "#ffe9a8", seaTop: "#4fc8cb", seaLow: "#07546a", cloud: "#ffffff" },
  sunrise: { top: "#ffc89b", low: "#fff2e2", sun: "#ff9f5a", glow: "#ffd2a0", seaTop: "#63bfc3", seaLow: "#0c5566", cloud: "#fff2e6" },
  sunset: { top: "#f58f6e", low: "#ffd9b8", sun: "#ff7a4d", glow: "#ffb183", seaTop: "#3e9fae", seaLow: "#083f57", cloud: "#ffe2cd" }
};

function hashString(text) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** 以種子產生可重現的亂數序列，保證同一個景點每次畫出來都一樣。 */
function seededRandom(seed) {
  let state = seed || 1;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function skyFor(name) {
  if (name.includes("落日")) return SKIES.sunset;
  if (name.includes("旭日")) return SKIES.sunrise;
  return SKIES.day;
}

/** 有變化的天空與海：太陽、雲、浪的位置都由種子決定。 */
function sceneBackdrop(id, sky, rand, horizon) {
  const sunX = 40 + Math.round(rand() * 240);
  const sunR = 16 + Math.round(rand() * 10);
  const cloudA = 30 + Math.round(rand() * 120);
  const cloudB = 150 + Math.round(rand() * 140);
  const cloudY = 26 + Math.round(rand() * 20);
  const wave = Math.round(rand() * 40);

  return `
    <defs>
      <linearGradient id="sky${id}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${sky.top}" />
        <stop offset="1" stop-color="${sky.low}" />
      </linearGradient>
      <linearGradient id="sea${id}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${sky.seaTop}" />
        <stop offset="1" stop-color="${sky.seaLow}" />
      </linearGradient>
      <radialGradient id="glow${id}" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="${sky.glow}" stop-opacity="0.9" />
        <stop offset="1" stop-color="${sky.glow}" stop-opacity="0" />
      </radialGradient>
    </defs>

    <rect width="320" height="180" fill="url(#sky${id})" />
    <circle cx="${sunX}" cy="${28 + Math.round(rand() * 14)}" r="${sunR * 2.6}" fill="url(#glow${id})" />
    <circle cx="${sunX}" cy="${28 + Math.round(rand() * 14)}" r="${sunR}" fill="${sky.sun}" />

    <g fill="${sky.cloud}" opacity="0.8">
      <ellipse cx="${cloudA}" cy="${cloudY}" rx="${24 + rand() * 18}" ry="9" />
      <ellipse cx="${cloudA + 22}" cy="${cloudY - 5}" rx="${16 + rand() * 10}" ry="7" />
      <ellipse cx="${cloudB}" cy="${cloudY + 12}" rx="${20 + rand() * 16}" ry="8" />
    </g>

    <path d="M${190 + wave} ${horizon} q30 -22 62 -4 q20 -12 44 4 Z" fill="${C.landMid}" opacity="0.45" />
    <rect y="${horizon}" width="320" height="${180 - horizon}" fill="url(#sea${id})" />
    <path d="M${-wave} ${horizon + 9} q36 -8 72 0 t72 0 t72 0 t72 0 t72 0 v9 H0 Z" fill="${C.foam}" opacity="0.38" />
    <path d="M${-wave / 2} ${horizon + 24} q46 -7 92 0 t92 0 t92 0 t92 0 v8 H0 Z" fill="${C.foam}" opacity="0.2" />
  `;
}

/** 各類景點的前景主體。rand 讓同類不同景點也有些微差異。 */
const PLACE_MOTIFS = {
  // 碼頭：棧橋、繫船柱與小船
  port: (sky, rand) => `
    <path d="M0 150 h168 v8 H0 Z" fill="${C.sandShade}" />
    <path d="M24 158 v16 M62 158 v16 M100 158 v16 M138 158 v16" stroke="${C.rockDark}" stroke-width="6" />
    <rect x="150" y="128" width="14" height="22" rx="4" fill="${C.rockDark}" />
    <g transform="translate(${220 + rand() * 30} 136)">
      <path d="M-30 0 h60 l-10 16 h-40 Z" fill="${C.white}" />
      <rect x="-12" y="-18" width="24" height="18" rx="3" fill="${C.seaLight}" />
      <path d="M0 -18 v-16 h14 l-14 10" fill="${C.red}" />
    </g>`,

  // 免稅商店等商業設施：遮陽棚店面
  shopping: (sky, rand) => `
    <rect x="86" y="96" width="148" height="66" rx="6" fill="${C.white}" />
    <path d="M78 96 h164 l-16 -26 h-132 Z" fill="${C.coralA}" />
    <path d="M94 70 h26 v26 h-26 Z M146 70 h26 v26 h-26 Z M198 70 h26 v26 h-26 Z" fill="${C.white}" opacity="0.5" />
    <rect x="140" y="118" width="40" height="44" rx="3" fill="${C.seaLight}" opacity="0.65" />
    <circle cx="110" cy="130" r="10" fill="${C.coralB}" />
    <circle cx="210" cy="130" r="10" fill="${C.landMid}" />`,

  // 老街、廟宇：翹脊屋頂
  culture: (sky, rand) => `
    <rect x="94" y="110" width="132" height="54" fill="${C.white}" />
    <path d="M80 110 h160 l-22 -28 h-116 Z" fill="${C.red}" />
    <path d="M74 110 q10 -10 14 0 Z M232 110 q10 -10 14 0 Z" fill="${C.red}" />
    <rect x="146" y="128" width="28" height="36" rx="2" fill="${C.coralB}" />
    <circle cx="160" cy="96" r="5" fill="${C.sun}" />
    <path d="M104 128 h22 v20 h-22 Z M194 128 h22 v20 h-22 Z" fill="${C.seaLight}" opacity="0.6" />`,

  // 地標：海蝕柱（小琉球最具代表的礁岩地景）
  landmark: (sky, rand) => `
    <g transform="translate(${150 + rand() * 24} 0)">
      <path d="M-26 150 q-6 -36 10 -46 q-22 -6 -16 -22 q6 -18 34 -16 q30 2 32 20 q2 14 -16 18 q16 10 10 46 Z" fill="${C.rock}" />
      <path d="M-26 150 q-4 -30 8 -42 q-14 -4 -10 -18 Z" fill="${C.rockDark}" opacity="0.45" />
      <path d="M-10 68 q10 -16 24 -6 q12 10 0 16 Z" fill="${C.landMid}" />
      <path d="M8 66 q8 -12 18 -4" stroke="${C.landDark}" stroke-width="3" fill="none" />
    </g>
    <path d="M0 162 q40 -8 80 0 t80 0 t80 0 t80 0 v18 H0 Z" fill="${C.foam}" opacity="0.3" />`,

  // 沙灘：沙丘、海龜爬痕與海龜
  beach: (sky, rand) => `
    <path d="M0 140 q70 -18 150 -6 q86 12 170 -10 v56 H0 Z" fill="${C.sand}" />
    <path d="M0 152 q70 -14 150 -4 q86 10 170 -8" stroke="${C.sandShade}" stroke-width="2.5" fill="none" opacity="0.8" />
    <path d="M${40 + rand() * 40} 176 q10 -14 4 -28 M${56 + rand() * 40} 174 q-8 -12 -2 -26"
          stroke="${C.sandShade}" stroke-width="3" fill="none" stroke-linecap="round" />
    ${turtle(236, 152, 0.8)}`,

  // 步道：沿海小徑與林木
  trail: (sky, rand) => `
    <path d="M-10 180 q90 -30 150 -44 q70 -16 190 -34" stroke="${C.sandShade}" stroke-width="20"
          fill="none" stroke-linecap="round" />
    <path d="M-10 180 q90 -30 150 -44 q70 -16 190 -34" stroke="${C.sand}" stroke-width="12" fill="none" stroke-linecap="round" />
    <path d="M${30 + rand() * 20} 150 q10 -32 26 -32 q18 0 24 32 Z" fill="${C.landDark}" />
    <path d="M${220 + rand() * 24} 124 q9 -28 24 -28 q17 0 21 28 Z" fill="${C.landMid}" />
    <path d="M110 134 q8 -22 20 -22 q14 0 18 22 Z" fill="${C.landMid}" opacity="0.85" />`,

  // 森林、生態廊道：層疊樹冠
  forest: (sky, rand) => `
    <path d="M0 156 q46 -14 96 -4 q58 12 124 -6 q54 -14 100 -2 v36 H0 Z" fill="${C.landDark}" opacity="0.35" />
    <g>
      <path d="M${44 + rand() * 16} 158 q14 -48 36 -48 q24 0 36 48 Z" fill="${C.landDark}" />
      <path d="M${150 + rand() * 20} 164 q12 -40 32 -40 q22 0 30 40 Z" fill="${C.landMid}" />
      <path d="M238 160 q10 -32 26 -32 q18 0 24 32 Z" fill="${C.landDark}" opacity="0.8" />
    </g>
    <rect x="74" y="152" width="9" height="20" fill="${C.rockDark}" />
    <rect x="178" y="158" width="8" height="16" fill="${C.rockDark}" />`,

  // 觀景亭：崖上涼亭
  viewpoint: (sky, rand) => `
    <path d="M0 150 q60 -30 130 -22 q80 10 190 -12 v64 H0 Z" fill="${C.landMid}" />
    <path d="M0 162 q60 -24 130 -16 q80 10 190 -10 v44 H0 Z" fill="${C.landDark}" opacity="0.45" />
    <g transform="translate(${140 + rand() * 40} 104)">
      <path d="M-34 0 h68 l-16 -22 h-36 Z" fill="${C.red}" />
      <path d="M-38 0 q6 -8 10 0 Z M38 0 q-6 -8 -10 0 Z" fill="${C.red}" />
      <rect x="-26" y="0" width="5" height="30" fill="${C.white}" />
      <rect x="21" y="0" width="5" height="30" fill="${C.white}" />
      <rect x="-28" y="28" width="56" height="5" rx="2" fill="${C.white}" />
    </g>`,

  // 燈塔
  lighthouse: (sky, rand) => `
    <path d="M0 150 q54 -34 116 -26 q74 10 204 -10 v66 H0 Z" fill="${C.landMid}" />
    <path d="M0 162 q54 -26 116 -18 q74 10 204 -12 v48 H0 Z" fill="${C.landDark}" opacity="0.4" />
    ${lighthouse(140 + Math.round(rand() * 40), 136, 1.5)}`,

  // 百年老榕樹：寬樹冠與氣根
  banyan: (sky, rand) => `
    <path d="M0 146 q70 -14 150 -4 q80 10 170 -8 v52 H0 Z" fill="${C.landMid}" />
    <g transform="translate(${146 + rand() * 24} 0)">
      <rect x="-11" y="96" width="22" height="52" fill="#7a5a3c" />
      <path d="M-11 120 q-16 14 -13 28 M11 116 q17 16 13 32 M-4 128 q-8 10 -6 20" stroke="#7a5a3c"
            stroke-width="4" fill="none" stroke-linecap="round" />
      <ellipse cx="0" cy="84" rx="72" ry="34" fill="${C.landDark}" />
      <ellipse cx="-34" cy="74" rx="36" ry="24" fill="${C.landMid}" />
      <ellipse cx="32" cy="76" rx="34" ry="22" fill="${C.landMid}" />
      <ellipse cx="0" cy="62" rx="30" ry="20" fill="${C.landLight}" opacity="0.8" />
    </g>`,

  // 海蝕溝、海蝕洞
  seacave: (sky, rand) => `
    <path d="M0 108 q58 -16 110 -4 q64 14 210 -8 v84 H0 Z" fill="${C.rock}" />
    <path d="M0 126 q58 -12 110 -2 q64 12 210 -8 v64 H0 Z" fill="${C.rockDark}" opacity="0.35" />
    <path d="M${96 + rand() * 40} 180 q0 -46 30 -46 q30 0 30 46 Z" fill="${C.seaDeep}" />
    <path d="M0 168 q40 -8 80 0 t80 0 t80 0 t80 0 v12 H0 Z" fill="${C.foam}" opacity="0.45" />
    ${coral(272, 174, 1)}`,

  // 潮間帶：退潮後的礁岩潮池
  intertidal: (sky, rand) => `
    <path d="M0 128 q60 -12 120 -2 q70 12 200 -6 v60 H0 Z" fill="${C.rock}" opacity="0.75" />
    <ellipse cx="${70 + rand() * 30}" cy="150" rx="34" ry="12" fill="${C.seaLight}" opacity="0.85" />
    <ellipse cx="${200 + rand() * 30}" cy="162" rx="40" ry="13" fill="${C.seaLight}" opacity="0.75" />
    <ellipse cx="150" cy="138" rx="22" ry="8" fill="${C.foam}" opacity="0.7" />
    ${coral(54, 142, 1.1)}
    ${coral(252, 152, 0.9)}
    ${fish(96, 150, 0.9, C.coralC)}
    <circle cx="214" cy="160" r="5" fill="${C.coralB}" />
    <path d="M214 155 v-7 M214 165 v7 M209 160 h-7 M219 160 h7" stroke="${C.coralB}" stroke-width="2" />`
};

/**
 * 有些景點雖然同屬 landmark，長相卻完全不同（燈塔不該畫成礁岩）。
 * 名稱命中這裡的關鍵字時，優先用專屬的主體。
 */
const NAME_MOTIFS = [
  [/燈塔/, "lighthouse"],
  [/榕樹|老樹/, "banyan"],
  [/龍蝦洞|海蝕/, "seacave"]
];

function motifFor(category, name) {
  const matched = NAME_MOTIFS.find(([pattern]) => pattern.test(name));
  const key = matched ? matched[1] : category;
  return PLACE_MOTIFS[key] || PLACE_MOTIFS.landmark;
}

export function placeArt(category, name = "") {
  const id = uid();
  const rand = seededRandom(hashString(name || category));
  const sky = skyFor(name);
  const horizon = 96 + Math.round(rand() * 20);
  const motif = motifFor(category, name)(sky, rand);

  return `<svg class="place-art" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    ${sceneBackdrop(id, sky, rand, horizon)}
    ${motif}
  </svg>`;
}
