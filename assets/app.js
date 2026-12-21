import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const cfg = window.KELUARGA_CONFIG || {};
const rawUrl = String(cfg.SUPABASE_URL || "").trim();
const cleanUrl = rawUrl
  .replace(/\/(?:rest|auth|storage|realtime|graphql)\/v1\/?.*$/i, "")
  .replace(/\/+$/, "");
const anonKey = String(cfg.SUPABASE_ANON_KEY || "").trim();

const hasSupabase = Boolean(cleanUrl && anonKey);
const supabase = hasSupabase ? createClient(cleanUrl, anonKey) : null;

const STORAGE_KEY = "sabtikafamily_dark_ceria_v8_demo";
const HIDE_BALANCE_KEY = "sabtikafamily_hide_balance_v8";
const STICKER_STORAGE_KEY = "sabtikafamily_stickers_v11";

const DEFAULT_STICKER_CFG = {
  mode: "auto", // "auto" | "custom" | "off"
  selected: ["gugur", "hagia"],
  density: "medium" // "low" | "medium" | "high"
};

const STICKER_KINDS = {
  gugur: { glyph: "🍂", label: "Daun Gugur" },
  dingin: { glyph: "❄️", label: "Salju 3D" },
  semi: { glyph: "🌷", label: "Tulip Semi" },
  panas: { glyph: "☀️", label: "Surya & Ombak" },
  hagia: { glyph: "🕌", label: "Lentera Emas" },
  scarlet: { glyph: "🎈", label: "Awan & Scarlet" },
  ekspedisi: { glyph: "🧭", label: "Kompas & Peta" }
};

const THEME_TO_STICKER = {
  "istanbul-gugur": "gugur",
  "istanbul-panas": "panas",
  "istanbul-dingin": "dingin",
  "istanbul-semi": "semi",
  "hagia-sophia": "hagia",
  "langit-scarlet": "scarlet",
  "peta-ekspedisi": "ekspedisi"
};

// Detailed 3D SVG variants for realistic falling leaves & seasonal ornaments
const FALLING_3D_SVGS = {
  gugur: [
    // Variant 0: Golden-Amber & Crimson 3D Maple Leaf
    `<svg viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id="fm1" x1="12%" y1="8%" x2="88%" y2="92%">
          <stop offset="0%" stop-color="#fde047"/>
          <stop offset="40%" stop-color="#fb923c"/>
          <stop offset="78%" stop-color="#dc2626"/>
          <stop offset="100%" stop-color="#7f1d1d"/>
        </linearGradient>
      </defs>
      <path d="M16 49 L7 60 L10 61 L19 51 Z" fill="#78350f"/>
      <path d="M32 6 L37 19 L49 14 L44 26 L58 29 L45 38 L50 47 L36 45 L33 54 L27 45 L14 48 L20 37 L7 30 L21 25 L16 14 L28 19 Z" fill="url(#fm1)" stroke="#fef08a" stroke-width="1.1"/>
      <path d="M18 48 Q31 32 33 11 M25 39 L15 31 M29 33 L46 28" fill="none" stroke="#fef3c7" stroke-width="1.4" stroke-linecap="round" opacity="0.85"/>
    </svg>`,
    // Variant 1: Honey-Gold & Burnt-Orange 3D Oak Leaf
    `<svg viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id="fo1" x1="15%" y1="10%" x2="85%" y2="90%">
          <stop offset="0%" stop-color="#fef08a"/>
          <stop offset="45%" stop-color="#f59e0b"/>
          <stop offset="85%" stop-color="#c2410c"/>
          <stop offset="100%" stop-color="#7c2d12"/>
        </linearGradient>
      </defs>
      <path d="M15 51 L8 60 L11 61 L18 53 Z" fill="#713f12"/>
      <path d="M47 10 C40 9, 34 14, 32 18 C28 15, 22 17, 21 22 C16 23, 13 28, 16 33 C11 36, 11 43, 16 46 L20 50 C24 54, 31 53, 33 48 C38 50, 44 47, 44 41 C49 39, 51 33, 47 29 C53 25, 54 14, 47 10 Z" fill="url(#fo1)" stroke="#fef3c7" stroke-width="1.1"/>
      <path d="M17 49 Q33 33 46 13 M26 40 L18 32 M32 34 L43 37 M36 26 L25 22" fill="none" stroke="#fffbeb" stroke-width="1.4" stroke-linecap="round" opacity="0.82"/>
    </svg>`,
    // Variant 2: Deep Ruby-Terracotta 3D Autumn Leaf
    `<svg viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id="fr1" x1="10%" y1="10%" x2="90%" y2="90%">
          <stop offset="0%" stop-color="#fdba74"/>
          <stop offset="42%" stop-color="#ea580c"/>
          <stop offset="80%" stop-color="#b91c1c"/>
          <stop offset="100%" stop-color="#450a0a"/>
        </linearGradient>
      </defs>
      <path d="M14 50 L7 59 L10 60 L17 52 Z" fill="#451a03"/>
      <path d="M51 12 C34 11, 18 22, 14 46 L19 51 C42 47, 53 31, 51 12 Z" fill="url(#fr1)" stroke="#fed7aa" stroke-width="1.1"/>
      <path d="M16 49 Q34 32 49 14 M26 39 L23 26 M34 32 L44 33 M39 24 L34 16" fill="none" stroke="#ffedd5" stroke-width="1.4" stroke-linecap="round" opacity="0.8"/>
    </svg>`
  ],
  dingin: [
    `<svg viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id="fi1" x1="15%" y1="10%" x2="85%" y2="90%">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="50%" stop-color="#bae6fd"/>
          <stop offset="100%" stop-color="#0284c7"/>
        </linearGradient>
      </defs>
      <g stroke="url(#fi1)" stroke-linecap="round" fill="none">
        <line x1="32" y1="6" x2="32" y2="58" stroke-width="4"/>
        <line x1="9.5" y1="19" x2="54.5" y2="45" stroke-width="4"/>
        <line x1="54.5" y1="19" x2="9.5" y2="45" stroke-width="4"/>
        <polyline points="24,14 32,21 40,14" stroke-width="2.8"/>
        <polyline points="24,50 32,43 40,50" stroke-width="2.8"/>
        <polyline points="13,28 22,26 19,17" stroke-width="2.8"/>
        <polyline points="51,36 42,38 45,47" stroke-width="2.8"/>
      </g>
      <polygon points="32,23 39,27.5 39,36.5 32,41 25,36.5 25,27.5" fill="url(#fi1)" stroke="#ffffff" stroke-width="1.2"/>
    </svg>`,
    `<svg viewBox="0 0 64 64" aria-hidden="true">
      <polygon points="32,8 38,24 55,19 43,32 55,45 38,40 32,56 26,40 9,45 21,32 9,19 26,24"
               fill="#e0f2fe" stroke="#ffffff" stroke-width="1.5" stroke-linejoin="round"/>
      <circle cx="32" cy="32" r="6" fill="#38bdf8" stroke="#ffffff" stroke-width="1.5"/>
    </svg>`
  ],
  semi: [
    `<svg viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id="fp1" x1="15%" y1="10%" x2="85%" y2="90%">
          <stop offset="0%" stop-color="#ffe4e6"/>
          <stop offset="48%" stop-color="#fb7185"/>
          <stop offset="100%" stop-color="#be123c"/>
        </linearGradient>
      </defs>
      <path d="M32 10 C45 16, 50 32, 42 46 C35 54, 23 52, 18 42 C13 31, 20 17, 32 10 Z" fill="url(#fp1)" stroke="#fff1f2" stroke-width="1.2"/>
      <path d="M32 14 C34 25, 33 36, 29 47" fill="none" stroke="#ffe4e6" stroke-width="1.4" opacity="0.8"/>
    </svg>`,
    `<svg viewBox="0 0 64 64" aria-hidden="true">
      <path d="M18 22 C18 13, 25 8, 32 6 C39 8, 46 13, 46 22 C46 33, 40 40, 32 40 C24 40, 18 33, 18 22 Z" fill="#f43f5e" stroke="#ffe4e6" stroke-width="1.3"/>
      <path d="M32 40 L32 56" stroke="#10b981" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M32 48 C22 45, 16 39, 17 33 C23 36, 28 41, 32 48 Z" fill="#34d399"/>
    </svg>`
  ],
  panas: [
    `<svg viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <radialGradient id="fs1" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stop-color="#fef9c3"/>
          <stop offset="50%" stop-color="#facc15"/>
          <stop offset="100%" stop-color="#ea580c"/>
        </radialGradient>
      </defs>
      <polygon points="32,6 37,22 54,18 42,31 54,44 37,40 32,56 27,40 10,44 22,31 10,18 27,22" fill="url(#fs1)" stroke="#fef08a" stroke-width="1.2"/>
      <circle cx="32" cy="31" r="10" fill="#fef08a"/>
    </svg>`,
    `<svg viewBox="0 0 64 64" aria-hidden="true">
      <path d="M12 38 C20 26, 30 40, 38 30 C44 23, 50 28, 54 34 C50 47, 39 53, 28 52 C18 51, 13 45, 12 38 Z" fill="#0ea5e9" stroke="#bae6fd" stroke-width="1.3"/>
      <circle cx="42" cy="18" r="8" fill="#facc15" stroke="#fef9c3" stroke-width="1.2"/>
    </svg>`
  ],
  hagia: [
    `<svg viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <radialGradient id="fh1" cx="45%" cy="40%" r="62%">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="42%" stop-color="#fde047"/>
          <stop offset="85%" stop-color="#ea580c"/>
          <stop offset="100%" stop-color="#7c2d12"/>
        </radialGradient>
      </defs>
      <path d="M21 18 C23 11, 41 11, 43 18 Z" fill="#eab308"/>
      <path d="M20 19 L44 19 L47 34 L42 48 L22 48 L17 34 Z" fill="url(#fh1)" stroke="#fef08a" stroke-width="1.5"/>
      <path d="M23 49 L41 49 L36 56 L28 56 Z" fill="#ca8a04"/>
    </svg>`,
    `<svg viewBox="0 0 64 64" aria-hidden="true">
      <polygon points="32,8 38,25 56,25 41,36 47,54 32,43 17,54 23,36 8,25 26,25" fill="#facc15" stroke="#fef9c3" stroke-width="1.4" stroke-linejoin="round"/>
      <circle cx="32" cy="31" r="6" fill="#fffbeb"/>
    </svg>`
  ],
  scarlet: [
    // Variant 0: Fluffy 3D White Cloud
    `<svg viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id="fsc1" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#FFFFFF"/>
          <stop offset="70%" stop-color="#E6F2FB"/>
          <stop offset="100%" stop-color="#B9DCF2"/>
        </linearGradient>
      </defs>
      <path d="M16 44 C10 44, 7 39, 9 34 C11 29, 16 28, 20 29 C23 22, 31 19, 38 23 C43 22, 49 26, 50 32 C54 33, 56 38, 53 42 C51 44, 48 45, 45 45 L18 45 Z" fill="url(#fsc1)" stroke="#FFFFFF" stroke-width="1.4"/>
    </svg>`,
    // Variant 1: Scarlet & White Mini Hot-Air Balloon
    `<svg viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <radialGradient id="fsc2" cx="35%" cy="28%" r="72%">
          <stop offset="0%" stop-color="#ff7a7d"/>
          <stop offset="48%" stop-color="#EB2C31"/>
          <stop offset="100%" stop-color="#991B1B"/>
        </radialGradient>
      </defs>
      <path d="M32 6 C19 6, 14 17, 15 28 C16 37, 24 43, 27 47 L37 47 C40 43, 48 37, 49 28 C50 17, 45 6, 32 6 Z" fill="url(#fsc2)" stroke="#FFFFFF" stroke-width="1.4"/>
      <path d="M32 6 C26 6, 23 17, 24 28 C25 37, 28 43, 29.5 47 L34.5 47 C36 43, 39 37, 40 28 C41 17, 38 6, 32 6 Z" fill="#FFFFFF" opacity="0.92"/>
      <rect x="27" y="51" width="10" height="7" rx="2" fill="#1565A0" stroke="#FFFFFF" stroke-width="1.1"/>
    </svg>`,
    // Variant 2: Sky-Blue 3D Star Sparkle
    `<svg viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id="fsc3" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#FFFFFF"/>
          <stop offset="45%" stop-color="#7CC4EA"/>
          <stop offset="100%" stop-color="#1565A0"/>
        </linearGradient>
      </defs>
      <path d="M32 6 L39 25 L58 32 L39 39 L32 58 L25 39 L6 32 L25 25 Z" fill="url(#fsc3)" stroke="#FFFFFF" stroke-width="1.3" stroke-linejoin="round"/>
    </svg>`
  ],
  ekspedisi: [
    // Variant 0: Glowing Forest Firefly Orb
    `<svg viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <radialGradient id="fex1" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#FFFBEB"/>
          <stop offset="35%" stop-color="#FDE047"/>
          <stop offset="72%" stop-color="#D99B26" stop-opacity="0.45"/>
          <stop offset="100%" stop-color="#D99B26" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <circle cx="32" cy="32" r="24" fill="url(#fex1)"/>
      <circle cx="32" cy="32" r="6" fill="#FFFBEB"/>
    </svg>`,
    // Variant 1: Antique Brass Compass Navigation Star
    `<svg viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id="fex2" x1="15%" y1="10%" x2="85%" y2="90%">
          <stop offset="0%" stop-color="#FEF08A"/>
          <stop offset="55%" stop-color="#D99B26"/>
          <stop offset="100%" stop-color="#785210"/>
        </linearGradient>
      </defs>
      <polygon points="32,6 37,25 56,32 37,39 32,58 27,39 8,32 27,25" fill="url(#fex2)" stroke="#FFFBEB" stroke-width="1.1" stroke-linejoin="round"/>
      <circle cx="32" cy="32" r="4" fill="#111C18" stroke="#FEF08A" stroke-width="1.2"/>
    </svg>`,
    // Variant 2: Tiny Pine Leaf Silhouette
    `<svg viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id="fex3" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#6EE7B7"/>
          <stop offset="60%" stop-color="#059669"/>
          <stop offset="100%" stop-color="#064E3B"/>
        </linearGradient>
      </defs>
      <path d="M32 8 L45 26 L38 26 L49 42 L38 42 L32 54 L26 42 L15 42 L26 26 L19 26 Z" fill="url(#fex3)" stroke="#D99B26" stroke-width="1.1" stroke-linejoin="round"/>
    </svg>`
  ]
};

const FALLING_SLOTS = [
  { x: "3%", size: 24, dur: "13.5s", delay: "-1.4s", sway: "24px", flutter: "4.4s", rot: -18, staticY: "14%" },
  { x: "93%", size: 25, dur: "12.8s", delay: "-5.7s", sway: "-22px", flutter: "4.2s", rot: 12, staticY: "56%" },
  { x: "8%", size: 22, dur: "15.2s", delay: "-6.8s", sway: "20px", flutter: "4.9s", rot: 22, staticY: "36%" },
  { x: "88%", size: 23, dur: "14.1s", delay: "-1.9s", sway: "-20px", flutter: "4.5s", rot: -20, staticY: "28%" },
  { x: "18%", size: 24, dur: "12.4s", delay: "-3.9s", sway: "26px", flutter: "4.0s", rot: -12, staticY: "62%" },
  { x: "79%", size: 25, dur: "11.9s", delay: "-8.4s", sway: "-24px", flutter: "3.9s", rot: 20, staticY: "70%" },
  { x: "32%", size: 21, dur: "15.6s", delay: "-9.2s", sway: "-22px", flutter: "5.1s", rot: 16, staticY: "24%" },
  { x: "67%", size: 22, dur: "14.4s", delay: "-4.6s", sway: "22px", flutter: "4.7s", rot: -15, staticY: "48%" },
  { x: "48%", size: 22, dur: "13.8s", delay: "-2.1s", sway: "20px", flutter: "4.6s", rot: -25, staticY: "78%" },
  { x: "5%", size: 21, dur: "15.0s", delay: "-10.5s", sway: "24px", flutter: "5.0s", rot: 18, staticY: "84%" },
  { x: "91%", size: 23, dur: "13.1s", delay: "-3.2s", sway: "-23px", flutter: "4.3s", rot: 17, staticY: "74%" },
  { x: "25%", size: 22, dur: "13.9s", delay: "-11.8s", sway: "-24px", flutter: "4.4s", rot: -16, staticY: "42%" },
  { x: "74%", size: 21, dur: "15.4s", delay: "-14.0s", sway: "-21px", flutter: "5.2s", rot: -11, staticY: "22%" },
  { x: "58%", size: 23, dur: "12.6s", delay: "-7.5s", sway: "-25px", flutter: "4.1s", rot: 14, staticY: "18%" }
];

function loadStickerCfg() {
  try {
    const raw = localStorage.getItem(STICKER_STORAGE_KEY);
    if (raw) {
      const p = JSON.parse(raw);
      return {
        mode: ["auto", "custom", "off"].includes(p.mode) ? p.mode : "auto",
        selected: Array.isArray(p.selected) && p.selected.length ? p.selected.filter((k) => STICKER_KINDS[k]) : ["gugur", "hagia"],
        density: ["low", "medium", "high"].includes(p.density) ? p.density : "medium"
      };
    }
  } catch {
    // ignore storage errors
  }
  return { ...DEFAULT_STICKER_CFG, selected: [...DEFAULT_STICKER_CFG.selected] };
}

let stickerCfg = loadStickerCfg();

function saveStickerCfg() {
  try {
    localStorage.setItem(STICKER_STORAGE_KEY, JSON.stringify(stickerCfg));
  } catch {
    // ignore storage quota
  }
}

function renderAmbientStickers() {
  const layer = document.getElementById("ambient-3d-layer");
  const root = document.documentElement;

  root.dataset.stickerDensity = stickerCfg.density || "medium";

  if (stickerCfg.mode === "off") {
    root.dataset.ornamentPrimary = "off";
    root.dataset.ornamentSecondary = "off";
    if (layer) layer.innerHTML = "";
    if (typeof syncExplorerVinesAttr === "function") syncExplorerVinesAttr();
    return;
  }

  let activeKinds = [];
  if (currentThemeId === "peta-ekspedisi" && stickerCfg.mode === "auto") {
    activeKinds = ["ekspedisi"];
  } else if (stickerCfg.mode === "auto") {
    const mapped = THEME_TO_STICKER[currentThemeId] || "hagia";
    activeKinds = [mapped];
  } else {
    activeKinds = stickerCfg.selected.length ? stickerCfg.selected : [THEME_TO_STICKER[currentThemeId] || "hagia"];
  }

  // Sync 3D corner ornaments on every .card box across the app
  root.dataset.ornamentPrimary = activeKinds[0];
  root.dataset.ornamentSecondary = activeKinds[1] || activeKinds[0];
  if (typeof syncExplorerVinesAttr === "function") syncExplorerVinesAttr();

  if (!layer) return;

  const countMap = { low: 5, medium: 9, high: 14 };
  const limit = countMap[stickerCfg.density] || 9;
  const slots = FALLING_SLOTS.slice(0, limit);
  const isLight = root.dataset.themeMode === "light";

  layer.innerHTML = slots
    .map((slot, idx) => {
      const kind = activeKinds[idx % activeKinds.length];
      const variants = FALLING_3D_SVGS[kind] || FALLING_3D_SVGS.hagia;
      const svgMarkup = variants[idx % variants.length];
      const op = isLight ? 0.66 : 0.56;
      return `
        <div
          class="falling-3d-piece"
          data-kind="${kind}"
          style="--x:${slot.x};--size:${slot.size}px;--dur:${slot.dur};--delay:${slot.delay};--sway:${slot.sway};--flutter-dur:${slot.flutter};--rot:${slot.rot}deg;--static-y:${slot.staticY};--op:${op};"
        >
          <span class="falling-3d-inner">${svgMarkup}</span>
        </div>
      `;
    })
    .join("");
}

function syncStickerModalUI() {
  document.querySelectorAll("#sticker-mode-control .seg-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.stickerMode === stickerCfg.mode);
  });

  const picker = document.getElementById("sticker-custom-picker");
  const densityRow = document.getElementById("sticker-density-row");
  picker.hidden = stickerCfg.mode !== "custom";
  densityRow.hidden = stickerCfg.mode === "off";

  const selSet = new Set(stickerCfg.selected);
  picker.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
    cb.checked = selSet.has(cb.value);
  });

  document.querySelectorAll("#sticker-density-control .seg-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.stickerDensity === stickerCfg.density);
  });
}

const THEME_STORAGE_KEY = "sabtikafamily_theme_v10";
const DEFAULT_THEME_ID = "hagia-sophia";

const TURKISH_THEMES = [
  {
    id: "istanbul-gugur",
    icon: "🍂",
    name: "Istanbul Musim Gugur",
    badge: "Gelap • 3D Hangat",
    desc: "Sore hangat di tepi Bosphorus — cokelat espresso, amber keemasan & terakota solid.",
    mode: "dark",
    bg: "#16110e",
    surface: "#231a15",
    accent: "#f59e0b",
    accentDeep: "#d97706",
    accent2: "#ea580c",
    btnPrimary1: "#f97316",
    btnPrimary2: "#c2410c",
    heroGrad: "linear-gradient(135deg, #451a03 0%, #9a3412 55%, #b45309 100%)",
    iconGrad: "linear-gradient(135deg, #7c2d12, #f59e0b)",
    radius: 18,
    btnDepth: "4px",
    btnPrimaryLedge: "#7c2d12",
    btnAccentLedge: "#92400e",
    cardBevel: "inset 0 1.5px 0 rgba(254, 215, 170, 0.16), inset 0 -2.5px 0 rgba(0, 0, 0, 0.45)",
    cardShadow: "0 14px 30px -10px rgba(0, 0, 0, 0.62), 0 3.5px 0 rgba(12, 7, 4, 0.72)",
    cardHoverShadow: "0 20px 36px -10px rgba(0, 0, 0, 0.72), 0 4.5px 0 rgba(245, 158, 11, 0.22)",
    badge3d: "inset 0 2px 2px rgba(255, 247, 237, 0.36), inset 0 -2.5px 3px rgba(0, 0, 0, 0.4), 0 6px 16px rgba(234, 88, 12, 0.3)",
    heroBevel: "inset 0 1.5px 0 rgba(254, 215, 170, 0.32), inset 0 -3.5px 0 rgba(0, 0, 0, 0.38)",
    hero3dShadow: "0 18px 36px -10px rgba(154, 52, 18, 0.45), 0 4px 0 rgba(69, 26, 3, 0.75)"
  },
  {
    id: "istanbul-panas",
    icon: "☀️",
    name: "Istanbul Musim Panas",
    badge: "Terang • 3D Cerah",
    desc: "Langit biru cerah Mediterania & kilau Selat Bosphorus yang segar dan ringan.",
    mode: "light",
    bg: "#eef6ff",
    surface: "#ffffff",
    accent: "#0284c7",
    accentDeep: "#0369a1",
    accent2: "#f97316",
    btnPrimary1: "#fb923c",
    btnPrimary2: "#ea580c",
    heroGrad: "linear-gradient(135deg, #0369a1 0%, #0284c7 52%, #0d9488 100%)",
    iconGrad: "linear-gradient(135deg, #0284c7, #38bdf8)",
    radius: 18,
    btnDepth: "4px",
    btnPrimaryLedge: "#c2410c",
    btnAccentLedge: "#075985",
    cardBevel: "inset 0 1.5px 0 rgba(255, 255, 255, 0.96), inset 0 -2px 0 rgba(2, 132, 199, 0.08)",
    cardShadow: "0 10px 26px -8px rgba(2, 132, 199, 0.16), 0 3px 0 rgba(186, 230, 253, 0.85)",
    cardHoverShadow: "0 16px 32px -8px rgba(2, 132, 199, 0.22), 0 4px 0 rgba(125, 211, 252, 0.9)",
    badge3d: "inset 0 2px 3px rgba(255, 255, 255, 0.55), inset 0 -2px 3px rgba(3, 105, 161, 0.25), 0 6px 14px rgba(2, 132, 199, 0.24)",
    heroBevel: "inset 0 1.5px 0 rgba(255, 255, 255, 0.42), inset 0 -3px 0 rgba(7, 89, 133, 0.34)",
    hero3dShadow: "0 16px 34px -10px rgba(2, 132, 199, 0.34), 0 4px 0 rgba(3, 105, 161, 0.42)"
  },
  {
    id: "istanbul-dingin",
    icon: "❄️",
    name: "Istanbul Musim Dingin",
    badge: "Gelap • 3D Kristal",
    desc: "Malam salju tenang di Menara Galata — biru malam arktik, es kristal & bevel tipis tajam.",
    mode: "dark",
    bg: "#0b1320",
    surface: "#132034",
    accent: "#38bdf8",
    accentDeep: "#0284c7",
    accent2: "#6366f1",
    btnPrimary1: "#38bdf8",
    btnPrimary2: "#4f46e5",
    heroGrad: "linear-gradient(135deg, #0f172a 0%, #1e3a5f 55%, #0369a1 100%)",
    iconGrad: "linear-gradient(135deg, #0369a1, #38bdf8)",
    radius: 15,
    btnDepth: "2.5px",
    btnPrimaryLedge: "#312e81",
    btnAccentLedge: "#075985",
    cardBevel: "inset 0 1px 0 rgba(186, 230, 253, 0.22), inset 0 -1.5px 0 rgba(2, 6, 23, 0.6)",
    cardShadow: "0 12px 30px -10px rgba(2, 6, 23, 0.72), 0 2px 0 rgba(56, 189, 248, 0.14)",
    cardHoverShadow: "0 18px 36px -10px rgba(2, 6, 23, 0.8), 0 3px 0 rgba(56, 189, 248, 0.24)",
    badge3d: "inset 0 1.5px 2px rgba(224, 242, 254, 0.44), inset 0 -2px 3px rgba(15, 23, 42, 0.5), 0 5px 14px rgba(56, 189, 248, 0.24)",
    heroBevel: "inset 0 1px 0 rgba(186, 230, 253, 0.36), inset 0 -2px 0 rgba(2, 6, 23, 0.45)",
    hero3dShadow: "0 16px 34px -10px rgba(3, 105, 161, 0.36), 0 2.5px 0 rgba(56, 189, 248, 0.2)"
  },
  {
    id: "istanbul-semi",
    icon: "🌷",
    name: "Istanbul Musim Semi",
    badge: "Terang • 3D Empuk",
    desc: "Festival Tulip Taman Gülhane — krem pastel adem, hijau daun & merah muda tulip yang empuk.",
    mode: "light",
    bg: "#fdf6f3",
    surface: "#ffffff",
    accent: "#059669",
    accentDeep: "#047857",
    accent2: "#e11d48",
    btnPrimary1: "#fb7185",
    btnPrimary2: "#e11d48",
    heroGrad: "linear-gradient(135deg, #065f46 0%, #059669 52%, #14b8a6 100%)",
    iconGrad: "linear-gradient(135deg, #e11d48, #fb7185)",
    radius: 22,
    btnDepth: "5px",
    btnPrimaryLedge: "#9f1239",
    btnAccentLedge: "#065f46",
    cardBevel: "inset 0 2px 0 rgba(255, 255, 255, 1), inset 0 -3px 0 rgba(225, 29, 72, 0.08)",
    cardShadow: "0 12px 28px -8px rgba(190, 24, 93, 0.12), 0 4px 0 rgba(251, 207, 232, 0.72)",
    cardHoverShadow: "0 18px 34px -8px rgba(190, 24, 93, 0.18), 0 5px 0 rgba(249, 168, 212, 0.82)",
    badge3d: "inset 0 2px 4px rgba(255, 255, 255, 0.58), inset 0 -2.5px 4px rgba(136, 19, 55, 0.22), 0 7px 16px rgba(225, 29, 72, 0.22)",
    heroBevel: "inset 0 2px 0 rgba(255, 255, 255, 0.38), inset 0 -4px 0 rgba(6, 78, 59, 0.36)",
    hero3dShadow: "0 18px 36px -10px rgba(5, 150, 105, 0.32), 0 5px 0 rgba(6, 95, 70, 0.42)"
  },
  {
    id: "hagia-sophia",
    icon: "🕌",
    name: "Hagia Sophia",
    badge: "Gelap • 3D Elegan",
    desc: "Keagungan kubah & mozaik emas klasik — marmer gelap, emas antik & pahatan 3D berwibawa.",
    mode: "dark",
    bg: "#131014",
    surface: "#201a1e",
    accent: "#eab308",
    accentDeep: "#ca8a04",
    accent2: "#c2410c",
    btnPrimary1: "#d97706",
    btnPrimary2: "#9a3412",
    heroGrad: "linear-gradient(135deg, #450a0a 0%, #7c2d12 52%, #a16207 100%)",
    iconGrad: "linear-gradient(135deg, #7c2d12, #eab308)",
    radius: 16,
    btnDepth: "3.5px",
    btnPrimaryLedge: "#450a0a",
    btnAccentLedge: "#854d0e",
    cardBevel: "inset 0 1px 0 rgba(253, 224, 71, 0.22), inset 0 -2px 0 rgba(0, 0, 0, 0.54)",
    cardShadow: "0 16px 36px -10px rgba(0, 0, 0, 0.72), 0 3px 0 rgba(234, 179, 8, 0.16)",
    cardHoverShadow: "0 22px 42px -10px rgba(0, 0, 0, 0.82), 0 4px 0 rgba(234, 179, 8, 0.28)",
    badge3d: "inset 0 2px 2px rgba(254, 240, 138, 0.4), inset 0 -2.5px 4px rgba(0, 0, 0, 0.52), 0 6px 18px rgba(234, 179, 8, 0.24)",
    heroBevel: "inset 0 1.5px 0 rgba(254, 240, 138, 0.34), inset 0 -3px 0 rgba(0, 0, 0, 0.45)",
    hero3dShadow: "0 18px 40px -10px rgba(124, 45, 18, 0.48), 0 3.5px 0 rgba(234, 179, 8, 0.22)"
  },
  {
    id: "langit-scarlet",
    icon: "🎈",
    name: "Langit Scarlet",
    badge: "Terang • 3D Segar",
    desc: "Komposisi 60–30–10: putih bersih, biru langit cerah, aksen merah scarlet tegas & pemasukan hijau zamrud.",
    mode: "light",
    bg: "#F8F9FB",
    surface: "#FFFFFF",
    accent: "#1565A0",
    accentDeep: "#1D78B4",
    accent2: "#EB2C31",
    btnPrimary1: "#EB2C31",
    btnPrimary2: "#C41E22",
    heroGrad: "linear-gradient(135deg, #1565A0 0%, #2C97D4 62%, #1D78B4 100%)",
    iconGrad: "linear-gradient(135deg, #2C97D4 0%, #EB2C31 100%)",
    radius: 18,
    btnDepth: "4px",
    btnPrimaryLedge: "#8B1114",
    btnAccentLedge: "#0E4470",
    cardBevel: "inset 0 1.5px 0 rgba(255, 255, 255, 1), inset 0 -2px 0 rgba(21, 101, 160, 0.09)",
    cardShadow: "0 10px 26px -8px rgba(21, 101, 160, 0.14), 0 3px 0 rgba(203, 224, 240, 0.85)",
    cardHoverShadow: "0 16px 32px -8px rgba(21, 101, 160, 0.2), 0 4px 0 rgba(169, 209, 236, 0.92)",
    badge3d: "inset 0 2px 3px rgba(255, 255, 255, 0.55), inset 0 -2px 3px rgba(14, 68, 112, 0.28), 0 6px 14px rgba(44, 151, 212, 0.28)",
    heroBevel: "inset 0 1.5px 0 rgba(255, 255, 255, 0.48), inset 0 -3px 0 rgba(14, 68, 112, 0.36)",
    hero3dShadow: "0 18px 36px -10px rgba(21, 101, 160, 0.38), 0 4px 0 rgba(14, 68, 112, 0.48)"
  },
  {
    id: "peta-ekspedisi",
    icon: "🧭",
    name: "Peta Ekspedisi",
    badge: "Petualang • 3D Hutan",
    desc: "Khusus jiwa penjelajah Ibnuzaki — hijau hutan pinus, kontur peta topografi, perkamen krem & kompas kuningan.",
    mode: "dark",
    bg: "#111C18",
    surface: "#182721",
    accent: "#D99B26",
    accentDeep: "#B47B1B",
    accent2: "#10B981",
    btnPrimary1: "#D99B26",
    btnPrimary2: "#926011",
    heroGrad: "linear-gradient(135deg, #2d2210 0%, #5c4114 48%, #8f641c 100%)",
    iconGrad: "linear-gradient(135deg, #1b3b2f 0%, #D99B26 100%)",
    radius: 17,
    btnDepth: "3.5px",
    btnPrimaryLedge: "#523208",
    btnAccentLedge: "#6B450C",
    cardBevel: "inset 0 1px 0 rgba(243, 232, 208, 0.18), inset 0 -2px 0 rgba(0, 0, 0, 0.55)",
    cardShadow: "0 14px 32px -10px rgba(0, 0, 0, 0.7), 0 3px 0 rgba(217, 155, 38, 0.18)",
    cardHoverShadow: "0 20px 38px -10px rgba(0, 0, 0, 0.8), 0 4px 0 rgba(217, 155, 38, 0.32)",
    badge3d: "inset 0 2px 2px rgba(254, 240, 138, 0.42), inset 0 -2px 4px rgba(0, 0, 0, 0.5), 0 6px 16px rgba(217, 155, 38, 0.28)",
    heroBevel: "inset 0 1.5px 0 rgba(254, 240, 138, 0.34), inset 0 -3px 0 rgba(0, 0, 0, 0.48)",
    hero3dShadow: "0 18px 38px -10px rgba(0, 0, 0, 0.62), 0 3.5px 0 rgba(217, 155, 38, 0.28)"
  }
];

