import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const cfg = window.KELUARGA_CONFIG || {};
const rawUrl = String(cfg.SUPABASE_URL || "").trim();
const cleanUrl = rawUrl
  .replace(/\/(?:rest|auth|storage|realtime|graphql)\/v1\/?.*$/i, "")
  .replace(/\/+$/, "");
const anonKey = String(cfg.SUPABASE_ANON_KEY || "").trim();

const hasSupabase = Boolean(cleanUrl && anonKey);
const supabase = hasSupabase ? createClient(cleanUrl, anonKey) : null;

const STORAGE_KEY = "keluargasite_dark_ceria_demo_v2";
const MAX_VIDEO_BYTES = 25 * 1024 * 1024; // 25 MB agar aman untuk kuota & batas unggah Supabase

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

const DEFAULT_DEMO = {
  transactions: [
    { id: "d1", type: "income", category: "Gaji", amount: 6500000, description: "Gaji Bulanan Ayah", tx_date: todayIso(), savings_goal_id: null },
    { id: "d2", type: "expense", category: "Makan & Belanja", amount: 420000, description: "Belanja Sayur & Buah Mingguan", tx_date: todayIso(), savings_goal_id: null },
    { id: "d3", type: "saving", category: "Setoran Target Tabungan", amount: 500000, description: "Setor: Dana Liburan Keluarga", tx_date: todayIso(), savings_goal_id: "g1" },
    { id: "d4", type: "expense", category: "Tagihan & Rumah", amount: 350000, description: "Listrik & WiFi Rumah", tx_date: todayIso(), savings_goal_id: null },
    { id: "d5", type: "expense", category: "Jajan & Hiburan", amount: 125000, description: "Es Krim & Kopi Sore Bareng", tx_date: todayIso(), savings_goal_id: null }
  ],
  goals: [
    { id: "g1", title: "Dana Liburan Keluarga ✈️", target_amount: 5000000, current_amount: 2750000, target_date: "2027-06-15" },
    { id: "g2", title: "Sepeda Baru Adek 🚲", target_amount: 2000000, current_amount: 1400000, target_date: "2027-02-01" }
  ],
  wishlist: [
    { id: "w1", title: "Staycation Akhir Pekan 🏕️", estimated_amount: 2500000, notes: "Cari penginapan dengan taman luas untuk anak-anak", status: "ide", votes: 3 },
    { id: "w2", title: "Mesin Kopi Keluarga ☕", estimated_amount: 1800000, notes: "Biar hemat jajan kopi di luar", status: "ditabung", votes: 2 }
  ],
  memories: [
    { id: "m1", title: "Piknik Sore di Taman 🧺", story: "Tawa, angin sore, dan es krim bareng keluarga kecil kita. Sederhana tapi bikin bahagia!", memory_date: todayIso(), photo_url: "", photo_path: "", media_type: "image" }
  ]
};

let isDemo = false;
let currentUser = null;
let state = { transactions: [], goals: [], wishlist: [], memories: [] };

const authView = document.getElementById("auth-view");
const appView = document.getElementById("app-view");
const userLabel = document.getElementById("user-label");
const userPill = document.getElementById("user-pill");
const noticeEl = document.getElementById("app-notice");
const modalBackdrop = document.getElementById("modal-backdrop");
const memErrorEl = document.getElementById("mem-error");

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

function updateGreeting(nameLabel) {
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

  document.getElementById("greeting-title").textContent = `${sapaan}, ${nameLabel}! ${emoji}`;
  document.getElementById("greeting-date").textContent = new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(new Date());
}

function saveDemoState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function loadDemoState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    state = structuredClone(DEFAULT_DEMO);
    saveDemoState();
    return;
  }
  state = JSON.parse(raw);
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

function openModal(pane = "tx") {
  showMemError("");
  switchModalPane(pane);
  modalBackdrop.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modalBackdrop.hidden = true;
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
    // Fallback ke file asli jika browser tidak mendukung decode format gambar tertentu
  }

  const fallbackExt = (file.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "") || "jpg";
  return { blob: file, ext: fallbackExt, contentType: file.type || "image/jpeg" };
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

