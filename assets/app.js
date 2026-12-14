import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const cfg = window.KELUARGA_CONFIG || {};
const rawUrl = String(cfg.SUPABASE_URL || "").trim();
const cleanUrl = rawUrl
  .replace(/\/(?:rest|auth|storage|realtime|graphql)\/v1\/?.*$/i, "")
  .replace(/\/+$/, "");
const anonKey = String(cfg.SUPABASE_ANON_KEY || "").trim();

const hasSupabase = Boolean(cleanUrl && anonKey);
const supabase = hasSupabase ? createClient(cleanUrl, anonKey) : null;

const STORAGE_KEY = "sabtikafamily_dark_ceria_v6_demo";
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

function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

function currentMonthKey() {
  return todayIso().slice(0, 7);
}

const DEFAULT_DEMO = {
  profile: { display_name: "Ayah", avatar: "👨🏻" },
  profilesMap: {
    "demo-ayah": { display_name: "Ayah", avatar: "👨🏻" },
    "demo-bunda": { display_name: "Bunda", avatar: "👩🏻" }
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
  ]
};

let isDemo = false;
let currentUser = null;
let myProfile = { display_name: "Keluarga", avatar: "😊" };
let profilesMap = {};
let selectedMonth = currentMonthKey();
let txSearchQuery = "";
let deferredInstallPrompt = null;

let state = { transactions: [], goals: [], wishlist: [], memories: [] };

const authView = document.getElementById("auth-view");
const appView = document.getElementById("app-view");
const userLabel = document.getElementById("user-label");
const userAvatar = document.getElementById("user-avatar");
const userPill = document.getElementById("user-pill");
const noticeEl = document.getElementById("app-notice");
const modalBackdrop = document.getElementById("modal-backdrop");
const profileBackdrop = document.getElementById("profile-backdrop");
const memErrorEl = document.getElementById("mem-error");
const lightboxEl = document.getElementById("lightbox");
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
  if (ym === "all") return "Semua Bulan";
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
    .replaceAll('"', "&quot;");
}

function isVideoMemory(mem) {
  if (mem.media_type === "video") return true;
  const path = String(mem.photo_path || "");
  return /\.(mp4|webm|mov|m4v|ogg|3gp)$/i.test(path);
}

function getAuthorBadge(userId) {
  if (!userId) return "";
  const p = profilesMap[userId];
  if (p && p.display_name) {
    return `<span class="author-tag">${escapeHtml(p.avatar || "👤")} ${escapeHtml(p.display_name)}</span>`;
  }
  if (currentUser && userId === currentUser.id) {
    return `<span class="author-tag">${escapeHtml(myProfile.avatar)} ${escapeHtml(myProfile.display_name)}</span>`;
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
  userLabel.textContent = myProfile.display_name || "Keluarga";
  userAvatar.textContent = myProfile.avatar || "😊";
  const mobileAvatarEl = document.getElementById("mobile-user-avatar");
  if (mobileAvatarEl) mobileAvatarEl.textContent = myProfile.avatar || "😊";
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
      memories: cloned.memories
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
    memories: parsed.memories || []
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

function populateCategories(txType) {
  const select = document.getElementById("tx-category");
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
  if (!isSaving) populateCategories(txType);
}

function resetModalForms() {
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
  modalBackdrop.hidden = true;
  document.body.style.overflow = "";
}

function openProfileModal() {
  document.getElementById("profile-name").value = myProfile.display_name || "";
  setSelectedAvatar(myProfile.avatar || "😊");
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

function setSelectedAvatar(emoji) {
  document.getElementById("profile-avatar").value = emoji;
  document.querySelectorAll("#avatar-picker .avatar-opt").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.avatar === emoji);
  });
}

function openLightbox(src, caption) {
  document.getElementById("lightbox-img").src = src;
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
        map[p.id] = { display_name: p.display_name, avatar: p.avatar || "😊" };
      });
      profilesMap = map;
      if (currentUser && map[currentUser.id]) {
        myProfile = { ...myProfile, ...map[currentUser.id] };
        updateProfileUI();
      }
    }
  } catch {
    // Tabel family_profiles opsional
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

  const memories = await Promise.all(
    (memRes.data || []).map(async (m) => {
      if (!m.photo_path) return { ...m, photo_url: "" };
      const { data } = await supabase.storage.from("family-memories").createSignedUrl(m.photo_path, 3600);
      return { ...m, photo_url: data?.signedUrl || "" };
    })
  );

  state = {
    transactions: txRes.data || [],
    goals: goalRes.data || [],
    wishlist: wishRes.data || [],
    memories
  };
  renderAll();
}