const MAX_VIDEO_BYTES = 25 * 1024 * 1024;

const EXPENSE_CATEGORIES = [
  "Makan & Belanja",
  "Tagihan & Rumah",
  "Transportasi",
  "Anak & Kesehatan",
  "Jajan & Hiburan",
  "Lainnya"
];

const INCOME_CATEGORIES = [
  "Gaji",
  "Bonus / Rezeki",
  "Hasil Usaha",
  "Lainnya"
];

const CATEGORY_META = {
  "Makan & Belanja": { icon: "🛒", color: "#fb7185", bg: "rgba(251,113,133,0.16)", pill: "pill-coral" },
  "Tagihan & Rumah": { icon: "⚡", color: "#38bdf8", bg: "rgba(56,189,248,0.16)", pill: "pill-sky" },
  "Transportasi": { icon: "🚗", color: "#fbbf24", bg: "rgba(251,191,36,0.16)", pill: "pill-amber" },
  "Anak & Kesehatan": { icon: "🧸", color: "#a78bfa", bg: "rgba(167,139,250,0.16)", pill: "pill-violet" },
  "Jajan & Hiburan": { icon: "🍦", color: "#f97316", bg: "rgba(249,115,22,0.16)", pill: "pill-amber" },
  "Gaji": { icon: "💵", color: "#2dd4bf", bg: "rgba(45,212,191,0.16)", pill: "pill-mint" },
  "Bonus / Rezeki": { icon: "✨", color: "#2dd4bf", bg: "rgba(45,212,191,0.16)", pill: "pill-mint" },
  "Hasil Usaha": { icon: "🏪", color: "#2dd4bf", bg: "rgba(45,212,191,0.16)", pill: "pill-mint" },
  "Setoran Target Tabungan": { icon: "🐷", color: "#fbbf24", bg: "rgba(251,191,36,0.16)", pill: "pill-amber" },
  "Lainnya": { icon: "📌", color: "#94a3b8", bg: "rgba(148,163,184,0.16)", pill: "pill-sky" }
};

const NOTE_META = {
  darurat: { label: "🚨 Darurat", pill: "pill-coral" },
  rumah: { label: "⚡ Info Rumah", pill: "pill-sky" },
  catatan: { label: "💬 Catatan", pill: "pill-violet" }
};

function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

function currentMonthKey() {
  return todayIso().slice(0, 7);
}

const DEFAULT_DEMO = {
  profile: { display_name: "Ayah", avatar: "preset:ayah" },
  profilesMap: {
    "demo-ayah": { display_name: "Ayah", avatar: "preset:ayah" },
    "demo-bunda": { display_name: "Mamah", avatar: "preset:mamah" },
    "demo-valen": { display_name: "Valen", avatar: "preset:valen" }
  },
  transactions: [
    { id: "d1", type: "income", category: "Gaji", amount: 6500000, description: "Gaji Bulanan Ayah", tx_date: todayIso(), savings_goal_id: null, created_by: "demo-ayah" },
    { id: "d2", type: "expense", category: "Makan & Belanja", amount: 420000, description: "Belanja Sayur & Buah Mingguan", tx_date: todayIso(), savings_goal_id: null, created_by: "demo-bunda" },
    { id: "d3", type: "saving", category: "Setoran Target Tabungan", amount: 500000, description: "Setor: Dana Liburan Keluarga", tx_date: todayIso(), savings_goal_id: "g1", created_by: "demo-ayah" },
    { id: "d4", type: "expense", category: "Tagihan & Rumah", amount: 350000, description: "Listrik & WiFi Rumah", tx_date: todayIso(), savings_goal_id: null, created_by: "demo-ayah" },
    { id: "d5", type: "expense", category: "Jajan & Hiburan", amount: 125000, description: "Es Krim & Kopi Sore Bareng", tx_date: todayIso(), savings_goal_id: null, created_by: "demo-bunda" }
  ],
  goals: [
    { id: "g1", title: "Dana Liburan Keluarga ✈️", target_amount: 5000000, current_amount: 2750000, target_date: "2027-06-15", created_by: "demo-ayah" },
    { id: "g2", title: "Sepeda Baru Adek 🚲", target_amount: 2000000, current_amount: 1400000, target_date: "2027-02-01", created_by: "demo-bunda" }
  ],
  wishlist: [
    { id: "w1", title: "Staycation Akhir Pekan 🏕️", estimated_amount: 2500000, notes: "Cari penginapan dengan taman luas untuk anak-anak", status: "ide", votes: 3, created_by: "demo-bunda" },
    { id: "w2", title: "Mesin Kopi Keluarga ☕", estimated_amount: 1800000, notes: "Biar hemat jajan kopi di luar", status: "ditabung", votes: 2, created_by: "demo-ayah" }
  ],
  memories: [
    { id: "m1", title: "Piknik Sore di Taman 🧺", story: "Tawa, angin sore, dan es krim bareng keluarga kecil kita. Sederhana tapi bikin bahagia!", memory_date: todayIso(), photo_url: "", photo_path: "", media_type: "image", created_by: "demo-bunda" }
  ],
  budgets: {
    "Makan & Belanja": 2000000,
    "Tagihan & Rumah": 800000,
    "Jajan & Hiburan": 400000
  },
  recurring: [
    { id: "r1", type: "income", category: "Gaji", amount: 6500000, description: "Gaji Bulanan Ayah", day_of_month: 25, savings_goal_id: null, created_by: "demo-ayah" },
    { id: "r2", type: "expense", category: "Tagihan & Rumah", amount: 350000, description: "Listrik & WiFi Rumah", day_of_month: 5, savings_goal_id: null, created_by: "demo-ayah" }
  ],
  shopping: [
    { id: "s1", name: "Beras Pandan Wangi", qty_note: "5 kg", estimated_price: 85000, is_checked: false, created_by: "demo-bunda" },
    { id: "s2", name: "Galon Air Minum", qty_note: "2 galon", estimated_price: 42000, is_checked: true, created_by: "demo-ayah" },
    { id: "s3", name: "Minyak Goreng & Telur", qty_note: "1 liter + 1 kg", estimated_price: 55000, is_checked: false, created_by: "demo-bunda" }
  ],
  notes: [
    { id: "n1", category: "darurat", title: "Kontak Dokter Anak & RS Terdekat", content: "dr. Rina Sp.A: 0812-3456-7890\nIGD RS Harapan: (021) 555-0199", is_pinned: true, created_by: "demo-bunda" },
    { id: "n2", category: "rumah", title: "ID Meteran Listrik PLN & WiFi", content: "ID Pelanggan PLN: 538710293841\nID WiFi Rumah: 1223948102", is_pinned: true, created_by: "demo-ayah" },
    { id: "n3", category: "catatan", title: "Pesan Hangat Minggu Ini", content: "Jangan lupa minum air putih yang cukup ya semuanya. Akhir pekan kita bikin nasi goreng bareng!", is_pinned: false, created_by: "demo-bunda" }
  ]
};

let isDemo = false;
let currentUser = null;
let myProfile = { display_name: "Keluarga", avatar: "😊" };
let profilesMap = {};
let selectedMonth = currentMonthKey();
let selectedMember = "all";
let selectedNoteFilter = "all";
let txSearchQuery = "";
let hideBalanceOnly = (() => {
  try {
    return localStorage.getItem(HIDE_BALANCE_KEY) === "1";
  } catch {
    return false;
  }
})();
let deferredInstallPrompt = null;
let pendingClearShoppingIds = [];
let toastTimer = null;

let state = {
  transactions: [],
  goals: [],
  wishlist: [],
  memories: [],
  budgets: {},
  recurring: [],
  shopping: [],
  notes: []
};

const authView = document.getElementById("auth-view");
const appView = document.getElementById("app-view");
const userLabel = document.getElementById("user-label");
const userAvatar = document.getElementById("user-avatar");
const userPill = document.getElementById("user-pill");
const noticeEl = document.getElementById("app-notice");
const modalBackdrop = document.getElementById("modal-backdrop");
const budgetBackdrop = document.getElementById("budget-backdrop");
const recurringBackdrop = document.getElementById("recurring-backdrop");
const noteBackdrop = document.getElementById("note-backdrop");
const profileBackdrop = document.getElementById("profile-backdrop");
const settingsBackdrop = document.getElementById("settings-backdrop");
const memErrorEl = document.getElementById("mem-error");
const lightboxEl = document.getElementById("lightbox");
const toastEl = document.getElementById("toast");
const desktopInstallBtn = document.getElementById("install-pwa-btn");
const mobileInstallBtn = document.getElementById("mobile-install-btn");

function formatRp(val) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(Number(val) || 0);
}

function formatDateId(dateStr) {
  if (!dateStr) return "";
  const d = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(d.getTime())) return dateStr;
  return new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short", year: "numeric" }).format(d);
}

function formatMonthLabel(ym) {
  if (ym === "all") return "Semua Waktu";
  const [y, m] = ym.split("-");
  const d = new Date(Number(y), Number(m) - 1, 1);
  if (Number.isNaN(d.getTime())) return ym;
  return new Intl.DateTimeFormat("id-ID", { month: "long", year: "numeric" }).format(d);
}