function renderAll() {
  renderFinance();
  renderGoalsAndWishlist();
  renderMemories();
}

function renderFinance() {
  const income = state.transactions.filter((t) => t.type === "income").reduce((s, t) => s + Number(t.amount || 0), 0);
  const expense = state.transactions.filter((t) => t.type === "expense").reduce((s, t) => s + Number(t.amount || 0), 0);
  const saving = state.transactions.filter((t) => t.type === "saving").reduce((s, t) => s + Number(t.amount || 0), 0);
  const balance = income - expense - saving;

  document.getElementById("sum-income").textContent = formatRp(income);
  document.getElementById("sum-expense").textContent = formatRp(expense);
  document.getElementById("sum-balance").textContent = formatRp(balance);
  document.getElementById("sum-saving-note").textContent = `Total setor tabungan: ${formatRp(saving)}`;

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

  renderExpenseDonut(expense);
  renderFinanceGoalsPreview();

  const listEl = document.getElementById("tx-list");
  if (!state.transactions.length) {
    listEl.innerHTML = `<div class="empty-state">Belum ada transaksi tercatat. Klik <strong>+ Transaksi</strong> untuk mulai mencatat! ✨</div>`;
    return;
  }

  listEl.innerHTML = state.transactions
    .map((tx) => {
      const meta = CATEGORY_META[tx.category] || CATEGORY_META["Lainnya"];
      const isIncome = tx.type === "income";
      const isSaving = tx.type === "saving";
      const sign = isIncome ? "+" : "-";
      const amtClass = isIncome ? "text-mint" : isSaving ? "text-amber" : "text-coral";

      return `
        <div class="tx-row">
          <div class="tx-left">
            <div class="tx-icon" style="background:${meta.bg};">${meta.icon}</div>
            <div style="min-width:0;">
              <div class="tx-title">${escapeHtml(tx.description || tx.category)}</div>
              <div class="tx-meta">
                <span class="pill ${meta.pill}">${escapeHtml(tx.category)}</span>
                <span class="muted xs">${escapeHtml(formatDateId(tx.tx_date))}</span>
              </div>
            </div>
          </div>
          <div class="tx-right">
            <strong class="${amtClass}">${sign}${formatRp(tx.amount)}</strong>
            <button type="button" class="btn btn-ghost btn-xs" data-del-tx="${tx.id}" title="Hapus">✕</button>
          </div>
        </div>
      `;
    })
    .join("");

  listEl.querySelectorAll("[data-del-tx]").forEach((btn) => {
    btn.addEventListener("click", () => deleteTransaction(btn.dataset.delTx));
  });
}