function renderMonthFilterOptions() {
  const select = document.getElementById("month-filter");
  const months = new Set([currentMonthKey()]);
  state.transactions.forEach((t) => {
    if (t.tx_date && t.tx_date.length >= 7) {
      months.add(t.tx_date.slice(0, 7));
    }
  });
  const sorted = Array.from(months).sort((a, b) => b.localeCompare(a));
  if (selectedMonth !== "all" && !sorted.includes(selectedMonth)) {
    selectedMonth = currentMonthKey();
  }

  select.innerHTML = [
    ...sorted.map((ym) => `<option value="${ym}">${escapeHtml(formatMonthLabel(ym))}</option>`),
    `<option value="all">📅 Semua Waktu</option>`
  ].join("");
  select.value = selectedMonth;
}

function renderAll() {
  renderMonthFilterOptions();
  renderFinance();
  renderGoalsAndWishlist();
  renderMemories();
}

function renderFinance() {
  const periodTx = selectedMonth === "all"
    ? state.transactions
    : state.transactions.filter((t) => (t.tx_date || "").startsWith(selectedMonth));

  const q = txSearchQuery.trim().toLowerCase();
  const visibleTx = q
    ? periodTx.filter((t) =>
        String(t.description || "").toLowerCase().includes(q) ||
        String(t.category || "").toLowerCase().includes(q)
      )
    : periodTx;

  const income = periodTx.filter((t) => t.type === "income").reduce((s, t) => s + Number(t.amount || 0), 0);
  const expense = periodTx.filter((t) => t.type === "expense").reduce((s, t) => s + Number(t.amount || 0), 0);
  const saving = periodTx.filter((t) => t.type === "saving").reduce((s, t) => s + Number(t.amount || 0), 0);
  const balance = income - expense - saving;

  const periodText = formatMonthLabel(selectedMonth);
  document.getElementById("sum-income").textContent = formatRp(income);
  document.getElementById("sum-expense").textContent = formatRp(expense);
  document.getElementById("sum-balance").textContent = formatRp(balance);
  document.getElementById("sum-saving-note").textContent = `Setor tabungan (${periodText}): ${formatRp(saving)}`;
  document.getElementById("period-income-note").textContent = `Periode ${periodText}`;
  document.getElementById("period-expense-note").textContent = `Periode ${periodText}`;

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

  renderExpenseDonut(periodTx, expense);
  renderFinanceGoalsPreview();

  const listEl = document.getElementById("tx-list");
  if (!visibleTx.length) {
    listEl.innerHTML = `<div class="empty-state">${
      q
        ? "Tidak ada transaksi yang cocok dengan pencarianmu."
        : `Belum ada transaksi di periode <strong>${escapeHtml(periodText)}</strong>. Klik <strong>+ Transaksi</strong> untuk mencatat! ✨`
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
            <button type="button" class="btn btn-ghost btn-xs" data-edit-tx="${tx.id}" title="Edit">✏️</button>
            <button type="button" class="btn btn-ghost btn-xs" data-del-tx="${tx.id}" title="Hapus">✕</button>
          </div>
        </div>
      `;
    })
    .join("");

  listEl.querySelectorAll("[data-edit-tx]").forEach((btn) => {
    btn.addEventListener("click", () => openEditTransaction(btn.dataset.editTx));
  });
  listEl.querySelectorAll("[data-del-tx]").forEach((btn) => {
    btn.addEventListener("click", () => deleteTransaction(btn.dataset.delTx));
  });
}

function renderExpenseDonut(periodTx, totalExpense) {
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
    return;
  }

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

