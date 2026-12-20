export const readJSON = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

export const writeJSON = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable */
  }
};

export const saveSubmission = (key, entry) => {
  const list = readJSON(key, []);
  list.unshift({ id: Date.now(), createdAt: new Date().toISOString(), ...entry });
  writeJSON(key, list);
  return list;
};