function escapeHtml(str) {
  return String(str || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function sanitizeSafeUrl(rawUrl, allowBlob = false) {
  const s = String(rawUrl || "").trim();
  if (!s) return "";
  if (s.startsWith("assets/avatars/") && /^assets\/avatars\/[a-z0-9_-]+\.(jpg|jpeg|png|webp)$/i.test(s)) {
    return s;
  }
  if (/^data:image\/(jpeg|jpg|png|webp|gif);base64,[A-Za-z0-9+/=]+$/i.test(s)) {
    return s;
  }
  if (allowBlob && /^blob:(?:https?:\/\/|null\/)[^\s"'<>]+$/i.test(s)) {
    return s;
  }
  try {
    const parsed = new URL(s);
    if (parsed.protocol === "https:") {
      return parsed.href;
    }
  } catch {
    // invalid URL
  }
  return "";
}

function sanitizeCleanText(str, maxLen = 500) {
  return String(str || "")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim()
    .slice(0, maxLen);
}

function isVideoMemory(mem) {
  if (mem.media_type === "video") return true;
  const path = String(mem.photo_path || "");
  return /\.(mp4|webm|mov|m4v|ogg|3gp)$/i.test(path);
}


// === v12 KOREAN STYLE AVATAR SYSTEM ===
const PROFILE_CACHE_PREFIX = "sabtikafamily_profile_v12_";

const KOREAN_AVATARS = {
  "preset:ayah": {
    src: "assets/avatars/ayah.jpg",
    fallback: "data:image/jpeg;base64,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",
    label: "Ayah",
    keywords: ["ayah", "bapak", "papa", "abi"]
  },
  "preset:mamah": {
    src: "assets/avatars/mamah.jpg",
    fallback: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBAUEBAYFBQUGBgYHCQ4JCQgICRINDQoOFRIWFhUSFBQXGiEcFxgfGRQUHScdHyIjJSUlFhwpLCgkKyEkJST/2wBDAQYGBgkICREJCREkGBQYJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCT/wAARCADIAMgDASIAAhEBAxEB/8QAHAAAAQUBAQEAAAAAAAAAAAAABQADBAYHAQII/8QAQxAAAgECBAMGAwUGBAUEAwAAAQIDBBEABRIhEzFBBiJRYXGBMpGhBxQjscEzQlJictEVgpLhJENTosJjc9LwFhey/8QAGgEAAgMBAQAAAAAAAAAAAAAAAAIBAwQFBv/EACcRAAICAgMAAQQCAwEAAAAAAAABAhEDIQQSMUEFEyJRMnFhgZHw/9oADAMBAAIRAxEAPwD6pwsLCwAI4QOFjlsAHccwscZwgLMQABck8gMAHceXdY1LuwVRuSTYDAat7RKF/wCDCsp2E8l9B/pA3f2sPPAiWSerlDT8ScarBpNwD/KnIfInzwEWHp+0NGgPB11Ntrxjuf6jZfkTgXV9qqhH0KkEN/6pD/4j88Ca2phRyKmoBkHJfie3hpHL3tiBJXCZ1WOklfYjiysEX6X/ADwdkAXn7QVWqz1dTp66AkdvoT9cQp84nfVoqKhgDYFqh7/IEYGNUThyHloIFHVU1n66sQqjNpI1cLm0y2/6UQA/TEfcXwRsLtmlWn/OkvzP40m3/dj2e0FbABaoqL+U7H874rM+eVUekpmlaVbYXQG5/wBWIp7R1ZO+ZRyW/dnpL/ocMnYpeh2yqqe15pH2FxJGrfUaTifSduopCBPCh8430n5N/fGeR57PKx4tLl9R3b3gkMbfK/6Y9rmNE6/jCqy9r/DUR6lP+Yb/AEw6oDW6XPKCsYKk4SRuSSjQx9L8/a+J18ZBCamOPXDIs1OdyY2EkfuOnuBg1lva2oo9KcTufwvdk/8AkvsSPLE0Fmi48k4FZb2ipcx0KWEUrfCrEEP/AEtyPpsfLBS98QDOk4847jhwEpCOOc8LC6YBjhGFhYWAgnYWEccxWMd64RxzEHM80SgQKqiSd78OO9r25knoo6n9TgAcr8xhoIw0hZnc2SNBdnPgB+vIdcVjMMykrSeOysBusKm8a+v8Z8zsOg64iVFXLUTsdZmmk2aS1rj+FR+6vl7nAiozfS7Q0ToWX9pVH4I/6fE/zfIHnguhbJuYZjDRgPVyMZT3hEu8h9v3R6+wOGWzOomIFZIaGJx3Y0J1t/Udj+Q8sAWmIV5KXXrv36hvjYna4vy9eeGoDNPGo1NYbXLbEjFMp34NX7Db1cCb0qRLpa17AkbeHIfLAzM6h5qmJmPeJ5k4jcZIpWNzdTewFsN19Rrmge9+91wsfST3LLfUSx2A6XwKrakabMfMAYlzSFZGNkva92OwwGqZQbuBrAG9vHDxQjFFUlWvzHgR+uJEEKyyBo0B3O7eNvDA1KjihuHIq77jn7YIU9Zo0OCrMvNb78sO3+hV6M1FNFFUU5u2lnAkRuXtidSVUsDy04mRVbbTJZkG5G4PpiDmsweGEMCtmbu+GB7t3im5JBtqbpfxwy2iWFJKqKmmWWIy0E67calJAPqt9x6H2xPh7Qq0YfMo1liO336jXkf502/Q+uK9VKkdMq3lc2uBq2BPhiFFWGBlkgkZHA3K+Hh/th4sVo0KKeSCIVNLMk9NIdnj70b+RHQ+RscWzs92zLaYKnW48D3nX0/jHl8Q88ZDl2cvTS66OSOlmfZoyP8Ah6geBB2U/T0xZaKtpsyVzCj09XFvLSMTrS3VDzI+o8xvhyLNshnjqIllidXRhdWU3BGPROM87P8AaWaimVWOtJDul9nPj5N9G6774vtLVRVkCzQuHRhsR+XkfLCliY9hXxzCwENnDhYWFgFJ2FhY8yOsaF2IVQLknkBistI2ZZgmX05kZS7sdEcYO8jHkB/foLnFMq6mWqmcauLNIRxHXk1uSr4KOnuTiTmmZNXTGexAZSIQf3Yz19Wtf0sPHFYzivZS2WwuUkdb1MgH7JP4PU9fUDqcF0K2eczzDjpJBTTBKZe7UVC7mT+RfL8+Z2wHmrSWSIDhxWuqc79Lk9T54gvV8WZYkiaKJP2aE2t5nxJ6/LHjiyLMqswYWIBPXCN2QnRK+8SB3SJdV9/D1wzHUvw9pCo1Hu9FwwtQplAY6end548QziMzJsQWBueeFolvQ+8xDniAAjbnifluUVmfVEcFKAFjs8k0hOmNfE/oOv1wHFSzal7zWHIdfAY0rLokyTK4aFLax3pmH78lhc+gNgPIYeMSYKx2k7PZRl1tUArZwN5agagPReQ+vrgjNmMFBSvUVVRDSUsQu8kjCONB68sA6/O6fK6Gevq2IggXUwHNjyCjzJ2xmGZ9k+0X2l1S5hnOYfdqQG9PRRfsoR7/ABN4tbEZMsMS/I24sEp/xNETNOwnbueWkoazLq6rQElqf8OYD+IGwLD/AFDFLz/srV9m62IiZnpZWtFULtv/AAsOjW9j06gBKr7GqzKHjzDKc2ljrKduJFIgAZGHUWti/ZHnDdt+zlRRZvGkNfFaKsSP4Q/NJk8ASL+RBGIxZ4ZNL0jPxJRVsqFeVkijU8uJb5jEGADixtqJ1XWx5DHrMZWoitPOw40cgVx5qSDiGamIAFGAKvfbFqRh+CTUFUTS0gBPQ7dcD1i4jMNSoi33G+PTPx3Zue9/bHRBqZ7Ft/hsu3K+Fc60JYwsAB2lUk9Lc8E6Cd1dPvLTwSQkcCdPiit4nmV+o6eGAsKEzWeTQpaxYdMFopYkYcJ1awtd9ziZyaIZcaOtbNgY2QQZhGuuWJbaZV560/Mgeo64tvZvPmoZVSRy4YDiLzL/AMw/mA5+IHiBjL4M3mRo40OiaMhqacLbS38JPgTy8D5E4scFXFmVGuYRsYJEfRNGoI4MviB0BsbeBBHTBGTeyTao5ElRZI2DKwBBBuCD1GOnnio9js+WVFpJGXSxstuSvzK+h3I89Q8MW4eOLAFbCwsLASTsAe0dcu1DfusvEm/oB2X/ADHb0BwblkWNGdiFAFyT0xk3aDtDLUV7mG+uRtekbta1lW3ktvdjjNmm4xbXpdFWwjmecJQU8lXK6OSwENx8Uh8R1sN7eQHXFXzatej4k0RLJG44vDW7zsN/kDzPjfyxXu1/aZaarZFYuuWnh6hyepbnt1tY/wCgeOBKZ5mmX0cVVHMwVSEmNwum/I2vcm3XHF5X3dJMvhGPpa8umWtBqaeOQzMSrApqU3O535EX5eV8RxSn76mgS/d3volMdum23rgPSV9NVRHMFeUaVcaSxRG3uW59fDbHJM6asimp+LJGRMqgRnSGUG1ieoIxnhys+OT/APUP9mMggYHMjiUiBkI1BlN9/LD0uWlIy4bUQpOro3ht02xHqYnrJjKK2CBvhhgBv3gb7k9LfQHAD/F62kzQQOE4LMbO+6bXG3yxtx8yeRrq/wDRlnDo9os2SaJM7oY3sQZgSL9F7x9u7i7TVmqZQTzW/uWb+2Kf2bnpMyzcywgoaRZeIGBBuUZQd+XM7eWCtFV/eK2BHNrxrfyIZgcdjBLtDsTiWiL2praWszCny6pq4aejpAKmpeVwqlz8Cm/gLn3GC2Wdpez9Vpp6DNqOqdQAFhkBtiivFWPNWZ9Tdn4s3qqqZ2ieukVaeGMGy7HmbAcvcjBHIqfOc0eKbM8uyendRqdqBNIjOqwQbkMbWNwfLHK5MlOTkd3BFxio/BdK/N8voKdp62qSCJebudhijydr8ip+0lLmeT5nDURSN93rI1BW8bG2qxAvY2b2ODvanJ64wRjLeFNMq6lE6llv42HO3O3XACkyftZm+VvR55S5RWxsHAangMEkH8JU6QG635dLYqwy6vv8osyR7Lr8Mh9sIUizuoSSwfWGPuAD9QT74CIUBYbc9t+eCVUs+dvFPUFllWlhSQAbmQXU/VTiJU5fT0UoSQSyyMNZAcBQLcr+N8dmWVHmsqptM9wGO7Hkqi5IGx2x5irWhgcsLsRoTa3euOXsefTDU6xaWbW0esK9r3sL3sflzwwakVrDQrB/C9tt/wDbGVyUnZRpinrBS6+GwaQuQx0g7f3w7SNPVAyPCvDtck9T5eOIc0MrSNGItdyLAclPmccaeWEaQCqgfDzscaU7jRIWp1hja/FBKgjQpJ9t8FaPPWph9/njZ49oa1F5vESAJPUbb+IU9cUz7w5Wz776gy4IUdc8RLlC8PwyJ/1EOzD5fW2JUa2MkaLR1ZyjMdLSXiIH4qHZlNirr9GHyxruT5iMxo0lOniDuuByDDnby6jyIxgdBP8AeMskpNWuXLSug/x0z/CfYkezeWND+znOybUsjG5AjN/EC6n5Aj/KMaUtAaPhY86ri4wsRQEDtlmC0WUSKzaRL3Cf5bEt/wBoI98YoucmnapzeYqBSRyVNj/GdkX/AFEewxoH2r1kv3ORIjtFGL/52/sh+eMhzuZazIaGgkm4RzCuGtgtzwYV1MPS7H5YyZNv+i5aKdnVW8awwTlta3mnfxkk3I9l0j54apsyjlYo0jKmm7Be9e1rYh1lTUV0kle0KmIuXbUPiuSeXgMQYiqXZWILbNbkP98Z3FNDKTXgbFXJBXxxBu4Rp1qSVAtfl78sEXzGIxJTKQkofQ+r+Ecr9fXAI5mstCIyCDHayJp7w8T54dHDidSZCxN2ta6sb7bjwxRLGn6iyE34WyGpZ5KQxVawSWUKqkPa1xcWttc9d8B+2OdzLPTUjSKypqZkRAAtzty8bE++B9Nrkq+IJlKAAi7dBvucKqpJO0VYzhoKd+FdSRfiydFJHLoLnbFeHDGGRSl4TkdxaRonYeIUXZZc3UBVzDMVpwbfuKjIT6anPywV+86ZJJFNm4Ujr6shuPZkPzxN7TZQOzvYjLcngNzl6xKSOstwWP8ArJwAzCpEdSZF2SZVqI/Rxdl+Y+Y88dyMajSFgqSLt2bqIaPKqSJraFgRbeB0jEfNO1UEE7KsdR91hU8SWKIyEv0QAcvEnAfLEGZ5ZSywzlAYxG9ujLt+n1x3L48yy1OFLJDHQncVEUPFl1ddSswHvvjznV9nFnpUo0pIIHtnT1oiSkpqk1Gg6LR6hqtsGvyBPywWpu0cVfRllThMdnUndSOYwBrmqOEy5Xm8k1c37NZKKFI/V7MWI9LY8U1DHlolq6ybWyMZJio0qdIF7Dz8PMYJRa0iF1q2gTV5VmGaZ1XxZTEQEnZmk1BQO+1xc+ZOA2Z5Q+WT1ENfImtQFHDYuATcn35YvOTS1tJR0r06x8esEryBxfvCTUR7CT6Yqn2mQZhVTmf7mI4lZQtRxR3yf3dPlhnyMkeW+PKkqX9nmeRBSuSKlVPqZEjbvBFva9iLb7frhhKsQt3JSTbmObHptiFMsplVUc7gXI2+eIcUnAnGpRI5uCLXx04x0ZOqosDVcx06tRsAdje7E2v574jyVxeYqkZ1C4JG3LDNFBVVtYFjjJVR1OkBRvc+AGC1HQZdmkrwx5kKmoV9TcBTfz0ggax5r8rb4txpIOrq6BZq73uunoduvjghlMMrxTySbBF7oAvqOJz9mxGvEjkiqEJ2CbG3vzw5l8ISlzBZYyrRqrAMLG2/9sWSk1qiIZE3o9dl6t6eqoqibVwQzUFST1icEqfY6v8ASMXPIvvOV5zw2Nn1FP8AOpup+Y+uKXQSis41Ir8NZomZW07a1GpfyI98XJak1EVFmMbBmlhRz/WvdP1W/vho5Se3ybTR1K1NPHMhusihh6EYWBXZapEtBoB2jYgf0nvD6MMLF4xnv2qZxKmZyUqN3JWIcW5hVUD6lsZN2yqeDLRxJqH3TJmkNujzyW/JhjSPtApmqs5lm4lgDJtb/wBRv7YzT7Q6UpmGayo4CRx0NJpJsRZL+/w4yySTZYrKaap5Kfhl3t0HS2OTxSUalXUr3RYkbsdv748MAaSxYagdJVBva/O+JmacWaeF3KkcJBe+1rC30xR46JshRTSG8vAsC3d2sP8AfEmlq2lm4pk4FhYAHmo5geuGoHgFO4neRmBAjW/dA99+vLzw5TRaWQFUUlgArE3HmcE0iboIQVFVFPLLBGw2NljG6g9R+mL/APZJ2ck7TZh/jFZTMuX5ZIr63/50gGoDzta5PmoxSMq7O5n2lzqn7P0VOorKgkMx3WJOZcnoAN/pj6XoOz9J2S7OUvZ3KkPBgSzyHm5O7M3mx3+Qw+HCm7aGTdgHtJqrcpnZ92Lh/fVfFTzGk15MsoFzQTNE48YXNx8ifpi8ZpADl8qDot8B6WkVapqadbw1cXDYHrtcfqMbxrKJSZnWdnKlpFDz0MpvIqi7Kf4gPH8/XF5yXtPlWaU41zIUO3O1/wC3od8V2XKJY1qKZl1SUrWZSPjTo2AkuQRzycWPXGx6rt9RjByOFHI+0XTN+DmOC6y2jSZMx7P5Wj1GuOMgX1F73wDhrpc9qGqnjaGlpwZUjbnIw+FmHgDuB47npYBlnZsPPxpI9cygMquxtboRqJxcIaIw5eYv+ZKQGI63P9sLx+EoPtLbDPzHNdY6RMy6klrcjhWG/wB4gnYx2NiWKXAv56be+Kt2uyum7SU1HmFLXy0rI6wsjDVqLWAuL7EeOLnkN0patAbGORZB7HFc7eZTWUfaXKaqmfh5PWVBmkCj4ZwCxU+R3Yed/DFfN4XfNDPB017/AEc+T0Y5PnS/dzTwQKAzanmJLOw6DfkPTEf7yBKkqDTbzvviU2ULGWjViTZdI6tfHZ8smpo2dpV02so25+GLrj8Fahfh2CuLiRZkcrILNYXuPTHtTTRAMFqA4IIYLa3mN8RUrqyNBGszKLcrDHI81r2Ql5uW3wj+2HSgChkj/GixZb2uMEgWteYr/wBZUuT/AFr+96izeuLVR5pHUGKWkmVXfeN4yGVyOdieZHUEXHUYqvZ3s3m3a5cyakmp44aGIPqmjvxHIJCAjqQDv0xWDWy0jrIscaM6h9SCzC46HpiYSi3SKs3ElL82qf7RsX/7DrMvqIKKWKhq5tS6hpRGCg7k9Bt4481PalazKpJEjpi8VfLTssKkIhCqbDYX5HcbE4xj7wrtdkUmxN33ucaPlm9Dnl0UWr6eYLblria+GSSex4wajvZsH2aZi1Zl2qRrsVUm3iCy/kBhYF/ZXNqh02t+0FvRlP8A5YWL14I/SF2my+pqcwkeKJmFpBcf+4+KR2z7O1FZXZuxoJZoXqILFf3rIwPyxfs9R17VFFLAaZtr/wAxP/liq5xxVrK5o6axkgppzPff4Qp9xfFORKg7UZDnOWHKp7Raw+g3Ei+W4/PHv/C5mlpxvqkRCV5hdQP12+WDmcCfMEklaVp1ifdpCCwB7ve+eJ2ToglmrK+hhkgpIlRC3cQtbqRuevLrjK/2SnqyBl32eZlUyJUSwOUBOlEFgB4m+LD/AIWuWx3bKXdwDeQoDpHpgfnedT0eaGXK544FaCOMtATZhYEi3gDcYu/2Zdl4M8eHP69BJSUrEoWQhZ5lO1geYU7nbmAPHDKDk0MvS29hOzEXY3LlqJIAc2r0DzlucKc1i/U+fpixVEy1K/EQf4TiNPMWZ5XN2Y3wPFWQjSDcruR442xjSLh6qi1xuniCMC6umLU0cqDvwm4wXEizorqbhhcHHgRgAqRscOQBM0pAZIcyiH7ul7dVP9jiBNlUZk+9Qxg73aPofPFkhhHCkp2F9G636g4HJGaacx/undcQMmMw0a10SvGLTwljH5jmVOJKJxTGbWsb2x1kaCU1MWwuCQP/AL5YIGNJkFTGNn+IDocAEbLUEVZOh5SAj5jBKWljzXKZaGZtAYWV7XMTj4XHmD9LjEHQVlEg9MTklWKXf4ZAbfK/98K0BgNVldbS1rpUwlZoWaJgw0gFTY7nnvg1Xdma6ClWOsqqcsW2jsduW19O+DP2s5MvEpM3iDRxVjCKolUX0yKvdNv5lA91OHZMxos00znixrzAuwv5kgDwxjnFRdEQVSKLU9mpKd4yUy8R1BvF+OoNr2vuw6g7DHKPs1Pmc8UNNRwTSSOI+HHUqzgnqArkH16YvkkuXngKJ5gUjC7Tva9yd7tud+eCvZaHL8vp6vOzJLNp1QxamuEAtqZfC9wL35A+OKsklFWa8MXOVECvppOwnY9MmoSk1fMrcUxgDXMwszX27qiwHoPHGM9oMuq8rkgjqonjbhKAGW1tuXqMb8O0mWzVUczLHPJfQIkBfUL73AuW+g2xSPtnyWWroqXO4aEU0cbFJ1KhH71tDsg5dR48r4p42Zd6fyaeZgl014jJqVTLxF66caxlNLwKbN0YElhl5IXxMR+uIv2baB2baISiOWSSU7VAjPOwOkqQeXO/ti708b1CZjJxBI5qoor8SN7hEYc1Av77jG932OXHwMfZpEsIAU8zKSPD9nhYMdlabg1K90L+CWsAOrj/AOOFjRD+KKMj/Jgft5UjJ82NXoLFmtt4MlvzQ4o+eZqjQ0cwDE1tLNS3HPXHdgPW2nGofaPlIrIwdPNSB6r3h9NeMxr8jZ8oLKQZKGrjrYrm1h8Le3w4y5pJOhX6VCqqnGVTQU1N3ZmDsdyb7WwFjEskJjLuqG92fkCTiy1/Zyf75Ii1czwg6lXVYFDuu3oRhlMgdJborA9LtzPO+OcsyXyTaXhW4Hr6QTGaPihxpSV1uCPEHocWnKu2edZZBltRlk8iRJTjiwPdoW3sEZeQ+FjcWO974ZiyVgTpexZr2HI+O2DFNRx0mT2Ci8k8hvbmBZR+WN3Cyqc2kW4KlKjRez/a2i7V5dx6cGKaOwnp2N2ib16qeh/UYehe0pU8mFsY8lfP2VzqDM6FSbqeLEDYSpfvL+o8DY41KkzGDMKWCvpX1wzKJEbxB/XHRaoslGmTMmqtDT0jneFzb0ODSWYYqEdRwc9kcHuyHSfcbYstHUgkqTuPqMQQ0SNOiVZB02PpiPmFHrBKjvLuuJ1gwx70B1AOIBAyjKypZhe/dIPXHukU0dQadzeGT4Tjpi+7zOQNj3reY3/viVLCsq6W9QfA+OIJG5ouC12HcOx8sQ83ZoKBZgd4ZAb+INx+uCsf40ZSQDUNj54FZhGz0Vdl5uWMLNEfEWuB7EYLBEHMZqaq7JVEFWiyJUxKiq3/AFLgLbzBsfbFUp+zYgP4NXIgHgbDEDOM+WtegytJdEdKvHkOkt+Ib8PkOgufcYsdNW089IKooEQAliDcAjn6jbHH+qucXGS8FnDxg3MIJqGmANW7Fw1t9yApO30F+l8DOzWcNWzzZXLIsSVtwoY2VZLWK+VxYeo88Ru0WcM9RGRaPU/CZQfgFrWv1Nzv5+l8VbMMxigkaOYGnm5hgO7J4HyONeDiP7HXJ6zZx5PE0y/U2YTUEcmXy10VK0TFGSSEqQfVSFOC1VFS5ykMErtmWp9bOyARbKbgAczuOpxRez+cZ5n9aGpeGZQFE9WzWGjoXHJjzt1PzONCo4hTqJaytapm06ASAFQeCi+3Ib44+dfZlUns28jmYnBpPbPWVZLHQSxx0hmp4dWtooyAnie7y3tifR04NEJJGZmmmklOpRfovQeTYbWtigjmmE4Y20ILc2bp8gcFYKcK0NKWFo1EbHz/AHj8y2LePlk03Zxm0/Az2cj/AOImNtkWOP5LqP8A/eFiX2cjJpRMRYzM0tvDUbgfK2Fj0EVSSMz2Te1NIZqKRkXU6WkUeJG9vcXHvjNossEczpLJqp5QUJ8YmGx+RB9sa/WxcSM4z3MqQ000kIUWjOpR/wCmx2+TXHoVxk5MG49l8FnVN7KNPlEpijDiNJqV2gksCb2vpJ+o+WGTlRhUaJASF1bXxbakKkq1J1GOYCCfTuQbd1vcD5r54g1MUcDtxolundJ5eh9McPNCpf4HWJNAGPJpCqliyB91NvPAqp/DpKaG9yqEn1Lk4uZAREnLSRQu2hSBqv42vt0OKJJJxFDDkNKj2H++Ol9JX5yLsONRtogZjGHanci47y/TBDsPnS0FfL2fma0U156Qk8id3j/Ue+IFU2unbxjcH2OK5n0jQhKiNmSWBg6OpsV8x6EY7closkjV6litYx8bEYNU9XurXseYxU8szKXNKKlqKpQlU8KvIFFg9wO8vvzHQ+owZppSUAvuNsVIpZbKWuVwLm3liakynkRiqU0jBrA4kNWPGbA9MAFjn0MA+2x39MeIZQ0aqT3gvL02/TAUZk0tOyk7jbCnrjFIrqfhkeM/Q/rhaAPGVU3JFxgVmdcizQSrzRrHzB5jEGbMHfa+2Ik7l4tRPXASkZbUzTZH2gzJZKh41jqWXWVTQAPh+Ifw25YK/fZBScR3UI0qtwVTSASQSxF+Z56eQJJ58g3aapiqu29Ug0lVYM7WuSUjXUB4C4APjuMKSsJUDVsWjb1wzjGVdkXLaG8ykMlLI7fFfUD53viHVTS1kqwGJJQWAQFbm55AfPHK2fVTxoCLtviydhcqNRXHMplYQUxtGxW4aS1hb0BufUYTkZVjg5g3osXZrJFyDLCjvHx5mDPpIISw2UeNup88EDVp94CxtGZP3lBUYkowmJjBsQdTau6R6X/TDsGV0zyiaaFOHEA5Ormei3v4j5A48tPtkl2l6zPKDbsdphN96ijkgi4dMn3mS3MybaV+en5HBKhVpw47yvIRCPVviPsoY/LDdNlwpadrseLO/HlB+Lf4QfY3t4t5YO5LRBqrl3YLr6ubavlYL7HHV4vH/JRa82USVbLLQRCKFQBYAbDwwsPxjStumFjrCBJxcWxV+0VAVIqI4y7R3JUfvqfiX3HLzAxaCcRa2ATRkEYUtZmwgXiMsjF6aZea7FkO4YeBGxHgRhmSMi9PJAKiopx3NzpeM7hh7bj3HTBfNKN6WQwjaORyYj0SQ819GPLwb+rEGWmmqoABLwKmPeGQ2BBvcob9Cfkd/HHPy4K1/wALccl6V7OqeKNGqTWcNYw0lo2IA7p5gc74pCn/AIWDoW1N+Q/TF9zhZ6mkqpzUPDKIZEqIbL3RpI5W2F+fgfKxxQ3qaWmWGCR9LQxKjHSSNVrnf1OLvp8FHtRoil6iFKQ0jR8uKhT36YrmYMKuOJCpYyEIVHMkkC2LBXLVFTJGIJowbhomJIwNy2D7x2oo1VDoaTj/ANItb6MR8xjoTdIiWlZqVPkYrMlp5qbuSISYm6bbW+W1vDDdLeQFtJRlOl0PNG8P9+uLV2WpGoXqsoqUBCnjRjxU87e/54WcdlWkmFZl7hZTZWRuUgvsD/fn+RxxzKPvhmjfgIpFuxPhjzWAqQfbHqkkEU7U86mCcH9m/M+niPT6Y95hH+FqHQ3xoUlJWmWVWiIr95AP3mA+uHZAXhqG32nJ+gxCgJaojXwe+I2UQ1L9o8+MiTCF+GsbNfQxA309PDAwoIF7rfDGdVjZbktTVout4omdV8Wtth0WUEsQqjckmwGHZ8uNflNVWVEZFJwjFCrKfxC9lLHysxA9SfDFOTKoK2Mk2YRBOzVPHkcu8iPdjzJNiT7knEp6slVHVbb+mLVnP2YVMUjSZNIs0RY6YZDpdR4BjsfexxDpOwGeRji1lE8Sg/DqUs3pYkD1J9jiFysTjaZZVDfZfsnWdp6mykRU0RAklZgLfyqDzb8uvgdQjoqahghy1VjgSIMgWM6ivW563v1xVqSnzvLKeDg0kSUoLHS7WKW6KBfrvfrfFgaSf7utU5EtQVA08Msxa/K3h4Y5PIzzyyt+Cpv9Eulyxka8UlU7XCqpY6QSPP54Ix5bFJJHw5JJaWkN21HaaboPMDn6AfxYi0ryVSy0g/CqCPx515Uy3+HzPSw5nblfBCndWPCjcxQxAm7/ALq8yzHqTzJ6nYdMNhgntorlJPR7p4plnM5ZnlZ7RFt9UnO58l+I+w64uGS0K01OiC9lFt+Z8z59cCcoo2qphUMhRQNMaNzROe/8xO59h0xaIkCLbHXxY1CNfJkk03rwc5YWOYWLaIJ98cYXGO45hC4EZvlsdVC6sgZWBBB5EYqNVFMknBcGSblG5O8wHQ/zj/uG/O+NCdQ4IOAmcZQlTG11uDzH/wB5euIlFSVMW3F2jPs4Q1dOwWZaarCaEmI7pFraX9tgenI3HKk1tNJDUSRxZaq1KH8Wi1jXb+KMH4h5fK45aLnFG/DeOf8AaHZJjsHPg3QN58j5HnWK2lp6qNKbMYnbhbRyDaWA/wAp8P5T7WwYIuFpl8J/KM9q/vj6pYJ2SK9ykcSo6eo6+t8PdkaWozDOJXV9Zp4S5NrFiWFvqL4smYZVPUVEEEkslp5FijzCLvLubfiLzv62PmcOdm8nqeyOcTVlQIapJECRvA2rUbnuspAZbnTva3nizKm4uhp5I1VmrvCs60mYw24qoHU+II3U4U0JSugETsIJ21lelgL/AJ2+eKOe01bk9FAoqJ3J8XDLbyUggD0tiVRfaCyS8SeKN7LpVbNHpuQSdtY3sPDGOfFyqLS2URywvZdavs9QZrE0VXFeVdtV98VTN+z9flOpUY1NK2wDHcejHr5N8xgxS9v8undXeGSNiLHTLG1/mVP0wUXP8tzGJogtQQ4tbhA/kTjFDFyMW0mavuwfyZpTSIa5U1WkB3jbusPY4n07pT1FQZGCAPqJbYbqMWufJMqq42FZRTsBurCA7fMYAU+WZTlWbPVTLUSQKBww5UEH/M22NsM+RrcHYrcL9HMk7PnNK2OeoiZadnvFG4tqt++w/IH1PlaO0WX/AH+glooxYGFwLdDaw+tsB5vtBy6kctBS6mChF1TKAB6IGwGrvtKqmDGCKKImwJSMtt/U5t/24yy4ufK7kiHyMcfGA4qKrjT8Cps7DiHcjew548FcxZBorXGwsNV9r8zh6SREghr4RUsoAWWPjFta8uVrXFwdh0OHpJa37rLPG0NPFGhcLMRI9lF7WTZd/E+2KJ/TckZVViLJBqyTQ5lMGWBnp2mItqChtup3GHlSSa0NBUpIV3krY7BIQeg8z5bnpYXOOxZc1dAwnhFHTvYsiby1A6X/AIV9dvAHngw1FCaZY4zHBTRLqb91I79SepPidz9MPh43X+RY5UqQx/hUhRIqVmVB3u+Rqcgbux5cvYDEzLqE1jKq9+BSG1WtxmHJv6R0HXmemFSU0lYgp4+IKS+4cWab+odF8F68z4C1UNEsCDbfHUxYFH8n6ZJzvUR6kphCgAGJOOAYWLhDuFjmFgsCfjhwsK+ELRY8OAwsceiemOdMArYIzLKUnRjpBuLEEbHFJzns46j8NS6rsFv3kH8pPMfyn2IxphF8RKyhSVSdIwylRCbW0YtPQVvHWGmP4pN7k6dIBB74PwgeftfHMwZazPSsRukbMym3K5sPzJ9sW3NMnq6eomk1cZXJN1sHA6Ag7EDpYj0xn+aVuYZHWvJHSwyhzuKhWXxGxuCOfPfF8WhMknJ7POdSGsrlpovERoPM7D88XTtNl2X5tXtXhxS0OUu1BmDAjURGF0FB1Z9WkeY8sUCEGsIqjHU0cpYkDUHsQeakWPPqL8sSminaQu1WjyM4lbiyFS7g3DMr2udz8ziXt+iIteZZPRVnbaqoqeAUmXUaK86xi+iNEUv6sSdPqcNyZdRN2hygUtPJFl+a8CRIWY64wx0uhPO4YEYGx5hn7/e3iMqS1kwnnqaVSJGIvsGU7LvewxIjzHPS1A1RT1FZLQ1H3iKao1mQi4PDJt8NwD44jq/2FoLR9nIv/wAl4ElYxyW4mFRqPejL6Al/49fc8b74g0dDSR53m8lXRyVVDlnGY0yE6pSH0IgI3uTv7YivJnvASHgzfd0rPvwg4baeJq1Wvz033t4745LX54Uq1ggqaR6ypNTLLTcRZOtkDD927E+JxCT/AGFoJUWSwUPbA5VKqy0tdTy/dpJY+SvGWjax3DAi3jcHEFYstk7I51R0GZS10kD09YxNK0KqA2htJY3Ox8BiC9fnkIpOJOyyUcjSQT1BBlUtzBZz3h5HA0QTLHJpqyqyDTJwSxDi97Nay2vvYm2Jr9sLJ+SyLUUU1O41aQTbxHI/QnEnIxJJSz0Y70yEIBexazgm3mQNvHFfOZy5HMj0lEalnUniVD6Yhvb4V3bmNg3XBzs1HV1UjVM0NtdrrCm3K3Mmw+eJe1RC0WSmeM7oZJWffhx/ET4sTsnvv5HBiky2eteM1FiEN0jW+hD4782/mO/hbHrIsrneczT6VDDdBvc9Cx2ubbbD3OLVDTJEtlGMsMUYeFzm5ejNHQJToLAXxMG2Fyx3DiixzHccwALCwicLABNxwnCwsIWMWFfCwsAorY4RfCwsBJFqKCOa5IGBNX2eimBVo1dTzBFwfbCwsTZFER+y8HBEPAj4QFhHpGkD05YD1PYimF+FG8I8ImIHy5fTCwsMnYtAyfsQVJKFCf54FJ+a2w0vZqvpz+HKF/pllT8mOFhYmkRbHDlOblbGplI86ubDB7KVczlpJFYn+IySD5FsLCwdUDkyXT9ihe7OR/7USJ9bE/XBOm7GUysGMAdh+9IS5+uFhYPAJ7dl4ZNBkhjkKG6l1B0+l+WJ1NkkaWLDlhYWCwoJw0yQiyjDvLCwsQMdwsLCwAzmOE4WFgIFhYWFgA//2Q==",
    label: "Mamah",
    keywords: ["mamah", "mama", "bunda", "ibu", "umi"]
  },
  "preset:valen": {
    src: "assets/avatars/valen.jpg",
    fallback: "data:image/jpeg;base64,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",
    label: "Valen",
    keywords: ["valen", "valras"]
  },
  "preset:ibnuzaki": {
    src: "assets/avatars/ibnuzaki.jpg",
    fallback: "data:image/jpeg;base64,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",
    label: "Ibnuzaki",
    keywords: ["ibnuzaki", "ibnu", "zaki"]
  },
  "preset:ayyubi": {
    src: "assets/avatars/ayyubi.jpg",
    fallback: "data:image/jpeg;base64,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",
    label: "Ayyubi",
    keywords: ["ayyubi", "ayub"]
  }
};

const AVATAR_FILE_TO_FALLBACK = Object.fromEntries(
  Object.values(KOREAN_AVATARS).map((item) => [item.src, item.fallback])
);

// Tangkap otomatis jika assets/avatars/*.jpg belum terunggah ke GitHub (404) lalu ganti ke gambar Korean style tertanam
document.addEventListener(
  "error",
  (event) => {
    const target = event.target;
    if (!target || target.tagName !== "IMG") return;
    if (target.dataset.avatarFallbackApplied === "1") return;
    const rawAttr = target.getAttribute("src") || "";
    const cleanRel = rawAttr.replace(/^\.\//, "").split("?")[0];
    const fallbackUri = AVATAR_FILE_TO_FALLBACK[cleanRel];
    if (fallbackUri) {
      target.dataset.avatarFallbackApplied = "1";
      target.src = fallbackUri;
    }
  },
  true
);


// === v22 MODE PETUALANG (KONSEP EKSPEDISI KHUSUS AKUN IBNUZAKI) ===
const EXPLORER_PREFS_PREFIX = "sabtikafamily_explorer_v23_";

function isIbnuzakiIdentity(displayName, email = "", avatarVal = "") {
  return (
    guessKoreanAvatarByText(displayName) === "preset:ibnuzaki" ||
    guessKoreanAvatarByText(email) === "preset:ibnuzaki" ||
    avatarVal === "preset:ibnuzaki"
  );
}

function formatCleanDisplayName(displayName, email = "") {
  const raw = String(displayName || "").trim() || "Keluarga";
  if (isIbnuzakiIdentity(raw, email) && /^ibnuzaki[\d._-]*$/i.test(raw)) {
    return "Ibnuzaki";
  }
  return raw;
}

function getExplorerPrefsKey() {
  if (isDemo) return EXPLORER_PREFS_PREFIX + "demo";
  return EXPLORER_PREFS_PREFIX + (currentUser?.id || "guest");
}

function loadExplorerPrefs() {
  const isIbnu = isIbnuzakiIdentity(myProfile?.display_name, currentUser?.email, myProfile?.avatar);
  try {
    const raw = localStorage.getItem(getExplorerPrefsKey());
    if (raw) {
      const p = JSON.parse(raw);
      return {
        enabled: typeof p.enabled === "boolean" ? p.enabled : isIbnu,
        expeditionTerms: typeof p.expeditionTerms === "boolean" ? p.expeditionTerms : true,
        vines: typeof p.vines === "boolean" ? p.vines : true,
        themeOverride: Boolean(p.themeOverride),
        customAvatarOverride: Boolean(p.customAvatarOverride)
      };
    }
  } catch {
    // ignore
  }
  return { enabled: isIbnu, expeditionTerms: true, vines: true, themeOverride: false, customAvatarOverride: false };
}

function saveExplorerPrefs(prefs) {
  try {
    localStorage.setItem(getExplorerPrefsKey(), JSON.stringify(prefs));
  } catch {
    // ignore
  }
}

let explorerPrefs = { enabled: false, expeditionTerms: true, vines: true, themeOverride: false, customAvatarOverride: false };

function syncExplorerVinesAttr() {
  const root = document.documentElement;
  const inExpVisual = Boolean(explorerPrefs?.enabled || currentThemeId === "peta-ekspedisi");
  const vinesAllowed = explorerPrefs?.vines !== false && stickerCfg?.mode !== "off";
  root.dataset.explorerVines = inExpVisual && vinesAllowed ? "on" : "off";
}

function isExplorerModeActive() {
  return Boolean(explorerPrefs?.enabled);
}

function isExpeditionTermsActive() {
  return Boolean(explorerPrefs?.enabled && explorerPrefs?.expeditionTerms);
}

function computeExplorerRank() {
  const uid = currentUser?.id;
  const txList = state.transactions || [];
  const memList = state.memories || [];
  const goalList = state.goals || [];
  const shopList = state.shopping || [];

  const ownTx = uid ? txList.filter((t) => t.created_by === uid).length : txList.length;
  const ownMem = uid ? memList.filter((m) => m.created_by === uid).length : memList.length;
  const ownShop = uid ? shopList.filter((s) => s.created_by === uid).length : shopList.length;
  const score = Math.max(
    ownTx + ownMem * 2 + ownShop + goalList.length,
    Math.floor((txList.length + memList.length * 2 + goalList.length * 2) / 2)
  );

  if (score >= 20) return { icon: "🗺️", title: "Kapten Ekspedisi", score };
  if (score >= 10) return { icon: "⛰️", title: "Pendaki Tangguh", score };
  if (score >= 4) return { icon: "🧭", title: "Penjelajah Kota", score };
  return { icon: "⛺", title: "Pramuka Muda", score };
}

function syncExplorerModeUI() {
  const active = isExplorerModeActive();
  const terms = isExpeditionTermsActive();
  const root = document.documentElement;
  root.dataset.explorerMode = active ? "on" : "off";

  const rankPill = document.getElementById("explorer-rank-pill");
  if (rankPill) {
    if (active) {
      const rank = computeExplorerRank();
      rankPill.textContent = `${rank.icon} ${rank.title}`;
      rankPill.title = `Pangkat Penjelajah (Skor aktivitas: ${rank.score})`;
      rankPill.hidden = false;
    } else {
      rankPill.hidden = true;
    }
  }

  // Dynamic semantic labels (optional expedition wording)
  const setTxt = (id, expTxt, stdTxt) => {
    const el = document.getElementById(id);
    if (el) el.textContent = terms ? expTxt : stdTxt;
  };
  setTxt("balance-card-title", "Bekal Perjalanan 🧭", "Sisa Kas Bersih 💰");
  setTxt("income-card-title", "Suplai Masuk 📈", "Pemasukan 📈");
  setTxt("expense-card-title", "Logistik Keluar 🎒", "Pengeluaran 🛍️");
  setTxt("tx-history-title", "📜 Logbook Transaksi", "🧾 Riwayat Transaksi");
  setTxt("goals-section-title", "⛰️ Jalur Pendakian Tabungan", "🎯 Target Tabungan Bersama");
  setTxt("wish-section-title", "🗺️ Misi & Destinasi (Wishlist)", "🎁 Papan Ide & Wishlist Bersama");
  setTxt("memories-section-title", "📖 Logbook Kenangan Keluarga", "📸 Jurnal Kenangan Keluarga");

  syncExplorerVinesAttr();

  // Sync checkboxes in Settings Modal
  const modeCb = document.getElementById("explorer-mode-toggle");
  const termsCb = document.getElementById("explorer-terms-toggle");
  const termsRow = document.getElementById("explorer-terms-row");
  const vinesCb = document.getElementById("explorer-vines-toggle");
  const vinesRow = document.getElementById("explorer-vines-row");
  if (modeCb) modeCb.checked = active;
  if (termsCb) termsCb.checked = Boolean(explorerPrefs.expeditionTerms);
  if (termsRow) termsRow.hidden = !active;
  if (vinesCb) vinesCb.checked = explorerPrefs.vines !== false;
  if (vinesRow) vinesRow.hidden = !(active || currentThemeId === "peta-ekspedisi");
}

function isImageAvatar(avatarVal) {
  if (!avatarVal || typeof avatarVal !== "string") return false;
  return Boolean(KOREAN_AVATARS[avatarVal]) || avatarVal.startsWith("data:image/") || /^https?:\/\//i.test(avatarVal) || avatarVal.startsWith("assets/avatars/");
}

function resolveAvatarSrc(avatarVal) {
  if (!avatarVal || typeof avatarVal !== "string") return "";
  if (KOREAN_AVATARS[avatarVal]) {
    return avatarVal === "preset:ibnuzaki" ? "assets/avatars/ibnuzaki.jpg?v=22" : KOREAN_AVATARS[avatarVal].src;
  }
  return sanitizeSafeUrl(avatarVal, false);
}

function guessKoreanAvatarByText(nameOrEmail) {
  const hay = String(nameOrEmail || "").toLowerCase();
  if (!hay) return null;
  for (const [key, meta] of Object.entries(KOREAN_AVATARS)) {
    if (meta.keywords.some((kw) => hay.includes(kw))) return key;
  }
  return null;
}

function resolveEffectiveAvatar(storedAvatar, displayName, email = "") {
  if (isImageAvatar(storedAvatar)) return storedAvatar;
  const isDefaultEmoji = !storedAvatar || storedAvatar === "😊" || storedAvatar === "👤";
  if (isDefaultEmoji) {
    const guessed = guessKoreanAvatarByText(displayName) || guessKoreanAvatarByText(email);
    if (guessed) return guessed;
  }
  return storedAvatar || "😊";
}

function renderAvatarHtml(avatarVal, altName = "Avatar", imgClass = "avatar-img avatar-img-tag") {
  const src = resolveAvatarSrc(avatarVal);
  if (src) {
    return `<img src="${escapeHtml(src)}" alt="${escapeHtml(altName)}" class="${imgClass}" />`;
  }
  return `<span>${escapeHtml(avatarVal || "😊")}</span>`;
}

function getAvatarOptionPrefix(avatarVal) {
  if (isImageAvatar(avatarVal)) return "✨";
  return avatarVal || "👤";
}

function saveLocalProfileCache(userId, profileObj) {
  if (!userId || !profileObj) return;
  try {
    localStorage.setItem(PROFILE_CACHE_PREFIX + userId, JSON.stringify(profileObj));
  } catch {
    // ignore storage quota
  }
}

function loadLocalProfileCache(userId) {
  if (!userId) return null;
  try {
    const raw = localStorage.getItem(PROFILE_CACHE_PREFIX + userId);
    if (!raw) return null;
    const p = JSON.parse(raw);
    if (p && p.display_name) return p;
  } catch {
    // ignore parse error
  }
  return null;
}

function compressAvatarImageFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Gagal membaca file foto."));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("File gambar tidak valid."));
      img.onload = () => {
        const size = 160;
        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d");
        const side = Math.min(img.width, img.height);
        const sx = (img.width - side) / 2;
        const sy = (img.height - side) / 2;
        ctx.drawImage(img, sx, sy, side, side, 0, 0, size, size);
        resolve(canvas.toDataURL("image/jpeg", 0.8));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

function getMemberName(userId) {
  if (!userId) return "Keluarga";
  const p = profilesMap[userId];
  if (p && p.display_name) return formatCleanDisplayName(p.display_name);
  if (currentUser && userId === currentUser.id) return formatCleanDisplayName(myProfile.display_name || "Saya", currentUser?.email);
  return "Anggota";
}

function getAuthorBadge(userId) {
  if (!userId) return "";
  const p = profilesMap[userId];
  if (p && p.display_name) {
    const av = resolveEffectiveAvatar(p.avatar, p.display_name);
    const cleanName = formatCleanDisplayName(p.display_name);
    const isExpUser = isIbnuzakiIdentity(p.display_name, "", av);
    const effAv = isExpUser ? "preset:ibnuzaki" : av;
    const mark = isExpUser ? `<span class="author-explorer-mark" title="Penjelajah">🧭</span>` : "";
    return `<span class="author-tag">${renderAvatarHtml(effAv, cleanName, "avatar-img avatar-img-tag")} <span>${escapeHtml(cleanName)}</span>${mark}</span>`;
  }
  if (currentUser && userId === currentUser.id) {
    const cleanName = formatCleanDisplayName(myProfile.display_name, currentUser?.email);
    const isExpUser = isIbnuzakiIdentity(myProfile.display_name, currentUser?.email, myProfile.avatar);
    const av = isExpUser && !explorerPrefs.customAvatarOverride
      ? "preset:ibnuzaki"
      : resolveEffectiveAvatar(myProfile.avatar, cleanName, currentUser?.email);
    const mark = isExpUser ? `<span class="author-explorer-mark" title="Penjelajah">🧭</span>` : "";
    return `<span class="author-tag">${renderAvatarHtml(av, cleanName, "avatar-img avatar-img-tag")} <span>${escapeHtml(cleanName)}</span>${mark}</span>`;
  }
  return "";
}

function showNotice(msg) {
  if (!msg) {
    noticeEl.hidden = true;
    noticeEl.textContent = "";
    return;
  }
  noticeEl.hidden = false;
  noticeEl.textContent = msg;
}

function showToast(msg) {
  if (!msg) return;
  toastEl.textContent = msg;
  toastEl.hidden = false;
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, 2600);
}

function showMemError(msg) {
  if (!msg) {
    memErrorEl.hidden = true;
    memErrorEl.textContent = "";
    return;
  }
  memErrorEl.hidden = false;
  memErrorEl.textContent = msg;
}

function updateProfileUI() {
  const displayName = formatCleanDisplayName(myProfile.display_name || "Keluarga", currentUser?.email);
  const useExplorerAvatar =
    isExplorerModeActive() &&
    isIbnuzakiIdentity(myProfile.display_name, currentUser?.email, myProfile.avatar) &&
    !explorerPrefs.customAvatarOverride;
  const effAvatar = useExplorerAvatar
    ? "preset:ibnuzaki"
    : resolveEffectiveAvatar(myProfile.avatar, displayName, currentUser?.email);
  myProfile.avatar = effAvatar;
  userLabel.textContent = displayName;
  userAvatar.innerHTML = renderAvatarHtml(effAvatar, displayName, "avatar-img avatar-img-header");
  const mobileAvatarEl = document.getElementById("mobile-user-avatar");
  if (mobileAvatarEl) mobileAvatarEl.innerHTML = renderAvatarHtml(effAvatar, displayName, "avatar-img avatar-img-mobile-bar");
  const heroAvatarSlot = document.getElementById("greeting-avatar-slot");
  if (heroAvatarSlot) heroAvatarSlot.innerHTML = renderAvatarHtml(effAvatar, displayName, "avatar-img avatar-img-hero");
  userPill.title = isDemo
    ? "Mode Pratinjau — Klik untuk ubah nama panggilan"
    : `${currentUser?.email || ""} — Klik untuk ubah nama panggilan`;

  const hour = new Date().getHours();
  let sapaan = "Halo";
  let emoji = "✨";
  if (hour >= 4 && hour < 11) {
    sapaan = "Selamat Pagi";
    emoji = "☀️";
  } else if (hour >= 11 && hour < 15) {
    sapaan = "Selamat Siang";
    emoji = "🌤️";
  } else if (hour >= 15 && hour < 19) {
    sapaan = "Selamat Sore";
    emoji = "🌇";
  } else {
    sapaan = "Selamat Malam";
    emoji = "🌙✨";
  }

  document.getElementById("greeting-title").textContent = isExplorerModeActive()
    ? `Selamat Berpetualang, ${displayName}! 🧭`
    : `${sapaan}, ${displayName}! ${emoji}`;
  document.getElementById("greeting-date").textContent = new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(new Date());
  if (typeof syncExplorerModeUI === "function") {
    syncExplorerModeUI();
  }
  if (typeof updateTurkishTerraceStage === "function") {
    updateTurkishTerraceStage();
  }
}

function saveDemoState() {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      profile: myProfile,
      profilesMap,
      ...state
    })
  );
}

function loadDemoState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    const cloned = structuredClone(DEFAULT_DEMO);
    myProfile = cloned.profile;
    profilesMap = cloned.profilesMap;
    state = {
      transactions: cloned.transactions,
      goals: cloned.goals,
      wishlist: cloned.wishlist,
      memories: cloned.memories,
      budgets: cloned.budgets,
      recurring: cloned.recurring,
      shopping: cloned.shopping,
      notes: cloned.notes
    };
    saveDemoState();
    return;
  }
  const parsed = JSON.parse(raw);
  myProfile = parsed.profile || { display_name: "Ayah", avatar: "👨🏻" };
  profilesMap = parsed.profilesMap || DEFAULT_DEMO.profilesMap;
  state = {
    transactions: parsed.transactions || [],
    goals: parsed.goals || [],
    wishlist: parsed.wishlist || [],
    memories: parsed.memories || [],
    budgets: parsed.budgets || {},
    recurring: parsed.recurring || [],
    shopping: parsed.shopping || [],
    notes: parsed.notes || []
  };
}

function switchTab(tabName) {
  document.querySelectorAll(".tab-btn, .mobile-tab-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === tabName);
  });
  document.querySelectorAll(".tab-panel").forEach((panel) => {
    panel.classList.toggle("active", panel.id === `tab-${tabName}`);
  });
  if (tabName === "memories" && typeof refreshMemoryUrlsIfNeeded === "function") {
    refreshMemoryUrlsIfNeeded(false);
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function populateCategoriesSelect(selectId, txType) {
  const select = document.getElementById(selectId);
  const list = txType === "income" ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
  select.innerHTML = list.map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join("");
}

function setTxType(txType) {
  document.getElementById("tx-type").value = txType;
  document.querySelectorAll("#tx-type-pills .type-pill").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.txType === txType);
  });
  const isSaving = txType === "saving";
  document.getElementById("tx-category-wrap").hidden = isSaving;
  document.getElementById("tx-goal-wrap").hidden = !isSaving;
  if (!isSaving) populateCategoriesSelect("tx-category", txType);
}

function setRecType(recType) {
  document.getElementById("rec-type").value = recType;
  document.querySelectorAll("#rec-type-pills .type-pill").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.recType === recType);
  });
  const isSaving = recType === "saving";
  document.getElementById("rec-category-wrap").hidden = isSaving;
  document.getElementById("rec-goal-wrap").hidden = !isSaving;
  if (!isSaving) populateCategoriesSelect("rec-category", recType);
}

function resetModalForms() {
  pendingClearShoppingIds = [];
  document.getElementById("modal-title").textContent = "Tambah Data Baru ✨";
  document.getElementById("modal-switcher").hidden = false;

  document.getElementById("tx-form").reset();
  document.getElementById("tx-edit-id").value = "";
  document.getElementById("tx-date").value = todayIso();
  setTxType("expense");
  document.getElementById("tx-submit-btn").textContent = "Simpan Transaksi ✨";

  document.getElementById("goal-form").reset();
  document.getElementById("goal-edit-id").value = "";
  document.getElementById("goal-current-wrap").hidden = true;
  document.getElementById("goal-submit-btn").textContent = "Buat Target Tabungan 🎯";

  document.getElementById("wish-form").reset();
  document.getElementById("wish-edit-id").value = "";
  document.getElementById("wish-submit-btn").textContent = "Tambah ke Papan Wishlist 🎁";

  document.getElementById("memory-form").reset();
  document.getElementById("mem-edit-id").value = "";
  document.getElementById("mem-date").value = todayIso();
  document.getElementById("mem-file-label").textContent = "Foto atau Video Kenangan (foto dikompresi otomatis, video maks. 25 MB)";
  document.getElementById("mem-submit-btn").textContent = "Simpan Kenangan 📸";
  showMemError("");
}

function openModal(pane = "tx") {
  resetModalForms();
  switchModalPane(pane);
  modalBackdrop.hidden = false;
  document.body.style.overflow = "hidden";
}

