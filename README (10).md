// Meow Fit — UI rendering + interaction.

import { store } from "./store.js";
import {
  THEMES, CATS, ACHIEVEMENTS, QUEST_TYPES,
  GOAL_FOCUS_OPTIONS, GOAL_DAY_OPTIONS, GOAL_INTENSITY_OPTIONS,
  FUR_SWATCHES, EYE_SWATCHES, PATTERNS, ACCESSORIES,
  getLevel, levelProgress, rewardPreview, workoutSetTotal,
  buildGoalPlan, parseWorkoutPaste, uid,
} from "./data.js";
import {
  catSVG, companionMarkup, logoSVG, pawSVG, medalSVG, icon, shade,
} from "./art.js";

/* ----------------------------------------------------------------- utils -- */

function esc(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

let rootEl = null;

// transient form drafts (survive re-renders)
const goalForm = { text: "", focus: "auto", days: 3, intensity: "balanced" };
let studioDraft = null;
let builderDraft = null;

// rest timer (ephemeral)
const restTimer = { remaining: 0, running: false, interval: null };

/* ------------------------------------------------------------ theme apply -- */

function applyTheme(t) {
  const r = document.documentElement;
  const map = {
    "--bg": t.bg, "--panel": t.panel, "--panel2": t.panel2, "--nav": t.nav,
    "--border": t.border, "--text": t.text, "--muted": t.muted,
    "--accent": t.accent, "--accent2": t.accent2, "--gold": t.gold,
    "--red": t.red, "--green": t.green, "--btext": t.buttonText,
    "--accent-soft": shade(t.accent, t.id === "daybreak" ? 0.8 : -0.55),
  };
  Object.entries(map).forEach(([k, v]) => r.style.setProperty(k, v));
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", t.nav);
}

/* --------------------------------------------------------------- partials -- */

function statChip(svg, value, label, color) {
  return `<div class="chip">
    <span class="chip-ico" style="color:${color}">${svg}</span>
    <div><div class="chip-val">${esc(value)}</div><div class="chip-lbl">${esc(label)}</div></div>
  </div>`;
}

function progressBar(percent) {
  return `<div class="track"><div class="fill" style="width:${percent}%"></div></div>`;
}

function fishIco(c) {
  return `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
    <ellipse cx="10" cy="12" rx="7" ry="5" fill="${c}"/>
    <polygon points="17,12 23,8 23,16" fill="${c}"/>
    <circle cx="7" cy="11" r="1.2" fill="#10131A"/></svg>`;
}
function flameIco(c) {
  return `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
    <path d="M12 2c2 4-1 5 0 8 .6-1 2-2 2-2 2 3 3 5 3 7a5 5 0 1 1-10 0c0-3 3-5 5-13z" fill="${c}"/></svg>`;
}
function xpIco(c) {
  return `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
    <path d="M12 2 15 9l7 .5-5.3 4.6L18.5 21 12 17l-6.5 4 1.8-6.9L2 9.5 9 9z" fill="${c}"/></svg>`;
}

function bottomNav() {
  const screen = store.ui.screen;
  const tabs = [
    ["home", "Home"], ["train", "Train"], ["cats", "Cats"], ["awards", "Awards"], ["settings", "Settings"],
  ];
  return `<nav class="nav">${tabs.map(([id, label]) => `
    <button class="nav-btn ${screen === id ? "active" : ""}" data-action="go" data-screen="${id}">
      <span class="nav-ico">${icon(id, 22)}</span><span>${label}</span>
    </button>`).join("")}</nav>`;
}

function header(theme) {
  const lvl = store.level;
  return `<header class="app-header">
    <div class="brand">${logoSVG(theme, 44)}
      <div><div class="brand-name">Meow<span>Fit</span></div>
      <div class="brand-tag">QUEST · TRAIN · LEVEL UP</div></div></div>
    <div class="lvl-pill"><span>LVL</span><strong>${lvl}</strong></div>
  </header>`;
}

/* ------------------------------------------------------------------ HOME -- */

function homeScreen(theme) {
  const p = store.profile;
  const cat = store.selectedCat;
  const prog = levelProgress(p.xp);
  const recent = store.state.history.slice(0, 4);
  const daily = p.dailyQuests.slice(0, 3);

  return `
  <section class="hero">
    <div class="hero-cat">${companionMarkup(cat, { size: 96, idle: true, accent: theme.accent })}
      <span class="hero-lvl">${store.level}</span></div>
    <div class="hero-body">
      <div class="hero-name">${esc(cat.name)}</div>
      <div class="hero-perk">${esc(cat.perk || "")}</div>
      <div class="hero-stats">
        <span>${xpIco(theme.accent)} <b>${p.xp}</b> XP</span>
        <span>${fishIco(theme.accent2)} <b>${p.fish}</b></span>
        <span>${flameIco(theme.gold)} <b>${p.streak}</b></span>
      </div>
      ${progressBar(prog.percent)}
      <div class="muted small">${prog.into} / ${prog.span} XP to level ${prog.level + 1}</div>
    </div>
  </section>

  <button class="btn btn-primary btn-block" data-action="go" data-screen="train">Start a quest</button>

  <h2 class="section-title">Today's daily quests</h2>
  <div class="stack">
    ${daily.length ? daily.map(questCard).join("") : `<div class="empty">${pawSVG(theme.accent2, 40)}<p>Daily quests are warming up.</p></div>`}
  </div>

  <h2 class="section-title">Recent activity</h2>
  <div class="stack">
    ${recent.length ? recent.map(historyRow).join("") :
      `<div class="empty">${pawSVG(theme.accent2, 40)}<p>Finish a workout to start your log.</p></div>`}
  </div>`;
}

function historyRow(h) {
  return `<div class="row">
    <div class="row-main">
      <div class="row-title">${esc(h.workoutName)}</div>
      <div class="muted small">${esc(h.completedAt)} · ${h.setsDone}/${h.setsTarget} sets${h.full ? " · full clear" : ""}</div>
    </div>
    <div class="row-rewards"><span class="tag tag-xp">+${h.xp} XP</span><span class="tag tag-fish">+${h.fish}🐟</span></div>
  </div>`;
}

/* ----------------------------------------------------------------- TRAIN -- */

function trainScreen(theme) {
  const workouts = store.state.workouts;
  return `
  <h1 class="screen-title">Train</h1>

  <div class="card glow-card">
    <div class="card-head"><h2>Quest Giver</h2><span class="muted small">Goal-based plan</span></div>
    <textarea id="goal-text" class="input" rows="2" placeholder="e.g. Build muscle and get stronger arms">${esc(goalForm.text)}</textarea>
    <div class="seg-label">Focus</div>
    <div class="segments">${GOAL_FOCUS_OPTIONS.map((o) => `
      <button class="seg ${goalForm.focus === o.id ? "active" : ""}" data-action="goal-focus" data-val="${o.id}">${o.label}</button>`).join("")}</div>
    <div class="seg-row">
      <div><div class="seg-label">Days / week</div><div class="segments">${GOAL_DAY_OPTIONS.map((d) => `
        <button class="seg ${Number(goalForm.days) === d ? "active" : ""}" data-action="goal-days" data-val="${d}">${d}</button>`).join("")}</div></div>
    </div>
    <div class="seg-label">Intensity</div>
    <div class="segments">${GOAL_INTENSITY_OPTIONS.map((o) => `
      <button class="seg ${goalForm.intensity === o.id ? "active" : ""}" data-action="goal-intensity" data-val="${o.id}">${o.label}</button>`).join("")}</div>
    <button class="btn btn-primary btn-block" data-action="generate-goal">Generate cat quest plan</button>
  </div>

  <div class="card-head spaced"><h2>Daily quests</h2>
    <button class="btn btn-ghost btn-sm" data-action="refresh-daily">Reroll</button></div>
  <div class="stack">${store.profile.dailyQuests.map(questCard).join("")}</div>

  <div class="card-head spaced"><h2>Your workouts</h2>
    <button class="btn btn-ghost btn-sm" data-action="open-builder">+ New</button></div>
  <div class="stack">
    ${workouts.length ? workouts.map(workoutCard).join("") :
      `<div class="empty">${pawSVG(theme.accent2, 40)}<p>No workouts yet. Generate a plan or add one.</p></div>`}
  </div>

  <div class="card">
    <div class="card-head"><h2>Import from text</h2></div>
    <p class="muted small">Paste lines like <code>Squat 4x8</code> or <code>3 sets of 12 Push-ups</code>.</p>
    <textarea id="paste-text" class="input" rows="4" placeholder="Whisker Day&#10;Push-ups 4x12&#10;Squats 3x15"></textarea>
    <button class="btn btn-secondary btn-block" data-action="import-paste">Import workout</button>
  </div>`;
}

function questCard(q) {
  const prev = rewardPreview(q);
  const diff = q.difficultyLabel || (q.questDifficulty === "ai" ? "Plan" : "Quest");
  return `<div class="card quest">
    <div class="card-head">
      <div><div class="row-title">${esc(q.title || q.name)}</div>
      <div class="muted small">${esc(q.theme || "")}</div></div>
      <span class="pill">${esc(diff)}</span>
    </div>
    <div class="ex-list">${q.exercises.map((e) => `<span class="ex">${esc(e.name)} · ${e.targetSets}×${esc(e.targetReps || "")}</span>`).join("")}</div>
    <div class="card-foot">
      <span class="muted small">${prev.targetSets} sets · ~${prev.xp} XP · ~${prev.fish}🐟</span>
      <button class="btn btn-primary btn-sm" data-action="start-quest" data-id="${q.id}">Start</button>
    </div>
  </div>`;
}

function workoutCard(w) {
  const prev = rewardPreview(w);
  return `<div class="card">
    <div class="card-head">
      <div><div class="row-title">${esc(w.name)}</div>
      <div class="muted small">${esc(w.theme || `${w.exercises.length} exercises`)}</div></div>
      ${w.goalFocus ? `<span class="pill">${esc(w.goalFocus)}</span>` : (w.customQuest ? `<span class="pill">custom</span>` : "")}
    </div>
    <div class="ex-list">${w.exercises.map((e) => `<span class="ex">${esc(e.name)} · ${e.targetSets}×${esc(e.targetReps || "")}</span>`).join("")}</div>
    <div class="card-foot">
      <span class="muted small">${prev.targetSets} sets · ~${prev.xp} XP · ~${prev.fish}🐟</span>
      <div class="btn-group">
        <button class="btn btn-ghost btn-sm" data-action="delete-workout" data-id="${w.id}">Delete</button>
        <button class="btn btn-primary btn-sm" data-action="start-quest" data-id="${w.id}">Start</button>
      </div>
    </div>
  </div>`;
}

/* --------------------------------------------------------------- SESSION -- */

function sessionScreen(theme) {
  const s = store.state.session;
  if (!s) { store.ui.screen = "train"; return trainScreen(theme); }
  const cat = store.selectedCat;
  const setsDone = store.sessionSetsDone();
  const prev = rewardPreview(s.workout);

  return `
  <div class="session-top">
    <div class="hero-cat sm">${companionMarkup(cat, { size: 64, idle: true, accent: theme.accent })}</div>
    <div><div class="hero-name">${esc(s.workout.name)}</div>
    <div class="muted small">${setsDone}/${prev.targetSets} sets logged</div></div>
  </div>

  ${progressBar(prev.targetSets ? Math.min(100, Math.round((setsDone / prev.targetSets) * 100)) : 0)}

  <div class="stack">
    ${s.workout.exercises.map((e) => {
      const done = s.done[e.id] || 0;
      const pips = Array.from({ length: Math.max(1, e.targetSets) }).map((_, i) =>
        `<button class="pip ${i < done ? "on" : ""}" data-action="toggle-set" data-ex="${e.id}" data-set="${i}" aria-label="set ${i + 1}"></button>`).join("");
      return `<div class="card ex-card">
        <div class="card-head"><div><div class="row-title">${esc(e.name)}</div>
        <div class="muted small">target ${e.targetSets} × ${esc(e.targetReps || "")}</div></div>
        <span class="count">${done}/${e.targetSets}</span></div>
        <div class="pips">${pips}</div>
      </div>`;
    }).join("")}
  </div>

  <div class="card rest">
    <div class="card-head"><h2>Rest timer</h2><span id="rest-display" class="rest-time">${fmtTime(restTimer.remaining)}</span></div>
    <div class="btn-group wrap">
      <button class="btn btn-ghost btn-sm" data-action="rest" data-sec="30">30s</button>
      <button class="btn btn-ghost btn-sm" data-action="rest" data-sec="60">60s</button>
      <button class="btn btn-ghost btn-sm" data-action="rest" data-sec="90">90s</button>
      <button class="btn btn-ghost btn-sm" data-action="rest-stop">Stop</button>
    </div>
  </div>

  <div class="sticky-foot">
    <button class="btn btn-ghost" data-action="cancel-session">Cancel</button>
    <button class="btn btn-primary" data-action="finish-session">Finish (+${prev.xp >= 0 ? "" : ""}XP)</button>
  </div>`;
}

function fmtTime(sec) {
  const m = Math.floor(sec / 60), s = sec % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

/* ------------------------------------------------------------------ CATS -- */

function catsScreen(theme) {
  const customs = store.state.customCats;
  return `
  <h1 class="screen-title">Companions</h1>
  <div class="card-head spaced"><h2>Custom art studio</h2></div>
  <div class="btn-group wrap">
    <button class="btn btn-primary" data-action="open-studio">Design a cat</button>
    <button class="btn btn-secondary" data-action="upload-art">Upload your own art</button>
    <input type="file" id="art-file" accept="image/*" hidden />
  </div>

  ${customs.length ? `<h2 class="section-title">Your designs</h2>
    <div class="cat-grid">${customs.map((c) => catTile(c, theme)).join("")}</div>` : ""}

  <h2 class="section-title">Collection</h2>
  <div class="cat-grid">${CATS.map((c) => catTile(c, theme)).join("")}</div>`;
}

function catTile(cat, theme) {
  const unlocked = store.isUnlocked(cat.id);
  const selected = store.profile.selectedCat === cat.id;
  const level = store.level;
  const ready = level >= (cat.level || 1);
  let action = "select-cat", label = selected ? "Equipped" : "Equip";
  if (!unlocked) {
    action = "buy-cat";
    label = ready ? `${cat.cost}🐟` : `Lv ${cat.level}`;
  }
  return `<div class="cat-tile ${selected ? "sel" : ""} ${unlocked ? "" : "locked"}">
    <div class="cat-art">${companionMarkup(cat, { size: 84, idle: selected, accent: theme.accent })}</div>
    <div class="cat-name">${esc(cat.name)}</div>
    <div class="muted small">${esc(cat.perk || "")}</div>
    <div class="cat-actions">
      <button class="btn ${selected ? "btn-ghost" : "btn-primary"} btn-sm" data-action="${action}" data-id="${cat.id}" ${selected ? "disabled" : ""}>${esc(label)}</button>
      ${cat.custom ? `<button class="btn btn-ghost btn-sm" data-action="delete-cat" data-id="${cat.id}">✕</button>` : ""}
    </div>
  </div>`;
}

/* ---------------------------------------------------------------- AWARDS -- */

function awardsScreen(theme) {
  const p = store.profile;
  const earned = new Set(store.earnedAchievements().map((a) => a.id));
  return `
  <h1 class="screen-title">Awards</h1>
  <div class="records">
    ${recordChip("Best streak", `${p.bestStreak} days`, theme.gold)}
    ${recordChip("Workouts", p.completedWorkouts, theme.accent)}
    ${recordChip("Total sets", p.totalSets, theme.accent2)}
    ${recordChip("Top XP run", p.records.mostXpWorkout, theme.green)}
  </div>
  <h2 class="section-title">Achievements</h2>
  <div class="ach-grid">
    ${ACHIEVEMENTS.map((a) => {
      const got = earned.has(a.id);
      return `<div class="ach ${got ? "" : "locked"}">
        <div class="ach-medal">${medalSVG(a.icon, got, theme, 52)}</div>
        <div class="ach-name">${esc(a.name)}</div>
        <div class="muted small">${esc(a.description)}</div>
        <div class="ach-status ${got ? "" : "muted"}">${got ? "Unlocked" : "Locked"}</div>
      </div>`;
    }).join("")}
  </div>
  <h2 class="section-title">History</h2>
  <div class="stack">${store.state.history.length ? store.state.history.map(historyRow).join("") :
    `<div class="empty">${pawSVG(theme.accent2, 40)}<p>No history yet.</p></div>`}</div>`;
}

function recordChip(label, value, color) {
  return `<div class="rec"><div class="rec-val" style="color:${color}">${esc(value)}</div><div class="rec-lbl">${esc(label)}</div></div>`;
}

/* -------------------------------------------------------------- SETTINGS -- */

function settingsScreen(theme) {
  return `
  <h1 class="screen-title">Settings</h1>
  <div class="card-head"><h2>Theme</h2></div>
  <div class="theme-grid">
    ${THEMES.map((t) => `<button class="theme-card ${store.profile.themeId === t.id ? "sel" : ""}" data-action="set-theme" data-id="${t.id}">
      <span class="sw" style="background:${t.bg}"><i style="background:${t.accent}"></i><i style="background:${t.accent2}"></i><i style="background:${t.gold}"></i></span>
      <span class="theme-name">${esc(t.name)}</span>
      <span class="muted small">${esc(t.vibe)}</span>
    </button>`).join("")}
  </div>

  <div class="card">
    <div class="card-head"><h2>Your data</h2></div>
    <p class="muted small">Everything is stored on this device. Back it up or move it to another device.</p>
    <div class="btn-group wrap">
      <button class="btn btn-secondary" data-action="export-data">Export save</button>
      <button class="btn btn-secondary" data-action="import-data">Import save</button>
      <input type="file" id="save-file" accept="application/json,.json" hidden />
      <button class="btn btn-ghost danger" data-action="reset-data">Reset progress</button>
    </div>
  </div>

  <div class="card about">
    <div class="brand sm">${logoSVG(theme, 34)}<div><div class="brand-name">Meow<span>Fit</span></div></div></div>
    <p class="muted small">Version 4.0.0 · Installable PWA. Add to your home screen for a full-screen, offline-ready app.</p>
  </div>`;
}

/* --------------------------------------------------------------- MODALS --- */

function studioModal(theme) {
  const d = studioDraft;
  const previewCat = { name: d.name || "New Cat", art: draftToArt(d) };
  return `<div class="modal-card">
    <div class="modal-head"><h2>Companion Studio</h2><button class="icon-btn" data-action="close-modal">✕</button></div>
    <div class="studio-preview" id="studio-preview">${companionMarkup(previewCat, { size: 130, idle: true, accent: theme.accent })}</div>
    <input id="studio-name" class="input" maxlength="22" placeholder="Name your cat" value="${esc(d.name)}" />
    <div class="seg-label">Fur</div>
    <div class="swatches">${FUR_SWATCHES.map((c) => `<button class="sw-dot ${d.fur === c ? "on" : ""}" style="background:${c}" data-action="studio-fur" data-val="${c}"></button>`).join("")}</div>
    <div class="seg-label">Eyes</div>
    <div class="swatches">${EYE_SWATCHES.map((c) => `<button class="sw-dot ${d.eye === c ? "on" : ""}" style="background:${c}" data-action="studio-eye" data-val="${c}"></button>`).join("")}</div>
    <div class="seg-label">Pattern</div>
    <div class="segments">${PATTERNS.map((p) => `<button class="seg ${d.pattern === p.id ? "active" : ""}" data-action="studio-pattern" data-val="${p.id}">${p.label}</button>`).join("")}</div>
    <div class="seg-label">Accessory</div>
    <div class="segments">${ACCESSORIES.map((a) => `<button class="seg ${d.accessory === a.id ? "active" : ""}" data-action="studio-accessory" data-val="${a.id}">${a.label}</button>`).join("")}</div>
    <div class="modal-foot">
      <button class="btn btn-ghost" data-action="randomize-studio">Surprise me</button>
      <button class="btn btn-primary" data-action="save-studio">Save companion</button>
    </div>
  </div>`;
}

function draftToArt(d) {
  const art = {
    fur: d.fur, furShade: shade(d.fur, -0.18), ear: shade(d.fur, 0.22),
    eye: d.eye, nose: shade(d.fur, -0.05) === d.fur ? "#EF8FA6" : "#EF8FA6",
    pattern: d.pattern, accessory: d.accessory,
  };
  if (d.pattern === "tabby" || d.pattern === "tiger") art.stripe = shade(d.fur, -0.4);
  if (d.pattern === "spots") art.spot = shade(d.fur, -0.18);
  if (d.pattern === "mane") { art.mane = shade(d.fur, -0.12); art.maneShade = shade(d.fur, -0.3); }
  return art;
}

function builderModal() {
  const d = builderDraft;
  return `<div class="modal-card">
    <div class="modal-head"><h2>New workout</h2><button class="icon-btn" data-action="close-modal">✕</button></div>
    <input id="builder-name" class="input" maxlength="40" placeholder="Workout name" value="${esc(d.name)}" />
    <div id="builder-rows" class="stack tight">
      ${d.exercises.map((e, i) => `<div class="builder-row">
        <input class="input bx-name" data-i="${i}" placeholder="Exercise" value="${esc(e.name)}" />
        <input class="input bx-sets" data-i="${i}" type="number" min="1" max="12" value="${e.sets}" />
        <input class="input bx-reps" data-i="${i}" placeholder="reps" value="${esc(e.reps)}" />
        <button class="icon-btn" data-action="builder-remove" data-i="${i}">✕</button>
      </div>`).join("")}
    </div>
    <button class="btn btn-ghost btn-sm" data-action="builder-add">+ Add exercise</button>
    <div class="modal-foot">
      <button class="btn btn-ghost" data-action="close-modal">Cancel</button>
      <button class="btn btn-primary" data-action="save-builder">Save workout</button>
    </div>
  </div>`;
}

/* ----------------------------------------------------------------- shell -- */

function screenContent(theme) {
  switch (store.ui.screen) {
    case "train": return trainScreen(theme);
    case "session": return sessionScreen(theme);
    case "cats": return catsScreen(theme);
    case "awards": return awardsScreen(theme);
    case "settings": return settingsScreen(theme);
    default: return homeScreen(theme);
  }
}

function render() {
  const theme = store.theme;
  applyTheme(theme);
  const modal = store.ui.modal;
  const toast = store.ui.toast;
  const hideNav = store.ui.screen === "session";

  rootEl.innerHTML = `
    ${header(theme)}
    <main class="content ${hideNav ? "no-nav" : ""}">${screenContent(theme)}</main>
    ${hideNav ? "" : bottomNav()}
    ${modal ? `<div class="modal-overlay" data-action="overlay-close">
      ${modal === "studio" ? studioModal(theme) : modal === "builder" ? builderModal() : ""}</div>` : ""}
    ${toast ? `<div class="toast toast-${toast.kind}">${esc(toast.message)}</div>` : ""}
  `;
}

/* ------------------------------------------------------- studio preview -- */

function updateStudioPreview() {
  const el = document.getElementById("studio-preview");
  if (!el || !studioDraft) return;
  el.innerHTML = companionMarkup(
    { name: studioDraft.name || "New Cat", art: draftToArt(studioDraft) },
    { size: 130, idle: true, accent: store.theme.accent }
  );
  // reflect active swatch/seg states without full re-render
  document.querySelectorAll("[data-action='studio-fur']").forEach((b) =>
    b.classList.toggle("on", b.dataset.val === studioDraft.fur));
  document.querySelectorAll("[data-action='studio-eye']").forEach((b) =>
    b.classList.toggle("on", b.dataset.val === studioDraft.eye));
  document.querySelectorAll("[data-action='studio-pattern']").forEach((b) =>
    b.classList.toggle("active", b.dataset.val === studioDraft.pattern));
  document.querySelectorAll("[data-action='studio-accessory']").forEach((b) =>
    b.classList.toggle("active", b.dataset.val === studioDraft.accessory));
}

/* ---------------------------------------------------------- rest timer -- */

function startRest(sec) {
  restTimer.remaining = sec;
  restTimer.running = true;
  clearInterval(restTimer.interval);
  paintRest();
  restTimer.interval = setInterval(() => {
    restTimer.remaining -= 1;
    if (restTimer.remaining <= 0) {
      stopRest();
      store.toast("Rest over — next set!", "good");
      return;
    }
    paintRest();
  }, 1000);
}
function stopRest() {
  restTimer.running = false;
  restTimer.remaining = 0;
  clearInterval(restTimer.interval);
  paintRest();
}
function paintRest() {
  const el = document.getElementById("rest-display");
  if (el) el.textContent = fmtTime(restTimer.remaining);
}

/* --------------------------------------------------------- file helpers -- */

function downloadText(filename, text) {
  const blob = new Blob([text], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = filename;
  document.body.appendChild(a); a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function readFile(file) {
  return new Promise((resolve, reject) => {
    const fr = new FileReader();
    fr.onload = () => resolve(fr.result);
    fr.onerror = reject;
    fr.readAsText(file);
  });
}
function readImage(file) {
  return new Promise((resolve, reject) => {
    const fr = new FileReader();
    fr.onload = () => resolve(fr.result);
    fr.onerror = reject;
    fr.readAsDataURL(file);
  });
}

/* ------------------------------------------------------------- actions --- */

function findQuest(id) {
  const p = store.profile;
  return store.state.workouts.find((w) => w.id === id) ||
    p.dailyQuests.find((q) => q.id === id);
}

const handlers = {
  go: (el) => store.go(el.dataset.screen),
  "close-modal": () => store.closeModal(),
  "overlay-close": (el, ev) => { if (ev.target === el) store.closeModal(); },

  // goal form
  "goal-focus": (el) => { goalForm.focus = el.dataset.val; store.notify(); },
  "goal-days": (el) => { goalForm.days = Number(el.dataset.val); store.notify(); },
  "goal-intensity": (el) => { goalForm.intensity = el.dataset.val; store.notify(); },
  "generate-goal": () => {
    const ta = document.getElementById("goal-text");
    goalForm.text = ta ? ta.value : "";
    const plan = buildGoalPlan(goalForm);
    plan.forEach((w) => store.addWorkout(w));
    store.toast(`${plan.length}-day plan added to your workouts.`, "good");
    store.go("train");
  },

  // quests / workouts
  "refresh-daily": () => store.refreshDailyQuests(),
  "start-quest": (el) => {
    const q = findQuest(el.dataset.id);
    if (q) store.startSession(q);
  },
  "delete-workout": (el) => store.deleteWorkout(el.dataset.id),
  "import-paste": () => {
    const ta = document.getElementById("paste-text");
    const parsed = parseWorkoutPaste(ta ? ta.value : "");
    if (!parsed) { store.toast("Add lines like: Squat 4x8.", "warn"); return; }
    store.addWorkout(parsed);
    store.toast("Workout imported.", "good");
  },

  // builder modal
  "open-builder": () => {
    builderDraft = { name: "", exercises: [{ name: "", sets: 3, reps: "" }] };
    store.openModal("builder");
  },
  "builder-add": () => { syncBuilder(); builderDraft.exercises.push({ name: "", sets: 3, reps: "" }); store.notify(); },
  "builder-remove": (el) => {
    syncBuilder();
    builderDraft.exercises.splice(Number(el.dataset.i), 1);
    if (!builderDraft.exercises.length) builderDraft.exercises.push({ name: "", sets: 3, reps: "" });
    store.notify();
  },
  "save-builder": () => {
    syncBuilder();
    const exercises = builderDraft.exercises
      .filter((e) => e.name.trim())
      .map((e) => ({ id: uid(), name: e.name.trim(), targetSets: Math.max(1, Number(e.sets) || 1), targetReps: e.reps.trim() }));
    if (!exercises.length) { store.toast("Add at least one exercise.", "warn"); return; }
    store.addWorkout({ name: builderDraft.name.trim() || "Custom Quest", customQuest: true, exercises });
    store.toast("Workout saved.", "good");
    store.closeModal();
  },

  // session
  "toggle-set": (el) => store.toggleSet(el.dataset.ex, Number(el.dataset.set)),
  "cancel-session": () => { stopRest(); store.cancelSession(); },
  "finish-session": () => { stopRest(); store.finishSession(); },
  rest: (el) => startRest(Number(el.dataset.sec)),
  "rest-stop": () => stopRest(),

  // cats
  "select-cat": (el) => store.selectCat(el.dataset.id),
  "buy-cat": (el) => {
    const cat = store.allCats.find((c) => c.id === el.dataset.id);
    if (cat) store.buyCat(cat);
  },
  "delete-cat": (el) => store.deleteCustomCat(el.dataset.id),

  // studio
  "open-studio": () => {
    studioDraft = { name: "", fur: FUR_SWATCHES[1], eye: EYE_SWATCHES[0], pattern: "tabby", accessory: "none" };
    store.openModal("studio");
  },
  "studio-fur": (el) => { syncStudioName(); studioDraft.fur = el.dataset.val; updateStudioPreview(); },
  "studio-eye": (el) => { syncStudioName(); studioDraft.eye = el.dataset.val; updateStudioPreview(); },
  "studio-pattern": (el) => { syncStudioName(); studioDraft.pattern = el.dataset.val; updateStudioPreview(); },
  "studio-accessory": (el) => { syncStudioName(); studioDraft.accessory = el.dataset.val; updateStudioPreview(); },
  "randomize-studio": () => {
    syncStudioName();
    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
    studioDraft.fur = pick(FUR_SWATCHES);
    studioDraft.eye = pick(EYE_SWATCHES);
    studioDraft.pattern = pick(PATTERNS).id;
    studioDraft.accessory = pick(ACCESSORIES).id;
    store.openModal("studio"); // re-render to refresh swatch states
  },
  "save-studio": () => {
    syncStudioName();
    const name = (studioDraft.name || "").trim() || "Custom Cat";
    store.addCustomCat({ name, art: draftToArt(studioDraft) });
    store.closeModal();
    store.go("cats");
  },
  "upload-art": () => { const f = document.getElementById("art-file"); if (f) f.click(); },

  // settings
  "set-theme": (el) => store.setTheme(el.dataset.id),
  "export-data": () => { downloadText(`meowfit-save-${Date.now()}.json`, store.exportData()); store.toast("Save exported.", "good"); },
  "import-data": () => { const f = document.getElementById("save-file"); if (f) f.click(); },
  "reset-data": () => {
    if (confirm("Reset all Meow Fit progress on this device? This cannot be undone.")) store.resetData();
  },
};

function syncStudioName() {
  const n = document.getElementById("studio-name");
  if (n && studioDraft) studioDraft.name = n.value;
}
function syncBuilder() {
  if (!builderDraft) return;
  const nameEl = document.getElementById("builder-name");
  if (nameEl) builderDraft.name = nameEl.value;
  document.querySelectorAll(".bx-name").forEach((el) => { const i = +el.dataset.i; if (builderDraft.exercises[i]) builderDraft.exercises[i].name = el.value; });
  document.querySelectorAll(".bx-sets").forEach((el) => { const i = +el.dataset.i; if (builderDraft.exercises[i]) builderDraft.exercises[i].sets = el.value; });
  document.querySelectorAll(".bx-reps").forEach((el) => { const i = +el.dataset.i; if (builderDraft.exercises[i]) builderDraft.exercises[i].reps = el.value; });
}

/* -------------------------------------------------------------- mounting -- */

export function mountApp(el) {
  rootEl = el;

  rootEl.addEventListener("click", (ev) => {
    const target = ev.target.closest("[data-action]");
    if (!target) return;
    const action = target.dataset.action;
    const fn = handlers[action];
    if (fn) { ev.preventDefault(); fn(target, ev); }
  });

  // file inputs (change events)
  rootEl.addEventListener("change", async (ev) => {
    if (ev.target.id === "art-file" && ev.target.files[0]) {
      try {
        const dataUrl = await readImage(ev.target.files[0]);
        store.addCustomCat({ name: "My Photo Cat", art: { image: dataUrl } });
        store.go("cats");
      } catch { store.toast("Could not read that image.", "warn"); }
      ev.target.value = "";
    }
    if (ev.target.id === "save-file" && ev.target.files[0]) {
      try {
        const text = await readFile(ev.target.files[0]);
        store.importData(text);
      } catch { store.toast("Could not read that file.", "warn"); }
      ev.target.value = "";
    }
  });

  store.subscribe(render);
  render();
}
