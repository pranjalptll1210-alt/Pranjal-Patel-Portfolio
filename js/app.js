import { renderEvidence } from "./evidence.js";
import { profile, evidence } from "./config.js";
import { storage, track } from "./storage.js";
const $ = (selector) => document.querySelector(selector);
const root = document.documentElement;
const base = new URL("../", import.meta.url);
const themes = ["default", "chrome", "creative", "graphic"];
export function openDialog(dialog) {
  if (!dialog) return;
  dialog.showModal();
}
document.querySelectorAll("dialog").forEach((dialog) => {
  dialog.addEventListener("click", (e) => {
    if (e.target.closest("[data-close]")) dialog.close();
  });
});
function safeURL(value) {
  if (!value) return null;
  try {
    const url = new URL(value, base);
    return ["https:", "http:"].includes(url.protocol) ? url.href : null;
  } catch {
    return null;
  }
}
function setTheme(theme) {
  if (!themes.includes(theme)) return false;
  root.dataset.theme = theme;
  storage.set("theme", theme);
  track(`theme:${theme}`);
  const themeNames = {
    default: "Contemporary Editorial · Porcelain & cobalt",
    chrome: "Liquid Chrome",
    creative: "Creative Tech · Lavender",
    graphic: "Graphic Editorial",
  };
  if ($("#theme-status"))
    $("#theme-status").textContent = `Current theme: ${themeNames[theme]}`;
  document
    .querySelectorAll("[data-theme-choice]")
    .forEach((button) =>
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.themeChoice === theme),
      ),
    );
  return true;
}
setTheme(themes.includes(root.dataset.theme) ? root.dataset.theme : "default");
$("#theme-toggle")?.addEventListener("click", () =>
  openDialog($("#theme-dialog")),
);
document
  .querySelectorAll("[data-theme-choice]")
  .forEach((button) =>
    button.addEventListener("click", () =>
      setTheme(button.dataset.themeChoice),
    ),
  );
$("#reset-theme")?.addEventListener("click", () => setTheme("default"));
function resume() {
  track("resume-click");
  const url = safeURL(profile.resume);
  if (url) window.open(url, "_blank", "noopener,noreferrer");
  else openDialog($("#resume-dialog"));
}
document
  .querySelectorAll("[data-resume]")
  .forEach((button) => button.addEventListener("click", resume));
const resumeURL = safeURL(profile.resume);
if (resumeURL) {
  document
    .querySelectorAll("[data-resume-view], [data-resume-download]")
    .forEach((a) => (a.href = resumeURL));
  document
    .querySelectorAll(".resume-actions")
    .forEach((el) => (el.hidden = false));
  const download = document.createElement("a");
  download.href = resumeURL;
  download.download = "Pranjal-Patel-Resume.pdf";
  download.textContent = "Download résumé PDF";
  ($(".contact-links") || $(".case-navigation"))?.append(download);
}
const backToTop = document.createElement("button");
backToTop.className = "back-to-top";
backToTop.id = "back-to-top";
backToTop.type = "button";
backToTop.setAttribute("aria-label", "Back to top");
backToTop.innerHTML =
  '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20V4m-7 7 7-7 7 7"/></svg>';
backToTop.hidden = true;
document.body.append(backToTop);
let gameInView = false;
function updateBackToTop() {
  backToTop.hidden = scrollY < 400 || gameInView;
}
window.addEventListener("scroll", updateBackToTop, { passive: true });
if ($("#game-panel"))
  new IntersectionObserver((entries) => {
    gameInView = entries[0].isIntersecting && !$("#game-panel").hidden;
    updateBackToTop();
  }).observe($("#game-panel"));
backToTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "instant"
      : "smooth",
  });
  $(".site-header a")?.focus({ preventScroll: true });
});
updateBackToTop();
const menu = $(".menu-toggle");
menu?.addEventListener("click", () => {
  const open = menu.getAttribute("aria-expanded") !== "true";
  menu.setAttribute("aria-expanded", String(open));
  $("#navigation").classList.toggle("is-open", open);
});
$("#navigation")?.addEventListener("click", (e) => {
  if (e.target.closest("a, [data-resume]")) {
    menu?.setAttribute("aria-expanded", "false");
    $("#navigation").classList.remove("is-open");
  }
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menu?.getAttribute("aria-expanded") === "true") {
    menu.click();
    menu.focus();
  }
});
if ($("#email-link") && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email)) {
  $("#email-link").href = `mailto:${profile.email}`;
  $("#email-link").hidden = false;
}
if (profile.photo && $("#profile-photo")) {
  const img = new Image();
  img.src = safeURL(profile.photo);
  img.alt = "Pranjal Patel";
  img.loading = "lazy";
  img.addEventListener("error", () => img.remove());
  $("#profile-photo").append(img);
}
if ($("#year")) $("#year").textContent = new Date().getFullYear();
document.querySelectorAll("[data-filter]").forEach((button) =>
  button.addEventListener("click", () => {
    document
      .querySelectorAll("[data-filter]")
      .forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
    let count = 0;
    document.querySelectorAll("[data-roles]").forEach((project) => {
      const show =
        button.dataset.filter === "All" ||
        project.dataset.roles.split(",").includes(button.dataset.filter);
      project.hidden = !show;
      if (show) count++;
    });
    $("#filter-status").textContent =
      `${count} projects shown for ${button.textContent}.`;
  }),
);
let game;
let loadingGame;
async function launchGame() {
  if (!$("#game-panel")) {
    window.location.assign(new URL("index.html#play", base));
    return;
  }
  $("#game-panel").hidden = false;
  $("#launch-game").setAttribute("aria-expanded", "true");
  $("#play").scrollIntoView({
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "instant"
      : "smooth",
  });
  try {
    loadingGame ??= import("../game/runner.js");
    const module = await loadingGame;
    game ??= module.createGame();
    $("#start-game").focus({ preventScroll: true });
  } catch {
    $("#game-status").textContent =
      "The game could not load. Please refresh and try again.";
    loadingGame = null;
  }
}
$("#launch-game")?.addEventListener("click", launchGame);
$("#game-toggle")?.addEventListener("click", launchGame);
$("#close-game")?.addEventListener("click", () => {
  game?.pause();
  $("#game-panel").hidden = true;
  $("#launch-game").setAttribute("aria-expanded", "false");
  $("#launch-game").focus();
});
const history = [];
let historyIndex = 0;
const output = $("#terminal-output");
function print(text) {
  const p = document.createElement("p");
  p.textContent = text;
  output.append(p);
  while (output.children.length > 100) output.firstChild.remove();
  output.scrollTop = output.scrollHeight;
}
function navigate(id) {
  $("#terminal-dialog").close();
  const target = $(`#${id}`);
  if (target) {
    target.scrollIntoView();
    target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
  } else window.location.assign(new URL(`index.html#${id}`, base));
}
function command(raw) {
  const cmd = raw.trim().toLowerCase().replace(/\s+/g, " ");
  if (!cmd) return;
  history.push(raw);
  historyIndex = history.length;
  print(`visitor ~$ ${raw}`);
  if (cmd.startsWith("theme ")) {
    const theme = cmd.split(" ")[1];
    print(
      setTheme(theme)
        ? `Atmosphere set to ${theme}.`
        : "Choose default, chrome, creative or graphic.",
    );
    return;
  }
  const actions = {
    help: () =>
      print(
        "help · whoami · theme default/chrome/creative/graphic · projects · experience · skills · resume · contact · play · secret · clear · exit",
      ),
    whoami: () =>
      print(
        "Pranjal Patel. Business & Information Systems student at NJIT, Class of 2028. Curious about technology, data, business and design. Open to Summer 2027 internships.",
      ),
    projects: () => navigate("work"),
    experience: () => navigate("experience"),
    skills: () => navigate("skills"),
    contact: () => navigate("contact"),
    resume: () => {
      $("#terminal-dialog").close();
      resume();
    },
    play: () => {
      $("#terminal-dialog").close();
      launchGame();
    },
    secret: () =>
      print(
        "Behind every finished project: 37 open tabs, one good idea, and the determination to figure it out. Keep exploring. ✳",
      ),
    clear: () => output.replaceChildren(),
    exit: () => $("#terminal-dialog").close(),
  };
  if (Object.hasOwn(actions, cmd)) actions[cmd]();
  else
    print(
      `Unknown command: ${cmd}. Type help for the list. No code is executed here.`,
    );
}
function terminal() {
  openDialog($("#terminal-dialog"));
  $("#terminal-input")?.focus();
}
$("#terminal-toggle")?.addEventListener("click", terminal);
document.addEventListener("keydown", (e) => {
  if (
    e.altKey &&
    e.key.toLowerCase() === "k" &&
    $("#terminal-dialog") &&
    !document.querySelector("dialog[open]")
  ) {
    e.preventDefault();
    terminal();
  }
});
document.querySelectorAll("[data-command]").forEach((button) =>
  button.addEventListener("click", () => {
    command(button.dataset.command);
    if ($("#terminal-dialog").open)
      $("#terminal-input").focus({ preventScroll: true });
  }),
);
$("#terminal-form")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const value = $("#terminal-input").value;
  $("#terminal-input").value = "";
  command(value);
});
$("#terminal-input")?.addEventListener("keydown", (e) => {
  if (e.key === "ArrowUp" || e.key === "ArrowDown") {
    e.preventDefault();
    historyIndex = Math.max(
      0,
      Math.min(history.length, historyIndex + (e.key === "ArrowUp" ? -1 : 1)),
    );
    e.target.value = history[historyIndex] || "";
  }
});
$("#privacy-button")?.addEventListener("click", () => {
  $("#analytics-consent").checked = storage.get("analytics-consent", false);
  openDialog($("#privacy-dialog"));
});
$("#analytics-consent")?.addEventListener("change", (e) => {
  storage.set("analytics-consent", e.target.checked);
  if (!e.target.checked) storage.remove("aggregate-events");
  $("#privacy-status").textContent = e.target.checked
    ? "Optional counts enabled on this device only."
    : "Optional counts disabled and deleted.";
});
$("#clear-local-data")?.addEventListener("click", () => {
  ["theme", "best", "records", "analytics-consent", "aggregate-events"].forEach(
    (key) => storage.remove(key),
  );
  root.dataset.theme = "default";
  document
    .querySelectorAll("[data-theme-choice]")
    .forEach((b) =>
      b.setAttribute(
        "aria-pressed",
        String(b.dataset.themeChoice === "default"),
      ),
    );
  $("#analytics-consent").checked = false;
  game?.resetRecords();
  $("#privacy-status").textContent =
    "All portfolio data on this device has been deleted.";
});
const projectId = document.body.dataset.project;
if (projectId) {
  track(`project:${projectId}`);
  const data = evidence[projectId] || {};
  renderEvidence(data, safeURL);
  for (const [key, label] of [
    ["screenshot", "Desktop project screenshot"],
    ["mobileScreenshot", "Mobile project screenshot"],
  ]) {
    const slot = $(`[data-evidence="${key}"]`);
    const url = safeURL(data[key]);
    if (slot && url) {
      const img = new Image();
      img.alt = label;
      img.loading = "lazy";
      img.addEventListener("load", () => {
        slot.replaceChildren(img);
        slot.hidden = false;
      });
      img.src = url;
    }
  }
  for (const [key, label] of [
    ["github", "GitHub repository ↗"],
    ["live", data.liveLabel || "Live demonstration ↗"],
    ["video", "Project video ↗"],
  ]) {
    const url = safeURL(data[key]);
    if (url) {
      const a = document.createElement("a");
      a.href = url;
      a.textContent = label;
      a.className = "button";
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      if ($(".evidence-links")) {
        $(".evidence-links").append(a);
        $(".evidence-links").hidden = false;
      }
    }
  }
} else if ($("#hero-name")) track("visit");
document.addEventListener("visibilitychange", () => {
  if (document.hidden) game?.pause();
});