function openPrefilledTxModal({ title, type, amount, category, description, goalId, shoppingIds = [] }) {
  resetModalForms();
  pendingClearShoppingIds = shoppingIds;
  document.getElementById("modal-title").textContent = title || "Tambah Transaksi ✨";
  document.getElementById("modal-switcher").hidden = true;
  switchModalPane("tx");

  setTxType(type || "expense");
  if (amount > 0) document.getElementById("tx-amount").value = amount;
  document.getElementById("tx-date").value = todayIso();
  if (type === "saving") {
    document.getElementById("tx-goal").value = goalId || "";
  } else if (category) {
    document.getElementById("tx-category").value = category;
  }
  document.getElementById("tx-desc").value = description || "";
  modalBackdrop.hidden = false;
  document.body.style.overflow = "hidden";
}

function openEditTransaction(id) {
  const tx = state.transactions.find((t) => t.id === id);
  if (!tx) return;
  resetModalForms();
  document.getElementById("modal-title").textContent = "✏️ Edit Transaksi";
  document.getElementById("modal-switcher").hidden = true;
  switchModalPane("tx");

  document.getElementById("tx-edit-id").value = tx.id;
  setTxType(tx.type || "expense");
  document.getElementById("tx-amount").value = tx.amount;
  document.getElementById("tx-date").value = tx.tx_date || todayIso();
  if (tx.type === "saving") {
    document.getElementById("tx-goal").value = tx.savings_goal_id || "";
  } else {
    document.getElementById("tx-category").value = tx.category;
  }
  document.getElementById("tx-desc").value = tx.description || "";
  document.getElementById("tx-submit-btn").textContent = "Simpan Perubahan ✨";

  modalBackdrop.hidden = false;
  document.body.style.overflow = "hidden";
}

function openDuplicateTransaction(id) {
  const tx = state.transactions.find((t) => t.id === id);
  if (!tx) return;
  openPrefilledTxModal({
    title: "🔁 Catat Ulang Transaksi",
    type: tx.type,
    amount: tx.amount,
    category: tx.category,
    description: tx.description || "",
    goalId: tx.savings_goal_id || ""
  });
}

function openEditGoal(id) {
  const g = state.goals.find((x) => x.id === id);
  if (!g) return;
  resetModalForms();
  document.getElementById("modal-title").textContent = "✏️ Edit Target Tabungan";
  document.getElementById("modal-switcher").hidden = true;
  switchModalPane("goal");

  document.getElementById("goal-edit-id").value = g.id;
  document.getElementById("goal-title").value = g.title || "";
  document.getElementById("goal-target").value = g.target_amount || "";
  document.getElementById("goal-date").value = g.target_date || "";
  document.getElementById("goal-current-wrap").hidden = false;
  document.getElementById("goal-current").value = g.current_amount || 0;
  document.getElementById("goal-submit-btn").textContent = "Simpan Perubahan 🎯";

  modalBackdrop.hidden = false;
  document.body.style.overflow = "hidden";
}

function openEditWishlist(id) {
  const w = state.wishlist.find((x) => x.id === id);
  if (!w) return;
  resetModalForms();
  document.getElementById("modal-title").textContent = "✏️ Edit Wishlist";
  document.getElementById("modal-switcher").hidden = true;
  switchModalPane("wish");

  document.getElementById("wish-edit-id").value = w.id;
  document.getElementById("wish-title").value = w.title || "";
  document.getElementById("wish-amount").value = w.estimated_amount || "";
  document.getElementById("wish-notes").value = w.notes || "";
  document.getElementById("wish-submit-btn").textContent = "Simpan Perubahan 🎁";

  modalBackdrop.hidden = false;
  document.body.style.overflow = "hidden";
}

function openEditMemory(id) {
  const m = state.memories.find((x) => x.id === id);
  if (!m) return;
  resetModalForms();
  document.getElementById("modal-title").textContent = "✏️ Edit Kenangan";
  document.getElementById("modal-switcher").hidden = true;
  switchModalPane("memory");

  document.getElementById("mem-edit-id").value = m.id;
  document.getElementById("mem-title").value = m.title || "";
  document.getElementById("mem-date").value = m.memory_date || todayIso();
  document.getElementById("mem-story").value = m.story || "";
  document.getElementById("mem-file-label").textContent = "Ganti Foto / Video (kosongkan jika tidak ingin mengganti)";
  document.getElementById("mem-submit-btn").textContent = "Simpan Perubahan 📸";

  modalBackdrop.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeModal() {
  pendingClearShoppingIds = [];
  modalBackdrop.hidden = true;
  document.body.style.overflow = "";
}

function openBudgetModal() {
  const wrap = document.getElementById("budget-inputs-list");
  wrap.innerHTML = EXPENSE_CATEGORIES.map((cat) => {
    const meta = CATEGORY_META[cat] || CATEGORY_META["Lainnya"];
    const val = Number(state.budgets[cat] || 0);
    return `
      <div class="budget-input-row">
        <label for="bgt-${escapeHtml(cat)}">${meta.icon} ${escapeHtml(cat)}</label>
        <input id="bgt-${escapeHtml(cat)}" data-budget-cat="${escapeHtml(cat)}" type="number" min="0" step="any" value="${val > 0 ? val : ""}" placeholder="Tanpa batas" />
      </div>
    `;
  }).join("");
  budgetBackdrop.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeBudgetModal() {
  budgetBackdrop.hidden = true;
  document.body.style.overflow = "";
}

function openRecurringModal(editId = null) {
  const form = document.getElementById("recurring-form");
  form.reset();
  document.getElementById("rec-edit-id").value = "";
  document.getElementById("rec-day").value = "1";
  document.getElementById("recurring-modal-title").textContent = "🔁 Tambah Transaksi Rutin";
  document.getElementById("rec-submit-btn").textContent = "Simpan Transaksi Rutin 🔁";

  const goalSelect = document.getElementById("rec-goal");
  goalSelect.innerHTML = state.goals.length
    ? state.goals.map((g) => `<option value="${g.id}">${escapeHtml(g.title)}</option>`).join("")
    : `<option value="">Belum ada target tabungan</option>`;

  setRecType("expense");

  if (editId) {
    const r = state.recurring.find((x) => x.id === editId);
    if (r) {
      document.getElementById("recurring-modal-title").textContent = "✏️ Edit Transaksi Rutin";
      document.getElementById("rec-submit-btn").textContent = "Simpan Perubahan 🔁";
      document.getElementById("rec-edit-id").value = r.id;
      setRecType(r.type || "expense");
      document.getElementById("rec-desc").value = r.description || "";
      document.getElementById("rec-amount").value = r.amount || "";
      document.getElementById("rec-day").value = r.day_of_month || 1;
      if (r.type === "saving") {
        document.getElementById("rec-goal").value = r.savings_goal_id || "";
      } else {
        document.getElementById("rec-category").value = r.category;
      }
    }
  }

  recurringBackdrop.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeRecurringModal() {
  recurringBackdrop.hidden = true;
  document.body.style.overflow = "";
}

function openNoteModal(editId = null) {
  const form = document.getElementById("note-form");
  form.reset();
  document.getElementById("note-edit-id").value = "";
  document.getElementById("note-modal-title").textContent = "📌 Tambah Catatan Keluarga";
  document.getElementById("note-submit-btn").textContent = "Simpan Catatan 📌";

  if (editId) {
    const n = state.notes.find((x) => x.id === editId);
    if (n) {
      document.getElementById("note-modal-title").textContent = "✏️ Edit Catatan Keluarga";
      document.getElementById("note-submit-btn").textContent = "Simpan Perubahan 📌";
      document.getElementById("note-edit-id").value = n.id;
      document.getElementById("note-category").value = n.category || "catatan";
      document.getElementById("note-title").value = n.title || "";
      document.getElementById("note-content").value = n.content || "";
      document.getElementById("note-pinned").checked = Boolean(n.is_pinned);
    }
  }

  noteBackdrop.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeNoteModal() {
  noteBackdrop.hidden = true;
  document.body.style.overflow = "";
}

function openProfileModal() {
  const nameInput = document.getElementById("profile-name");
  nameInput.value = myProfile.display_name || "";
  const effAvatar = resolveEffectiveAvatar(myProfile.avatar, myProfile.display_name, currentUser?.email);
  setSelectedAvatar(effAvatar);
  const hint = document.getElementById("profile-upload-hint");
  if (hint) hint.textContent = effAvatar.startsWith("data:image/") ? "Foto pribadi sedang dipakai ✨" : "Otomatis potong bulat & kompres ringan";
  const fileIn = document.getElementById("profile-avatar-file");
  if (fileIn) fileIn.value = "";
  const st = document.getElementById("profile-status");
  st.hidden = true;
  st.textContent = "";
  profileBackdrop.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeProfileModal() {
  profileBackdrop.hidden = true;
  document.body.style.overflow = "";
}

function updateProfilePreviewUI() {
  const nameVal = (document.getElementById("profile-name")?.value || "").trim() || myProfile.display_name || "Keluarga";
  const avVal = document.getElementById("profile-avatar")?.value || "😊";
  const prevBox = document.getElementById("profile-avatar-preview");
  const prevName = document.getElementById("profile-preview-name");
  if (prevBox) prevBox.innerHTML = renderAvatarHtml(avVal, nameVal, "avatar-img avatar-img-preview");
  if (prevName) prevName.textContent = nameVal;
}

function setSelectedAvatar(avatarVal) {
  document.getElementById("profile-avatar").value = avatarVal;
  document.querySelectorAll("#avatar-picker .avatar-opt").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.avatar === avatarVal);
  });
  document.querySelectorAll("#korean-avatar-picker .korean-avatar-opt").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.avatar === avatarVal);
  });
  updateProfilePreviewUI();
}

function openLightbox(src, caption) {
  const safeSrc = sanitizeSafeUrl(src, true);
  if (!safeSrc) return;
  document.getElementById("lightbox-img").src = safeSrc;
  document.getElementById("lightbox-caption").textContent = caption || "";
  lightboxEl.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  lightboxEl.hidden = true;
  document.getElementById("lightbox-img").src = "";
  document.body.style.overflow = "";
}

function switchModalPane(pane) {
  document.querySelectorAll(".modal-tab-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.modalPane === pane);
  });
  document.querySelectorAll(".modal-pane").forEach((form) => {
    form.classList.toggle("active", form.id === `${pane}-form`);
  });
}

async function compressImage(file) {
  try {
    const bitmap = await createImageBitmap(file);
    const maxDim = 1440;
    let { width, height } = bitmap;
    if (width > maxDim || height > maxDim) {
      if (width >= height) {
        height = Math.round((height * maxDim) / width);
        width = maxDim;
      } else {
        width = Math.round((width * maxDim) / height);
        height = maxDim;
      }
    }
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    canvas.getContext("2d").drawImage(bitmap, 0, 0, width, height);

    const blob = await new Promise((resolve) => {
      canvas.toBlob((b) => resolve(b), "image/jpeg", 0.78);
    });
    if (blob) {
      return { blob, ext: "jpg", contentType: "image/jpeg" };
    }
  } catch {
    // fallback file asli
  }

  const fallbackExt = (file.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "") || "jpg";
  return { blob: file, ext: fallbackExt, contentType: file.type || "image/jpeg" };
}

async function loadProfilesQuietly() {
  if (!supabase || isDemo) return;
  try {
    const { data, error } = await supabase.from("family_profiles").select("id, display_name, avatar");
    if (!error && Array.isArray(data)) {
      const map = {};
      data.forEach((p) => {
        map[p.id] = {
          display_name: p.display_name,
          avatar: resolveEffectiveAvatar(p.avatar, p.display_name)
        };
      });
      profilesMap = map;
      if (currentUser && map[currentUser.id]) {
        myProfile = {
          ...myProfile,
          ...map[currentUser.id],
          avatar: resolveEffectiveAvatar(map[currentUser.id].avatar, map[currentUser.id].display_name, currentUser.email)
        };
        saveLocalProfileCache(currentUser.id, myProfile);
        updateProfileUI();
      }
    }
  } catch {
    // opsional
  }
}

async function loadV8TablesQuietly() {
  if (!supabase || isDemo) return;
  const [bgtRes, recRes, shopRes, noteRes] = await Promise.all([
    supabase.from("category_budgets").select("*"),
    supabase.from("recurring_transactions").select("*").order("day_of_month", { ascending: true }),
    supabase.from("shopping_items").select("*").order("is_checked", { ascending: true }).order("created_at", { ascending: false }),
    supabase.from("family_notes").select("*").order("is_pinned", { ascending: false }).order("created_at", { ascending: false })
  ]);

  const missingV8 = Boolean(bgtRes.error || recRes.error || shopRes.error || noteRes.error);
  if (missingV8) {
    showNotice("Info v8: Untuk mengaktifkan penyimpanan Anggaran Bulanan, Transaksi Rutin, Daftar Belanja, dan Papan Catatan di Supabase, jalankan skrip supabase/upgrade_v8.sql sekali di SQL Editor.");
  }

  const budgetsMap = {};
  if (!bgtRes.error && Array.isArray(bgtRes.data)) {
    bgtRes.data.forEach((b) => {
      if (Number(b.monthly_limit) > 0) budgetsMap[b.category] = Number(b.monthly_limit);
    });
  }

  state.budgets = budgetsMap;
  state.recurring = !recRes.error && Array.isArray(recRes.data) ? recRes.data : [];
  state.shopping = !shopRes.error && Array.isArray(shopRes.data) ? shopRes.data : [];
  state.notes = !noteRes.error && Array.isArray(noteRes.data) ? noteRes.data : [];
}

let memoryBlobUrls = [];
let memoriesSignedAt = 0;

function revokeMemoryBlobUrls() {
  memoryBlobUrls.forEach((u) => {
    try {
      URL.revokeObjectURL(u);
    } catch {
      // ignore
    }
  });
  memoryBlobUrls = [];
}

function normalizeStoragePath(rawPath) {
  let p = String(rawPath || "").trim();
  if (!p) return "";
  if (/^https?:\/\//i.test(p)) return p;
  p = p.replace(/^\/+/, "");
  if (p.startsWith("family-memories/")) {
    p = p.slice("family-memories/".length);
  }
  return p;
}

async function resolveMemoryMediaUrl(rawPath, preferBlobDownload = false) {
  const path = normalizeStoragePath(rawPath);
  if (!path) return { url: "", error: null };
  if (/^https?:\/\//i.test(path)) return { url: path, error: null };
  if (!supabase) return { url: "", error: "Supabase belum aktif" };

  let lastErr = null;
  const encodedPath = path.split("/").map((seg) => encodeURIComponent(seg)).join("/");

  // 1. Coba signed URL (6 jam)
  if (!preferBlobDownload) {
    try {
      const { data, error } = await supabase.storage.from("family-memories").createSignedUrl(path, 21600);
      if (!error && data?.signedUrl) {
        let signed = String(data.signedUrl).trim();
        if (signed.startsWith("/object/") && cleanUrl) {
          signed = `${cleanUrl}/storage/v1${signed}`;
        } else if (signed.startsWith("/") && cleanUrl) {
          signed = `${cleanUrl}${signed}`;
        }
        if (sanitizeSafeUrl(signed, true)) {
          return { url: signed, error: null };
        }
      }
      if (error) lastErr = error.message || String(error);
    } catch (err) {
      lastErr = err?.message || "Gagal membuat tautan foto";
    }
  }

  // 2. Fallback SDK: unduh langsung memakai sesi terautentikasi -> Blob URL lokal
  try {
    const { data: blob, error: dlErr } = await supabase.storage.from("family-memories").download(path);
    if (!dlErr && blob && blob.size > 0) {
      const blobUrl = URL.createObjectURL(blob);
      memoryBlobUrls.push(blobUrl);
      return { url: blobUrl, error: null };
    }
    if (dlErr) lastErr = dlErr.message || dlErr.error || lastErr;
  } catch (err) {
    lastErr = err?.message || lastErr;
  }

  // 3. Fallback Direct Authenticated Fetch ke endpoint Storage Supabase
  if (cleanUrl) {
    try {
      const { data: sessData } = await supabase.auth.getSession();
      const token = sessData?.session?.access_token;
      if (token) {
        const authResp = await fetch(`${cleanUrl}/storage/v1/object/authenticated/family-memories/${encodedPath}`, {
          headers: {
            apikey: anonKey,
            Authorization: `Bearer ${token}`
          }
        });
        if (authResp.ok) {
          const blob = await authResp.blob();
          if (blob && blob.size > 0) {
            const blobUrl = URL.createObjectURL(blob);
            memoryBlobUrls.push(blobUrl);
            return { url: blobUrl, error: null };
          }
        } else {
          const errTxt = await authResp.text().catch(() => "");
          lastErr = `HTTP ${authResp.status}${errTxt ? `: ${errTxt.slice(0, 90)}` : ""}`;
        }
      }
    } catch (err) {
      lastErr = err?.message || lastErr;
    }

    // 4. Fallback Public URL (bila bucket family-memories diatur Public di Dashboard Supabase)
    try {
      const pubUrl = `${cleanUrl}/storage/v1/object/public/family-memories/${encodedPath}`;
      const pubResp = await fetch(pubUrl);
      if (pubResp.ok) {
        const blob = await pubResp.blob();
        if (blob && blob.size > 0) {
          const blobUrl = URL.createObjectURL(blob);
          memoryBlobUrls.push(blobUrl);
          return { url: blobUrl, error: null };
        }
      }
    } catch {
      // ignore public fallback failure
    }
  }

  return { url: "", error: lastErr || "Foto tidak dapat diakses di Storage" };
}

async function refreshMemoryUrlsIfNeeded(force = false) {
  if (!supabase || isDemo || !state.memories.length) return;
  const expired = Date.now() - memoriesSignedAt > 30 * 60 * 1000;
  const hasMissing = state.memories.some((m) => m.photo_path && !m.photo_url);
  if (!force && !expired && !hasMissing) return;

  let changed = false;
  let storageErrCount = 0;
  const updated = await Promise.all(
    state.memories.map(async (m) => {
      if (!m.photo_path) return m;
      if (!force && !expired && m.photo_url) return m;
      const res = await resolveMemoryMediaUrl(m.photo_path, false);
      if (res.url) {
        changed = true;
        return { ...m, photo_url: res.url, photo_error: "" };
      }
      storageErrCount += 1;
      return { ...m, photo_error: res.error || "Gagal memuat foto" };
    })
  );
  memoriesSignedAt = Date.now();
  state.memories = updated;
  if (changed || storageErrCount > 0) {
    renderMemories();
  }
}

async function loadFromSupabase() {
  showNotice("");
  const [txRes, goalRes, wishRes, memRes] = await Promise.all([
    supabase.from("transactions").select("*").order("tx_date", { ascending: false }).order("created_at", { ascending: false }),
    supabase.from("savings_goals").select("*").order("created_at", { ascending: false }),
    supabase.from("wishlist_items").select("*").order("votes", { ascending: false }).order("created_at", { ascending: false }),
    supabase.from("memories").select("*").order("memory_date", { ascending: false }).order("created_at", { ascending: false })
  ]);

  const firstErr = txRes.error || goalRes.error || wishRes.error || memRes.error;
  if (firstErr) {
    showNotice(`Gagal memuat data Supabase: ${firstErr.message}`);
    return;
  }

  await loadProfilesQuietly();
  revokeMemoryBlobUrls();

  let memoryMediaErrCount = 0;
  let firstMemErrDetail = "";
  const memories = await Promise.all(
    (memRes.data || []).map(async (m) => {
      if (!m.photo_path) return { ...m, photo_url: "", photo_error: "" };
      const { url, error } = await resolveMemoryMediaUrl(m.photo_path, false);
      if (!url) {
        memoryMediaErrCount += 1;
        if (!firstMemErrDetail && error) firstMemErrDetail = error;
      }
      return { ...m, photo_url: url, photo_error: error || "" };
    })
  );
  memoriesSignedAt = Date.now();

  state.transactions = txRes.data || [];
  state.goals = goalRes.data || [];
  state.wishlist = wishRes.data || [];
  state.memories = memories;

  if (memoryMediaErrCount > 0) {
    showNotice(
      `Ada ${memoryMediaErrCount} foto kenangan belum bisa dibuka dari Storage Supabase (${firstMemErrDetail || "cek kebijakan Storage"}). Buka Supabase Dashboard → Storage → family-memories → Policies lalu pastikan izin SELECT untuk authenticated aktif.`
    );
  }

  await loadV8TablesQuietly();
  renderAll();
}

function renderFilterOptions() {
  const monthSelect = document.getElementById("month-filter");
  const months = new Set([currentMonthKey()]);
  state.transactions.forEach((t) => {
    if (t.tx_date && t.tx_date.length >= 7) {
      months.add(t.tx_date.slice(0, 7));
    }
  });
  const sortedMonths = Array.from(months).sort((a, b) => b.localeCompare(a));
  if (selectedMonth !== "all" && !sortedMonths.includes(selectedMonth)) {
    selectedMonth = currentMonthKey();
  }

  monthSelect.innerHTML = [
    ...sortedMonths.map((ym) => `<option value="${ym}">📅 ${escapeHtml(formatMonthLabel(ym))}</option>`),
    `<option value="all">📅 Semua Waktu</option>`
  ].join("");
  monthSelect.value = selectedMonth;

  // Member filter
  const memberSelect = document.getElementById("member-filter");
  const memberIds = new Set(Object.keys(profilesMap));
  if (currentUser?.id) memberIds.add(currentUser.id);
  state.transactions.forEach((t) => {
    if (t.created_by) memberIds.add(t.created_by);
  });

  const membersList = Array.from(memberIds).map((uid) => {
    const p = profilesMap[uid];
    const rawAvatar = p?.avatar || (currentUser?.id === uid ? myProfile.avatar : "👤");
    const prefix = getAvatarOptionPrefix(rawAvatar);
    const name = getMemberName(uid);
    return { id: uid, label: `${prefix} ${name}` };
  });

  if (selectedMember !== "all" && !memberIds.has(selectedMember)) {
    selectedMember = "all";
  }

  memberSelect.innerHTML = [
    `<option value="all">👥 Semua Anggota</option>`,
    ...membersList.map((m) => `<option value="${escapeHtml(m.id)}">${escapeHtml(m.label)}</option>`)
  ].join("");
  memberSelect.value = selectedMember;
}

function getFilteredFinanceTransactions() {
  const periodTx = selectedMonth === "all"
    ? state.transactions
    : state.transactions.filter((t) => (t.tx_date || "").startsWith(selectedMonth));

  const memberTx = selectedMember === "all"
    ? periodTx
    : periodTx.filter((t) => t.created_by === selectedMember);

  const q = txSearchQuery.trim().toLowerCase();
  const visibleTx = q
    ? memberTx.filter((t) =>
        String(t.description || "").toLowerCase().includes(q) ||
        String(t.category || "").toLowerCase().includes(q) ||
        getMemberName(t.created_by).toLowerCase().includes(q)
      )
    : memberTx;

  return { memberTx, visibleTx };
}

function renderAll() {
  renderFilterOptions();
  renderFinance();
  renderGoalsAndWishlist();
  renderHomeTab();
  renderMemories();
  if (typeof updateTurkishTerraceStage === "function") {
    updateTurkishTerraceStage();
  }
}

function renderFinance() {
  const { memberTx, visibleTx } = getFilteredFinanceTransactions();

  const income = memberTx.filter((t) => t.type === "income").reduce((s, t) => s + Number(t.amount || 0), 0);
  const expense = memberTx.filter((t) => t.type === "expense").reduce((s, t) => s + Number(t.amount || 0), 0);
  const saving = memberTx.filter((t) => t.type === "saving").reduce((s, t) => s + Number(t.amount || 0), 0);
  const balance = income - expense - saving;

  const periodText = formatMonthLabel(selectedMonth);
  const memberSuffix = selectedMember === "all" ? "" : ` • ${getMemberName(selectedMember)}`;

  // ONLY Sisa Kas Bersih is masked when eye button is toggled!
  const balanceEl = document.getElementById("sum-balance");
  const eyeBtn = document.getElementById("toggle-balance-btn");
  if (hideBalanceOnly) {
    balanceEl.textContent = "Rp •••••••";
    balanceEl.classList.add("masked");
    eyeBtn.textContent = "🙈";
    eyeBtn.title = "Tampilkan Sisa Kas Bersih";
  } else {
    balanceEl.textContent = formatRp(balance);
    balanceEl.classList.remove("masked");
    eyeBtn.textContent = "👁️";
    eyeBtn.title = "Sembunyikan Sisa Kas Bersih";
  }

  document.getElementById("sum-income").textContent = formatRp(income);
  document.getElementById("sum-expense").textContent = formatRp(expense);
  document.getElementById("sum-saving-note").textContent = `Setor tabungan (${periodText}): ${formatRp(saving)}`;
  document.getElementById("period-income-note").textContent = `${periodText}${memberSuffix}`;
  document.getElementById("period-expense-note").textContent = `${periodText}${memberSuffix}`;

  const badge = document.getElementById("balance-badge");
  const useExpTerms = isExpeditionTermsActive();
  if (balance < 0) {
    badge.textContent = useExpTerms ? "Hemat Bekal" : "Perlu Rem";
    badge.className = "pill pill-coral";
  } else {
    badge.textContent = useExpTerms ? "Pos Aman ✨" : "Kas Sehat ✨";
    badge.className = "pill pill-mint";
  }

  const goalSelect = document.getElementById("tx-goal");
  goalSelect.innerHTML = state.goals.length
    ? state.goals.map((g) => `<option value="${g.id}">${escapeHtml(g.title)}</option>`).join("")
    : `<option value="">Belum ada target tabungan</option>`;

  renderExpenseDonutAndBudgets(memberTx, expense);
  renderRecurringList();
  renderFinanceGoalsPreview();

  const listEl = document.getElementById("tx-list");
  if (!visibleTx.length) {
    listEl.innerHTML = `<div class="empty-state">${
      txSearchQuery.trim()
        ? "Tidak ada transaksi yang cocok dengan pencarianmu."
        : `Belum ada transaksi untuk filter <strong>${escapeHtml(periodText + memberSuffix)}</strong>. Klik <strong>+ Transaksi</strong> untuk mencatat! ✨`
    }</div>`;
    return;
  }

  listEl.innerHTML = visibleTx
    .map((tx) => {
      const meta = CATEGORY_META[tx.category] || CATEGORY_META["Lainnya"];
      const isIncome = tx.type === "income";
      const isSaving = tx.type === "saving";
      const sign = isIncome ? "+" : "-";
      const amtClass = isIncome ? "text-mint" : isSaving ? "text-amber" : "text-coral";
      const author = getAuthorBadge(tx.created_by);

      return `
        <div class="tx-row">
          <div class="tx-left">
            <div class="tx-icon" style="background:${meta.bg};">${meta.icon}</div>
            <div style="min-width:0;">
              <div class="tx-title">${escapeHtml(tx.description || tx.category)}</div>
              <div class="tx-meta">
                <span class="pill ${meta.pill}">${escapeHtml(tx.category)}</span>
                <span class="muted xs">${escapeHtml(formatDateId(tx.tx_date))}</span>
                ${author}
              </div>
            </div>
          </div>
          <div class="tx-right">
            <strong class="${amtClass}">${sign}${formatRp(tx.amount)}</strong>
            <div class="tx-actions">
              <button type="button" class="btn btn-ghost btn-xs" data-dup-tx="${tx.id}" title="Catat ulang transaksi ini">🔁</button>
              <button type="button" class="btn btn-ghost btn-xs" data-edit-tx="${tx.id}" title="Edit">✏️</button>
              <button type="button" class="btn btn-ghost btn-xs" data-del-tx="${tx.id}" title="Hapus">✕</button>
            </div>
          </div>
        </div>
      `;
    })
    .join("");

  listEl.querySelectorAll("[data-dup-tx]").forEach((btn) => {
    btn.addEventListener("click", () => openDuplicateTransaction(btn.dataset.dupTx));
  });
  listEl.querySelectorAll("[data-edit-tx]").forEach((btn) => {
    btn.addEventListener("click", () => openEditTransaction(btn.dataset.editTx));
  });
  listEl.querySelectorAll("[data-del-tx]").forEach((btn) => {
    btn.addEventListener("click", () => deleteTransaction(btn.dataset.delTx));
  });
}

function renderExpenseDonutAndBudgets(periodTx, totalExpense) {
  const donut = document.getElementById("expense-donut");
  const legend = document.getElementById("expense-legend");
  document.getElementById("donut-total").textContent = formatRp(totalExpense);

  const grouped = {};
  periodTx
    .filter((t) => t.type === "expense")
    .forEach((t) => {
      grouped[t.category] = (grouped[t.category] || 0) + Number(t.amount || 0);
    });

  const entries = Object.entries(grouped).sort((a, b) => b[1] - a[1]);
  if (!entries.length || totalExpense <= 0) {
    donut.style.background = "#222b42";
    legend.innerHTML = `<p class="muted xs">Belum ada data pengeluaran di periode ini.</p>`;
  } else {
    let acc = 0;
    const stops = entries.map(([cat, val]) => {
      const meta = CATEGORY_META[cat] || CATEGORY_META["Lainnya"];
      const pct = (val / totalExpense) * 100;
      const start = acc;
      acc += pct;
      return `${meta.color} ${start.toFixed(1)}% ${acc.toFixed(1)}%`;
    });

    donut.style.background = `conic-gradient(${stops.join(", ")})`;

    legend.innerHTML = entries
      .map(([cat, val]) => {
        const meta = CATEGORY_META[cat] || CATEGORY_META["Lainnya"];
        const pct = Math.round((val / totalExpense) * 100);
        return `
          <div class="legend-item">
            <div class="legend-left">
              <span class="legend-swatch" style="background:${meta.color};"></span>
              <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${meta.icon} ${escapeHtml(cat)}</span>
            </div>
            <span class="muted xs"><strong>${pct}%</strong> • ${formatRp(val)}</span>
          </div>
        `;
      })
      .join("");
  }

  // Monthly budget progress bars
  const budgetWrap = document.getElementById("budget-progress-wrap");
  const activeBudgets = EXPENSE_CATEGORIES.filter((c) => Number(state.budgets[c] || 0) > 0);
  if (!activeBudgets.length) {
    budgetWrap.hidden = true;
    budgetWrap.innerHTML = "";
    return;
  }

  budgetWrap.hidden = false;
  budgetWrap.innerHTML =
    `<div class="xs muted" style="font-weight:700;">📊 Pantauan Batas Anggaran (${escapeHtml(formatMonthLabel(selectedMonth))})</div>` +
    activeBudgets
      .map((cat) => {
        const meta = CATEGORY_META[cat] || CATEGORY_META["Lainnya"];
        const spent = Number(grouped[cat] || 0);
        const limit = Number(state.budgets[cat]);
        const pctRaw = Math.round((spent / limit) * 100);
        const barPct = Math.min(100, pctRaw);
        const statusCls = pctRaw >= 100 ? "budget-over" : pctRaw >= 75 ? "budget-warn" : "budget-ok";
        const statusTag =
          pctRaw >= 100
            ? `<span class="text-coral" style="font-weight:700;">${pctRaw}% • Lewat!</span>`
            : pctRaw >= 75
              ? `<span class="text-amber" style="font-weight:700;">${pctRaw}%</span>`
              : `<span class="text-mint" style="font-weight:700;">${pctRaw}%</span>`;

        return `
          <div>
            <div class="budget-row-head">
              <span>${meta.icon} <strong>${escapeHtml(cat)}</strong></span>
              <span class="muted">${formatRp(spent)} / ${formatRp(limit)} (${statusTag})</span>
            </div>
            <div class="budget-track">
              <div class="budget-fill ${statusCls}" style="width:${barPct}%"></div>
            </div>
          </div>
        `;
      })
      .join("");
}

function renderRecurringList() {
  const el = document.getElementById("recurring-list");
  if (!state.recurring.length) {
    el.innerHTML = `<p class="muted xs" style="margin:0;">Belum ada jadwal rutin (seperti gaji, listrik, atau WiFi). Klik <strong>+ Rutin</strong> agar tiap bulan tinggal 1 klik catat.</p>`;
    return;
  }

  el.innerHTML = state.recurring
    .map((r) => {
      const meta = CATEGORY_META[r.category] || CATEGORY_META["Lainnya"];
      const sign = r.type === "income" ? "+" : "-";
      const amtClass = r.type === "income" ? "text-mint" : r.type === "saving" ? "text-amber" : "text-coral";
      return `
        <div class="rec-row">
          <div class="rec-info">
            <div class="rec-title">${meta.icon} ${escapeHtml(r.description || r.category)}</div>
            <div class="muted xs">Tgl ${Number(r.day_of_month || 1)} tiap bulan • <strong class="${amtClass}">${sign}${formatRp(r.amount)}</strong></div>
          </div>
          <div class="card-tools">
            <button type="button" class="btn btn-mint-soft btn-xs" data-run-rec="${r.id}" title="Catat transaksi rutin ini sekarang">⚡ Catat</button>
            <button type="button" class="btn btn-ghost btn-xs" data-edit-rec="${r.id}" title="Edit">✏️</button>
            <button type="button" class="btn btn-ghost btn-xs" data-del-rec="${r.id}" title="Hapus">✕</button>
          </div>
        </div>
      `;
    })
    .join("");

  el.querySelectorAll("[data-run-rec]").forEach((b) => b.addEventListener("click", () => runRecurringTransaction(b.dataset.runRec)));
  el.querySelectorAll("[data-edit-rec]").forEach((b) => b.addEventListener("click", () => openRecurringModal(b.dataset.editRec)));
  el.querySelectorAll("[data-del-rec]").forEach((b) => b.addEventListener("click", () => deleteRecurring(b.dataset.delRec)));
}

function renderFinanceGoalsPreview() {
  const wrap = document.getElementById("finance-goals-preview");
  if (!state.goals.length) {
    wrap.innerHTML = `<p class="muted xs">Belum ada target tabungan. Yuk buat impian pertama di tab Tabungan &amp; Wishlist!</p>`;
    return;
  }

  wrap.innerHTML = state.goals
    .slice(0, 2)
    .map((g) => {
      const cur = Number(g.current_amount || 0);
      const tgt = Math.max(1, Number(g.target_amount || 1));
      const pct = Math.min(100, Math.round((cur / tgt) * 100));
      return `
        <div>
          <div class="card-top-row">
            <strong class="small">${escapeHtml(g.title)}</strong>
            <span class="pill pill-mint">${pct}%</span>
          </div>
          <div class="progress-track" style="margin:8px 0 4px;">
            <div class="progress-fill" style="width:${pct}%"></div>
          </div>
          <div class="muted xs">${formatRp(cur)} dari ${formatRp(g.target_amount)}</div>
        </div>
      `;
    })
    .join("");
}

let wishDeckIndex = 0;
let wishViewMode = "deck"; // "deck" | "grid"


function buildExpeditionTrailHtml(pct) {
  const clamped = Math.min(100, Math.max(0, Number(pct) || 0));
  const hikerX = (14 + (clamped / 100) * 70).toFixed(1);
  const hikerY = (18 + (clamped / 100) * 58).toFixed(1);
  const stageName =
    clamped >= 100 ? "🏁 Puncak Tercapai!" : clamped >= 65 ? "⛺ Pos 2 • Menuju Puncak" : clamped >= 25 ? "⛰️ Pos 1 Pendakian" : "🥾 Basecamp";

  return `
    <div class="expedition-trail-stage" aria-label="Jalur pendakian tabungan ${clamped}%">
      <svg class="expedition-mountain-svg" viewBox="0 0 360 158" preserveAspectRatio="none" aria-hidden="true">
        <path d="M36 132 Q115 112 162 96 T256 62 T316 28" fill="none" stroke="#FEF08A" stroke-width="2.6" stroke-dasharray="5 5" stroke-linecap="round" opacity="0.88"/>
      </svg>
      <span class="expedition-stage-tag">${stageName}</span>
      <span class="cappadocia-pct-badge">🧭 ${clamped}% Tercapai</span>
      <div class="expedition-milestone ${clamped >= 0 ? "reached" : ""}" style="left:14%;bottom:14%;">
        <span class="expedition-dot"></span>
        <span class="expedition-ms-label">Basecamp (0%)</span>
      </div>
      <div class="expedition-milestone ${clamped >= 25 ? "reached" : ""}" style="left:39%;bottom:32%;">
        <span class="expedition-dot"></span>
        <span class="expedition-ms-label">Pos 1 (25%)</span>
      </div>
      <div class="expedition-milestone ${clamped >= 65 ? "reached" : ""}" style="left:64%;bottom:54%;">
        <span class="expedition-dot"></span>
        <span class="expedition-ms-label">Pos 2 (75%)</span>
      </div>
      <div class="expedition-milestone ${clamped >= 100 ? "reached" : ""}" style="left:85%;bottom:74%;">
        <span class="expedition-dot"></span>
        <span class="expedition-ms-label">🚩 Puncak!</span>
      </div>
      <div class="expedition-hiker-pin" style="left:${hikerX}%;bottom:${hikerY}%;">
        ${clamped >= 100 ? "🚩" : "⛺🔥"}
      </div>
    </div>
  `;
}

function buildCappadociaBalloonSvg(idx) {
  const isScarlet = currentThemeId === "langit-scarlet";
  const palettes = isScarlet
    ? [
        { top: "#EB2C31", mid: "#FFFFFF", stripe: "#2C97D4", stroke: "#FFFFFF", basket: "#1565A0" },
        { top: "#1565A0", mid: "#FFFFFF", stripe: "#EB2C31", stroke: "#FFFFFF", basket: "#0E4470" },
        { top: "#2C97D4", mid: "#EB2C31", stripe: "#F8F9FB", stroke: "#FFFFFF", basket: "#1565A0" }
      ]
    : [
        { top: "#f43f5e", mid: "#fbbf24", stripe: "#2dd4bf", stroke: "#fef08a", basket: "#92400e" },
        { top: "#8b5cf6", mid: "#f97316", stripe: "#fde047", stroke: "#fef08a", basket: "#92400e" },
        { top: "#0ea5e9", mid: "#10b981", stripe: "#fb7185", stroke: "#fef08a", basket: "#92400e" },
        { top: "#ec4899", mid: "#f59e0b", stripe: "#38bdf8", stroke: "#fef08a", basket: "#92400e" }
      ];
  const p = palettes[idx % palettes.length];
  return `
    <svg viewBox="0 0 64 78" aria-hidden="true">
      <path d="M32 6 C17 6, 10 18, 12 31 C14 42, 23 49, 26 54 L38 54 C41 49, 50 42, 52 31 C54 18, 47 6, 32 6 Z"
            fill="${p.top}" stroke="${p.stroke}" stroke-width="1.4"/>
      <path d="M32 6 C23 6, 19 18, 20 31 C21 42, 27 49, 29 54 L35 54 C37 49, 43 42, 44 31 C45 18, 41 6, 32 6 Z"
            fill="${p.mid}"/>
      <path d="M12 27 Q32 33 52 27 L50 34 Q32 40 14 34 Z" fill="${p.stripe}" opacity="0.92"/>
      <line x1="27" y1="54" x2="28" y2="62" stroke="${p.stroke}" stroke-width="1.4"/>
      <line x1="37" y1="54" x2="36" y2="62" stroke="${p.stroke}" stroke-width="1.4"/>
      <rect x="26" y="62" width="12" height="9" rx="2.5" fill="${p.basket}" stroke="${p.stroke}" stroke-width="1.2"/>
    </svg>
  `;
}

function renderGoalsAndWishlist() {
  const goalsEl = document.getElementById("goals-list");
  if (!state.goals.length) {
    goalsEl.innerHTML = `<div class="card empty-state">Belum ada target tabungan. Klik <strong>+ Buat Target</strong> untuk menerbangkan balon tabungan pertama! 🎈</div>`;
  } else {
    goalsEl.innerHTML = state.goals
      .map((g, idx) => {
        const cur = Number(g.current_amount || 0);
        const tgt = Math.max(1, Number(g.target_amount || 1));
        const pct = Math.min(100, Math.round((cur / tgt) * 100));
        const altitudePct = Math.min(62, Math.max(8, Math.round(8 + (pct / 100) * 54)));
        return `
          <div class="card balloon-goal-card">
            <div class="card-top-row">
              <strong>${escapeHtml(g.title)}</strong>
              <div class="card-tools">
                <button type="button" class="btn btn-ghost btn-xs" data-edit-goal="${g.id}" title="Edit target">✏️</button>
                <button type="button" class="btn btn-ghost btn-xs" data-del-goal="${g.id}" title="Hapus target">✕</button>
              </div>
            </div>

            ${
              isExplorerModeActive()
                ? buildExpeditionTrailHtml(pct)
                : `<div class="cappadocia-sky-stage" aria-label="Balon udara tabungan ${pct}%">
              <span class="cappadocia-cloud cappadocia-cloud-1">☁️</span>
              <span class="cappadocia-cloud cappadocia-cloud-2">☁️</span>
              <div class="cappadocia-altitude-track">
                <div class="cappadocia-altitude-fill" style="height:${pct}%"></div>
              </div>
              <div class="cappadocia-balloon-actor" style="--altitude:${altitudePct}%">
                ${buildCappadociaBalloonSvg(idx)}
              </div>
              <span class="cappadocia-pct-badge">🎈 ${pct}%</span>
              <svg class="cappadocia-valley-svg" viewBox="0 0 400 44" preserveAspectRatio="none" aria-hidden="true">
                <path d="M0 44 L0 26 L36 16 L62 28 L108 14 L145 30 L210 18 L265 29 L318 12 L362 26 L400 18 L400 44 Z" fill="rgba(15, 10, 24, 0.72)"/>
              </svg>
            </div>`
            }

            <div class="expedition-goal-progress-wrap">
              <div class="muted xs">
                Terkumpul <strong class="text-mint">${formatRp(cur)}</strong> / <strong>${formatRp(g.target_amount)}</strong>
                ${g.target_date ? ` • Target ${escapeHtml(formatDateId(g.target_date))}` : ""}
              </div>
              ${
                isExplorerModeActive()
                  ? `<div class="expedition-goal-bar-track"><div class="expedition-goal-bar-fill" style="width:${pct}%"></div></div>
                     <div class="expedition-goal-motivate">${
                       pct >= 100
                         ? "🎉 Target ekspedisi tercapai di puncak!"
                         : pct >= 65
                           ? "Tinggal pos terakhir menuju puncak! 🎒"
                           : pct >= 25
                             ? "Terus melangkah menuju pos berikutnya! ⛰️"
                             : "Siapkan bekal awal dari Basecamp! 🥾"
                     }</div>`
                  : ""
              }
            </div>

            <form class="inline-form" data-topup-goal="${g.id}">
              <input type="number" min="1" step="any" required placeholder="Nominal setor (Rp)" />
              <button type="submit" class="btn btn-mint btn-sm">${isExplorerModeActive() ? "⛺ Setor Ekspedisi" : "+ Setor"}</button>
            </form>
          </div>
        `;
      })
      .join("");

    goalsEl.querySelectorAll("[data-topup-goal]").forEach((form) => {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const amt = Number(form.querySelector("input").value);
        if (amt > 0) topUpGoal(form.dataset.topupGoal, amt);
      });
    });
    goalsEl.querySelectorAll("[data-edit-goal]").forEach((b) => b.addEventListener("click", () => openEditGoal(b.dataset.editGoal)));
    goalsEl.querySelectorAll("[data-del-goal]").forEach((b) => b.addEventListener("click", () => deleteGoal(b.dataset.delGoal)));
  }

  const wishEl = document.getElementById("wish-list");
  const viewBtn = document.getElementById("toggle-wish-view-btn");
  if (viewBtn) {
    viewBtn.textContent = wishViewMode === "deck" ? "🃏 Tumpukan 3D" : "📋 Semua Kartu";
  }

  if (!state.wishlist.length) {
    wishEl.className = "wish-deck-wrapper";
    wishEl.innerHTML = `<div class="card empty-state">Belum ada ide di wishlist. Klik <strong>+ Tambah Ide</strong>! 🎁</div>`;
    return;
  }

  if (wishDeckIndex >= state.wishlist.length) wishDeckIndex = 0;
  if (wishDeckIndex < 0) wishDeckIndex = state.wishlist.length - 1;

  const renderWishCardHtml = (w, idx, isDeck) => {
    const statusPill =
      w.status === "tercapai"
        ? `<span class="pill pill-mint">Tercapai 🎉</span>`
        : w.status === "ditabung"
          ? `<span class="pill pill-amber">Ditabung 🎯</span>`
          : `<span class="pill pill-violet">Ide Seru ✨</span>`;

    let posClass = "";
    if (isDeck) {
      const rel = (idx - wishDeckIndex + state.wishlist.length) % state.wishlist.length;
      if (rel === 0) posClass = "is-deck-item deck-pos-0";
      else if (rel === 1) posClass = "is-deck-item deck-pos-1";
      else if (rel === 2) posClass = "is-deck-item deck-pos-2";
      else posClass = "is-deck-item deck-pos-hidden";
    }

    return `
      <div class="card wish-deck-card ${posClass}" data-wish-idx="${idx}">
        <div>
          <div class="card-top-row">
            <strong>${escapeHtml(w.title)}</strong>
            ${statusPill}
          </div>
          <div class="tx-meta" style="margin-top:6px;">
            ${Number(w.estimated_amount) > 0 ? `<span class="text-amber xs" style="font-weight:600;">Perkiraan: ${formatRp(w.estimated_amount)}</span>` : ""}
            ${getAuthorBadge(w.created_by)}
          </div>
          ${w.notes ? `<p class="muted small" style="margin:8px 0 0;">${escapeHtml(w.notes)}</p>` : ""}
        </div>
        <div class="row-actions">
          <button type="button" class="btn btn-glass btn-xs" data-vote="${w.id}">👍 Vote (${w.votes || 0})</button>
          ${w.status === "ide" && Number(w.estimated_amount) > 0 ? `<button type="button" class="btn btn-mint-soft btn-xs" data-promote="${w.id}">🎯 Jadikan Target</button>` : ""}
          ${w.status !== "tercapai" ? `<button type="button" class="btn btn-amber-soft btn-xs" data-achieve="${w.id}">🎉 Tercapai</button>` : ""}
          <button type="button" class="btn btn-ghost btn-xs" data-edit-wish="${w.id}" title="Edit">✏️</button>
          <button type="button" class="btn btn-ghost btn-xs" data-del-wish="${w.id}">Hapus</button>
        </div>
      </div>
    `;
  };

  if (wishViewMode === "grid") {
    wishEl.className = "cards-grid";
    wishEl.innerHTML = state.wishlist.map((w, idx) => renderWishCardHtml(w, idx, false)).join("");
  } else {
    wishEl.className = "wish-deck-wrapper";
    const total = state.wishlist.length;
    const dotsHtml = state.wishlist
      .map(
        (_, i) =>
          `<button type="button" class="wish-deck-dot ${i === wishDeckIndex ? "active" : ""}" data-deck-dot="${i}" aria-label="Kartu ${i + 1}"></button>`
      )
      .join("");

    wishEl.innerHTML = `
      <div class="wish-deck-stage">
        ${state.wishlist.map((w, idx) => renderWishCardHtml(w, idx, true)).join("")}
      </div>
      ${
        total > 1
          ? `
        <div class="wish-deck-controls">
          <button type="button" class="btn btn-glass btn-xs" data-deck-nav="prev">‹ Geser</button>
          <div class="wish-deck-dots">${dotsHtml}</div>
          <button type="button" class="btn btn-glass btn-xs" data-deck-nav="next">Geser ›</button>
        </div>
      `
          : ""
      }
    `;

    const stepDeck = (delta) => {
      wishDeckIndex = (wishDeckIndex + delta + total) % total;
      renderGoalsAndWishlist();
    };

    const prevBtn = wishEl.querySelector('[data-deck-nav="prev"]');
    const nextBtn = wishEl.querySelector('[data-deck-nav="next"]');
    if (prevBtn) prevBtn.addEventListener("click", () => stepDeck(-1));
    if (nextBtn) nextBtn.addEventListener("click", () => stepDeck(1));
    wishEl.querySelectorAll("[data-deck-dot]").forEach((dot) => {
      dot.addEventListener("click", () => {
        wishDeckIndex = Number(dot.dataset.deckDot) || 0;
        renderGoalsAndWishlist();
      });
    });

    // Touch / pointer swipe gesture on deck stage
    const stage = wishEl.querySelector(".wish-deck-stage");
    if (stage && total > 1) {
      let startX = 0;
      let dragging = false;
      stage.addEventListener("pointerdown", (e) => {
        if (e.target.closest("button")) return;
        startX = e.clientX;
        dragging = true;
      });
      stage.addEventListener("pointerup", (e) => {
        if (!dragging) return;
        dragging = false;
        const dx = e.clientX - startX;
        if (Math.abs(dx) > 42) {
          stepDeck(dx < 0 ? 1 : -1);
        }
      });
      stage.addEventListener("pointercancel", () => {
        dragging = false;
      });
    }
  }

  wishEl.querySelectorAll("[data-vote]").forEach((b) => b.addEventListener("click", () => voteWishlist(b.dataset.vote)));
  wishEl.querySelectorAll("[data-promote]").forEach((b) => b.addEventListener("click", () => promoteWishlist(b.dataset.promote)));
  wishEl.querySelectorAll("[data-achieve]").forEach((b) => b.addEventListener("click", () => achieveWishlist(b.dataset.achieve)));
  wishEl.querySelectorAll("[data-edit-wish]").forEach((b) => b.addEventListener("click", () => openEditWishlist(b.dataset.editWish)));
  wishEl.querySelectorAll("[data-del-wish]").forEach((b) => b.addEventListener("click", () => deleteWishlist(b.dataset.delWish)));
}