function renderExpenseDonut(totalExpense) {
  const donut = document.getElementById("expense-donut");
  const legend = document.getElementById("expense-legend");
  document.getElementById("donut-total").textContent = formatRp(totalExpense);

  const grouped = {};
  state.transactions
    .filter((t) => t.type === "expense")
    .forEach((t) => {
      grouped[t.category] = (grouped[t.category] || 0) + Number(t.amount || 0);
    });

  const entries = Object.entries(grouped).sort((a, b) => b[1] - a[1]);
  if (!entries.length || totalExpense <= 0) {
    donut.style.background = "#222b42";
    legend.innerHTML = `<p class="muted xs">Belum ada data pengeluaran untuk ditampilkan di grafik.</p>`;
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
              <span class="pill pill-mint">${pct}%</span>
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
            ${Number(w.estimated_amount) > 0 ? `<div class="text-amber xs" style="margin-top:5px;font-weight:600;">Perkiraan: ${formatRp(w.estimated_amount)}</div>` : ""}
            ${w.notes ? `<p class="muted small" style="margin:8px 0 0;">${escapeHtml(w.notes)}</p>` : ""}
            <div class="row-actions">
              <button type="button" class="btn btn-glass btn-xs" data-vote="${w.id}">👍 Vote (${w.votes || 0})</button>
              ${w.status === "ide" && Number(w.estimated_amount) > 0 ? `<button type="button" class="btn btn-mint-soft btn-xs" data-promote="${w.id}">🎯 Jadikan Target</button>` : ""}
              ${w.status !== "tercapai" ? `<button type="button" class="btn btn-amber-soft btn-xs" data-achieve="${w.id}">🎉 Tercapai</button>` : ""}
              <button type="button" class="btn btn-ghost btn-xs" data-del-wish="${w.id}">Hapus</button>
            </div>
          </div>
        `;
      })
      .join("");

    wishEl.querySelectorAll("[data-vote]").forEach((b) => b.addEventListener("click", () => voteWishlist(b.dataset.vote)));
    wishEl.querySelectorAll("[data-promote]").forEach((b) => b.addEventListener("click", () => promoteWishlist(b.dataset.promote)));
    wishEl.querySelectorAll("[data-achieve]").forEach((b) => b.addEventListener("click", () => achieveWishlist(b.dataset.achieve)));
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
          : `<img class="memory-photo" src="${m.photo_url}" alt="${escapeHtml(m.title)}" />`;
      }

      return `
        <article class="card memory-card">
          ${mediaHtml}
          <div class="memory-body">
            <div class="card-top-row">
              <h3>${escapeHtml(m.title)}</h3>
              <button type="button" class="btn btn-ghost btn-xs" data-del-mem="${m.id}">Hapus</button>
            </div>
            <div class="muted xs" style="margin-top:4px;">📅 ${escapeHtml(formatDateId(m.memory_date))}</div>
            ${m.story ? `<p class="memory-story">${escapeHtml(m.story)}</p>` : ""}
          </div>
        </article>
      `;
    })
    .join("");

  el.querySelectorAll("[data-del-mem]").forEach((b) => {
    b.addEventListener("click", () => deleteMemory(b.dataset.delMem));
  });
}

async function addTransaction(payload) {
  if (isDemo) {
    state.transactions.unshift({ ...payload, id: "tx-" + Date.now() });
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
  if (isDemo) {
    state.transactions = state.transactions.filter((t) => t.id !== id);
    saveDemoState();
    renderFinance();
    return;
  }
  const { error } = await supabase.from("transactions").delete().eq("id", id);
  if (error) return showNotice(error.message);
  state.transactions = state.transactions.filter((t) => t.id !== id);
  renderFinance();
}

async function addGoal(payload) {
  if (isDemo) {
    state.goals.unshift({ ...payload, id: "g-" + Date.now(), current_amount: 0 });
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
      savings_goal_id: goalId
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

async function addWishlist(payload) {
  if (isDemo) {
    state.wishlist.unshift({ ...payload, id: "w-" + Date.now(), status: "ide", votes: 1 });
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
    state.goals.unshift({ id: "g-" + Date.now(), title: w.title, target_amount: targetAmount, current_amount: 0, target_date: "" });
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
    state.memories.unshift({ ...memPayload, id: "m-" + Date.now() });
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

async function addMemory({ title, story, memory_date, file }) {
  const isVideo = Boolean(file && (file.type.startsWith("video/") || /\.(mp4|webm|mov|m4v|ogg|3gp)$/i.test(file.name || "")));

  if (isVideo && file.size > MAX_VIDEO_BYTES) {
    return {
      ok: false,
      error: "Ukuran video maksimal 25 MB agar hemat kuota storage dan tidak gagal saat diunggah."
    };
  }

  if (isDemo) {
    const previewUrl = file ? URL.createObjectURL(file) : "";
    state.memories.unshift({
      id: "m-" + Date.now(),
      title,
      story,
      memory_date,
      photo_url: previewUrl,
      photo_path: "",
      media_type: isVideo ? "video" : "image"
    });
    saveDemoState();
    renderMemories();
    return { ok: true };
  }

  let photoPath = null;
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

    photoPath = `${currentUser.id}/${Date.now()}.${ext}`;
    const { error: upErr } = await supabase.storage
      .from("family-memories")
      .upload(photoPath, uploadBody, { contentType, upsert: false });

    if (upErr) {
      return { ok: false, error: `Gagal unggah file: ${upErr.message}` };
    }
  }

  const { data, error } = await supabase
    .from("memories")
    .insert([{ title, story, memory_date, photo_path: photoPath, created_by: currentUser.id }])
    .select()
    .single();

  if (error) {
    return { ok: false, error: `Gagal simpan data kenangan: ${error.message}` };
  }

  let photoUrl = "";
  if (photoPath) {
    const { data: signed } = await supabase.storage.from("family-memories").createSignedUrl(photoPath, 3600);
    photoUrl = signed?.signedUrl || "";
  }

  state.memories.unshift({ ...data, photo_url: photoUrl, media_type: isVideo ? "video" : "image" });
  renderMemories();
  return { ok: true };
}

async function deleteMemory(id) {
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

function enterApp(user, demo = false) {
  isDemo = demo;
  currentUser = user;
  authView.hidden = true;
  appView.hidden = false;

  const rawName = demo ? "Keluarga" : (user.email || "Keluarga").split("@")[0];
  const niceName = rawName.charAt(0).toUpperCase() + rawName.slice(1);
  userLabel.textContent = demo ? "Pratinjau" : niceName;
  userPill.title = demo ? "Mode Pratinjau Contoh Data" : (user.email || niceName);
  updateGreeting(niceName);

  if (demo) {
    loadDemoState();
    renderAll();
  } else {
    loadFromSupabase();
  }
}

function exitApp() {
  isDemo = false;
  currentUser = null;
  closeModal();
  appView.hidden = true;
  authView.hidden = false;
}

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

document.getElementById("open-add-modal-btn").addEventListener("click", () => openModal("tx"));
document.getElementById("mobile-add-btn").addEventListener("click", () => openModal("tx"));
document.getElementById("close-modal-btn").addEventListener("click", closeModal);

modalBackdrop.addEventListener("click", (e) => {
  if (e.target === modalBackdrop) closeModal();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modalBackdrop.hidden) closeModal();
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
  const type = document.getElementById("tx-type").value;
  const amount = Number(document.getElementById("tx-amount").value);
  if (!amount || amount <= 0) return;

  await addTransaction({
    type,
    amount,
    tx_date: document.getElementById("tx-date").value,
    category: type === "saving" ? "Setoran Target Tabungan" : document.getElementById("tx-category").value,
    savings_goal_id: type === "saving" ? document.getElementById("tx-goal").value || null : null,
    description: document.getElementById("tx-desc").value.trim()
  });

  document.getElementById("tx-amount").value = "";
  document.getElementById("tx-desc").value = "";
  closeModal();
});

document.getElementById("goal-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const title = document.getElementById("goal-title").value.trim();
  const target_amount = Number(document.getElementById("goal-target").value);
  const target_date = document.getElementById("goal-date").value || null;
  if (!title || target_amount <= 0) return;

  await addGoal({ title, target_amount, target_date });
  e.target.reset();
  closeModal();
  switchTab("wishlist");
});

document.getElementById("wish-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const title = document.getElementById("wish-title").value.trim();
  if (!title) return;

  await addWishlist({
    title,
    estimated_amount: Number(document.getElementById("wish-amount").value) || 0,
    notes: document.getElementById("wish-notes").value.trim()
  });
  e.target.reset();
  closeModal();
  switchTab("wishlist");
});

document.getElementById("memory-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  showMemError("");
  const title = document.getElementById("mem-title").value.trim();
  if (!title) return;

  const btn = document.getElementById("mem-submit-btn");
  btn.disabled = true;
  btn.textContent = "Mengunggah & menyimpan...";

  try {
    const result = await addMemory({
      title,
      memory_date: document.getElementById("mem-date").value,
      story: document.getElementById("mem-story").value.trim(),
      file: document.getElementById("mem-file").files[0] || null
    });

    if (!result.ok) {
      showMemError(result.error || "Gagal menyimpan kenangan.");
      return;
    }

    e.target.reset();
    document.getElementById("mem-date").value = todayIso();
    closeModal();
    switchTab("memories");
  } catch (err) {
    showMemError(err?.message || "Terjadi kendala saat mengunggah file.");
  } finally {
    btn.disabled = false;
    btn.textContent = "Simpan Kenangan 📸";
  }
});

if (hasSupabase && supabase) {
  supabase.auth.getSession().then(({ data }) => {
    if (data.session?.user) {
      enterApp(data.session.user, false);
    }
  }).catch(() => {});
}