function renderGoalsAndWishlist() {
  const goalsEl = document.getElementById("goals-list");
  if (!state.goals.length) {
    goalsEl.innerHTML = `<div class="card empty-state">Belum ada target tabungan. Klik <strong>+ Buat Target</strong> untuk memulai! 🎯</div>`;
  } else {
    goalsEl.innerHTML = state.goals
      .map((g) => {
        const cur = Number(g.current_amount || 0);
        const tgt = Math.max(1, Number(g.target_amount || 1));
        const pct = Math.min(100, Math.round((cur / tgt) * 100));
        return `
          <div class="card">
            <div class="card-top-row">
              <strong>${escapeHtml(g.title)}</strong>
              <div class="card-tools">
                <span class="pill pill-mint">${pct}%</span>
                <button type="button" class="btn btn-ghost btn-xs" data-edit-goal="${g.id}" title="Edit target">✏️</button>
                <button type="button" class="btn btn-ghost btn-xs" data-del-goal="${g.id}" title="Hapus target">✕</button>
              </div>
            </div>
            <div class="muted xs" style="margin-top:4px;">
              ${formatRp(cur)} dari ${formatRp(g.target_amount)}
              ${g.target_date ? ` • Target ${escapeHtml(formatDateId(g.target_date))}` : ""}
            </div>
            <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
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
  if (!state.wishlist.length) {
    wishEl.innerHTML = `<div class="card empty-state">Belum ada ide di wishlist. Klik <strong>+ Tambah Ide</strong>! 🎁</div>`;
  } else {
    wishEl.innerHTML = state.wishlist
      .map((w) => {
        const statusPill =
          w.status === "tercapai"
            ? `<span class="pill pill-mint">Tercapai 🎉</span>`
            : w.status === "ditabung"
              ? `<span class="pill pill-amber">Ditabung 🎯</span>`
              : `<span class="pill pill-violet">Ide Seru ✨</span>`;

        return `
          <div class="card">
            <div class="card-top-row">
              <strong>${escapeHtml(w.title)}</strong>
              ${statusPill}
            </div>
            <div class="tx-meta" style="margin-top:6px;">
              ${Number(w.estimated_amount) > 0 ? `<span class="text-amber xs" style="font-weight:600;">Perkiraan: ${formatRp(w.estimated_amount)}</span>` : ""}
              ${getAuthorBadge(w.created_by)}
            </div>
            ${w.notes ? `<p class="muted small" style="margin:8px 0 0;">${escapeHtml(w.notes)}</p>` : ""}
            <div class="row-actions">
              <button type="button" class="btn btn-glass btn-xs" data-vote="${w.id}">👍 Vote (${w.votes || 0})</button>
              ${w.status === "ide" && Number(w.estimated_amount) > 0 ? `<button type="button" class="btn btn-mint-soft btn-xs" data-promote="${w.id}">🎯 Jadikan Target</button>` : ""}
              ${w.status !== "tercapai" ? `<button type="button" class="btn btn-amber-soft btn-xs" data-achieve="${w.id}">🎉 Tercapai</button>` : ""}
              <button type="button" class="btn btn-ghost btn-xs" data-edit-wish="${w.id}" title="Edit">✏️</button>
              <button type="button" class="btn btn-ghost btn-xs" data-del-wish="${w.id}">Hapus</button>
            </div>
          </div>
        `;
      })
      .join("");

    wishEl.querySelectorAll("[data-vote]").forEach((b) => b.addEventListener("click", () => voteWishlist(b.dataset.vote)));
    wishEl.querySelectorAll("[data-promote]").forEach((b) => b.addEventListener("click", () => promoteWishlist(b.dataset.promote)));
    wishEl.querySelectorAll("[data-achieve]").forEach((b) => b.addEventListener("click", () => achieveWishlist(b.dataset.achieve)));
    wishEl.querySelectorAll("[data-edit-wish]").forEach((b) => b.addEventListener("click", () => openEditWishlist(b.dataset.editWish)));
    wishEl.querySelectorAll("[data-del-wish]").forEach((b) => b.addEventListener("click", () => deleteWishlist(b.dataset.delWish)));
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
      let mediaHtml = `<div class="memory-placeholder">🏡✨</div>`;
      if (m.photo_url) {
        mediaHtml = isVideoMemory(m)
          ? `<video class="memory-video" controls playsinline preload="metadata" src="${m.photo_url}"></video>`
          : `<img class="memory-photo" data-zoom-src="${m.photo_url}" data-zoom-cap="${escapeHtml(m.title)}" src="${m.photo_url}" alt="${escapeHtml(m.title)}" />`;
      }

      return `
        <article class="card memory-card">
          ${mediaHtml}
          <div class="memory-body">
            <div class="card-top-row">
              <h3>${escapeHtml(m.title)}</h3>
              <div class="card-tools">
                <button type="button" class="btn btn-ghost btn-xs" data-edit-mem="${m.id}" title="Edit">✏️</button>
                <button type="button" class="btn btn-ghost btn-xs" data-del-mem="${m.id}">Hapus</button>
              </div>
            </div>
            <div class="tx-meta" style="margin-top:5px;">
              <span class="muted xs">📅 ${escapeHtml(formatDateId(m.memory_date))}</span>
              ${getAuthorBadge(m.created_by)}
            </div>
            ${m.story ? `<p class="memory-story">${escapeHtml(m.story)}</p>` : ""}
          </div>
        </article>
      `;
    })
    .join("");

  el.querySelectorAll("[data-zoom-src]").forEach((img) => {
    img.addEventListener("click", () => openLightbox(img.dataset.zoomSrc, img.dataset.zoomCap));
  });
  el.querySelectorAll("[data-edit-mem]").forEach((b) => {
    b.addEventListener("click", () => openEditMemory(b.dataset.editMem));
  });
  el.querySelectorAll("[data-del-mem]").forEach((b) => {
    b.addEventListener("click", () => deleteMemory(b.dataset.delMem));
  });
}

async function saveTransaction(payload, editId) {
  if (editId) {
    if (isDemo) {
      state.transactions = state.transactions.map((t) => (t.id === editId ? { ...t, ...payload } : t));
      saveDemoState();
      renderAll();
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
    return;
  }

  if (isDemo) {
    state.transactions.unshift({ ...payload, id: "tx-" + Date.now(), created_by: "demo-ayah" });
    if (payload.type === "saving" && payload.savings_goal_id) {
      const g = state.goals.find((x) => x.id === payload.savings_goal_id);
      if (g) g.current_amount = Number(g.current_amount || 0) + Number(payload.amount || 0);
    }
    saveDemoState();
    renderAll();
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
    return { ok: true, note: "Profil pratinjau tersimpan." };
  }

  profilesMap[currentUser.id] = { ...myProfile };
  await supabase.auth.updateUser({ data: { display_name: displayName, avatar } });

  try {
    await supabase
      .from("family_profiles")
      .upsert({ id: currentUser.id, display_name: displayName, avatar });
  } catch {
    // Jika tabel family_profiles belum dijalankan, user_metadata tetap sudah tersimpan
  }
  renderAll();
  return { ok: true, note: "Profil berhasil diperbarui!" };
}

function enterApp(user, demo = false) {
  isDemo = demo;
  currentUser = user;
  authView.hidden = true;
  appView.hidden = false;

  if (demo) {
    loadDemoState();
    updateProfileUI();
    renderAll();
  } else {
    const rawName = (user.email || "Keluarga").split("@")[0];
    const fallbackName = rawName.charAt(0).toUpperCase() + rawName.slice(1);
    myProfile = {
      display_name: user.user_metadata?.display_name || fallbackName,
      avatar: user.user_metadata?.avatar || "😊"
    };
    profilesMap[user.id] = { ...myProfile };
    updateProfileUI();
    loadFromSupabase();
  }
}

function exitApp() {
  isDemo = false;
  currentUser = null;
  closeModal();
  closeProfileModal();
  closeLightbox();
  appView.hidden = true;
  authView.hidden = false;
}

// PWA SERVICE WORKER & INSTALL BUTTON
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

// INIT DEFAULTS & EVENTS
document.getElementById("tx-date").value = todayIso();
document.getElementById("mem-date").value = todayIso();
populateCategories("expense");

document.querySelectorAll(".tab-btn, .mobile-tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => switchTab(btn.dataset.tab));
});

document.querySelectorAll("[data-jump-tab]").forEach((btn) => {
  btn.addEventListener("click", () => switchTab(btn.dataset.jumpTab));
});

document.getElementById("month-filter").addEventListener("change", (e) => {
  selectedMonth = e.target.value;
  renderFinance();
});

document.getElementById("tx-search").addEventListener("input", (e) => {
  txSearchQuery = e.target.value || "";
  renderFinance();
});

document.getElementById("open-add-modal-btn").addEventListener("click", () => openModal("tx"));
document.getElementById("mobile-add-btn").addEventListener("click", () => openModal("tx"));
document.getElementById("close-modal-btn").addEventListener("click", closeModal);

document.getElementById("user-pill").addEventListener("click", openProfileModal);
document.getElementById("mobile-profile-btn").addEventListener("click", openProfileModal);
document.getElementById("mobile-topbar-profile").addEventListener("click", openProfileModal);
document.getElementById("close-profile-btn").addEventListener("click", closeProfileModal);

document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
lightboxEl.addEventListener("click", (e) => {
  if (e.target === lightboxEl) closeLightbox();
});

modalBackdrop.addEventListener("click", (e) => {
  if (e.target === modalBackdrop) closeModal();
});
profileBackdrop.addEventListener("click", (e) => {
  if (e.target === profileBackdrop) closeProfileModal();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (!lightboxEl.hidden) closeLightbox();
    else if (!profileBackdrop.hidden) closeProfileModal();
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

document.querySelectorAll("#avatar-picker .avatar-opt").forEach((btn) => {
  btn.addEventListener("click", () => setSelectedAvatar(btn.dataset.avatar));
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

  submitBtn.disabled = true;
  submitBtn.textContent = "Sedang masuk...";
  const email = document.getElementById("login-email").value.trim();
  const password = document.getElementById("login-password").value;

  try {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      errEl.textContent = error.message;
      errEl.hidden = false;
      return;
    }
    enterApp(data.user, false);
  } catch (err) {
    errEl.textContent = err?.message
      ? `${err.message} — Periksa SUPABASE_URL di assets/config.js atau koneksi internet.`
      : "Gagal terhubung ke Supabase.";
    errEl.hidden = false;
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "Masuk ke Ruang Keluarga ✨";
  }
});

document.getElementById("demo-btn").addEventListener("click", () => enterApp(null, true));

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

if (hasSupabase && supabase) {
  supabase.auth.getSession().then(({ data }) => {
    if (data.session?.user) {
      enterApp(data.session.user, false);
    }
  }).catch(() => {});
}