function renderHomeTab() {
  // 1. Shopping list
  const shopEl = document.getElementById("shopping-list");
  const checkedBar = document.getElementById("shop-checked-bar");
  const checkedSummary = document.getElementById("shop-checked-summary");

  const sortedShop = [...state.shopping].sort((a, b) => Number(a.is_checked) - Number(b.is_checked));
  const checkedItems = sortedShop.filter((i) => i.is_checked);
  const checkedTotal = checkedItems.reduce((s, i) => s + Number(i.estimated_price || 0), 0);

  if (checkedItems.length > 0) {
    checkedBar.hidden = false;
    checkedSummary.textContent = `${checkedItems.length} barang tercentang${checkedTotal > 0 ? ` • Est. ${formatRp(checkedTotal)}` : ""}`;
  } else {
    checkedBar.hidden = true;
  }

  if (!sortedShop.length) {
    shopEl.innerHTML = `<div class="empty-state">Daftar belanja masih kosong. Tulis titipan belanja di atas ya! 🛒</div>`;
  } else {
    shopEl.innerHTML = sortedShop
      .map((item) => `
        <div class="shop-item ${item.is_checked ? "checked" : ""}">
          <label class="shop-item-left">
            <input type="checkbox" class="shop-checkbox" data-toggle-shop="${item.id}" ${item.is_checked ? "checked" : ""} />
            <div style="min-width:0;">
              <div class="shop-name">${escapeHtml(item.name)}</div>
              <div class="tx-meta">
                ${item.qty_note ? `<span class="muted xs">${escapeHtml(item.qty_note)}</span>` : ""}
                ${Number(item.estimated_price) > 0 ? `<span class="text-amber xs" style="font-weight:600;">${formatRp(item.estimated_price)}</span>` : ""}
                ${getAuthorBadge(item.created_by)}
              </div>
            </div>
          </label>
          <button type="button" class="btn btn-ghost btn-xs" data-del-shop="${item.id}" title="Hapus">✕</button>
        </div>
      `)
      .join("");

    shopEl.querySelectorAll("[data-toggle-shop]").forEach((cb) => {
      cb.addEventListener("change", () => toggleShoppingItem(cb.dataset.toggleShop, cb.checked));
    });
    shopEl.querySelectorAll("[data-del-shop]").forEach((btn) => {
      btn.addEventListener("click", () => deleteShoppingItem(btn.dataset.delShop));
    });
  }

  // 2. Family notes & emergency board
  const notesEl = document.getElementById("notes-list");
  const filteredNotes = state.notes
    .filter((n) => selectedNoteFilter === "all" || n.category === selectedNoteFilter)
    .sort((a, b) => Number(b.is_pinned) - Number(a.is_pinned));

  if (!filteredNotes.length) {
    notesEl.innerHTML = `<div class="card empty-state">Belum ada catatan untuk kategori ini. Klik <strong>+ Tambah Catatan</strong> untuk menyimpan info penting keluarga! 📌</div>`;
  } else {
    notesEl.innerHTML = filteredNotes
      .map((n) => {
        const meta = NOTE_META[n.category] || NOTE_META.catatan;
        return `
          <div class="card ${n.is_pinned ? "note-card-pinned" : ""}">
            <div class="card-top-row">
              <div class="tx-meta" style="margin-top:0;">
                <span class="pill ${meta.pill}">${meta.label}</span>
                ${n.is_pinned ? `<span class="pill pill-amber">📌 Disematkan</span>` : ""}
              </div>
              <div class="card-tools">
                <button type="button" class="btn btn-ghost btn-xs" data-pin-note="${n.id}" title="${n.is_pinned ? "Lepas sematan" : "Sematkan di atas"}">📌</button>
                <button type="button" class="btn btn-ghost btn-xs" data-edit-note="${n.id}" title="Edit">✏️</button>
                <button type="button" class="btn btn-ghost btn-xs" data-del-note="${n.id}" title="Hapus">✕</button>
              </div>
            </div>
            <h3 style="margin:10px 0 0;font-size:15px;">${escapeHtml(n.title)}</h3>
            <div class="note-content">${escapeHtml(n.content)}</div>
            <div class="card-top-row" style="margin-top:10px;">
              <div>${getAuthorBadge(n.created_by)}</div>
              <button type="button" class="btn btn-mint-soft btn-xs" data-copy-note="${n.id}">📋 Salin</button>
            </div>
          </div>
        `;
      })
      .join("");

    notesEl.querySelectorAll("[data-copy-note]").forEach((b) => {
      b.addEventListener("click", () => copyNoteContent(b.dataset.copyNote));
    });
    notesEl.querySelectorAll("[data-pin-note]").forEach((b) => {
      b.addEventListener("click", () => togglePinNote(b.dataset.pinNote));
    });
    notesEl.querySelectorAll("[data-edit-note]").forEach((b) => {
      b.addEventListener("click", () => openNoteModal(b.dataset.editNote));
    });
    notesEl.querySelectorAll("[data-del-note]").forEach((b) => {
      b.addEventListener("click", () => deleteNote(b.dataset.delNote));
    });
  }
}

function renderMemories() {
  const el = document.getElementById("memories-list");
  if (!state.memories.length) {
    el.innerHTML = `<div class="card empty-state">Belum ada kenangan tersimpan. Klik <strong>+ Simpan Kenangan</strong> untuk mengabadikan momen pertama! 📸</div>`;
    return;
  }

  const expMode = isExplorerModeActive();

  el.innerHTML = state.memories
    .map((m) => {
      const safeMediaUrl = sanitizeSafeUrl(m.photo_url, true);
      const isVid = safeMediaUrl && isVideoMemory(m);
      let mediaHtml = m.photo_path
        ? `<div class="memory-photo-fallback">
            <span>🖼️ Foto belum termuat (${escapeHtml(m.photo_error || "izin Storage / koneksi")})</span>
            <button type="button" class="btn btn-glass btn-xs" data-retry-mem="${escapeHtml(m.id)}">🔄 Muat Ulang Foto</button>
          </div>`
        : `<div class="memory-placeholder" style="border-radius:10px;height:185px;">🏡✨</div>`;
      let zoomBtnHtml = "";
      if (safeMediaUrl) {
        if (isVid) {
          mediaHtml = `<video class="memory-video" data-mem-id="${escapeHtml(m.id)}" data-mem-path="${escapeHtml(m.photo_path || "")}" style="border-radius:10px;height:205px;" controls playsinline preload="metadata" src="${escapeHtml(safeMediaUrl)}"></video>`;
        } else {
          mediaHtml = `<img class="memory-photo" data-mem-id="${escapeHtml(m.id)}" data-mem-path="${escapeHtml(m.photo_path || "")}" data-zoom-src="${escapeHtml(safeMediaUrl)}" data-zoom-cap="${escapeHtml(m.title)}" src="${escapeHtml(safeMediaUrl)}" alt="${escapeHtml(m.title)}" loading="lazy" />`;
          zoomBtnHtml = `<button type="button" class="polaroid-zoom-pill" data-zoom-src="${escapeHtml(safeMediaUrl)}" data-zoom-cap="${escapeHtml(m.title)}">🔍 Perbesar</button>`;
        }
      }

      if (expMode) {
        const stampDate = (formatDateId(m.memory_date) || "SABTIKA").toUpperCase();
        return `
          <article class="exp-logbook-entry">
            <div class="exp-parchment-sheet">
              <span class="exp-paperclip" aria-hidden="true"></span>
              <div class="exp-parchment-text">${escapeHtml(m.story || "Momen petualangan hangat bersama keluarga SabtikaFamily yang tak terlupakan!")}</div>
              <div class="exp-passport-stamp" aria-hidden="true">
                <span class="exp-passport-stamp-top">EKSPEDISI SABTIKA</span>
                <span class="exp-passport-stamp-mid">⛰️</span>
                <span class="exp-passport-stamp-date">${escapeHtml(stampDate)}</span>
                <span class="exp-passport-stamp-top">PASSPORT STAMP</span>
              </div>
            </div>
            <div class="exp-polaroid-overlap">
              <div class="polaroid-photo-frame">
                ${mediaHtml}
                ${zoomBtnHtml}
              </div>
              <div class="exp-polaroid-caption-row">
                <h3 class="exp-polaroid-title">${escapeHtml(m.title)}</h3>
                <span class="xs" style="color:#6B5C49;white-space:nowrap;">${escapeHtml(formatDateId(m.memory_date))}</span>
              </div>
              <div class="exp-polaroid-meta">
                <div>${getAuthorBadge(m.created_by)}</div>
                <div class="card-tools">
                  <button type="button" class="btn btn-ghost btn-xs" data-edit-mem="${m.id}" title="Edit">✏️</button>
                  <button type="button" class="btn btn-ghost btn-xs" data-del-mem="${m.id}">Hapus</button>
                </div>
              </div>
            </div>
          </article>
        `;
      }

      return `
        <div class="polaroid-3d-scene" data-polaroid-card="${m.id}">
          <div class="polaroid-3d-inner">
            <!-- SISI DEPAN POLAROID 3D -->
            <article class="card polaroid-face polaroid-front">
              <div class="polaroid-photo-frame">
                ${mediaHtml}
                ${zoomBtnHtml}
              </div>
              <div class="polaroid-caption-bar">
                <div style="min-width:0;">
                  <h3 style="margin:0;font-size:15.5px;font-weight:800;">${escapeHtml(m.title)}</h3>
                  <div class="tx-meta" style="margin-top:5px;">
                    <span class="muted xs">📅 ${escapeHtml(formatDateId(m.memory_date))}</span>
                    ${getAuthorBadge(m.created_by)}
                  </div>
                </div>
                <span class="polaroid-flip-hint">↻ Balik</span>
              </div>
            </article>

            <!-- SISI BELAKANG CERITA KENANGAN -->
            <article class="card polaroid-face polaroid-back">
              <div class="card-top-row">
                <strong style="font-size:15px;">📖 ${escapeHtml(m.title)}</strong>
                <span class="polaroid-flip-hint">↻ Depan</span>
              </div>
              <div class="polaroid-back-story">${escapeHtml(m.story || "Momen hangat keluarga SabtikaFamily yang tak terlupakan ✨")}</div>
              <div class="card-top-row">
                <div class="tx-meta" style="margin-top:0;">
                  <span class="muted xs">📅 ${escapeHtml(formatDateId(m.memory_date))}</span>
                  ${getAuthorBadge(m.created_by)}
                </div>
                <div class="card-tools">
                  <button type="button" class="btn btn-ghost btn-xs" data-edit-mem="${m.id}" title="Edit">✏️</button>
                  <button type="button" class="btn btn-ghost btn-xs" data-del-mem="${m.id}">Hapus</button>
                </div>
              </div>
            </article>
          </div>
        </div>
      `;
    })
    .join("");

  el.querySelectorAll("[data-polaroid-card]").forEach((scene) => {
    scene.addEventListener("click", (e) => {
      if (e.target.closest("button, video")) return;
      scene.classList.toggle("is-flipped");
    });
  });

  el.querySelectorAll("[data-zoom-src]").forEach((node) => {
    node.addEventListener("click", (e) => {
      e.stopPropagation();
      openLightbox(node.dataset.zoomSrc, node.dataset.zoomCap);
    });
  });
  el.querySelectorAll("[data-edit-mem]").forEach((b) =>
    b.addEventListener("click", (e) => {
      e.stopPropagation();
      openEditMemory(b.dataset.editMem);
    })
  );
  el.querySelectorAll("[data-del-mem]").forEach((b) =>
    b.addEventListener("click", (e) => {
      e.stopPropagation();
      deleteMemory(b.dataset.delMem);
    })
  );

  // Pemulihan otomatis jika gambar signed URL gagal termuat -> coba unduh langsung via Blob terautentikasi
  el.querySelectorAll("img.memory-photo[data-mem-path]").forEach((img) => {
    img.addEventListener("error", async () => {
      if (img.dataset.blobRetryDone === "1") return;
      img.dataset.blobRetryDone = "1";
      const memId = img.dataset.memId;
      const memPath = img.dataset.memPath;
      if (!memPath || !supabase || isDemo) return;
      const res = await resolveMemoryMediaUrl(memPath, true);
      if (res.url) {
        img.src = res.url;
        img.dataset.zoomSrc = res.url;
        const frame = img.closest(".polaroid-photo-frame");
        const zoomBtn = frame ? frame.querySelector(".polaroid-zoom-pill") : null;
        if (zoomBtn) zoomBtn.dataset.zoomSrc = res.url;
        state.memories = state.memories.map((m) => (m.id === memId ? { ...m, photo_url: res.url, photo_error: "" } : m));
      } else {
        state.memories = state.memories.map((m) =>
          m.id === memId ? { ...m, photo_url: "", photo_error: res.error || "Foto tidak bisa dibuka" } : m
        );
        renderMemories();
      }
    });
  });

  el.querySelectorAll("[data-retry-mem]").forEach((btn) => {
    btn.addEventListener("click", async (e) => {
      e.stopPropagation();
      const memId = btn.dataset.retryMem;
      const target = state.memories.find((x) => x.id === memId);
      if (!target || !target.photo_path) return;
      btn.disabled = true;
      btn.textContent = "Memuat...";
      const res = await resolveMemoryMediaUrl(target.photo_path, true);
      if (res.url) {
        state.memories = state.memories.map((m) => (m.id === memId ? { ...m, photo_url: res.url, photo_error: "" } : m));
        renderMemories();
        showToast("Foto kenangan berhasil dimuat! 📸");
      } else {
        state.memories = state.memories.map((m) => (m.id === memId ? { ...m, photo_error: res.error || "Gagal memuat" } : m));
        renderMemories();
        showToast("Gagal memuat foto — pastikan kebijakan Storage Supabase sudah aktif.");
      }
    });
  });
}

