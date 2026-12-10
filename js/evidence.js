// All entries come from verified, owner-supplied config; unavailable content stays hidden.
export async function renderEvidence(data, safeURL) {
  const root = document.getElementById("project-evidence");
  if (!root) return;
  const make = (tag, text) => {
    const el = document.createElement(tag);
    if (text) el.textContent = text;
    return el;
  };
  function section(title) {
    const el = make("section");
    el.append(make("h2", title));
    root.append(el);
    root.hidden = false;
    return el;
  }
  for (const entry of data.sections || []) {
    if (!entry.title || !entry.text) continue;
    section(entry.title).append(make("p", entry.text));
  }
  // Galleries can hold desktop/mobile screens, diagrams, A/B comparisons and test evidence.
  const figures = await Promise.all(
    (data.gallery || []).map(async (item) => {
      const url = safeURL(item.src);
      if (!url) return null;
      const img = new Image();
      img.alt = item.alt || item.caption || "Project screenshot";
      img.src = url;
      try {
        await img.decode();
      } catch {
        return null;
      }
      const figure = make("figure");
      figure.append(img);
      if (item.caption) figure.append(make("figcaption", item.caption));
      return figure;
    }),
  );
  if (figures.some(Boolean)) {
    const gallery = make("div");
    gallery.className = "evidence-gallery";
    gallery.append(...figures.filter(Boolean));
    section("Project evidence").append(gallery);
  }
  for (const item of data.artifacts || []) {
    const url = safeURL(item.src);
    if (!url || !item.label) continue;
    // Downloads can link to owner-verified external work; inline code/video is local only.
    if (item.kind === "code") {
      if (new URL(url).origin !== location.origin) continue;
      try {
        const response = await fetch(url);
        if (!response.ok) continue;
        const text = await response.text();
        if (text.length > 100000) continue;
        const pre = make("pre"),
          code = make("code", text);
        pre.append(code);
        section(item.label).append(pre);
      } catch {}
    } else if (
      item.kind === "video" &&
      new URL(url).origin === location.origin
    ) {
      const video = make("video");
      video.controls = true;
      video.preload = "metadata";
      video.playsInline = true;
      video.src = url;
      if (item.captions) {
        const track = make("track");
        track.kind = "captions";
        track.srclang = "en";
        track.label = "English";
        track.src = safeURL(item.captions) || "";
        video.append(track);
      }
      video.addEventListener(
        "loadedmetadata",
        () => section(item.label).append(video),
        { once: true },
      );
    } else {
      if (new URL(url).origin === location.origin) {
        try {
          if (!(await fetch(url, { method: "HEAD" })).ok) continue;
        } catch {
          continue;
        }
      }
      const a = make("a", item.label);
      a.href = url;
      a.className = "button";
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      if (new URL(url).origin === location.origin) a.download = "";
      section("Project documents").append(a);
    }
  }
}
