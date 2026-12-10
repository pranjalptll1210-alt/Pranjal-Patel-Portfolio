try {
  const t = JSON.parse(localStorage.getItem("pp:theme"));
  if (["default", "chrome", "creative", "graphic"].includes(t))
    document.documentElement.dataset.theme = t;
} catch {}