function exportCsvReport() {
  const { visibleTx } = getFilteredFinanceTransactions();
  if (!visibleTx.length) {
    showToast("Belum ada data transaksi pada periode ini untuk diekspor.");
    return;
  }

  const typeLabel = { income: "Pemasukan", expense: "Pengeluaran", saving: "Setor Tabungan" };
  const escCsv = (val) => `"${String(val ?? "").replaceAll('"', '""')}"`;

  const rows = [
    ["Tanggal", "Jenis", "Kategori", "Catatan", "Pencatat", "Nominal (Rp)"],
    ...visibleTx.map((t) => [
      t.tx_date || "",
      typeLabel[t.type] || t.type,
      t.category || "",
      t.description || "",
      getMemberName(t.created_by),
      Number(t.amount || 0)
    ])
  ];

  const csvContent = "\uFEFF" + rows.map((r) => r.map(escCsv).join(",")).join("\r\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  const suffix = selectedMonth === "all" ? "semua-waktu" : selectedMonth;
  a.download = `Laporan-SabtikaFamily-${suffix}.csv`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  showToast("Laporan CSV berhasil diunduh! 📥");
}

function exportPdfReport() {
  const { memberTx, visibleTx } = getFilteredFinanceTransactions();
  const income = memberTx.filter((t) => t.type === "income").reduce((s, t) => s + Number(t.amount || 0), 0);
  const expense = memberTx.filter((t) => t.type === "expense").reduce((s, t) => s + Number(t.amount || 0), 0);
  const saving = memberTx.filter((t) => t.type === "saving").reduce((s, t) => s + Number(t.amount || 0), 0);
  const balance = income - expense - saving;
  const periodLabel = formatMonthLabel(selectedMonth);
  const memberLabel = selectedMember === "all" ? "Semua Anggota" : getMemberName(selectedMember);
  const typeLabel = { income: "Pemasukan", expense: "Pengeluaran", saving: "Tabungan" };

  const reportEl = document.getElementById("print-report");
  reportEl.innerHTML = `
    <div class="pr-header">
      <div>
        <h1>Laporan Keuangan SabtikaFamily</h1>
        <div style="font-size:12px;color:#475569;margin-top:3px;">Periode: ${escapeHtml(periodLabel)} • Anggota: ${escapeHtml(memberLabel)}</div>
      </div>
      <div style="font-size:11px;color:#64748b;">Dicetak: ${escapeHtml(formatDateId(todayIso()))}</div>
    </div>
    <div class="pr-summary">
      <div class="pr-box"><span>Sisa Kas Bersih</span><strong>${formatRp(balance)}</strong></div>
      <div class="pr-box"><span>Pemasukan</span><strong>${formatRp(income)}</strong></div>
      <div class="pr-box"><span>Pengeluaran</span><strong>${formatRp(expense)}</strong></div>
      <div class="pr-box"><span>Setor Tabungan</span><strong>${formatRp(saving)}</strong></div>
    </div>
    <table class="pr-table">
      <thead>
        <tr>
          <th>Tanggal</th>
          <th>Jenis</th>
          <th>Kategori</th>
          <th>Catatan</th>
          <th>Pencatat</th>
          <th class="pr-right">Nominal</th>
        </tr>
      </thead>
      <tbody>
        ${
          visibleTx.length
            ? visibleTx
                .map(
                  (t) => `
              <tr>
                <td>${escapeHtml(formatDateId(t.tx_date))}</td>
                <td>${escapeHtml(typeLabel[t.type] || t.type)}</td>
                <td>${escapeHtml(t.category)}</td>
                <td>${escapeHtml(t.description || "-")}</td>
                <td>${escapeHtml(getMemberName(t.created_by))}</td>
                <td class="pr-right">${t.type === "income" ? "+" : "-"}${formatRp(t.amount)}</td>
              </tr>
            `
                )
                .join("")
            : `<tr><td colspan="6" style="text-align:center;">Tidak ada transaksi pada periode ini.</td></tr>`
        }
      </tbody>
    </table>
  `;

  window.print();
}

// === CRUD HANDLERS ===
async function saveTransaction(payload, editId) {
  if (editId) {
    if (isDemo) {
      state.transactions = state.transactions.map((t) => (t.id === editId ? { ...t, ...payload } : t));
      saveDemoState();
      renderAll();
      showToast("Transaksi diperbarui ✨");
      return;
    }
    const { data, error } = await supabase
      .from("transactions")
      .update(payload)
      .eq("id", editId)
      .select()
      .single();
    if (error) return showNotice(`Gagal mengubah transaksi: ${error.message}`);
    state.transactions = state.transactions.map((t) => (t.id === editId ? data : t));
    renderAll();
    showToast("Transaksi diperbarui ✨");
    return;
  }

  if (isDemo) {
    state.transactions.unshift({ ...payload, id: "tx-" + Date.now(), created_by: "demo-ayah" });
    if (payload.type === "saving" && payload.savings_goal_id) {
      const g = state.goals.find((x) => x.id === payload.savings_goal_id);
      if (g) g.current_amount = Number(g.current_amount || 0) + Number(payload.amount || 0);
    }
    if (pendingClearShoppingIds.length > 0) {
      const idSet = new Set(pendingClearShoppingIds);
      state.shopping = state.shopping.filter((i) => !idSet.has(i.id));
    }
    saveDemoState();
    renderAll();
    showToast(pendingClearShoppingIds.length ? "Pengeluaran dicatat & belanja tercentang dibersihkan! 🛒" : "Transaksi tersimpan ✨");
    return;
  }

  const { data, error } = await supabase
    .from("transactions")
    .insert([{ ...payload, created_by: currentUser.id }])
    .select()
    .single();
  if (error) return showNotice(`Gagal menyimpan transaksi: ${error.message}`);

  state.transactions.unshift(data);
  if (payload.type === "saving" && payload.savings_goal_id) {
    const g = state.goals.find((x) => x.id === payload.savings_goal_id);
    if (g) {
      const next = Number(g.current_amount || 0) + Number(payload.amount || 0);
      await supabase.from("savings_goals").update({ current_amount: next }).eq("id", g.id);
      g.current_amount = next;
    }
  }
  if (pendingClearShoppingIds.length > 0) {
    const idsToDel = [...pendingClearShoppingIds];
    await supabase.from("shopping_items").delete().in("id", idsToDel);
    const idSet = new Set(idsToDel);
    state.shopping = state.shopping.filter((i) => !idSet.has(i.id));
    showToast("Pengeluaran dicatat & belanja tercentang dibersihkan! 🛒");
  } else {
    showToast("Transaksi tersimpan ✨");
  }
  renderAll();
}

async function deleteTransaction(id) {
  if (!window.confirm("Hapus catatan transaksi ini?")) return;
  if (isDemo) {
    state.transactions = state.transactions.filter((t) => t.id !== id);
    saveDemoState();
    renderAll();
    return;
  }
  const { error } = await supabase.from("transactions").delete().eq("id", id);
  if (error) return showNotice(error.message);
  state.transactions = state.transactions.filter((t) => t.id !== id);
  renderAll();
}

async function saveBudgets(nextBudgets) {
  state.budgets = nextBudgets;
  if (isDemo) {
    saveDemoState();
    renderFinance();
    showToast("Batas anggaran bulanan disimpan! 📊");
    return;
  }

  const rows = EXPENSE_CATEGORIES.map((cat) => ({
    category: cat,
    monthly_limit: Number(nextBudgets[cat] || 0),
    updated_by: currentUser.id,
    updated_at: new Date().toISOString()
  }));

  const { error } = await supabase.from("category_budgets").upsert(rows, { onConflict: "category" });
  if (error) {
    showNotice(`Gagal menyimpan anggaran: ${error.message}. Pastikan supabase/upgrade_v8.sql sudah dijalankan.`);
    return;
  }
  renderFinance();
  showToast("Batas anggaran bulanan disimpan! 📊");
}

async function saveRecurring(payload, editId) {
  if (editId) {
    if (isDemo) {
      state.recurring = state.recurring.map((r) => (r.id === editId ? { ...r, ...payload } : r));
      saveDemoState();
      renderRecurringList();
      showToast("Transaksi rutin diperbarui 🔁");
      return;
    }
    const { data, error } = await supabase
      .from("recurring_transactions")
      .update(payload)
      .eq("id", editId)
      .select()
      .single();
    if (error) return showNotice(`Gagal memperbarui transaksi rutin: ${error.message}`);
    state.recurring = state.recurring.map((r) => (r.id === editId ? data : r));
    renderRecurringList();
    showToast("Transaksi rutin diperbarui 🔁");
    return;
  }

  if (isDemo) {
    state.recurring.push({ ...payload, id: "r-" + Date.now(), created_by: "demo-ayah" });
    saveDemoState();
    renderRecurringList();
    showToast("Transaksi rutin ditambahkan 🔁");
    return;
  }

  const { data, error } = await supabase
    .from("recurring_transactions")
    .insert([{ ...payload, created_by: currentUser.id }])
    .select()
    .single();
  if (error) return showNotice(`Gagal menyimpan transaksi rutin: ${error.message}. Pastikan supabase/upgrade_v8.sql sudah dijalankan.`);
  if (data) {
    state.recurring.push(data);
    state.recurring.sort((a, b) => Number(a.day_of_month || 1) - Number(b.day_of_month || 1));
    renderRecurringList();
    showToast("Transaksi rutin ditambahkan 🔁");
  }
}

async function runRecurringTransaction(recId) {
  const r = state.recurring.find((x) => x.id === recId);
  if (!r) return;

  const baseMonth = selectedMonth === "all" ? currentMonthKey() : selectedMonth;
  const [y, m] = baseMonth.split("-").map(Number);
  const maxDay = new Date(y, m, 0).getDate();
  const safeDay = String(Math.min(Math.max(1, Number(r.day_of_month || 1)), maxDay)).padStart(2, "0");
  const txDate = `${baseMonth}-${safeDay}`;

  await saveTransaction(
    {
      type: r.type,
      amount: Number(r.amount),
      tx_date: txDate,
      category: r.type === "saving" ? "Setoran Target Tabungan" : r.category,
      savings_goal_id: r.type === "saving" ? r.savings_goal_id || null : null,
      description: r.description
    },
    null
  );
  showToast(`"${r.description}" tercatat untuk ${formatDateId(txDate)}! ⚡`);
}

async function deleteRecurring(id) {
  if (!window.confirm("Hapus jadwal transaksi rutin ini?")) return;
  if (isDemo) {
    state.recurring = state.recurring.filter((r) => r.id !== id);
    saveDemoState();
    renderRecurringList();
    return;
  }
  const { error } = await supabase.from("recurring_transactions").delete().eq("id", id);
  if (error) return showNotice(error.message);
  state.recurring = state.recurring.filter((r) => r.id !== id);
  renderRecurringList();
}

async function addShoppingItem(payload) {
  if (isDemo) {
    state.shopping.unshift({ ...payload, id: "s-" + Date.now(), is_checked: false, created_by: "demo-ayah" });
    saveDemoState();
    renderHomeTab();
    showToast("Ditambahkan ke daftar belanja 🛒");
    return;
  }
  const { data, error } = await supabase
    .from("shopping_items")
    .insert([{ ...payload, is_checked: false, created_by: currentUser.id }])
    .select()
    .single();
  if (error) return showNotice(`Gagal menambah daftar belanja: ${error.message}. Pastikan supabase/upgrade_v8.sql sudah dijalankan.`);
  if (data) {
    state.shopping.unshift(data);
    renderHomeTab();
    showToast("Ditambahkan ke daftar belanja 🛒");
  }
}

async function toggleShoppingItem(id, checked) {
  const item = state.shopping.find((x) => x.id === id);
  if (!item) return;
  item.is_checked = checked;
  renderHomeTab();

  if (isDemo) {
    saveDemoState();
    return;
  }
  const { error } = await supabase.from("shopping_items").update({ is_checked: checked }).eq("id", id);
  if (error) showNotice(error.message);
}

async function deleteShoppingItem(id) {
  if (isDemo) {
    state.shopping = state.shopping.filter((x) => x.id !== id);
    saveDemoState();
    renderHomeTab();
    return;
  }
  const { error } = await supabase.from("shopping_items").delete().eq("id", id);
  if (error) return showNotice(error.message);
  state.shopping = state.shopping.filter((x) => x.id !== id);
  renderHomeTab();
}

async function clearCheckedShopping() {
  const checkedIds = state.shopping.filter((i) => i.is_checked).map((i) => i.id);
  if (!checkedIds.length) return;
  if (!window.confirm(`Hapus ${checkedIds.length} barang yang sudah tercentang?`)) return;

  if (isDemo) {
    const idSet = new Set(checkedIds);
    state.shopping = state.shopping.filter((i) => !idSet.has(i.id));
    saveDemoState();
    renderHomeTab();
    showToast("Daftar belanja tercentang dibersihkan 🧹");
    return;
  }

  const { error } = await supabase.from("shopping_items").delete().in("id", checkedIds);
  if (error) return showNotice(error.message);
  const idSet = new Set(checkedIds);
  state.shopping = state.shopping.filter((i) => !idSet.has(i.id));
  renderHomeTab();
  showToast("Daftar belanja tercentang dibersihkan 🧹");
}

function convertCheckedShoppingToExpense() {
  const checked = state.shopping.filter((i) => i.is_checked);
  if (!checked.length) return;
  const total = checked.reduce((s, i) => s + Number(i.estimated_price || 0), 0);
  const names = checked.map((i) => i.name).join(", ");
  const desc = names.length > 90 ? `Belanja: ${names.slice(0, 87)}...` : `Belanja: ${names}`;

  openPrefilledTxModal({
    title: "💸 Catat Belanja ke Pengeluaran",
    type: "expense",
    amount: total,
    category: "Makan & Belanja",
    description: desc,
    shoppingIds: checked.map((i) => i.id)
  });
}

async function saveNote(payload, editId) {
  if (editId) {
    if (isDemo) {
      state.notes = state.notes.map((n) => (n.id === editId ? { ...n, ...payload } : n));
      saveDemoState();
      renderHomeTab();
      showToast("Catatan diperbarui 📌");
      return;
    }
    const { data, error } = await supabase
      .from("family_notes")
      .update(payload)
      .eq("id", editId)
      .select()
      .single();
    if (error) return showNotice(`Gagal mengubah catatan: ${error.message}`);
    state.notes = state.notes.map((n) => (n.id === editId ? data : n));
    renderHomeTab();
    showToast("Catatan diperbarui 📌");
    return;
  }

  if (isDemo) {
    state.notes.unshift({ ...payload, id: "n-" + Date.now(), created_by: "demo-ayah" });
    saveDemoState();
    renderHomeTab();
    showToast("Catatan ditambahkan 📌");
    return;
  }
  const { data, error } = await supabase
    .from("family_notes")
    .insert([{ ...payload, created_by: currentUser.id }])
    .select()
    .single();
  if (error) return showNotice(`Gagal menyimpan catatan: ${error.message}. Pastikan supabase/upgrade_v8.sql sudah dijalankan.`);
  if (data) {
    state.notes.unshift(data);
    renderHomeTab();
    showToast("Catatan ditambahkan 📌");
  }
}

async function togglePinNote(id) {
  const n = state.notes.find((x) => x.id === id);
  if (!n) return;
  const nextPin = !n.is_pinned;
  n.is_pinned = nextPin;
  renderHomeTab();

  if (isDemo) {
    saveDemoState();
    return;
  }
  await supabase.from("family_notes").update({ is_pinned: nextPin }).eq("id", id);
}

async function deleteNote(id) {
  if (!window.confirm("Hapus catatan ini?")) return;
  if (isDemo) {
    state.notes = state.notes.filter((x) => x.id !== id);
    saveDemoState();
    renderHomeTab();
    return;
  }
  const { error } = await supabase.from("family_notes").delete().eq("id", id);
  if (error) return showNotice(error.message);
  state.notes = state.notes.filter((x) => x.id !== id);
  renderHomeTab();
}

async function copyNoteContent(id) {
  const n = state.notes.find((x) => x.id === id);
  if (!n) return;
  try {
    await navigator.clipboard.writeText(n.content);
    showToast(`"${n.title}" tersalin! 📋`);
  } catch {
    const ta = document.createElement("textarea");
    ta.value = n.content;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
    showToast(`"${n.title}" tersalin! 📋`);
  }
}

async function saveGoal(payload, editId) {
  if (editId) {
    if (isDemo) {
      state.goals = state.goals.map((g) => (g.id === editId ? { ...g, ...payload } : g));
      saveDemoState();
      renderAll();
      return;
    }
    const { data, error } = await supabase
      .from("savings_goals")
      .update(payload)
      .eq("id", editId)
      .select()
      .single();
    if (error) return showNotice(error.message);
    state.goals = state.goals.map((g) => (g.id === editId ? data : g));
    renderAll();
    return;
  }

  if (isDemo) {
    state.goals.unshift({ ...payload, id: "g-" + Date.now(), current_amount: 0, created_by: "demo-ayah" });
    saveDemoState();
    renderAll();
    return;
  }
  const { data, error } = await supabase
    .from("savings_goals")
    .insert([{ ...payload, current_amount: 0, created_by: currentUser.id }])
    .select()
    .single();
  if (error) return showNotice(error.message);
  if (data) {
    state.goals.unshift(data);
    renderAll();
  }
}

async function deleteGoal(id) {
  if (!window.confirm("Hapus target tabungan ini?")) return;
  if (isDemo) {
    state.goals = state.goals.filter((g) => g.id !== id);
    saveDemoState();
    renderAll();
    return;
  }
  const { error } = await supabase.from("savings_goals").delete().eq("id", id);
  if (error) return showNotice(error.message);
  state.goals = state.goals.filter((g) => g.id !== id);
  renderAll();
}

async function topUpGoal(goalId, amt) {
  const g = state.goals.find((x) => x.id === goalId);
  if (!g) return;
  const next = Number(g.current_amount || 0) + amt;

  if (isDemo) {
    g.current_amount = next;
    state.transactions.unshift({
      id: "tx-" + Date.now(),
      type: "saving",
      category: "Setoran Target Tabungan",
      amount: amt,
      description: `Setor: ${g.title}`,
      tx_date: todayIso(),
      savings_goal_id: goalId,
      created_by: "demo-ayah"
    });
    saveDemoState();
    renderAll();
    showToast("Setoran tabungan berhasil dicatat! 🎯");
    return;
  }

  const { error: upErr } = await supabase.from("savings_goals").update({ current_amount: next }).eq("id", goalId);
  if (upErr) return showNotice(upErr.message);

  g.current_amount = next;
  const { data: tx } = await supabase
    .from("transactions")
    .insert([{
      type: "saving",
      category: "Setoran Target Tabungan",
      amount: amt,
      description: `Setor: ${g.title}`,
      tx_date: todayIso(),
      savings_goal_id: goalId,
      created_by: currentUser.id
    }])
    .select()
    .single();
  if (tx) state.transactions.unshift(tx);
  renderAll();
  showToast("Setoran tabungan berhasil dicatat! 🎯");
}

async function saveWishlist(payload, editId) {
  if (editId) {
    if (isDemo) {
      state.wishlist = state.wishlist.map((w) => (w.id === editId ? { ...w, ...payload } : w));
      saveDemoState();
      renderGoalsAndWishlist();
      return;
    }
    const { data, error } = await supabase
      .from("wishlist_items")
      .update(payload)
      .eq("id", editId)
      .select()
      .single();
    if (error) return showNotice(error.message);
    state.wishlist = state.wishlist.map((w) => (w.id === editId ? data : w));
    renderGoalsAndWishlist();
    return;
  }

  if (isDemo) {
    state.wishlist.unshift({ ...payload, id: "w-" + Date.now(), status: "ide", votes: 1, created_by: "demo-ayah" });
    saveDemoState();
    renderGoalsAndWishlist();
    return;
  }
  const { data, error } = await supabase
    .from("wishlist_items")
    .insert([{ ...payload, status: "ide", votes: 1, created_by: currentUser.id }])
    .select()
    .single();
  if (error) return showNotice(error.message);
  if (data) {
    state.wishlist.unshift(data);
    renderGoalsAndWishlist();
  }
}

async function voteWishlist(id) {
  const w = state.wishlist.find((x) => x.id === id);
  if (!w) return;
  const nextVotes = Number(w.votes || 0) + 1;
  w.votes = nextVotes;
  if (isDemo) {
    saveDemoState();
    renderGoalsAndWishlist();
    return;
  }
  await supabase.from("wishlist_items").update({ votes: nextVotes }).eq("id", id);
  renderGoalsAndWishlist();
}

async function promoteWishlist(id) {
  const w = state.wishlist.find((x) => x.id === id);
  if (!w) return;
  const targetAmount = Number(w.estimated_amount) || 100000;

  if (isDemo) {
    state.goals.unshift({ id: "g-" + Date.now(), title: w.title, target_amount: targetAmount, current_amount: 0, target_date: "", created_by: "demo-ayah" });
    w.status = "ditabung";
    saveDemoState();
    renderAll();
    return;
  }

  const { data: goal, error } = await supabase
    .from("savings_goals")
    .insert([{ wishlist_id: w.id, title: w.title, target_amount: targetAmount, current_amount: 0, created_by: currentUser.id }])
    .select()
    .single();
  if (error) return showNotice(error.message);
  if (goal) {
    state.goals.unshift(goal);
    await supabase.from("wishlist_items").update({ status: "ditabung" }).eq("id", w.id);
    w.status = "ditabung";
    renderAll();
  }
}

async function achieveWishlist(id) {
  const w = state.wishlist.find((x) => x.id === id);
  if (!w) return;
  w.status = "tercapai";

  const memPayload = {
    title: `Tercapai: ${w.title} 🎉`,
    story: w.notes || "Target impian keluarga akhirnya terwujud!",
    memory_date: todayIso(),
    photo_path: "",
    photo_url: ""
  };

  if (isDemo) {
    state.memories.unshift({ ...memPayload, id: "m-" + Date.now(), created_by: "demo-ayah" });
    saveDemoState();
    renderAll();
    return;
  }

  await supabase.from("wishlist_items").update({ status: "tercapai" }).eq("id", w.id);
  const { data: mem } = await supabase
    .from("memories")
    .insert([{ title: memPayload.title, story: memPayload.story, memory_date: memPayload.memory_date, wishlist_id: w.id, created_by: currentUser.id }])
    .select()
    .single();
  if (mem) state.memories.unshift({ ...mem, photo_url: "" });
  renderAll();
}

async function deleteWishlist(id) {
  if (!window.confirm("Hapus item wishlist ini?")) return;
  if (isDemo) {
    state.wishlist = state.wishlist.filter((x) => x.id !== id);
    saveDemoState();
    renderGoalsAndWishlist();
    return;
  }
  await supabase.from("wishlist_items").delete().eq("id", id);
  state.wishlist = state.wishlist.filter((x) => x.id !== id);
  renderGoalsAndWishlist();
}

async function saveMemory({ title, story, memory_date, file }, editId) {
  const isVideo = Boolean(file && (file.type.startsWith("video/") || /\.(mp4|webm|mov|m4v|ogg|3gp)$/i.test(file.name || "")));

  if (isVideo && file.size > MAX_VIDEO_BYTES) {
    return {
      ok: false,
      error: "Ukuran video maksimal 25 MB agar hemat kuota storage dan tidak gagal saat diunggah."
    };
  }

  if (isDemo) {
    const previewUrl = file ? URL.createObjectURL(file) : null;
    if (editId) {
      state.memories = state.memories.map((m) =>
        m.id === editId
          ? {
              ...m,
              title,
              story,
              memory_date,
              photo_url: previewUrl !== null ? previewUrl : m.photo_url,
              media_type: file ? (isVideo ? "video" : "image") : m.media_type
            }
          : m
      );
    } else {
      state.memories.unshift({
        id: "m-" + Date.now(),
        title,
        story,
        memory_date,
        photo_url: previewUrl || "",
        photo_path: "",
        media_type: isVideo ? "video" : "image",
        created_by: "demo-ayah"
      });
    }
    saveDemoState();
    renderMemories();
    return { ok: true };
  }

  const existing = editId ? state.memories.find((m) => m.id === editId) : null;
  let photoPath = existing ? existing.photo_path : null;
  let newSignedUrl = existing ? existing.photo_url : "";

  if (file) {
    let uploadBody = file;
    let ext = "jpg";
    let contentType = file.type || "application/octet-stream";

    if (isVideo) {
      ext = (file.name.split(".").pop() || "mp4").toLowerCase().replace(/[^a-z0-9]/g, "") || "mp4";
      contentType = file.type || "video/mp4";
    } else {
      const processed = await compressImage(file);
      uploadBody = processed.blob;
      ext = processed.ext;
      contentType = processed.contentType;
    }

    const nextPath = `${currentUser.id}/${Date.now()}.${ext}`;
    const { error: upErr } = await supabase.storage
      .from("family-memories")
      .upload(nextPath, uploadBody, { contentType, upsert: false });

    if (upErr) {
      return { ok: false, error: `Gagal unggah file: ${upErr.message}` };
    }

    if (existing && existing.photo_path) {
      await supabase.storage.from("family-memories").remove([existing.photo_path]);
    }
    photoPath = nextPath;
    const signedRes = await resolveMemoryMediaUrl(photoPath, false);
    newSignedUrl = signedRes.url || "";
  }

  if (editId) {
    const { data, error } = await supabase
      .from("memories")
      .update({ title, story, memory_date, photo_path: photoPath })
      .eq("id", editId)
      .select()
      .single();
    if (error) return { ok: false, error: `Gagal memperbarui kenangan: ${error.message}` };
    state.memories = state.memories.map((m) =>
      m.id === editId ? { ...data, photo_url: newSignedUrl, media_type: file ? (isVideo ? "video" : "image") : m.media_type } : m
    );
    renderMemories();
    return { ok: true };
  }

  const { data, error } = await supabase
    .from("memories")
    .insert([{ title, story, memory_date, photo_path: photoPath, created_by: currentUser.id }])
    .select()
    .single();
  if (error) return { ok: false, error: `Gagal simpan data kenangan: ${error.message}` };

  state.memories.unshift({ ...data, photo_url: newSignedUrl, media_type: isVideo ? "video" : "image" });
  renderMemories();
  return { ok: true };
}

async function deleteMemory(id) {
  if (!window.confirm("Hapus kenangan ini?")) return;
  const m = state.memories.find((x) => x.id === id);
  if (!m) return;

  if (isDemo) {
    state.memories = state.memories.filter((x) => x.id !== id);
    saveDemoState();
    renderMemories();
    return;
  }

  if (m.photo_path) {
    await supabase.storage.from("family-memories").remove([m.photo_path]);
  }
  await supabase.from("memories").delete().eq("id", id);
  state.memories = state.memories.filter((x) => x.id !== id);
  renderMemories();
}

async function saveProfile(displayName, avatar) {
  myProfile = { display_name: displayName, avatar };
  if (isIbnuzakiIdentity(displayName, currentUser?.email, avatar)) {
    explorerPrefs.customAvatarOverride = avatar !== "preset:ibnuzaki";
    saveExplorerPrefs(explorerPrefs);
  }
  updateProfileUI();

  if (isDemo) {
    profilesMap["demo-ayah"] = { ...myProfile };
    saveDemoState();
    renderAll();
    showToast("Profil disimpan ✨");
    return;
  }

  profilesMap[currentUser.id] = { ...myProfile };
  saveLocalProfileCache(currentUser.id, myProfile);
  try {
    await supabase.auth.updateUser({ data: { display_name: displayName, avatar } });
  } catch {
    // jika avatar foto dataURL terlalu besar untuk metadata, tetap tersimpan di family_profiles & lokal
  }

  try {
    await supabase
      .from("family_profiles")
      .upsert({ id: currentUser.id, display_name: displayName, avatar });
  } catch {
    // opsional
  }
  renderAll();
  showToast("Profil berhasil diperbarui ✨");
}


// === v10 TURKISH 3D THEME ENGINE (5 CURATED THEMES) ===
function parseHex(hex) {
  const clean = String(hex || "").replace("#", "").trim();
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) return { r: 19, g: 16, b: 20 };
  return {
    r: parseInt(clean.slice(0, 2), 16),
    g: parseInt(clean.slice(2, 4), 16),
    b: parseInt(clean.slice(4, 6), 16)
  };
}

function rgbToHex(r, g, b) {
  const clamp = (n) => Math.max(0, Math.min(255, Math.round(n)));
  return "#" + [clamp(r), clamp(g), clamp(b)].map((v) => v.toString(16).padStart(2, "0")).join("");
}

function mixHex(hex1, hex2, ratio) {
  const c1 = parseHex(hex1);
  const c2 = parseHex(hex2);
  return rgbToHex(
    c1.r * (1 - ratio) + c2.r * ratio,
    c1.g * (1 - ratio) + c2.g * ratio,
    c1.b * (1 - ratio) + c2.b * ratio
  );
}

function hexRgba(hex, alpha) {
  const { r, g, b } = parseHex(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function getLuminance(hex) {
  const { r, g, b } = parseHex(hex);
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
}

function resolveThemeById(themeId) {
  return TURKISH_THEMES.find((t) => t.id === themeId) || TURKISH_THEMES.find((t) => t.id === DEFAULT_THEME_ID) || TURKISH_THEMES[0];
}

function loadSavedThemeId() {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved && TURKISH_THEMES.some((t) => t.id === saved)) return saved;
  } catch {
    // ignore storage errors
  }
  return DEFAULT_THEME_ID;
}

let currentThemeId = loadSavedThemeId();

function applyThemeById(themeId, persistLocal = true) {
  const t = resolveThemeById(themeId);
  currentThemeId = t.id;
  const root = document.documentElement;
  const isLight = t.mode === "light";
  const isAccentLight = getLuminance(t.accent) > 0.52;

  const surface2 = isLight ? mixHex(t.surface, "#cbd5e1", 0.3) : mixHex(t.surface, "#ffffff", 0.08);
  const surfaceHover = isLight ? mixHex(t.surface, "#cbd5e1", 0.45) : mixHex(t.surface, "#ffffff", 0.13);
  const inputBg = isLight ? mixHex(t.bg, "#ffffff", 0.65) : mixHex(t.bg, "#000000", 0.18);

  root.dataset.themeMode = t.mode;
  root.dataset.themeId = t.id;
  root.style.setProperty("--scheme", t.mode);
  root.style.setProperty("--bg", t.bg);
  root.style.setProperty("--surface", t.surface);
  root.style.setProperty("--surface-2", surface2);
  root.style.setProperty("--surface-hover", surfaceHover);
  root.style.setProperty("--input-bg", inputBg);
  root.style.setProperty("--topbar-bg", hexRgba(t.bg, isLight ? 0.9 : 0.88));
  root.style.setProperty("--mobile-nav-bg", hexRgba(t.surface, 0.96));
  root.style.setProperty("--row-bg", isLight ? "rgba(15, 23, 42, 0.032)" : "rgba(255, 255, 255, 0.03)");
  root.style.setProperty("--row-hover", isLight ? "rgba(15, 23, 42, 0.06)" : "rgba(255, 255, 255, 0.06)");
  root.style.setProperty("--glass-bg", isLight ? "rgba(15, 23, 42, 0.055)" : "rgba(255, 255, 255, 0.065)");
  root.style.setProperty("--glass-hover", isLight ? "rgba(15, 23, 42, 0.1)" : "rgba(255, 255, 255, 0.12)");
  root.style.setProperty("--note-box-bg", isLight ? "rgba(15, 23, 42, 0.04)" : "rgba(0, 0, 0, 0.34)");
  root.style.setProperty("--donut-empty", isLight ? "#e2e8f0" : mixHex(t.surface, "#ffffff", 0.1));
  root.style.setProperty("--border", isLight ? "rgba(15, 23, 42, 0.1)" : "rgba(255, 255, 255, 0.09)");
  root.style.setProperty("--border-strong", isLight ? "rgba(15, 23, 42, 0.17)" : "rgba(255, 255, 255, 0.16)");
  root.style.setProperty("--ink", isLight ? "#0f172a" : "#f8fafc");
  root.style.setProperty("--ink-soft", isLight ? "#334155" : "#d6d3d1");
  root.style.setProperty("--muted", isLight ? "#64748b" : "#9ca3af");

  root.style.setProperty("--accent", t.accent);
  root.style.setProperty("--accent-deep", t.accentDeep);
  root.style.setProperty("--accent-ink", isAccentLight ? "#1c1917" : "#ffffff");
  root.style.setProperty("--accent-soft-bg", hexRgba(t.accent, isLight ? 0.13 : 0.16));
  root.style.setProperty("--accent-soft-border", hexRgba(t.accent, 0.36));
  root.style.setProperty("--accent-soft-text", isLight ? mixHex(t.accent, "#000000", 0.22) : mixHex(t.accent, "#ffffff", 0.36));

  root.style.setProperty("--btn-primary-1", t.btnPrimary1);
  root.style.setProperty("--btn-primary-2", t.btnPrimary2);
  root.style.setProperty("--btn-primary-shadow", hexRgba(t.btnPrimary2, 0.32));
  root.style.setProperty("--btn-depth", t.btnDepth);
  root.style.setProperty("--btn-primary-ledge", t.btnPrimaryLedge);
  root.style.setProperty("--btn-accent-ledge", t.btnAccentLedge);

  root.style.setProperty("--hero-grad", t.heroGrad);
  root.style.setProperty("--hero-border", hexRgba(t.accent, 0.38));
  root.style.setProperty("--hero-shadow", hexRgba(t.accentDeep, isLight ? 0.18 : 0.28));
  root.style.setProperty("--hero-bevel", t.heroBevel);
  root.style.setProperty("--hero-3d-shadow", t.hero3dShadow);

  root.style.setProperty("--card-bevel", t.cardBevel);
  root.style.setProperty("--card-shadow", t.cardShadow);
  root.style.setProperty("--card-hover-shadow", t.cardHoverShadow);
  root.style.setProperty("--badge-3d", t.badge3d);
  root.style.setProperty("--track-inset", isLight ? "inset 0 2px 4px rgba(15, 23, 42, 0.14), inset 0 -1px 0 rgba(255, 255, 255, 0.8)" : "inset 0 2px 5px rgba(0, 0, 0, 0.48), inset 0 -1px 0 rgba(255, 255, 255, 0.08)");
  root.style.setProperty("--donut-shadow", isLight ? "0 10px 22px -6px rgba(15, 23, 42, 0.18), inset 0 2px 3px rgba(255, 255, 255, 0.5)" : "0 12px 26px -6px rgba(0, 0, 0, 0.6), inset 0 2px 4px rgba(255, 255, 255, 0.2)");
  root.style.setProperty("--donut-hole-shadow", isLight ? "inset 0 3px 6px rgba(15, 23, 42, 0.12), 0 1px 0 rgba(255, 255, 255, 0.9)" : "inset 0 3px 8px rgba(0, 0, 0, 0.55), 0 1px 0 rgba(255, 255, 255, 0.1)");

  root.style.setProperty("--glow-1", t.accentDeep);
  root.style.setProperty("--glow-2", t.accent2);
  root.style.setProperty("--glow-opacity", isLight ? "0.1" : "0.16");
  root.style.setProperty("--radius", `${t.radius}px`);
  root.style.setProperty("--text-scale", "1");
  root.style.setProperty("--login-blur", "9px");

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  renderAmbientStickers();
  if (typeof onThemeChangedForSoundscape === "function") onThemeChangedForSoundscape(currentThemeId);
  if (metaTheme) metaTheme.setAttribute("content", t.bg);

  if (persistLocal) {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, t.id);
    } catch {
      // ignore storage quota
    }
  }
}

