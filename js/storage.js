export const storage = {
  get(key, fallback = null) {
    try {
      return JSON.parse(localStorage.getItem(`pp:${key}`)) ?? fallback;
    } catch {
      return fallback;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(`pp:${key}`, JSON.stringify(value));
    } catch {
      /* Storage may be disabled. */
    }
  },
  remove(key) {
    try {
      localStorage.removeItem(`pp:${key}`);
    } catch {}
  },
};
export function track(event) {
  if (!storage.get("analytics-consent", false)) return;
  const counts = storage.get("aggregate-events", {});
  counts[event] = (counts[event] || 0) + 1;
  storage.set("aggregate-events", counts);
}
