// Meow Fit — reactive store with localStorage persistence.

import {
  THEMES, DEFAULT_THEME_ID, CATS, STARTER_WORKOUTS, ACHIEVEMENTS,
  getLevel, calcRewards, todayKey, daysBetween, uid,
  createDailyQuests, dailyExpired,
} from "./data.js";

const STORAGE_KEY = "meowfit_pwa_v1";

const DEFAULT_PROFILE = {
  xp: 0, fish: 0, streak: 0, bestStreak: 0,
  lastWorkoutDate: null, completedWorkouts: 0, totalSets: 0,
  selectedCat: "kitten", unlockedCats: ["kitten"],
  themeId: DEFAULT_THEME_ID,
  dailyQuests: [], dailyQuestGeneratedAt: null,
  earnedAchievements: [],
  records: { mostSetsWorkout: 0, bestWorkoutName: "", mostXpWorkout: 0, mostFishWorkout: 0 },
};

function defaultState() {
  return {
    workouts: STARTER_WORKOUTS.map((w) => ({ ...w, exercises: w.exercises.map((e) => ({ id: uid(), ...e })) })),
    history: [],
    customCats: [],
    session: null,
    profile: { ...DEFAULT_PROFILE, records: { ...DEFAULT_PROFILE.records } },
  };
}

function deepMergeProfile(saved) {
  return {
    ...DEFAULT_PROFILE,
    ...(saved || {}),
    records: { ...DEFAULT_PROFILE.records, ...((saved && saved.records) || {}) },
    unlockedCats: (saved && saved.unlockedCats) || ["kitten"],
    earnedAchievements: (saved && saved.earnedAchievements) || [],
  };
}

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    const base = defaultState();
    return {
      workouts: Array.isArray(parsed.workouts) ? parsed.workouts : base.workouts,
      history: Array.isArray(parsed.history) ? parsed.history : [],
      customCats: Array.isArray(parsed.customCats) ? parsed.customCats : [],
      session: parsed.session || null,
      profile: deepMergeProfile(parsed.profile),
    };
  } catch (e) {
    console.warn("Meow Fit: failed to load save, starting fresh.", e);
    return defaultState();
  }
}

class Store {
  constructor() {
    this.state = load();
    this.ui = { screen: "home", toast: null, modal: null };
    this.listeners = new Set();
    this.ensureDailyQuests(true);
  }