async function selectAndSyncTheme(themeId) {
  if (isExplorerModeActive()) {
    explorerPrefs.themeOverride = themeId !== "peta-ekspedisi";
    saveExplorerPrefs(explorerPrefs);
  }
  if (themeId === "peta-ekspedisi" && stickerCfg.mode !== "off") {
    stickerCfg.mode = "auto";
    saveStickerCfg();
  }
  applyThemeById(themeId, true);
  renderSettingsModalUI();
  if ((currentUser || isDemo) && typeof renderGoalsAndWishlist === "function") {
    renderGoalsAndWishlist();
  }
  if ((currentUser || isDemo) && typeof renderMemories === "function") {
    renderMemories();
  }
  const t = resolveThemeById(themeId);
  showToast(`Tema ${t.icon} ${t.name} diterapkan!`);

  if (supabase && !isDemo && currentUser) {
    try {
      await supabase.auth.updateUser({ data: { theme_id_v10: t.id } });
    } catch {
      // tetap tersimpan lokal meski sedang offline
    }
  }
}

function renderSettingsModalUI() {
  const listEl = document.getElementById("theme-presets-grid");
  listEl.innerHTML = TURKISH_THEMES.map((t) => {
    const active = currentThemeId === t.id;
    return `
      <button type="button" class="theme-card-v10 ${active ? "active" : ""}" data-theme-id="${t.id}" role="radio" aria-checked="${active ? "true" : "false"}">
        <div class="theme-icon-3d" style="background:${t.iconGrad};">${t.icon}</div>
        <div class="theme-card-info">
          <div class="theme-card-head">
            <span class="theme-card-name">${escapeHtml(t.name)}</span>
            ${active ? `<span class="pill pill-mint">Aktif ✓</span>` : `<span class="theme-mode-tag">${escapeHtml(t.badge)}</span>`}
          </div>
          <div class="theme-card-desc">${escapeHtml(t.desc)}</div>
          <div class="theme-card-meta">
            <div class="theme-swatches">
              <span class="theme-swatch-dot" style="background:${t.bg};" title="Latar"></span>
              <span class="theme-swatch-dot" style="background:${t.surface};" title="Kartu"></span>
              <span class="theme-swatch-dot" style="background:${t.accent};" title="Aksen"></span>
              <span class="theme-swatch-dot" style="background:${t.accent2};" title="Sorotan"></span>
            </div>
            ${active ? `<span class="theme-mode-tag">${escapeHtml(t.badge)}</span>` : ""}
          </div>
        </div>
      </button>
    `;
  }).join("");

  syncStickerModalUI();
  if (typeof syncExplorerModeUI === "function") syncExplorerModeUI();
  listEl.querySelectorAll("[data-theme-id]").forEach((btn) => {
    btn.addEventListener("click", () => selectAndSyncTheme(btn.dataset.themeId));
  });
}

function openSettingsModal() {
  renderSettingsModalUI();
  settingsBackdrop.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeSettingsModal() {
  settingsBackdrop.hidden = true;
  document.body.style.overflow = "";
}

// Theme boot dipindahkan ke bootApp() di bagian akhir agar seluruh modul & variabel sudah siap

function enterApp(user, demo = false, playCurtain = false) {
  isDemo = demo;
  currentUser = user;

  const prepareAppState = () => {
    authView.hidden = true;
    appView.hidden = false;

    if (demo) {
      loadDemoState();
      explorerPrefs = loadExplorerPrefs();
      syncExplorerModeUI();
      updateProfileUI();
      renderAll();
    } else {
      const rawName = (user.email || "Keluarga").split("@")[0];
      const fallbackName = rawName.charAt(0).toUpperCase() + rawName.slice(1);
      const cachedProf = loadLocalProfileCache(user.id);
      const initialName = user.user_metadata?.display_name || cachedProf?.display_name || fallbackName;
      const initialAvatar = resolveEffectiveAvatar(
        user.user_metadata?.avatar || cachedProf?.avatar,
        initialName,
        user.email
      );
      myProfile = {
        display_name: initialName,
        avatar: initialAvatar
      };
      explorerPrefs = loadExplorerPrefs();
      const hasMetaTheme =
        user.user_metadata?.theme_id_v10 && TURKISH_THEMES.some((t) => t.id === user.user_metadata.theme_id_v10);
      if (explorerPrefs.enabled && !explorerPrefs.themeOverride) {
        if (stickerCfg.mode !== "off") {
          stickerCfg.mode = "auto";
          saveStickerCfg();
        }
        applyThemeById("peta-ekspedisi", true);
      } else if (hasMetaTheme) {
        applyThemeById(user.user_metadata.theme_id_v10, true);
      }
      syncExplorerModeUI();
      profilesMap[user.id] = { ...myProfile };
      updateProfileUI();
      resetIdleSecurityTimer();
      loadFromSupabase();
    }
  };

  if (playCurtain && typeof playLoginCurtainReveal === "function") {
    playLoginCurtainReveal(user, demo, prepareAppState);
  } else {
    prepareAppState();
  }
}

function wipeSensitiveSessionMemory() {
  if (typeof revokeMemoryBlobUrls === "function") revokeMemoryBlobUrls();
  state = {
    transactions: [],
    goals: [],
    wishlist: [],
    memories: [],
    budgets: {},
    recurring: [],
    shopping: [],
    notes: []
  };
  profilesMap = {};
  myProfile = { display_name: "Keluarga", avatar: "😊" };
  explorerPrefs = { enabled: false, expeditionTerms: true, vines: true, themeOverride: false, customAvatarOverride: false };
  if (typeof syncExplorerModeUI === "function") syncExplorerModeUI();
  const balEl = document.getElementById("sum-balance");
  const incEl = document.getElementById("sum-income");
  const expEl = document.getElementById("sum-expense");
  const txListEl = document.getElementById("tx-list");
  if (balEl) balEl.textContent = "Rp 0";
  if (incEl) incEl.textContent = "Rp 0";
  if (expEl) expEl.textContent = "Rp 0";
  if (txListEl) txListEl.innerHTML = "";
}

function exitApp() {
  if (typeof stopSoundscape === "function") stopSoundscape();
  if (typeof resetLoginCurtain === "function") resetLoginCurtain();
  isDemo = false;
  currentUser = null;
  wipeSensitiveSessionMemory();
  closeModal();
  closeBudgetModal();
  closeRecurringModal();
  closeNoteModal();
  closeProfileModal();
  closeSettingsModal();
  closeLightbox();
  appView.hidden = true;
  authView.hidden = false;
}

// === PWA SERVICE WORKER & INSTALL BUTTON ===
if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
  window.addEventListener("load", () => {
    let swRefreshed = false;
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (swRefreshed) return;
      swRefreshed = true;
      window.location.reload();
    });
    navigator.serviceWorker
      .register("./sw.js?v=25", { updateViaCache: "none" })
      .then((reg) => {
        if (reg && typeof reg.update === "function") reg.update().catch(() => {});
      })
      .catch(() => {});
  });
}

function showInstallButtons(visible) {
  desktopInstallBtn.hidden = !visible;
  mobileInstallBtn.hidden = !visible;
}

window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredInstallPrompt = e;
  showInstallButtons(true);
});

window.addEventListener("appinstalled", () => {
  deferredInstallPrompt = null;
  showInstallButtons(false);
});

async function triggerPwaInstall() {
  if (!deferredInstallPrompt) return;
  deferredInstallPrompt.prompt();
  await deferredInstallPrompt.userChoice;
  deferredInstallPrompt = null;
  showInstallButtons(false);
}

desktopInstallBtn.addEventListener("click", triggerPwaInstall);
mobileInstallBtn.addEventListener("click", triggerPwaInstall);

// === INIT DEFAULTS & EVENT LISTENERS ===
document.getElementById("tx-date").value = todayIso();
document.getElementById("mem-date").value = todayIso();
populateCategoriesSelect("tx-category", "expense");
populateCategoriesSelect("rec-category", "expense");

document.querySelectorAll(".tab-btn, .mobile-tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => switchTab(btn.dataset.tab));
});

document.querySelectorAll("[data-jump-tab]").forEach((btn) => {
  btn.addEventListener("click", () => switchTab(btn.dataset.jumpTab));
});

document.getElementById("toggle-balance-btn").addEventListener("click", () => {
  hideBalanceOnly = !hideBalanceOnly;
  localStorage.setItem(HIDE_BALANCE_KEY, hideBalanceOnly ? "1" : "0");
  renderFinance();
});

document.getElementById("month-filter").addEventListener("change", (e) => {
  selectedMonth = e.target.value;
  renderFinance();
});

document.getElementById("member-filter").addEventListener("change", (e) => {
  selectedMember = e.target.value;
  renderFinance();
});

document.getElementById("tx-search").addEventListener("input", (e) => {
  txSearchQuery = e.target.value || "";
  renderFinance();
});

document.getElementById("export-csv-btn").addEventListener("click", exportCsvReport);
document.getElementById("export-pdf-btn").addEventListener("click", exportPdfReport);

document.getElementById("open-add-modal-btn").addEventListener("click", () => openModal("tx"));
document.getElementById("mobile-add-btn").addEventListener("click", () => openModal("tx"));
document.getElementById("close-modal-btn").addEventListener("click", closeModal);

document.getElementById("open-budget-btn").addEventListener("click", openBudgetModal);
document.getElementById("close-budget-btn").addEventListener("click", closeBudgetModal);

document.getElementById("open-recurring-btn").addEventListener("click", () => openRecurringModal(null));
document.getElementById("close-recurring-btn").addEventListener("click", closeRecurringModal);

document.getElementById("open-note-btn").addEventListener("click", () => openNoteModal(null));
document.getElementById("close-note-btn").addEventListener("click", closeNoteModal);

document.getElementById("user-pill").addEventListener("click", openProfileModal);
document.getElementById("mobile-profile-btn").addEventListener("click", openProfileModal);
document.getElementById("mobile-topbar-profile").addEventListener("click", openProfileModal);
document.getElementById("close-profile-btn").addEventListener("click", closeProfileModal);

document.getElementById("open-settings-btn").addEventListener("click", openSettingsModal);
document.getElementById("close-settings-btn").addEventListener("click", closeSettingsModal);
document.getElementById("done-settings-btn").addEventListener("click", closeSettingsModal);

document.querySelectorAll("#sticker-mode-control .seg-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    stickerCfg.mode = btn.dataset.stickerMode;
    saveStickerCfg();
    syncStickerModalUI();
    renderAmbientStickers();
  });
});

document.querySelectorAll('#sticker-custom-picker input[type="checkbox"]').forEach((cb) => {
  cb.addEventListener("change", () => {
    const checked = Array.from(document.querySelectorAll('#sticker-custom-picker input[type="checkbox"]:checked')).map((i) => i.value);
    if (!checked.length) {
      cb.checked = true;
      showToast("Pilih minimal 1 pernak-pernik 3D ya ✨");
      return;
    }
    stickerCfg.selected = checked;
    saveStickerCfg();
    renderAmbientStickers();
  });
});

document.querySelectorAll("#sticker-density-control .seg-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    stickerCfg.density = btn.dataset.stickerDensity;
    saveStickerCfg();
    syncStickerModalUI();
    renderAmbientStickers();
  });
});

settingsBackdrop.addEventListener("click", (e) => { if (e.target === settingsBackdrop) closeSettingsModal(); });

document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
lightboxEl.addEventListener("click", (e) => {
  if (e.target === lightboxEl) closeLightbox();
});

modalBackdrop.addEventListener("click", (e) => { if (e.target === modalBackdrop) closeModal(); });
budgetBackdrop.addEventListener("click", (e) => { if (e.target === budgetBackdrop) closeBudgetModal(); });
recurringBackdrop.addEventListener("click", (e) => { if (e.target === recurringBackdrop) closeRecurringModal(); });
noteBackdrop.addEventListener("click", (e) => { if (e.target === noteBackdrop) closeNoteModal(); });
profileBackdrop.addEventListener("click", (e) => { if (e.target === profileBackdrop) closeProfileModal(); });

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (!lightboxEl.hidden) closeLightbox();
    else if (!settingsBackdrop.hidden) closeSettingsModal();
    else if (!profileBackdrop.hidden) closeProfileModal();
    else if (!budgetBackdrop.hidden) closeBudgetModal();
    else if (!recurringBackdrop.hidden) closeRecurringModal();
    else if (!noteBackdrop.hidden) closeNoteModal();
    else if (!modalBackdrop.hidden) closeModal();
  }
});

document.querySelectorAll("[data-open-modal]").forEach((btn) => {
  btn.addEventListener("click", () => openModal(btn.dataset.openModal));
});

document.querySelectorAll(".modal-tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => switchModalPane(btn.dataset.modalPane));
});

document.querySelectorAll("#tx-type-pills .type-pill").forEach((btn) => {
  btn.addEventListener("click", () => setTxType(btn.dataset.txType));
});

document.querySelectorAll("#rec-type-pills .type-pill").forEach((btn) => {
  btn.addEventListener("click", () => setRecType(btn.dataset.recType));
});

document.querySelectorAll("#avatar-picker .avatar-opt").forEach((btn) => {
  btn.addEventListener("click", () => setSelectedAvatar(btn.dataset.avatar));
});

document.querySelectorAll("#note-filter-pills .pill-filter").forEach((btn) => {
  btn.addEventListener("click", () => {
    selectedNoteFilter = btn.dataset.noteFilter;
    document.querySelectorAll("#note-filter-pills .pill-filter").forEach((b) => {
      b.classList.toggle("active", b.dataset.noteFilter === selectedNoteFilter);
    });
    renderHomeTab();
  });
});

document.getElementById("shop-quick-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = document.getElementById("shop-name").value.trim();
  if (!name) return;
  await addShoppingItem({
    name,
    qty_note: document.getElementById("shop-qty").value.trim(),
    estimated_price: Number(document.getElementById("shop-price").value) || 0
  });
  e.target.reset();
});

document.getElementById("shop-to-expense-btn").addEventListener("click", convertCheckedShoppingToExpense);
document.getElementById("shop-clear-checked-btn").addEventListener("click", clearCheckedShopping);

document.getElementById("budget-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const next = {};
  document.querySelectorAll("[data-budget-cat]").forEach((inp) => {
    const v = Number(inp.value);
    if (v > 0) next[inp.dataset.budgetCat] = v;
  });
  await saveBudgets(next);
  closeBudgetModal();
});

document.getElementById("recurring-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const editId = document.getElementById("rec-edit-id").value;
  const type = document.getElementById("rec-type").value;
  const amount = Number(document.getElementById("rec-amount").value);
  const desc = document.getElementById("rec-desc").value.trim();
  const day = Math.min(31, Math.max(1, Number(document.getElementById("rec-day").value) || 1));
  if (!desc || !amount || amount <= 0) return;

  await saveRecurring(
    {
      type,
      amount,
      day_of_month: day,
      category: type === "saving" ? "Setoran Target Tabungan" : document.getElementById("rec-category").value,
      savings_goal_id: type === "saving" ? document.getElementById("rec-goal").value || null : null,
      description: desc
    },
    editId || null
  );
  closeRecurringModal();
});

document.getElementById("note-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const editId = document.getElementById("note-edit-id").value;
  const title = document.getElementById("note-title").value.trim();
  const content = document.getElementById("note-content").value.trim();
  if (!title || !content) return;

  await saveNote(
    {
      category: document.getElementById("note-category").value,
      title,
      content,
      is_pinned: document.getElementById("note-pinned").checked
    },
    editId || null
  );
  closeNoteModal();
});

document.getElementById("profile-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = document.getElementById("profile-name").value.trim();
  const avatar = document.getElementById("profile-avatar").value || "😊";
  if (!name) return;

  const btn = document.getElementById("profile-submit-btn");
  btn.disabled = true;
  btn.textContent = "Menyimpan...";
  try {
    await saveProfile(name, avatar);
    closeProfileModal();
  } finally {
    btn.disabled = false;
    btn.textContent = "Simpan Profil ✨";
  }
});

const AUTH_GUARD_KEY = "sabtikafamily_auth_guard_v18";
const MAX_LOGIN_ATTEMPTS = 5;

function getAuthGuardState() {
  try {
    const raw = localStorage.getItem(AUTH_GUARD_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        failures: Number(parsed.failures) || 0,
        lockUntil: Number(parsed.lockUntil) || 0
      };
    }
  } catch {
    // ignore
  }
  return { failures: 0, lockUntil: 0 };
}

function setAuthGuardState(failures, lockUntil) {
  try {
    localStorage.setItem(AUTH_GUARD_KEY, JSON.stringify({ failures, lockUntil }));
  } catch {
    // ignore
  }
}

function clearAuthGuardState() {
  try {
    localStorage.removeItem(AUTH_GUARD_KEY);
  } catch {
    // ignore
  }
}

document.getElementById("login-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const errEl = document.getElementById("auth-error");
  const submitBtn = document.getElementById("login-submit-btn");
  errEl.hidden = true;

  if (!hasSupabase) {
    errEl.textContent = "Isi SUPABASE_URL dan SUPABASE_ANON_KEY di assets/config.js terlebih dahulu, atau klik Mode Pratinjau.";
    errEl.hidden = false;
    return;
  }

  const guard = getAuthGuardState();
  const now = Date.now();
  if (guard.lockUntil > now) {
    const waitSec = Math.ceil((guard.lockUntil - now) / 1000);
    errEl.textContent = `Terlalu banyak percobaan gagal. Demi keamanan akun keluarga, tunggu ${waitSec} detik sebelum mencoba lagi.`;
    errEl.hidden = false;
    return;
  }

  const email = document.getElementById("login-email").value.trim().toLowerCase();
  const passwordInput = document.getElementById("login-password");
  const password = passwordInput.value;

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length < 6) {
    errEl.textContent = "Format email atau kata sandi tidak valid.";
    errEl.hidden = false;
    return;
  }

  submitBtn.disabled = true;
  submitBtn.textContent = "Memverifikasi...";

  try {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      const nextFailures = guard.failures + 1;
      let nextLock = 0;
      if (nextFailures >= MAX_LOGIN_ATTEMPTS) {
        const multiplier = Math.min(4, nextFailures - MAX_LOGIN_ATTEMPTS + 1);
        nextLock = Date.now() + multiplier * 30 * 1000;
      }
      setAuthGuardState(nextFailures, nextLock);
      passwordInput.value = "";
      errEl.textContent = nextLock > 0
        ? `Login gagal ${nextFailures} kali. Form dikunci sementara 30 detik untuk mencegah peretasan.`
        : "Email atau kata sandi salah. Silakan periksa kembali.";
      errEl.hidden = false;
      return;
    }

    clearAuthGuardState();
    passwordInput.value = "";
    enterApp(data.user, false, true);
  } catch {
    errEl.textContent = "Gagal terhubung ke server autentikasi. Periksa koneksi internetmu.";
    errEl.hidden = false;
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "Masuk ke Ruang Keluarga ✨";
  }
});

// Auto-lock sesi Supabase jika tidak ada aktivitas selama 30 menit
const IDLE_TIMEOUT_MS = 30 * 60 * 1000;
let idleTimerId = null;

function resetIdleSecurityTimer() {
  if (idleTimerId) clearTimeout(idleTimerId);
  if (!currentUser || isDemo) return;
  idleTimerId = setTimeout(async () => {
    if (!currentUser || isDemo) return;
    try {
      if (supabase) await supabase.auth.signOut();
    } catch {
      // ignore
    }
    exitApp();
    showToast("🔒 Sesi dikunci otomatis setelah 30 menit tidak aktif demi keamanan.");
  }, IDLE_TIMEOUT_MS);
}

["pointerdown", "keydown", "touchstart", "scroll"].forEach((evtName) => {
  window.addEventListener(evtName, resetIdleSecurityTimer, { passive: true });
});

document.getElementById("demo-btn").addEventListener("click", () => enterApp(null, true, true));

document.getElementById("logout-btn").addEventListener("click", async () => {
  if (supabase && !isDemo) {
    await supabase.auth.signOut();
  }
  exitApp();
});

document.getElementById("tx-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const editId = document.getElementById("tx-edit-id").value;
  const type = document.getElementById("tx-type").value;
  const amount = Number(document.getElementById("tx-amount").value);
  if (!amount || amount <= 0) return;

  await saveTransaction(
    {
      type,
      amount,
      tx_date: document.getElementById("tx-date").value,
      category: type === "saving" ? "Setoran Target Tabungan" : document.getElementById("tx-category").value,
      savings_goal_id: type === "saving" ? document.getElementById("tx-goal").value || null : null,
      description: document.getElementById("tx-desc").value.trim()
    },
    editId || null
  );

  closeModal();
});

document.getElementById("goal-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const editId = document.getElementById("goal-edit-id").value;
  const title = document.getElementById("goal-title").value.trim();
  const target_amount = Number(document.getElementById("goal-target").value);
  const target_date = document.getElementById("goal-date").value || null;
  if (!title || target_amount <= 0) return;

  const payload = { title, target_amount, target_date };
  if (editId) {
    payload.current_amount = Math.max(0, Number(document.getElementById("goal-current").value) || 0);
  }

  await saveGoal(payload, editId || null);
  closeModal();
  switchTab("wishlist");
});

document.getElementById("wish-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const editId = document.getElementById("wish-edit-id").value;
  const title = document.getElementById("wish-title").value.trim();
  if (!title) return;

  await saveWishlist(
    {
      title,
      estimated_amount: Number(document.getElementById("wish-amount").value) || 0,
      notes: document.getElementById("wish-notes").value.trim()
    },
    editId || null
  );
  closeModal();
  switchTab("wishlist");
});

document.getElementById("memory-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  showMemError("");
  const editId = document.getElementById("mem-edit-id").value;
  const title = document.getElementById("mem-title").value.trim();
  if (!title) return;

  const btn = document.getElementById("mem-submit-btn");
  btn.disabled = true;
  btn.textContent = "Menyimpan kenangan...";

  try {
    const result = await saveMemory(
      {
        title,
        memory_date: document.getElementById("mem-date").value,
        story: document.getElementById("mem-story").value.trim(),
        file: document.getElementById("mem-file").files[0] || null
      },
      editId || null
    );

    if (!result.ok) {
      showMemError(result.error || "Gagal menyimpan kenangan.");
      return;
    }

    closeModal();
    switchTab("memories");
  } catch (err) {
    showMemError(err?.message || "Terjadi kendala saat menyimpan kenangan.");
  } finally {
    btn.disabled = false;
    btn.textContent = editId ? "Simpan Perubahan 📸" : "Simpan Kenangan 📸";
  }
});

// Pengecekan sesi Supabase dipindahkan ke bootApp() di bagian akhir file


// =========================================================
// v12 — AVATAR INTERACTIONS, SOUNDSCAPE & SPIN WHEEL ENGINE
// =========================================================

// 1. Profile & Korean Avatar Event Listeners
const greetingAvatarBtn = document.getElementById("greeting-avatar-btn");
if (greetingAvatarBtn) greetingAvatarBtn.addEventListener("click", openProfileModal);

document.querySelectorAll("#korean-avatar-picker .korean-avatar-opt").forEach((btn) => {
  btn.addEventListener("click", () => {
    setSelectedAvatar(btn.dataset.avatar);
    const nameInput = document.getElementById("profile-name");
    if (nameInput && (!nameInput.value.trim() || nameInput.value.trim().toLowerCase() === "keluarga")) {
      nameInput.value = btn.dataset.suggestedName || nameInput.value;
      updateProfilePreviewUI();
    }
  });
});

const profileNameInput = document.getElementById("profile-name");
if (profileNameInput) {
  profileNameInput.addEventListener("input", updateProfilePreviewUI);
}

const profileAvatarFileInput = document.getElementById("profile-avatar-file");
if (profileAvatarFileInput) {
  profileAvatarFileInput.addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const hint = document.getElementById("profile-upload-hint");
    try {
      if (hint) hint.textContent = "Memproses foto...";
      const dataUrl = await compressAvatarImageFile(file);
      setSelectedAvatar(dataUrl);
      if (hint) hint.textContent = "Foto siap dipakai! Klik Simpan Profil ✨";
    } catch (err) {
      if (hint) hint.textContent = err?.message || "Gagal memuat foto.";
      showToast("Foto gagal diproses, coba gambar lain ya.");
    }
  });
}

// 2. Suasana & Audio Latar (Web Audio API — 100% Sintesis Ringan)
const SOUNDSCAPE_STORAGE_KEY = "sabtikafamily_soundscape_v12";
const SOUND_LABELS = {
  rain: "Hujan Rintik",
  waves: "Ombak Bosphorus",
  wind: "Angin Gugur",
  fire: "Api Unggun Hangat",
  forest: "Malam Hutan & Jangkrik"
};
const THEME_TO_SOUND = {
  "istanbul-dingin": "rain",
  "istanbul-panas": "waves",
  "istanbul-gugur": "wind",
  "istanbul-semi": "wind",
  "hagia-sophia": "fire",
  "langit-scarlet": "waves",
  "peta-ekspedisi": "forest"
};

let soundCfg = (() => {
  try {
    const raw = localStorage.getItem(SOUNDSCAPE_STORAGE_KEY);
    if (raw) {
      const p = JSON.parse(raw);
      return {
        sound: SOUND_LABELS[p.sound] ? p.sound : "rain",
        volume: Number.isFinite(Number(p.volume)) ? Math.min(100, Math.max(5, Number(p.volume))) : 45,
        syncTheme: Boolean(p.syncTheme)
      };
    }
  } catch {
    // ignore
  }
  return { sound: "rain", volume: 45, syncTheme: false };
})();

let audioCtx = null;
let masterGain = null;
let activeNodes = [];
let fireCrackleInterval = null;
let isSoundPlaying = false;
let soundTimerMinutes = 0;
let soundTimerEndAt = 0;
let soundTimerTick = null;

function saveSoundCfg() {
  try {
    localStorage.setItem(SOUNDSCAPE_STORAGE_KEY, JSON.stringify(soundCfg));
  } catch {
    // ignore
  }
}

function createNoiseBuffer(ctx, type = "pink", seconds = 4) {
  const length = Math.floor(ctx.sampleRate * seconds);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const out = buffer.getChannelData(0);
  if (type === "white") {
    for (let i = 0; i < length; i++) out[i] = Math.random() * 2 - 1;
    return buffer;
  }
  if (type === "brown") {
    let last = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      out[i] = (last + 0.02 * white) / 1.02;
      last = out[i];
      out[i] *= 3.2;
    }
    return buffer;
  }
  // Pink noise (Paul Kellet approximation)
  let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1;
    b0 = 0.99886 * b0 + white * 0.0555179;
    b1 = 0.99332 * b1 + white * 0.0750759;
    b2 = 0.96900 * b2 + white * 0.1538520;
    b3 = 0.86650 * b3 + white * 0.3104856;
    b4 = 0.55000 * b4 + white * 0.5329522;
    b5 = -0.7616 * b5 - white * 0.0168980;
    out[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.055;
    b6 = white * 0.115926;
  }
  return buffer;
}

function cleanupSoundNodes() {
  if (fireCrackleInterval) {
    clearInterval(fireCrackleInterval);
    fireCrackleInterval = null;
  }
  activeNodes.forEach((n) => {
    try {
      if (typeof n.stop === "function") n.stop();
    } catch {
      // ignore
    }
    try {
      n.disconnect();
    } catch {
      // ignore
    }
  });
  activeNodes = [];
}

function startAmbientSound(soundKey) {
  const AudioContextCls = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextCls) {
    showToast("Browser ini belum mendukung Web Audio API.");
    return false;
  }
  if (!audioCtx) {
    audioCtx = new AudioContextCls();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume();
  }

  cleanupSoundNodes();

  masterGain = audioCtx.createGain();
  const targetVol = (soundCfg.volume / 100) * 0.42;
  masterGain.gain.setValueAtTime(0.0001, audioCtx.currentTime);
  masterGain.gain.exponentialRampToValueAtTime(Math.max(0.001, targetVol), audioCtx.currentTime + 0.65);
  masterGain.connect(audioCtx.destination);
  activeNodes.push(masterGain);

  if (soundKey === "rain") {
    // Soft steady rain (pink noise + gentle drizzle bandpass)
    const src1 = audioCtx.createBufferSource();
    src1.buffer = createNoiseBuffer(audioCtx, "pink", 4);
    src1.loop = true;

    const lp = audioCtx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 1350;

    const hp = audioCtx.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = 260;

    const rainGain = audioCtx.createGain();
    rainGain.gain.value = 0.85;

    src1.connect(lp);
    lp.connect(hp);
    hp.connect(rainGain);
    rainGain.connect(masterGain);
    src1.start();

    // Subtle rain intensity shimmer
    const lfo = audioCtx.createOscillator();
    lfo.frequency.value = 0.17;
    const lfoGain = audioCtx.createGain();
    lfoGain.gain.value = 180;
    lfo.connect(lfoGain);
    lfoGain.connect(lp.frequency);
    lfo.start();

    activeNodes.push(src1, lp, hp, rainGain, lfo, lfoGain);
  } else if (soundKey === "waves") {
    // Rhythmic Bosphorus ocean waves
    const src = audioCtx.createBufferSource();
    src.buffer = createNoiseBuffer(audioCtx, "brown", 5);
    src.loop = true;

    const lp = audioCtx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 380;
    lp.Q.value = 0.9;

    const swellGain = audioCtx.createGain();
    swellGain.gain.value = 0.65;

    const lfoFreq = audioCtx.createOscillator();
    lfoFreq.frequency.value = 0.12;
    const lfoFreqGain = audioCtx.createGain();
    lfoFreqGain.gain.value = 240;
    lfoFreq.connect(lfoFreqGain);
    lfoFreqGain.connect(lp.frequency);

    const lfoAmp = audioCtx.createOscillator();
    lfoAmp.frequency.value = 0.12;
    const lfoAmpGain = audioCtx.createGain();
    lfoAmpGain.gain.value = 0.28;
    lfoAmp.connect(lfoAmpGain);
    lfoAmpGain.connect(swellGain.gain);

    src.connect(lp);
    lp.connect(swellGain);
    swellGain.connect(masterGain);

    src.start();
    lfoFreq.start();
    lfoAmp.start();
    activeNodes.push(src, lp, swellGain, lfoFreq, lfoFreqGain, lfoAmp, lfoAmpGain);
  } else if (soundKey === "wind") {
    // Warm autumn breeze sweeping through leaves
    const src = audioCtx.createBufferSource();
    src.buffer = createNoiseBuffer(audioCtx, "pink", 5);
    src.loop = true;

    const bp = audioCtx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = 460;
    bp.Q.value = 2.6;

    const lfo = audioCtx.createOscillator();
    lfo.frequency.value = 0.09;
    const lfoGain = audioCtx.createGain();
    lfoGain.gain.value = 220;
    lfo.connect(lfoGain);
    lfoGain.connect(bp.frequency);

    const breezeGain = audioCtx.createGain();
    breezeGain.gain.value = 0.95;

    src.connect(bp);
    bp.connect(breezeGain);
    breezeGain.connect(masterGain);

    src.start();
    lfo.start();
    activeNodes.push(src, bp, lfo, lfoGain, breezeGain);
  } else if (soundKey === "forest") {
    // Calm pine night breeze + gentle organic cricket chirps (100% Web Audio synthesis)
    const src = audioCtx.createBufferSource();
    src.buffer = createNoiseBuffer(audioCtx, "pink", 5);
    src.loop = true;

    const lp = audioCtx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 340;

    const breezeGain = audioCtx.createGain();
    breezeGain.gain.value = 0.52;

    src.connect(lp);
    lp.connect(breezeGain);
    breezeGain.connect(masterGain);
    src.start();
    activeNodes.push(src, lp, breezeGain);

    fireCrackleInterval = setInterval(() => {
      if (!audioCtx || !masterGain || !isSoundPlaying) return;
      if (Math.random() > 0.52) return;
      const now = audioCtx.currentTime;
      const baseFreq = 4150 + Math.random() * 480;
      const pulses = 2 + Math.floor(Math.random() * 3);
      for (let p = 0; p < pulses; p++) {
        const t0 = now + p * 0.068;
        const osc = audioCtx.createOscillator();
        osc.type = "sine";
        osc.frequency.setValueAtTime(baseFreq, t0);
        const g = audioCtx.createGain();
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.linearRampToValueAtTime(0.048, t0 + 0.012);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.052);
        osc.connect(g);
        g.connect(masterGain);
        osc.start(t0);
        osc.stop(t0 + 0.056);
      }
    }, 620);
  } else {
    // Warm fireplace rumble + gentle organic crackles
    const src = audioCtx.createBufferSource();
    src.buffer = createNoiseBuffer(audioCtx, "brown", 4);
    src.loop = true;

    const lp = audioCtx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 220;

    const rumbleGain = audioCtx.createGain();
    rumbleGain.gain.value = 0.95;

    src.connect(lp);
    lp.connect(rumbleGain);
    rumbleGain.connect(masterGain);
    src.start();
    activeNodes.push(src, lp, rumbleGain);

    fireCrackleInterval = setInterval(() => {
      if (!audioCtx || !masterGain || !isSoundPlaying) return;
      if (Math.random() > 0.58) return;
      const now = audioCtx.currentTime;
      const crackleSrc = audioCtx.createBufferSource();
      crackleSrc.buffer = createNoiseBuffer(audioCtx, "white", 0.035);
      const bp = audioCtx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.value = 1800 + Math.random() * 2400;
      bp.Q.value = 3.5;
      const g = audioCtx.createGain();
      const peak = 0.12 + Math.random() * 0.22;
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(peak, now + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.032);
      crackleSrc.connect(bp);
      bp.connect(g);
      g.connect(masterGain);
      crackleSrc.start(now);
      crackleSrc.stop(now + 0.035);
    }, 180);
  }

  isSoundPlaying = true;
  if (soundTimerMinutes > 0 && !soundTimerEndAt) {
    startSoundSleepTimer(soundTimerMinutes);
  }
  updateSoundUI();
  return true;
}

