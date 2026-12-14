import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const cfg = window.KELUARGA_CONFIG || {};
const hasSupabase = Boolean(cfg.SUPABASE_URL && cfg.SUPABASE_ANON_KEY);
const supabase = hasSupabase ? createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY) : null;

const STORAGE_KEY = "keluargasite_demo_state_v1";

const DEFAULT_DEMO = {
  transactions: [
    { id: "d1", type: "income", category: "Gaji", amount: 6000000, description: "Gaji bulanan", tx_date: todayIso(), savings_goal_id: null },
    { id: "d2", type: "expense", category: "Makan & Belanja", amount: 140000, description: "Belanja mingguan", tx_date: todayIso(), savings_goal_id: null }
  ],
  goals: [
    { id: "g1", title: "Dana Liburan Keluarga", target_amount: 4000000, current_amount: 1200000, target_date: "" }
  ],
  wishlist: [
    { id: "w1", title: "Kamera Saku Keluarga", estimated_amount: 2500000, notes: "Untuk dokumentasi perjalanan", status: "ide", votes: 2 }
  ],
  memories: [
    { id: "m1", title: "Sarapan Bersama di Minggu Pagi", story: "Cerita santai sambil merencanakan pekan depan.", memory_date: todayIso(), photo_url: "", photo_path: "" }
  ]
};

let isDemo = false;
let currentUser = null;
let state = { transactions: [], goals: [], wishlist: [], memories: [] };

const authView = document.getElementById("auth-view");
const appView = document.getElementById("app-view");
const userLabel = document.getElementById("user-label");
const noticeEl = document.getElementById("app-notice");

function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

function formatRp(val) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(Number(val) || 0);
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
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === tabName);
  });
  document.querySelectorAll(".tab-panel").forEach((panel) => {
    panel.classList.toggle("active", panel.id === `tab-${tabName}`);
  });
}

async function compressImage(file) {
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
  const ctx = canvas.getContext("2d");
  ctx.drawImage(bitmap, 0, 0, width, height);

  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob || file), "image/jpeg", 0.78);
  });
}