  /* -------------------------------------------------- pub/sub + persist -- */
  subscribe(fn) { this.listeners.add(fn); return () => this.listeners.delete(fn); }
  notify() { this.persist(); this.listeners.forEach((fn) => fn(this)); }
  persist() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state)); } catch (e) { /* quota */ }
  }

  /* ----------------------------------------------------------- getters -- */
  get profile() { return this.state.profile; }
  get level() { return getLevel(this.state.profile.xp); }
  get theme() { return THEMES.find((t) => t.id === this.state.profile.themeId) || THEMES[0]; }
  get allCats() { return [...CATS, ...this.state.customCats]; }
  get selectedCat() {
    return this.allCats.find((c) => c.id === this.state.profile.selectedCat) || CATS[0];
  }
  isUnlocked(id) { return this.state.profile.unlockedCats.includes(id); }

  /* --------------------------------------------------------- UI actions -- */
  go(screen) { this.ui.screen = screen; this.ui.modal = null; this.notify(); }
  openModal(modal) { this.ui.modal = modal; this.notify(); }
  closeModal() { this.ui.modal = null; this.notify(); }
  toast(message, kind = "info") {
    this.ui.toast = { message, kind, id: uid() };
    this.notify();
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => { this.ui.toast = null; this.notify(); }, 3200);
  }

  /* ---------------------------------------------------- profile actions -- */
  setTheme(id) { this.state.profile.themeId = id; this.notify(); }

  selectCat(id) {
    if (!this.isUnlocked(id)) { this.toast("Unlock this companion first.", "warn"); return; }
    this.state.profile.selectedCat = id;
    this.checkAchievements();
    this.notify();
  }

  buyCat(cat) {
    const p = this.state.profile;
    if (this.isUnlocked(cat.id)) { this.selectCat(cat.id); return; }
    if (this.level < cat.level) { this.toast(`Reach level ${cat.level} to unlock ${cat.name}.`, "warn"); return; }
    if (p.fish < cat.cost) { this.toast(`Need ${cat.cost - p.fish} more fish for ${cat.name}.`, "warn"); return; }
    p.fish -= cat.cost;
    p.unlockedCats = [...p.unlockedCats, cat.id];
    p.selectedCat = cat.id;
    this.toast(`${cat.name} joined your crew!`, "good");
    this.checkAchievements();
    this.notify();
  }

  /* ----------------------------------------------- custom companions ---- */
  addCustomCat(cat) {
    const id = cat.id || "custom_" + uid();
    const entry = { ...cat, id, custom: true, level: 1, cost: 0, perk: cat.perk || "Your design" };
    this.state.customCats = [entry, ...this.state.customCats];
    if (!this.state.profile.unlockedCats.includes(id)) {
      this.state.profile.unlockedCats = [...this.state.profile.unlockedCats, id];
    }
    this.state.profile.selectedCat = id;
    this.toast(`${entry.name} created and equipped!`, "good");
    this.checkAchievements();
    this.notify();
    return entry;
  }

  deleteCustomCat(id) {
    this.state.customCats = this.state.customCats.filter((c) => c.id !== id);
    this.state.profile.unlockedCats = this.state.profile.unlockedCats.filter((c) => c !== id);
    if (this.state.profile.selectedCat === id) this.state.profile.selectedCat = "kitten";
    this.notify();
  }

  /* --------------------------------------------------- workout actions -- */
  addWorkout(workout) {
    const w = { ...workout, id: workout.id || uid() };
    this.state.workouts = [w, ...this.state.workouts.filter((x) => x.id !== w.id)];
    this.notify();
    return w;
  }
  deleteWorkout(id) {
    this.state.workouts = this.state.workouts.filter((w) => w.id !== id);
    this.notify();
  }

  /* --------------------------------------------------- daily quests ----- */
  ensureDailyQuests(silent = false) {
    const p = this.state.profile;
    if (!p.dailyQuests.length || dailyExpired(p.dailyQuestGeneratedAt)) {
      p.dailyQuests = createDailyQuests();
      p.dailyQuestGeneratedAt = new Date().toISOString();
      if (!silent) this.notify();
    }
  }
  refreshDailyQuests() {
    this.state.profile.dailyQuests = createDailyQuests();
    this.state.profile.dailyQuestGeneratedAt = new Date().toISOString();
    this.toast("Fresh daily quests rolled.", "good");
    this.notify();
  }

  /* ---------------------------------------------------- session flow ---- */
  startSession(workout) {
    this.state.session = {
      workout: { ...workout, exercises: workout.exercises.map((e) => ({ ...e })) },
      done: {},          // exerciseId -> count of sets completed
      startedAt: Date.now(),
    };
    this.ui.screen = "session";
    this.notify();
  }

  toggleSet(exerciseId, setIndex) {
    const s = this.state.session;
    if (!s) return;
    const current = s.done[exerciseId] || 0;
    // clicking a set toggles "completed up to and including this set"
    s.done[exerciseId] = current === setIndex + 1 ? setIndex : setIndex + 1;
    this.notify();
  }

  sessionSetsDone() {
    const s = this.state.session;
    if (!s) return 0;
    return Object.values(s.done).reduce((a, b) => a + b, 0);
  }

  cancelSession() { this.state.session = null; this.ui.screen = "train"; this.notify(); }

  finishSession() {
    const s = this.state.session;
    if (!s) return;
    const setsDone = this.sessionSetsDone();
    if (setsDone <= 0) { this.toast("Log at least one set to finish.", "warn"); return; }

    const p = this.state.profile;
    const date = todayKey();
    const gap = p.lastWorkoutDate ? daysBetween(p.lastWorkoutDate, date) : null;
    const nextStreak = p.lastWorkoutDate === date ? p.streak : gap === 1 ? p.streak + 1 : 1;
    const r = calcRewards(s.workout, setsDone, nextStreak);
    const oldLevel = getLevel(p.xp);
    const newXp = p.xp + r.xp;
    const newLevel = getLevel(newXp);
    const cat = this.selectedCat;

    p.xp = newXp;
    p.fish += r.fish;
    p.streak = nextStreak;
    p.bestStreak = Math.max(p.bestStreak, nextStreak);
    p.lastWorkoutDate = date;
    p.completedWorkouts += 1;
    p.totalSets += setsDone;
    p.records = {
      mostSetsWorkout: Math.max(p.records.mostSetsWorkout || 0, setsDone),
      bestWorkoutName: setsDone > (p.records.mostSetsWorkout || 0) ? s.workout.name : p.records.bestWorkoutName,
      mostXpWorkout: Math.max(p.records.mostXpWorkout || 0, r.xp),
      mostFishWorkout: Math.max(p.records.mostFishWorkout || 0, r.fish),
    };

    this.state.history = [
      {
        id: uid(), date, completedAt: new Date().toLocaleString(),
        workoutName: s.workout.name, setsDone, setsTarget: r.totalTarget,
        xp: r.xp, fish: r.fish, full: r.full,
        catName: cat.name, catId: cat.id,
      },
      ...this.state.history.slice(0, 49),
    ];

    // one-off quests are consumed; named library workouts stay.
    if (s.workout.dailyQuest || s.workout.questDifficulty) {
      this.state.workouts = this.state.workouts.filter((w) => w.id !== s.workout.id);
    }

    this.state.session = null;
    this.ui.screen = "home";

    const newAch = this.checkAchievements();
    const leveled = newLevel > oldLevel;
    let msg = `Workout complete! +${r.xp} XP · +${r.fish} fish`;
    if (leveled) msg = `Level ${newLevel}! +${r.xp} XP · +${r.fish} fish`;
    this.toast(msg, "good");
    if (newAch.length) {
      setTimeout(() => this.toast(`Achievement: ${newAch[0].name}!`, "good"), 1200);
    }
    this.notify();
  }

  /* --------------------------------------------------- achievements ----- */
  earnedAchievements() {
    return ACHIEVEMENTS.filter((a) => a.test(this.state));
  }
  checkAchievements() {
    const earned = this.earnedAchievements().map((a) => a.id);
    const known = this.state.profile.earnedAchievements || [];
    const fresh = earned.filter((id) => !known.includes(id));
    if (fresh.length) this.state.profile.earnedAchievements = [...known, ...fresh];
    return ACHIEVEMENTS.filter((a) => fresh.includes(a.id));
  }

  /* --------------------------------------------------- data import/export */
  exportData() {
    return JSON.stringify({ app: "meowfit", exportedAt: new Date().toISOString(), state: this.state }, null, 2);
  }
  importData(json) {
    try {
      const parsed = JSON.parse(json);
      const incoming = parsed.state || parsed;
      const base = defaultState();
      this.state = {
        workouts: Array.isArray(incoming.workouts) ? incoming.workouts : base.workouts,
        history: Array.isArray(incoming.history) ? incoming.history : [],
        customCats: Array.isArray(incoming.customCats) ? incoming.customCats : [],
        session: null,
        profile: deepMergeProfile(incoming.profile),
      };
      this.ensureDailyQuests(true);
      this.toast("Save imported successfully.", "good");
      this.notify();
      return true;
    } catch (e) {
      this.toast("That file could not be read.", "warn");
      return false;
    }
  }
  resetData() {
    this.state = defaultState();
    this.ensureDailyQuests(true);
    this.toast("Progress reset.", "info");
    this.notify();
  }
}

export const store = new Store();
