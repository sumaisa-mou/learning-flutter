const KEY = "learning-flutter-progress-v1";

const EMPTY = { quiz: {}, challenge: {} };

export function loadProgress() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...EMPTY, ...JSON.parse(raw) } : structuredClone(EMPTY);
  } catch {
    return structuredClone(EMPTY);
  }
}

export function saveProgress(progress) {
  try {
    localStorage.setItem(KEY, JSON.stringify(progress));
  } catch {
    return;
  }
}

export function resetProgress() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    return;
  }
}

export function isLessonDone(progress, id) {
  return Boolean(progress.quiz[id] && progress.challenge[id]);
}