function stopSoundscape() {
  isSoundPlaying = false;
  clearSoundSleepTimer(false);
  if (masterGain && audioCtx) {
    try {
      const now = audioCtx.currentTime;
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setTargetAtTime(0.0001, now, 0.12);
    } catch {
      // ignore
    }
    setTimeout(cleanupSoundNodes, 320);
  } else {
    cleanupSoundNodes();
  }
  updateSoundUI();
}

function clearSoundSleepTimer(resetSelected = true) {
  if (soundTimerTick) {
    clearInterval(soundTimerTick);
    soundTimerTick = null;
  }
  soundTimerEndAt = 0;
  if (resetSelected) soundTimerMinutes = 0;
  const cdEl = document.getElementById("sound-timer-countdown");
  if (cdEl) {
    cdEl.hidden = true;
    cdEl.textContent = "";
  }
}

function startSoundSleepTimer(minutes) {
  clearSoundSleepTimer(false);
  soundTimerMinutes = minutes;
  if (!minutes || minutes <= 0) {
    updateSoundUI();
    return;
  }
  if (!isSoundPlaying) {
    updateSoundUI();
    return;
  }
  soundTimerEndAt = Date.now() + minutes * 60 * 1000;
  const tick = () => {
    const remMs = soundTimerEndAt - Date.now();
    const cdEl = document.getElementById("sound-timer-countdown");
    if (remMs <= 0) {
      stopSoundscape();
      showToast("⏲️ Timer selesai — audio latar dimatikan perlahan 🌙");
      return;
    }
    const totalSec = Math.ceil(remMs / 1000);
    const mm = String(Math.floor(totalSec / 60)).padStart(2, "0");
    const ss = String(totalSec % 60).padStart(2, "0");
    if (cdEl) {
      cdEl.hidden = false;
      cdEl.textContent = `⏳ Audio otomatis mati dalam ${mm}:${ss}`;
    }
  };
  tick();
  soundTimerTick = setInterval(tick, 1000);
}

function updateSoundUI() {
  document.querySelectorAll("#sound-presets-grid .sound-preset-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.sound === soundCfg.sound);
  });

  const playBtn = document.getElementById("sound-play-btn");
  const statusEl = document.getElementById("sound-status-text");
  const waveEl = document.getElementById("sound-wave-bars");
  const syncBtn = document.getElementById("sound-sync-theme-btn");
  const volInput = document.getElementById("sound-volume");
  const volVal = document.getElementById("sound-volume-val");

  if (playBtn) playBtn.textContent = isSoundPlaying ? "⏸ Jeda Suasana" : "▶ Putar Suasana";
  if (statusEl) {
    statusEl.textContent = isSoundPlaying
      ? `Sedang memutar: ${SOUND_LABELS[soundCfg.sound]}`
      : `Siap diputar: ${SOUND_LABELS[soundCfg.sound]}`;
  }
  if (waveEl) waveEl.classList.toggle("playing", isSoundPlaying);
  if (syncBtn) {
    syncBtn.classList.toggle("sound-sync-active", soundCfg.syncTheme);
    syncBtn.textContent = soundCfg.syncTheme ? "✨ Selaras Tema: Aktif" : "✨ Selaraskan Tema";
  }
  if (volInput) volInput.value = String(soundCfg.volume);
  if (volVal) volVal.textContent = `${soundCfg.volume}%`;

  document.querySelectorAll("#sound-timer-pills .pill-filter").forEach((btn) => {
    btn.classList.toggle("active", Number(btn.dataset.soundTimer) === soundTimerMinutes);
  });
}

function onThemeChangedForSoundscape(themeId) {
  if (!soundCfg || !soundCfg.syncTheme) return;
  const mapped = THEME_TO_SOUND[themeId] || "fire";
  if (mapped !== soundCfg.sound) {
    soundCfg.sound = mapped;
    saveSoundCfg();
    if (isSoundPlaying) startAmbientSound(mapped);
    else updateSoundUI();
  }
}

document.querySelectorAll("#sound-presets-grid .sound-preset-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    soundCfg.sound = btn.dataset.sound;
    soundCfg.syncTheme = false;
    saveSoundCfg();
    if (isSoundPlaying) startAmbientSound(soundCfg.sound);
    else updateSoundUI();
  });
});

const soundPlayBtn = document.getElementById("sound-play-btn");
if (soundPlayBtn) {
  soundPlayBtn.addEventListener("click", () => {
    if (isSoundPlaying) {
      stopSoundscape();
    } else {
      startAmbientSound(soundCfg.sound);
    }
  });
}

const soundSyncBtn = document.getElementById("sound-sync-theme-btn");
if (soundSyncBtn) {
  soundSyncBtn.addEventListener("click", () => {
    soundCfg.syncTheme = !soundCfg.syncTheme;
    if (soundCfg.syncTheme) {
      soundCfg.sound = THEME_TO_SOUND[currentThemeId] || "fire";
      if (isSoundPlaying) startAmbientSound(soundCfg.sound);
      showToast(`Audio diselaraskan dengan tema (${SOUND_LABELS[soundCfg.sound]}) ✨`);
    }
    saveSoundCfg();
    updateSoundUI();
  });
}

const soundVolInput = document.getElementById("sound-volume");
if (soundVolInput) {
  soundVolInput.addEventListener("input", (e) => {
    soundCfg.volume = Number(e.target.value);
    saveSoundCfg();
    const volVal = document.getElementById("sound-volume-val");
    if (volVal) volVal.textContent = `${soundCfg.volume}%`;
    if (masterGain && audioCtx && isSoundPlaying) {
      masterGain.gain.setTargetAtTime((soundCfg.volume / 100) * 0.42, audioCtx.currentTime, 0.08);
    }
  });
}

document.querySelectorAll("#sound-timer-pills .pill-filter").forEach((btn) => {
  btn.addEventListener("click", () => {
    const mins = Number(btn.dataset.soundTimer) || 0;
    soundTimerMinutes = mins;
    if (mins === 0) {
      clearSoundSleepTimer(true);
    } else if (isSoundPlaying) {
      startSoundSleepTimer(mins);
      showToast(`⏲️ Audio akan otomatis mati dalam ${mins} menit`);
    } else {
      showToast(`⏲️ Timer ${mins} menit siap saat audio diputar`);
    }
    updateSoundUI();
  });
});


// 3. Roda Keberuntungan Keluarga (Spin Wheel Canvas Engine)
const WHEEL_STORAGE_KEY = "sabtikafamily_wheel_v12";
const DEFAULT_WHEEL_PRESETS = {
  dinner: ["Nasi Goreng", "Bakso / Mie Ayam", "Ayam Bakar", "Sate Hangat", "Soto Keluarga", "Masak Bareng"],
  weekend: ["Jalan Pagi & Sarapan", "Nonton Film Bareng", "Kulineran Sore", "Piknik Taman", "Main Board Game", "Santai di Rumah"],
  movie: ["Ayah", "Mamah", "Valen", "Ibnuzaki", "Ayyubi"],
  challenge: ["Traktir Es Krim", "Cerita Momen Lucu", "Pilih Lagu Mobil", "Pijat Bahu 5 Menit", "Selfie Keluarga", "Bebas Cuci Piring"]
};
const WHEEL_COLORS = [
  "#e11d48", "#f59e0b", "#10b981", "#0ea5e9", "#8b5cf6", "#ec4899", "#14b8a6", "#f97316"
];

let wheelState = (() => {
  try {
    const raw = localStorage.getItem(WHEEL_STORAGE_KEY);
    if (raw) {
      const p = JSON.parse(raw);
      if (p && p.presets && p.activePreset) return p;
    }
  } catch {
    // ignore
  }
  return {
    activePreset: "dinner",
    presets: JSON.parse(JSON.stringify(DEFAULT_WHEEL_PRESETS))
  };
})();

let wheelAngle = 0;
let isWheelSpinning = false;

function saveWheelState() {
  try {
    localStorage.setItem(WHEEL_STORAGE_KEY, JSON.stringify(wheelState));
  } catch {
    // ignore
  }
}

function getActiveWheelItems() {
  const list = wheelState.presets[wheelState.activePreset];
  if (Array.isArray(list) && list.length >= 2) return list;
  return [...DEFAULT_WHEEL_PRESETS.dinner];
}

function drawSpinWheel() {
  const canvas = document.getElementById("spin-wheel-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const cssSize = 320;
  if (canvas.width !== cssSize * dpr) {
    canvas.width = cssSize * dpr;
    canvas.height = cssSize * dpr;
  }
  ctx.save();
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, cssSize, cssSize);

  const items = getActiveWheelItems();
  const cx = cssSize / 2;
  const cy = cssSize / 2;
  const r = cssSize / 2 - 8;
  const sliceAngle = (Math.PI * 2) / items.length;

  // Outer golden-glass rim
  ctx.beginPath();
  ctx.arc(cx, cy, r + 5, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(255, 255, 255, 0.22)";
  ctx.fill();

  items.forEach((label, idx) => {
    const start = wheelAngle + idx * sliceAngle;
    const end = start + sliceAngle;

    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, start, end);
    ctx.closePath();
    ctx.fillStyle = WHEEL_COLORS[idx % WHEEL_COLORS.length];
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = "rgba(255,255,255,0.55)";
    ctx.stroke();

    // Label text
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(start + sliceAngle / 2);
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#ffffff";
    ctx.font = items.length > 8 ? "700 11px system-ui, sans-serif" : "800 12.5px system-ui, sans-serif";
    ctx.shadowColor = "rgba(0,0,0,0.45)";
    ctx.shadowBlur = 4;
    const text = label.length > 16 ? label.slice(0, 15) + "…" : label;
    ctx.fillText(text, r - 14, 0);
    ctx.restore();
  });

  ctx.restore();
}

function renderWheelChips() {
  const wrap = document.getElementById("wheel-items-chips");
  if (!wrap) return;
  const items = getActiveWheelItems();

  document.querySelectorAll("#wheel-presets-bar .pill-filter").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.wheelPreset === wheelState.activePreset);
  });

  wrap.innerHTML = items
    .map(
      (item, idx) => `
      <span class="wheel-chip">
        <span class="wheel-chip-label" data-wheel-edit="${idx}" title="Ketuk untuk ubah teks">${escapeHtml(item)}</span>
        <button type="button" class="wheel-chip-del" data-wheel-del="${idx}" aria-label="Hapus pilihan">×</button>
      </span>
    `
    )
    .join("");

  wrap.querySelectorAll("[data-wheel-edit]").forEach((el) => {
    el.addEventListener("click", () => {
      if (isWheelSpinning) return;
      const idx = Number(el.dataset.wheelEdit);
      const current = items[idx];
      const next = window.prompt("Ubah teks pilihan roda:", current);
      if (next && next.trim()) {
        wheelState.presets[wheelState.activePreset][idx] = next.trim().slice(0, 40);
        saveWheelState();
        renderWheelChips();
        drawSpinWheel();
      }
    });
  });

  wrap.querySelectorAll("[data-wheel-del]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (isWheelSpinning) return;
      if (items.length <= 2) {
        showToast("Minimal sisakan 2 pilihan di roda ya 🎡");
        return;
      }
      const idx = Number(btn.dataset.wheelDel);
      wheelState.presets[wheelState.activePreset].splice(idx, 1);
      saveWheelState();
      renderWheelChips();
      drawSpinWheel();
    });
  });
}

function playWheelTickSound(isWin = false) {
  try {
    const AudioContextCls = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextCls) return;
    if (!audioCtx) audioCtx = new AudioContextCls();
    if (audioCtx.state === "suspended") audioCtx.resume();
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    osc.type = isWin ? "triangle" : "sine";
    osc.frequency.setValueAtTime(isWin ? 660 : 780, now);
    if (isWin) {
      osc.frequency.exponentialRampToValueAtTime(1046, now + 0.18);
    }
    g.gain.setValueAtTime(isWin ? 0.14 : 0.04, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + (isWin ? 0.35 : 0.035));
    osc.connect(g);
    g.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + (isWin ? 0.36 : 0.04));
  } catch {
    // ignore audio block
  }
}

function spinFamilyWheel() {
  if (isWheelSpinning) return;
  const items = getActiveWheelItems();
  if (items.length < 2) return;

  isWheelSpinning = true;
  const spinBtn = document.getElementById("spin-wheel-btn");
  const resultBox = document.getElementById("wheel-result-box");
  if (spinBtn) {
    spinBtn.disabled = true;
    spinBtn.textContent = "•••";
  }
  if (resultBox) resultBox.hidden = true;

  const startAngle = wheelAngle;
  const extraSpins = 5 + Math.random() * 3;
  const targetDelta = extraSpins * Math.PI * 2 + Math.random() * Math.PI * 2;
  const duration = 3800;
  const startTime = performance.now();
  const sliceAngle = (Math.PI * 2) / items.length;
  let lastSliceIdx = -1;

  const animate = (now) => {
    const elapsed = now - startTime;
    const t = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - t, 3.4);
    wheelAngle = startAngle + targetDelta * eased;
    drawSpinWheel();

    // Pointer sits at top (-PI/2 = 3*PI/2)
    const pointerRel = ((-Math.PI / 2 - wheelAngle) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
    const currentIdx = Math.floor(pointerRel / sliceAngle) % items.length;
    if (currentIdx !== lastSliceIdx && t < 0.98) {
      lastSliceIdx = currentIdx;
      playWheelTickSound(false);
    }

    if (t < 1) {
      requestAnimationFrame(animate);
    } else {
      isWheelSpinning = false;
      if (spinBtn) {
        spinBtn.disabled = false;
        spinBtn.textContent = "PUTAR";
      }
      const winner = items[currentIdx];
      playWheelTickSound(true);
      const resText = document.getElementById("wheel-result-text");
      if (resText) resText.textContent = `✨ ${winner} ✨`;
      if (resultBox) resultBox.hidden = false;
      showToast(`🎡 Terpilih: ${winner}!`);
    }
  };

  requestAnimationFrame(animate);
}

document.querySelectorAll("#wheel-presets-bar .pill-filter").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (isWheelSpinning) return;
    wheelState.activePreset = btn.dataset.wheelPreset;
    saveWheelState();
    const resultBox = document.getElementById("wheel-result-box");
    if (resultBox) resultBox.hidden = true;
    renderWheelChips();
    drawSpinWheel();
  });
});

const spinWheelBtn = document.getElementById("spin-wheel-btn");
if (spinWheelBtn) spinWheelBtn.addEventListener("click", spinFamilyWheel);

const wheelSpinAgainBtn = document.getElementById("wheel-spin-again-btn");
if (wheelSpinAgainBtn) wheelSpinAgainBtn.addEventListener("click", spinFamilyWheel);

const wheelCopyBtn = document.getElementById("wheel-copy-result-btn");
if (wheelCopyBtn) {
  wheelCopyBtn.addEventListener("click", async () => {
    const txt = (document.getElementById("wheel-result-text")?.textContent || "").replace(/✨/g, "").trim();
    if (!txt) return;
    try {
      await navigator.clipboard.writeText(`Hasil Roda SabtikaFamily: ${txt}`);
      showToast("Hasil roda disalin 📋");
    } catch {
      showToast(`Hasil: ${txt}`);
    }
  });
}

const wheelAddForm = document.getElementById("wheel-add-form");
if (wheelAddForm) {
  wheelAddForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (isWheelSpinning) return;
    const input = document.getElementById("wheel-new-item");
    const val = (input?.value || "").trim();
    if (!val) return;
    const list = wheelState.presets[wheelState.activePreset];
    if (list.length >= 12) {
      showToast("Maksimal 12 pilihan agar tulisan di roda tetap terbaca jelas 🎡");
      return;
    }
    list.push(val.slice(0, 40));
    input.value = "";
    saveWheelState();
    renderWheelChips();
    drawSpinWheel();
  });
}

const wheelResetBtn = document.getElementById("wheel-reset-btn");
if (wheelResetBtn) {
  wheelResetBtn.addEventListener("click", () => {
    if (isWheelSpinning) return;
    wheelState.presets[wheelState.activePreset] = [...DEFAULT_WHEEL_PRESETS[wheelState.activePreset]];
    saveWheelState();
    renderWheelChips();
    drawSpinWheel();
    showToast("Pilihan preset dikembalikan seperti semula ↺");
  });
}




// =========================================================
// v13 — TIRAI KAIN ELEGAN BERTEMA TURKI (LOGIN REVEAL)
// =========================================================
let curtainTimers = [];
let curtainActive = false;

function clearCurtainTimers() {
  curtainTimers.forEach((id) => clearTimeout(id));
  curtainTimers = [];
}

function getCurtainTimeGreeting() {
  const hour = new Date().getHours();
  if (hour >= 4 && hour < 11) return { text: "Selamat Pagi", emoji: "☀️" };
  if (hour >= 11 && hour < 15) return { text: "Selamat Siang", emoji: "🌤️" };
  if (hour >= 15 && hour < 19) return { text: "Selamat Sore", emoji: "🌇" };
  return { text: "Selamat Malam", emoji: "🌙" };
}

function resolveCurtainPreviewIdentity(user, demo) {
  if (demo) {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        const name = parsed?.profile?.display_name || "Ayah";
        const avatar = resolveEffectiveAvatar(parsed?.profile?.avatar || "preset:ayah", name);
        return { displayName: name, avatar, themeId: currentThemeId };
      }
    } catch {
      // ignore
    }
    return { displayName: "Ayah", avatar: "preset:ayah", themeId: currentThemeId };
  }

  const rawName = (user?.email || "Keluarga").split("@")[0];
  const fallbackName = rawName.charAt(0).toUpperCase() + rawName.slice(1);
  const cachedProf = loadLocalProfileCache(user?.id);
  const rawDisplayName = user?.user_metadata?.display_name || cachedProf?.display_name || fallbackName;
  const displayName = formatCleanDisplayName(rawDisplayName, user?.email);
  const rawAvatar = resolveEffectiveAvatar(
    user?.user_metadata?.avatar || cachedProf?.avatar,
    rawDisplayName,
    user?.email
  );
  const isExplorer = isIbnuzakiIdentity(rawDisplayName, user?.email, rawAvatar);
  const avatar = isExplorer ? "preset:ibnuzaki" : rawAvatar;
  const metaTheme =
    user?.user_metadata?.theme_id_v10 && TURKISH_THEMES.some((t) => t.id === user.user_metadata.theme_id_v10)
      ? user.user_metadata.theme_id_v10
      : "";
  const themeId = isExplorer ? "peta-ekspedisi" : (metaTheme || currentThemeId);

  return { displayName, avatar, themeId, isExplorer: isExplorer || themeId === "peta-ekspedisi" };
}

function playLoginCurtainReveal(user, demo, onSwitchReady) {
  const overlay = document.getElementById("login-curtain-overlay");
  if (!overlay) {
    onSwitchReady();
    return;
  }

  clearCurtainTimers();
  curtainActive = true;

  const { displayName, avatar, themeId, isExplorer } = resolveCurtainPreviewIdentity(user, demo);
  const greet = getCurtainTimeGreeting();
  const useExplorerCurtain = Boolean(isExplorer || themeId === "peta-ekspedisi" || isExplorerModeActive());

  overlay.dataset.curtainTheme = useExplorerCurtain ? "peta-ekspedisi" : (themeId || DEFAULT_THEME_ID);
  const eyebrowEl = document.getElementById("curtain-eyebrow-text");
  const avatarSlot = document.getElementById("curtain-avatar-slot");
  const greetText = document.getElementById("curtain-greeting-text");
  const rankEl = document.getElementById("curtain-rank-badge");
  const subText = document.getElementById("curtain-sub-text");

  if (eyebrowEl) {
    eyebrowEl.textContent = useExplorerCurtain ? "🧭 EKSPEDISI SABTIKA 🧭" : "✦ SABTIKAFAMILY ✦";
  }
  if (avatarSlot) {
    avatarSlot.innerHTML = renderAvatarHtml(avatar, displayName, "avatar-img avatar-img-curtain");
  }
  if (greetText) {
    greetText.textContent = useExplorerCurtain
      ? `Siap berpetualang hari ini, Penjelajah ${displayName}? 🧭`
      : `${greet.text}, ${displayName}! ${greet.emoji}`;
  }
  if (rankEl) {
    if (useExplorerCurtain) {
      const r = computeExplorerRank();
      rankEl.textContent = `${r.icon} ${r.title}`;
      rankEl.hidden = false;
    } else {
      rankEl.hidden = true;
    }
  }
  if (subText) {
    subText.textContent = useExplorerCurtain
      ? "Membuka Peta Ekspedisi keluarga..."
      : demo
        ? "Membuka mode pratinjau SabtikaFamily..."
        : "Selamat datang di ruang hangat keluarga ✨";
  }

  // Reset state cleanly before showing
  overlay.classList.remove("is-visible", "is-greeting", "is-opening");
  overlay.hidden = false;
  overlay.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";

  let hasSwitched = false;
  let hasOpened = false;

  const finishCurtain = () => {
    curtainActive = false;
    overlay.hidden = true;
    overlay.setAttribute("aria-hidden", "true");
    overlay.classList.remove("is-visible", "is-greeting", "is-opening");
    appView.classList.remove("curtain-revealing");
    document.body.style.overflow = "";
    overlay.onclick = null;
  };

  const safeSwitch = () => {
    if (hasSwitched) return;
    hasSwitched = true;
    try {
      onSwitchReady();
    } catch (err) {
      console.error("Gagal menyiapkan tampilan aplikasi:", err);
      authView.hidden = true;
      appView.hidden = false;
    }
  };

  const triggerOpening = () => {
    if (hasOpened) return;
    hasOpened = true;
    safeSwitch();
    appView.classList.remove("curtain-revealing");
    void appView.offsetWidth;
    appView.classList.add("curtain-revealing");
    overlay.classList.add("is-opening");

    curtainTimers.push(setTimeout(finishCurtain, 1180));
  };

  // Allow user to tap curtain if in a hurry
  overlay.onclick = () => {
    if (!curtainActive) return;
    clearCurtainTimers();
    triggerOpening();
  };

  // Frame 1: fade closed Turkish curtain in smoothly
  requestAnimationFrame(() => {
    overlay.classList.add("is-visible");
  });

  // 260ms: swap authView -> appView behind the closed curtain & bloom personal medallion
  curtainTimers.push(
    setTimeout(() => {
      safeSwitch();
      overlay.classList.add("is-greeting");
    }, 260)
  );

  // 920ms: part the Turkish curtains wide to reveal the family dashboard
  curtainTimers.push(setTimeout(triggerOpening, 920));
}

function resetLoginCurtain() {
  clearCurtainTimers();
  curtainActive = false;
  const overlay = document.getElementById("login-curtain-overlay");
  if (overlay) {
    overlay.hidden = true;
    overlay.setAttribute("aria-hidden", "true");
    overlay.classList.remove("is-visible", "is-greeting", "is-opening");
    overlay.onclick = null;
  }
  appView.classList.remove("curtain-revealing");
  document.body.style.overflow = "";
}

// =========================================================
// BOOTSTRAP AMAN (JALAN SETELAH SEMUA MODUL SIAP)
// =========================================================
function updateTurkishTerraceStage() {
  const stage = document.getElementById("turkish-terrace-stage");
  if (!stage) return;

  const hour = new Date().getHours();
  let tod = "malam";
  let badgeLabel = "🌙 Malam Bosphorus";
  if (hour >= 4 && hour < 11) {
    tod = "pagi";
    badgeLabel = "🌅 Pagi Cappadocia";
  } else if (hour >= 11 && hour < 15) {
    tod = "siang";
    badgeLabel = "☀️ Siang Bosphorus";
  } else if (hour >= 15 && hour < 19) {
    tod = "sore";
    badgeLabel = "🌇 Senja Istanbul";
  }
  stage.dataset.timeOfDay = tod;

  const badgeEl = document.getElementById("terrace-time-badge");
  if (badgeEl) {
    if (isExplorerModeActive()) {
      const expBadge =
        tod === "pagi" ? "🌄 Pagi Lembah Pinus" :
        tod === "siang" ? "⛰️ Siang Jalur Ekspedisi" :
        tod === "sore" ? "🌇 Senja Puncak Gunung" : "🌌 Malam Kemah Pinus";
      badgeEl.textContent = expBadge;
    } else {
      badgeEl.textContent = badgeLabel;
    }
  }

  // Highlight active family member avatar on terrace
  const activeKey = guessKoreanAvatarByText(myProfile.display_name) || guessKoreanAvatarByText(currentUser?.email) || "";
  const cleanKey = activeKey.replace("preset:", "");
  document.querySelectorAll("#terrace-family-cast .terrace-member-item").forEach((btn) => {
    btn.classList.toggle("is-active-member", btn.dataset.memberKey === cleanKey);
  });

  // Update contextual family speech bubble
  const bubbleEl = document.getElementById("terrace-speech-bubble");
  if (bubbleEl) {
    const latestTx = state.transactions?.[0];
    const latestMem = state.memories?.[0];
    if (latestTx) {
      const who = getMemberName(latestTx.created_by);
      const kind = latestTx.type === "income" ? "pemasukan" : latestTx.type === "saving" ? "setoran tabungan" : "pengeluaran";
      bubbleEl.textContent = `💬 Kabar Teras: ${who} baru mencatat ${kind} "${latestTx.description || latestTx.category}" (${formatRp(latestTx.amount)}) ✨`;
    } else if (latestMem) {
      const who = getMemberName(latestMem.created_by);
      bubbleEl.textContent = `📸 Kenangan terbaru dari ${who}: "${latestMem.title}" — buka tab Kenangan untuk membalik kartunya!`;
    } else {
      bubbleEl.textContent = `✨ Halo ${myProfile.display_name || "Keluarga"}! Kelima anggota keluarga berkumpul di Teras SabtikaFamily.`;
    }
  }
}

function ensureAllKoreanAvatarImagesLoaded() {
  document.querySelectorAll("img").forEach((img) => {
    const rawAttr = img.getAttribute("src") || "";
    const cleanRel = rawAttr.replace(/^\.\//, "").split("?")[0];
    const fallbackUri = AVATAR_FILE_TO_FALLBACK[cleanRel];
    if (!fallbackUri) return;
    if (img.complete && img.naturalWidth === 0 && img.dataset.avatarFallbackApplied !== "1") {
      img.dataset.avatarFallbackApplied = "1";
      img.src = fallbackUri;
    }
  });
}

function initV19Interactive3D() {
  ensureAllKoreanAvatarImagesLoaded();
  // 1. Terrace family avatar buttons -> open profile or switch filter
  document.querySelectorAll("#terrace-family-cast .terrace-member-item").forEach((btn) => {
    btn.addEventListener("click", openProfileModal);
  });

  // 1b. Explorer Mode & Expedition Terms toggles inside Settings Modal
  const expModeCb = document.getElementById("explorer-mode-toggle");
  const expTermsCb = document.getElementById("explorer-terms-toggle");
  if (expModeCb) {
    expModeCb.addEventListener("change", () => {
      explorerPrefs.enabled = expModeCb.checked;
      explorerPrefs.themeOverride = false;
      saveExplorerPrefs(explorerPrefs);
      if (explorerPrefs.enabled && stickerCfg.mode !== "off") {
        stickerCfg.mode = "auto";
        saveStickerCfg();
      }
      if (explorerPrefs.enabled && currentThemeId !== "peta-ekspedisi") {
        selectAndSyncTheme("peta-ekspedisi");
      } else if (!explorerPrefs.enabled && currentThemeId === "peta-ekspedisi") {
        selectAndSyncTheme(DEFAULT_THEME_ID);
      }
      syncExplorerModeUI();
      updateProfileUI();
      if (currentUser || isDemo) renderAll();
      showToast(explorerPrefs.enabled ? "🧭 Mode Petualang diaktifkan!" : "Mode Petualang dimatikan.");
    });
  }
  if (expTermsCb) {
    expTermsCb.addEventListener("change", () => {
      explorerPrefs.expeditionTerms = expTermsCb.checked;
      saveExplorerPrefs(explorerPrefs);
      syncExplorerModeUI();
      if (currentUser || isDemo) renderFinance();
    });
  }
  const expVinesCb = document.getElementById("explorer-vines-toggle");
  if (expVinesCb) {
    expVinesCb.addEventListener("change", () => {
      explorerPrefs.vines = expVinesCb.checked;
      saveExplorerPrefs(explorerPrefs);
      syncExplorerModeUI();
      showToast(explorerPrefs.vines ? "🌿 Sulur pohon merambat diaktifkan!" : "Sulur pohon merambat disembunyikan.");
    });
  }

  // 2. Wishlist 3D deck vs grid toggle
  const wishToggleBtn = document.getElementById("toggle-wish-view-btn");
  if (wishToggleBtn) {
    wishToggleBtn.addEventListener("click", () => {
      wishViewMode = wishViewMode === "deck" ? "grid" : "deck";
      renderGoalsAndWishlist();
    });
  }

  // 3. Ottoman Arch 3D Parallax Tilt (pointer + subtle mobile tilt)
  const archCard = document.getElementById("ottoman-arch-card");
  if (archCard) {
    archCard.addEventListener("pointermove", (e) => {
      if (e.pointerType === "touch") return;
      const rect = archCard.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
      const ny = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
      archCard.style.transform = `perspective(900px) rotateX(${(-ny * 5).toFixed(2)}deg) rotateY(${(nx * 6).toFixed(2)}deg)`;
    });
    archCard.addEventListener("pointerleave", () => {
      archCard.style.transform = "";
    });
  }
}

function bootApp() {
  try {
    initV19Interactive3D();
    updateTurkishTerraceStage();
  } catch (err) {
    console.error("Boot v19 3D error:", err);
  }
  try {
    applyThemeById(currentThemeId, false);
  } catch (err) {
    console.error("Boot theme error:", err);
  }
  try {
    renderAmbientStickers();
  } catch (err) {
    console.error("Boot stickers error:", err);
  }
  try {
    updateSoundUI();
  } catch (err) {
    console.error("Boot sound UI error:", err);
  }
  try {
    renderWheelChips();
    drawSpinWheel();
  } catch (err) {
    console.error("Boot spin wheel error:", err);
  }

  if (hasSupabase && supabase) {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session?.user) {
        enterApp(data.session.user, false, false);
      }
    }).catch(() => {});
  }
}

bootApp();