async function loadFromSupabase() {
  showNotice("");
  const [txRes, goalRes, wishRes, memRes] = await Promise.all([
    supabase.from("transactions").select("*").order("tx_date", { ascending: false }),
    supabase.from("savings_goals").select("*").order("created_at", { ascending: false }),
    supabase.from("wishlist_items").select("*").order("votes", { ascending: false }),
    supabase.from("memories").select("*").order("memory_date", { ascending: false })
  ]);

  if (txRes.error || goalRes.error || wishRes.error || memRes.error) {
    showNotice("Gagal memuat data Supabase. Pastikan skrip schema.sql sudah dijalankan di SQL Editor.");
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

  const goalSelect = document.getElementById("tx-goal");
  goalSelect.innerHTML = state.goals.length
    ? state.goals.map((g) => `<option value="${g.id}">${escapeHtml(g.title)}</option>`).join("")
    : `<option value="">Belum ada target tabungan</option>`;

  const listEl = document.getElementById("tx-list");
  if (!state.transactions.length) {
    listEl.innerHTML = `<p class="muted small">Belum ada transaksi.</p>`;
    return;
  }

  listEl.innerHTML = state.transactions
    .map((tx) => {
      const sign = tx.type === "income" ? "+" : "-";
      return `
        <div class="list-item">
          <div>
            <div><strong>${escapeHtml(tx.description || tx.category)}</strong></div>
            <div class="muted small">${escapeHtml(tx.category)} • ${escapeHtml(tx.tx_date)}</div>
          </div>
          <div style="display:flex;align-items:center;gap:10px;">
            <strong>${sign}${formatRp(tx.amount)}</strong>
            <button type="button" class="btn btn-ghost btn-sm" data-del-tx="${tx.id}">Hapus</button>
          </div>
        </div>
      `;
    })
    .join("");

  listEl.querySelectorAll("[data-del-tx]").forEach((btn) => {
    btn.addEventListener("click", () => deleteTransaction(btn.dataset.delTx));
  });
}

function renderGoalsAndWishlist() {
  const goalsEl = document.getElementById("goals-list");
  if (!state.goals.length) {
    goalsEl.innerHTML = `<div class="card"><p class="muted small">Belum ada target tabungan.</p></div>`;
  } else {
    goalsEl.innerHTML = state.goals
      .map((g) => {
        const cur = Number(g.current_amount || 0);
        const tgt = Math.max(1, Number(g.target_amount || 1));
        const pct = Math.min(100, Math.round((cur / tgt) * 100));
        return `
          <div class="card">
            <div class="card-head">
              <strong>${escapeHtml(g.title)}</strong>
              <span class="badge">${pct}%</span>
            </div>
            <div class="muted small">${formatRp(cur)} dari ${formatRp(g.target_amount)}</div>
            <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
            <form class="inline-form" data-topup-goal="${g.id}">
              <input type="number" min="1" step="any" required placeholder="Nominal setor (Rp)" />
              <button type="submit" class="btn btn-primary btn-sm">Setor</button>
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
    wishEl.innerHTML = `<div class="card"><p class="muted small">Belum ada item wishlist.</p></div>`;
  } else {
    wishEl.innerHTML = state.wishlist
      .map((w) => `
        <div class="card">
          <div class="card-head">
            <strong>${escapeHtml(w.title)}</strong>
            <span class="badge">${escapeHtml(w.status)}</span>
          </div>
          ${Number(w.estimated_amount) > 0 ? `<div class="muted small">Perkiraan: ${formatRp(w.estimated_amount)}</div>` : ""}
          ${w.notes ? `<p class="small" style="margin:8px 0 0;">${escapeHtml(w.notes)}</p>` : ""}
          <div class="row-actions">
            <button type="button" class="btn btn-secondary btn-sm" data-vote="${w.id}">Vote (${w.votes || 0})</button>
            ${w.status === "ide" && Number(w.estimated_amount) > 0 ? `<button type="button" class="btn btn-primary btn-sm" data-promote="${w.id}">Jadikan Target</button>` : ""}
            ${w.status !== "tercapai" ? `<button type="button" class="btn btn-accent btn-sm" data-achieve="${w.id}">Tercapai</button>` : ""}
            <button type="button" class="btn btn-ghost btn-sm" data-del-wish="${w.id}">Hapus</button>
          </div>
        </div>
      `)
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
    el.innerHTML = `<div class="card"><p class="muted small">Belum ada kenangan tersimpan.</p></div>`;
    return;
  }

  el.innerHTML = state.memories
    .map((m) => `
      <article class="card memory-card">
        ${m.photo_url ? `<img src="${m.photo_url}" alt="${escapeHtml(m.title)}" />` : ""}
        <div class="memory-body">
          <div class="card-head">
            <h3>${escapeHtml(m.title)}</h3>
            <button type="button" class="btn btn-ghost btn-sm" data-del-mem="${m.id}">Hapus</button>
          </div>
          <div class="muted small">${escapeHtml(m.memory_date)}</div>
          ${m.story ? `<p style="margin:10px 0 0;font-size:14px;">${escapeHtml(m.story)}</p>` : ""}
        </div>
      </article>
    `)
    .join("");

  el.querySelectorAll("[data-del-mem]").forEach((b) => {
    b.addEventListener("click", () => deleteMemory(b.dataset.delMem));
  });
}

function escapeHtml(str) {
  return String(str || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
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
  if (error) return showNotice(error.message);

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
  if (!error) {
    state.transactions = state.transactions.filter((t) => t.id !== id);
    renderFinance();
  }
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
  if (!error && data) {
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

  await supabase.from("savings_goals").update({ current_amount: next }).eq("id", goalId);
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
  if (!error && data) {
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

  const { data: goal } = await supabase
    .from("savings_goals")
    .insert([{ wishlist_id: w.id, title: w.title, target_amount: targetAmount, current_amount: 0, created_by: currentUser.id }])
    .select()
    .single();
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
    title: `Tercapai: ${w.title}`,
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
    .insert([{ ...memPayload, wishlist_id: w.id, created_by: currentUser.id }])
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
  if (isDemo) {
    const photoUrl = file ? URL.createObjectURL(file) : "";
    state.memories.unshift({ id: "m-" + Date.now(), title, story, memory_date, photo_url: photoUrl, photo_path: "" });
    saveDemoState();
    renderMemories();
    return;
  }

  let photoPath = "";
  if (file) {
    const compressed = await compressImage(file);
    photoPath = `${currentUser.id}/${Date.now()}.jpg`;
    const { error: upErr } = await supabase.storage.from("family-memories").upload(photoPath, compressed);
    if (upErr) return showNotice(upErr.message);
  }

  const { data, error } = await supabase
    .from("memories")
    .insert([{ title, story, memory_date, photo_path: photoPath || null, created_by: currentUser.id }])
    .select()
    .single();
  if (error) return showNotice(error.message);

  let photoUrl = "";
  if (photoPath) {
    const { data: signed } = await supabase.storage.from("family-memories").createSignedUrl(photoPath, 3600);
    photoUrl = signed?.signedUrl || "";
  }

  state.memories.unshift({ ...data, photo_url: photoUrl });
  renderMemories();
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
  userLabel.textContent = demo ? "Mode Pratinjau Contoh Data (Lokal)" : user.email;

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
  appView.hidden = true;
  authView.hidden = false;
}

document.getElementById("tx-date").value = todayIso();
document.getElementById("mem-date").value = todayIso();

document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => switchTab(btn.dataset.tab));
});

document.getElementById("tx-type").addEventListener("change", (e) => {
  const isSaving = e.target.value === "saving";
  document.getElementById("tx-category-wrap").hidden = isSaving;
  document.getElementById("tx-goal-wrap").hidden = !isSaving;
});

document.getElementById("login-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const errEl = document.getElementById("auth-error");
  errEl.hidden = true;

  if (!hasSupabase) {
    errEl.textContent = "Isi SUPABASE_URL dan SUPABASE_ANON_KEY di assets/config.js terlebih dahulu, atau gunakan Mode Pratinjau.";
    errEl.hidden = false;
    return;
  }

  const email = document.getElementById("login-email").value.trim();
  const password = document.getElementById("login-password").value;
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) {
    errEl.textContent = error.message;
    errEl.hidden = false;
    return;
  }
  enterApp(data.user, false);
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
});

document.getElementById("goal-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const title = document.getElementById("goal-title").value.trim();
  const target_amount = Number(document.getElementById("goal-target").value);
  const target_date = document.getElementById("goal-date").value || null;
  if (!title || target_amount <= 0) return;

  await addGoal({ title, target_amount, target_date });
  e.target.reset();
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
});

document.getElementById("mem-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const title = document.getElementById("mem-title").value.trim();
  if (!title) return;

  await addMemory({
    title,
    memory_date: document.getElementById("mem-date").value,
    story: document.getElementById("mem-story").value.trim(),
    file: document.getElementById("mem-file").files[0] || null
  });
  e.target.reset();
  document.getElementById("mem-date").value = todayIso();
});

if (hasSupabase && supabase) {
  supabase.auth.getSession().then(({ data }) => {
    if (data.session?.user) {
      enterApp(data.session.user, false);
    }
  });
}
