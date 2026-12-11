// All entries come from verified, owner-supplied config; unavailable content stays hidden.
export async function renderEvidence(data, safeURL, root = document.getElementById("project-evidence")) {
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
  for (const group of data.groups || []) {
    const block = section(group.title);
    block.className = "evidence-course";
    block.append(make("p", group.text));
    const attribution = make("p", group.attribution);
    attribution.className = "evidence-attribution";
    block.append(attribution);
    await renderEvidence({ gallery: group.gallery, artifacts: group.artifacts }, safeURL, block);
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
      if (["desktop", "mobile"].includes(item.device)) figure.className = `device-capture device-${item.device}`;
      const button = make("button");
      button.type = "button";
      button.className = "evidence-expand";
      button.append(img, make("span", "Enlarge image"));
      button.addEventListener("click", () => openEvidenceViewer({ ...item, url, kind: "image", label: item.caption || img.alt }, button));
      figure.append(button);
      if (item.caption) figure.append(make("figcaption", item.caption));
      return figure;
    }),
  );
  if (figures.some(Boolean)) {
    const gallery = make("div");
    gallery.className = "evidence-gallery";
    if ((data.gallery || []).some(item => item.device)) gallery.classList.add("device-gallery");
    gallery.append(...figures.filter(Boolean));
    section("Project evidence").append(gallery);
  }
  let documents;
  for (const item of data.artifacts || []) {
    const url = safeURL(item.src);
    if (!url || !item.label) continue;
    // Downloads can link to owner-verified external work; inline code/video is local only.
    if (item.kind === "pdf") {
      if (new URL(url).origin !== location.origin) continue;
      const block = section("Selected presentation slides");
      block.append(make("p", item.summary));
      block.append(make("p", `Original source slides: ${item.slides}. Original slide numbering is retained.`));
      const actions = make("div");
      actions.className = "artifact-downloads";
      const view = make("button", item.label);
      view.type = "button";
      view.className = "button primary";
      view.addEventListener("click", () => openEvidenceViewer({ ...item, url }, view));
      actions.append(view, documentLink(url, "Open PDF in new tab"), documentLink(url, "Download PDF", true));
      block.append(actions);
    } else if (item.kind === "code") {
      if (new URL(url).origin !== location.origin) continue;
      try {
        const response = await fetch(url);
        if (!response.ok) continue;
        const text = await response.text();
        if (text.length > 100000) continue;
        const pre = make("pre"),
          code = make("code", text);
        pre.tabIndex = 0;
        pre.setAttribute("role", "region");
        pre.setAttribute("aria-label", item.label);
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
      documents ??= section("Project documents");
      documents.append(a);
    }
  }
}

function documentLink(url, label, download = false) {
  const a = document.createElement("a");
  a.href = url;
  a.className = "button";
  a.textContent = label;
  if (download) a.download = "";
  else { a.target = "_blank"; a.rel = "noopener noreferrer"; }
  return a;
}

function openEvidenceViewer(item, trigger) {
  const dialog = document.createElement("dialog");
  dialog.className = "evidence-viewer";
  dialog.setAttribute("aria-labelledby", "evidence-viewer-title");
  const heading = document.createElement("div");
  heading.className = "dialog-heading";
  const title = document.createElement("h2");
  title.id = "evidence-viewer-title";
  title.textContent = item.label;
  const close = document.createElement("button");
  close.type = "button";
  close.textContent = "Close ×";
  close.setAttribute("aria-label", "Close evidence viewer");
  close.addEventListener("click", () => dialog.close());
  heading.append(title, close);
  dialog.append(heading);
  if (item.summary) {
    const summary = document.createElement("p");
    summary.textContent = item.summary;
    dialog.append(summary);
  }
  const actions = document.createElement("div");
  actions.className = "artifact-downloads";
  actions.append(documentLink(item.url, item.kind === "pdf" ? "Open PDF in new tab" : "Open full-size image"), documentLink(item.url, "Download"));
  dialog.append(actions);
  if (item.kind === "pdf") {
    const hint = document.createElement("p");
    hint.textContent = "Use the PDF controls to navigate or zoom. If your browser cannot display the document, use the open or download links above. A text overview is provided above the viewer.";
    dialog.append(hint);
    const frame = document.createElement("iframe");
    frame.title = item.label + " — selected presentation slides";
    frame.src = item.url;
    dialog.append(frame);
  } else {
    const image = new Image();
    image.src = item.url;
    image.alt = item.alt;
    dialog.append(image);
  }
  dialog.addEventListener("close", () => { dialog.remove(); trigger.focus(); }, { once: true });
  document.body.append(dialog);
  dialog.showModal();
  close.focus();
}
