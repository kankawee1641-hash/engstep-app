const STORAGE_KEY = 'engstep_user_state_v1';

const DEFAULT_STATE = {
  xp: 0,
  streak: 1,
  lastActiveDate: null,
  dailyGoalXp: 50,
  dailyXp: 0,
  vocabSrs: {}, // { [id]: { due: timestamp, intervalDays: number, reps: number } }
  grammarDone: {}, // { [id]: { score: number, total: number } }
  listeningDone: {}, // { [id]: boolean }
  speakingDone: {}, // { [id]: number }
  writingDrafts: {}, // { [id]: string }
  examHistory: [], // [{ id, title, score, total, date }]
  settings: {
    theme: 'light',
    speechRate: 0.85,
    geminiApiKey: ''
  }
};

function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const init = structuredClone(DEFAULT_STATE);
      init.lastActiveDate = todayStr();
      saveState(init);
      return init;
    }
    const parsed = JSON.parse(raw);
    const merged = {
      ...structuredClone(DEFAULT_STATE),
      ...parsed,
      settings: { ...DEFAULT_STATE.settings, ...(parsed.settings || {}) }
    };
    updateDailyStreak(merged);
    return merged;
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

export function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function updateDailyStreak(state) {
  const today = todayStr();
  if (!state.lastActiveDate) {
    state.lastActiveDate = today;
    state.streak = 1;
    state.dailyXp = 0;
    return;
  }
  if (state.lastActiveDate === today) return;

  const prev = new Date(state.lastActiveDate);
  const curr = new Date(today);
  const diffDays = Math.round((curr - prev) / (1000 * 60 * 60 * 24));
  if (diffDays === 1) {
    state.streak += 1;
  } else if (diffDays > 1) {
    state.streak = 1;
  }
  state.lastActiveDate = today;
  state.dailyXp = 0;
  saveState(state);
}

export function addXp(state, amount) {
  updateDailyStreak(state);
  state.xp += amount;
  state.dailyXp += amount;
  saveState(state);
}

export function reviewVocabCard(state, wordId, rating) {
  const now = Date.now();
  const prev = state.vocabSrs[wordId] || { due: now, intervalDays: 0, reps: 0 };
  let nextDays = 1;
  let reps = prev.reps + 1;

  if (rating === 'again') {
    nextDays = 0; // due in 5 minutes
    reps = 0;
  } else if (rating === 'hard') {
    nextDays = Math.max(1, Math.round((prev.intervalDays || 1) * 1.2));
  } else if (rating === 'good') {
    nextDays = prev.reps === 0 ? 1 : prev.reps === 1 ? 3 : Math.round(prev.intervalDays * 2);
  } else if (rating === 'easy') {
    nextDays = prev.reps === 0 ? 4 : Math.round((prev.intervalDays || 2) * 2.5);
  }

  const due = rating === 'again' ? now + 5 * 60 * 1000 : now + nextDays * 24 * 60 * 60 * 1000;
  state.vocabSrs[wordId] = { due, intervalDays: nextDays, reps };
  addXp(state, rating === 'again' ? 2 : 5);
}

export function exportBackupJson(state) {
  return JSON.stringify(state, null, 2);
}

export function importBackupJson(jsonText) {
  const parsed = JSON.parse(jsonText);
  if (typeof parsed !== 'object' || parsed === null || typeof parsed.xp !== 'number') {
    throw new Error('ไฟล์สำรองข้อมูลไม่ถูกต้อง');
  }
  const merged = {
    ...structuredClone(DEFAULT_STATE),
    ...parsed,
    settings: { ...DEFAULT_STATE.settings, ...(parsed.settings || {}) }
  };
  saveState(merged);
  return merged;
}

export function resetAllData() {
  const fresh = structuredClone(DEFAULT_STATE);
  fresh.lastActiveDate = todayStr();
  saveState(fresh);
  return fresh;
}
