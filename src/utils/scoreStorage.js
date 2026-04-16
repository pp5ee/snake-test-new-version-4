const STORAGE_KEY = 'snake-game-scores';
const MAX_HISTORY = 10;

export const saveScore = (score) => {
  if (typeof score !== 'number' || score < 0) return;

  const history = loadScoreHistory();
  const newRecord = {
    score,
    date: new Date().toISOString(),
  };

  history.unshift(newRecord);

  // Keep only the last MAX_HISTORY records
  const trimmedHistory = history.slice(0, MAX_HISTORY);

  localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmedHistory));
};

export const loadScoreHistory = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return [];
    return JSON.parse(data);
  } catch {
    return [];
  }
};

export const clearScoreHistory = () => {
  localStorage.removeItem(STORAGE_KEY);
};

export const getHighestScore = () => {
  const history = loadScoreHistory();
  if (history.length === 0) return 0;
  return Math.max(...history.map((r) => r.score));
};