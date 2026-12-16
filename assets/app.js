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
  hagia: { glyph: "🕌", label: "Lentera Emas" }
};

const THEME_TO_STICKER = {
  "istanbul-gugur": "gugur",
  "istanbul-panas": "panas",
  "istanbul-dingin": "dingin",
  "istanbul-semi": "semi",
  "hagia-sophia": "hagia"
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

  if (stickerCfg.mode === "off") {
    root.dataset.ornamentPrimary = "off";
    root.dataset.ornamentSecondary = "off";
    if (layer) layer.innerHTML = "";
    return;
  }

  let activeKinds = [];
  if (stickerCfg.mode === "auto") {
    const mapped = THEME_TO_STICKER[currentThemeId] || "hagia";
    activeKinds = [mapped];
  } else {
    activeKinds = stickerCfg.selected.length ? stickerCfg.selected : [THEME_TO_STICKER[currentThemeId] || "hagia"];
  }

  // Sync 3D corner ornaments on every .card box across the app
  root.dataset.ornamentPrimary = activeKinds[0];
  root.dataset.ornamentSecondary = activeKinds[1] || activeKinds[0];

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
  if (allowBlob && /^blob:https?:\/\/[^\s"'<>]+$/i.test(s)) {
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
    .replace(/[ --]/g, "")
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
  "preset:ayah": { src: "assets/avatars/ayah.jpg", label: "Ayah", keywords: ["ayah", "bapak", "papa", "abi"] },
  "preset:mamah": { src: "assets/avatars/mamah.jpg", label: "Mamah", keywords: ["mamah", "mama", "bunda", "ibu", "umi"] },
  "preset:valen": { src: "assets/avatars/valen.jpg", label: "Valen", keywords: ["valen", "valras"] },
  "preset:ibnuzaki": { src: "assets/avatars/ibnuzaki.jpg", label: "Ibnuzaki", keywords: ["ibnuzaki", "ibnu", "zaki"] },
  "preset:ayyubi": { src: "assets/avatars/ayyubi.jpg", label: "Ayyubi", keywords: ["ayyubi", "ayub"] }
};

function isImageAvatar(avatarVal) {
  if (!avatarVal || typeof avatarVal !== "string") return false;
  return Boolean(KOREAN_AVATARS[avatarVal]) || avatarVal.startsWith("data:image/") || /^https?:\/\//i.test(avatarVal) || avatarVal.startsWith("assets/avatars/");
}

function resolveAvatarSrc(avatarVal) {
  if (!avatarVal || typeof avatarVal !== "string") return "";
  if (KOREAN_AVATARS[avatarVal]) return KOREAN_AVATARS[avatarVal].src;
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
  if (p && p.display_name) return p.display_name;
  if (currentUser && userId === currentUser.id) return myProfile.display_name || "Saya";
  return "Anggota";
}

function getAuthorBadge(userId) {
  if (!userId) return "";
  const p = profilesMap[userId];
  if (p && p.display_name) {
    const av = resolveEffectiveAvatar(p.avatar, p.display_name);
    return `<span class="author-tag">${renderAvatarHtml(av, p.display_name, "avatar-img avatar-img-tag")} <span>${escapeHtml(p.display_name)}</span></span>`;
  }
  if (currentUser && userId === currentUser.id) {
    const av = resolveEffectiveAvatar(myProfile.avatar, myProfile.display_name, currentUser?.email);
    return `<span class="author-tag">${renderAvatarHtml(av, myProfile.display_name, "avatar-img avatar-img-tag")} <span>${escapeHtml(myProfile.display_name)}</span></span>`;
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
  const displayName = myProfile.display_name || "Keluarga";
  const effAvatar = resolveEffectiveAvatar(myProfile.avatar, displayName, currentUser?.email);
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

  document.getElementById("greeting-title").textContent = `${sapaan}, ${myProfile.display_name}! ${emoji}`;
  document.getElementById("greeting-date").textContent = new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(new Date());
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

  const memories = await Promise.all(
    (memRes.data || []).map(async (m) => {
      if (!m.photo_path) return { ...m, photo_url: "" };
      const { data } = await supabase.storage.from("family-memories").createSignedUrl(m.photo_path, 3600);
      return { ...m, photo_url: data?.signedUrl || "" };
    })
  );

  state.transactions = txRes.data || [];
  state.goals = goalRes.data || [];
  state.wishlist = wishRes.data || [];
  state.memories = memories;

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
  if (balance < 0) {
    badge.textContent = "Perlu Rem";
    badge.className = "pill pill-coral";
  } else {
    badge.textContent = "Kas Sehat ✨";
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

function buildCappadociaBalloonSvg(idx) {
  const palettes = [
    { top: "#f43f5e", mid: "#fbbf24", stripe: "#2dd4bf" },
    { top: "#8b5cf6", mid: "#f97316", stripe: "#fde047" },
    { top: "#0ea5e9", mid: "#10b981", stripe: "#fb7185" },
    { top: "#ec4899", mid: "#f59e0b", stripe: "#38bdf8" }
  ];
  const p = palettes[idx % palettes.length];
  return `
    <svg viewBox="0 0 64 78" aria-hidden="true">
      <path d="M32 6 C17 6, 10 18, 12 31 C14 42, 23 49, 26 54 L38 54 C41 49, 50 42, 52 31 C54 18, 47 6, 32 6 Z"
            fill="${p.top}" stroke="#fef08a" stroke-width="1.4"/>
      <path d="M32 6 C23 6, 19 18, 20 31 C21 42, 27 49, 29 54 L35 54 C37 49, 43 42, 44 31 C45 18, 41 6, 32 6 Z"
            fill="${p.mid}"/>
      <path d="M12 27 Q32 33 52 27 L50 34 Q32 40 14 34 Z" fill="${p.stripe}" opacity="0.92"/>
      <line x1="27" y1="54" x2="28" y2="62" stroke="#fde68a" stroke-width="1.4"/>
      <line x1="37" y1="54" x2="36" y2="62" stroke="#fde68a" stroke-width="1.4"/>
      <rect x="26" y="62" width="12" height="9" rx="2.5" fill="#92400e" stroke="#fde68a" stroke-width="1.2"/>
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

            <div class="cappadocia-sky-stage" aria-label="Balon udara tabungan ${pct}%">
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
            </div>

            <div class="muted xs">
              Terkumpul <strong class="text-mint">${formatRp(cur)}</strong> dari <strong>${formatRp(g.target_amount)}</strong>
              ${g.target_date ? ` • Target ${escapeHtml(formatDateId(g.target_date))}` : ""}
            </div>

            <form class="inline-form" data-topup-goal="${g.id}">
              <input type="number" min="1" step="any" required placeholder="Nominal setor (Rp)" />
              <button type="submit" class="btn btn-mint btn-sm">+ Setor</button>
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

  el.innerHTML = state.memories
    .map((m) => {
      const safeMediaUrl = sanitizeSafeUrl(m.photo_url, true);
      const isVid = safeMediaUrl && isVideoMemory(m);
      let mediaHtml = `<div class="memory-placeholder" style="border-radius:12px;height:185px;">🏡✨</div>`;
      let zoomBtnHtml = "";
      if (safeMediaUrl) {
        if (isVid) {
          mediaHtml = `<video class="memory-video" style="border-radius:12px;height:205px;" controls playsinline preload="metadata" src="${escapeHtml(safeMediaUrl)}"></video>`;
        } else {
          mediaHtml = `<img class="memory-photo" data-zoom-src="${escapeHtml(safeMediaUrl)}" data-zoom-cap="${escapeHtml(m.title)}" src="${escapeHtml(safeMediaUrl)}" alt="${escapeHtml(m.title)}" />`;
          zoomBtnHtml = `<button type="button" class="polaroid-zoom-pill" data-zoom-src="${escapeHtml(safeMediaUrl)}" data-zoom-cap="${escapeHtml(m.title)}">🔍 Perbesar</button>`;
        }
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
    const { data: signed } = await supabase.storage.from("family-memories").createSignedUrl(photoPath, 3600);
    newSignedUrl = signed?.signedUrl || "";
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
  applyThemeById(themeId, true);
  renderSettingsModalUI();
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
      if (user.user_metadata?.theme_id_v10 && TURKISH_THEMES.some((t) => t.id === user.user_metadata.theme_id_v10)) {
        applyThemeById(user.user_metadata.theme_id_v10, true);
      }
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
    navigator.serviceWorker.register("./sw.js").catch(() => {});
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
  fire: "Api Unggun Hangat"
};
const THEME_TO_SOUND = {
  "istanbul-dingin": "rain",
  "istanbul-panas": "waves",
  "istanbul-gugur": "wind",
  "istanbul-semi": "wind",
  "hagia-sophia": "fire"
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
  const displayName = user?.user_metadata?.display_name || cachedProf?.display_name || fallbackName;
  const avatar = resolveEffectiveAvatar(
    user?.user_metadata?.avatar || cachedProf?.avatar,
    displayName,
    user?.email
  );
  const themeId =
    user?.user_metadata?.theme_id_v10 && TURKISH_THEMES.some((t) => t.id === user.user_metadata.theme_id_v10)
      ? user.user_metadata.theme_id_v10
      : currentThemeId;

  return { displayName, avatar, themeId };
}

function playLoginCurtainReveal(user, demo, onSwitchReady) {
  const overlay = document.getElementById("login-curtain-overlay");
  if (!overlay) {
    onSwitchReady();
    return;
  }

  clearCurtainTimers();
  curtainActive = true;

  const { displayName, avatar, themeId } = resolveCurtainPreviewIdentity(user, demo);
  const greet = getCurtainTimeGreeting();

  overlay.dataset.curtainTheme = themeId || DEFAULT_THEME_ID;
  const avatarSlot = document.getElementById("curtain-avatar-slot");
  const greetText = document.getElementById("curtain-greeting-text");
  const subText = document.getElementById("curtain-sub-text");

  if (avatarSlot) {
    avatarSlot.innerHTML = renderAvatarHtml(avatar, displayName, "avatar-img avatar-img-curtain");
  }
  if (greetText) {
    greetText.textContent = `${greet.text}, ${displayName}! ${greet.emoji}`;
  }
  if (subText) {
    subText.textContent = demo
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
  if (badgeEl) badgeEl.textContent = badgeLabel;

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

function initV19Interactive3D() {
  // 1. Terrace family avatar buttons -> open profile or switch filter
  document.querySelectorAll("#terrace-family-cast .terrace-member-item").forEach((btn) => {
    btn.addEventListener("click", openProfileModal);
  });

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
