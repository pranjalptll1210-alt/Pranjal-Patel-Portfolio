import { createState, step, jump, GROUND } from "./physics.js";
import { storage, track } from "../js/storage.js";
export function createGame() {
  const $ = (id) => document.getElementById(id);
  const canvas = $("game-canvas"),
    ctx = canvas.getContext("2d");
  let state = createState(),
    best = storage.get("best", 0),
    muted = true,
    frame = 0,
    last = 0,
    audio,
    saved = false,
    milestone = 0;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const labels = ["EXAM", "DEADLINE", "REJECTION", "APPLICATION"];
  const status = (text) => {
    $("game-status").textContent = text;
  };
  $("game-best").textContent = best;
  function records() {
    const wrap = $("local-records");
    wrap.replaceChildren();
    const entries = storage.get("records", []);
    if (!entries.length) return;
    const title = document.createElement("strong");
    title.textContent = "Your saved runs · this device";
    wrap.append(title);
    const list = document.createElement("ol");
    entries.forEach((record) => {
      const li = document.createElement("li");
      li.textContent = `${record.nickname} — ${record.score}`;
      list.append(li);
    });
    wrap.append(list);
  }
  records();
  function tone(frequency) {
    if (muted) return;
    try {
      audio ??= new (window.AudioContext || window.webkitAudioContext)();
      audio.resume();
      const o = audio.createOscillator(),
        gain = audio.createGain();
      o.frequency.value = frequency;
      gain.gain.setValueAtTime(0.035, audio.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.12);
      o.connect(gain);
      gain.connect(audio.destination);
      o.start();
      o.stop(audio.currentTime + 0.12);
    } catch {}
  }
  function drawSkyline(offset, baseline, shade, size) {
    ctx.fillStyle = shade;
    for (let i = -2; i < 18; i++) {
      const x = i * 78 - (offset % (78 * 6));
      const h = 25 + (((i + 24) * 37) % 7) * size;
      ctx.fillRect(x, baseline - h, 50 + (i % 3) * 9, h);
    }
  }
  function limb(x, y, endX, endY) {
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(endX, endY);
    ctx.stroke();
  }
  function draw() {
    const width = canvas.width,
      height = 340;
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = "#f8f9fc";
    ctx.fillRect(0, 0, width, height);
    ctx.strokeStyle = "#e9ecf2";
    ctx.lineWidth = 1;
    for (let x = 0; x < width; x += 24) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 0; y < height; y += 24) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }
    const motion = reduced.matches ? 0 : state.distance;
    drawSkyline(motion * 0.08, 248, "#e5e8ef", 9);
    drawSkyline(motion * 0.2, 270, "#d4d9e3", 12);
    ctx.fillStyle = "#f8f9fc";
    ctx.fillRect(0, GROUND, width, height - GROUND);
    ctx.strokeStyle = "#6c7485";
    ctx.beginPath();
    ctx.moveTo(0, GROUND);
    ctx.lineTo(width, GROUND);
    ctx.stroke();
    ctx.strokeStyle = "#c4cad6";
    for (let i = 0; i < 18; i++) {
      let x = i * 65 - (state.distance % 65);
      ctx.beginPath();
      ctx.moveTo(x, GROUND + 15 + (i % 3) * 9);
      ctx.lineTo(x + 13, GROUND + 15 + (i % 3) * 9);
      ctx.stroke();
    }
    for (const o of state.obstacles) {
      const y = GROUND - o.h;
      ctx.fillStyle = o.kind === 1 ? "#344bdb" : "#414856";
      if (o.kind === 2) {
        ctx.fillRect(o.x, y, o.w, o.h);
        ctx.strokeStyle = "#d9dde7";
        ctx.beginPath();
        ctx.moveTo(o.x, y);
        ctx.lineTo(o.x + o.w / 2, y + o.h / 2);
        ctx.lineTo(o.x + o.w, y);
        ctx.stroke();
      } else {
        ctx.fillRect(o.x, y, o.w, o.h);
        ctx.fillStyle = "#f8f9fc";
        ctx.fillRect(o.x + 6, y + 9, o.w - 12, 2);
        ctx.fillRect(o.x + 6, y + 16, o.w - 12, 2);
      }
      ctx.fillStyle = "#4f5664";
      ctx.font = canvas.width < 700 ? "13px monospace" : "9px monospace";
      ctx.textAlign = "center";
      ctx.fillText(labels[o.kind], o.x + o.w / 2, y - 10);
    }
    ctx.save();
    ctx.translate(108, GROUND + state.y);
    if (state.over) {
      ctx.translate(0, -20);
      ctx.rotate(Math.min(state.crashTime * 3, 0.7));
      ctx.translate(0, 20);
    }
    const stride = state.y < 0 ? 0.65 : Math.sin(state.distance * 0.065) * 0.85;
    ctx.fillStyle = "#17191f";
    ctx.strokeStyle = "#17191f";
    ctx.lineWidth = 7;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.arc(1, -65, 8, 0, Math.PI * 2);
    ctx.fill();
    limb(0, -53, -3, -29);
    limb(-1, -49, 12 + stride * 10, -37);
    limb(12 + stride * 10, -37, 20 + stride * 4, -44);
    limb(-1, -48, -13 - stride * 9, -37);
    limb(-13 - stride * 9, -37, -17 - stride * 9, -44);
    limb(-3, -29, 10 + stride * 14, -15);
    limb(10 + stride * 14, -15, 5 + stride * 20, -3);
    limb(-3, -29, -12 - stride * 14, -17);
    limb(-12 - stride * 14, -17, -8 - stride * 23, -3);
    ctx.restore();
    if (!state.running) {
      ctx.fillStyle = "#f8f9fce8";
      ctx.fillRect((width - 425) / 2, 85, 425, 105);
      ctx.textAlign = "center";
      ctx.fillStyle = "#17191f";
      ctx.font = "bold 23px Arial";
      ctx.fillText(
        state.over
          ? "A detour. Not the destination."
          : state.elapsed
            ? "TAKE A BREATHER."
            : "THE INTERNSHIP RUN",
        width / 2,
        122,
      );
      ctx.font = "13px Arial";
      ctx.fillStyle = "#535b6d";
      ctx.fillText(
        state.over
          ? "Restart and chase the next opportunity."
          : state.elapsed
            ? "Press Resume when you’re ready."
            : "Press Start run, Space, ↑ or tap to begin.",
        width / 2,
        153,
      );
    }
  }
  function finish() {
    state.over = true;
    state.running = false;
    $("pause-game").disabled = true;
    $("start-game").textContent = "Restart";
    if (state.score > best) {
      best = state.score;
      storage.set("best", best);
      $("game-best").textContent = best;
    }
    $("score-form").hidden = false;
    saved = false;
    status(
      `Run complete. Score ${state.score}. Personal best ${best}. Try again or save a local record.`,
    );
    tone(160);
  }
  function tick(now) {
    const delta = last ? Math.min((now - last) / 1000, 0.1) : 0;
    last = now;
    if (state.running) {
      step(state, delta);
      $("game-score").textContent = state.score;
      if (state.over) finish();
      else if (Math.floor(state.score / 100) > milestone) {
        milestone = Math.floor(state.score / 100);
        status(
          [
            "One step closer. Keep going!",
            "New skill unlocked: persistence.",
            "Your next opportunity is out there.",
          ][milestone % 3],
        );
        tone(660);
      }
    }
    if (state.over) state.crashTime += delta;
    draw();
    if (state.running || (state.over && state.crashTime < 0.45))
      frame = requestAnimationFrame(tick);
    else {
      frame = 0;
      last = 0;
    }
  }
  function loop() {
    if (!frame) {
      last = 0;
      frame = requestAnimationFrame(tick);
    }
  }
  function start() {
    state = createState();
    state.spawnX = canvas.width + 40;
    state.running = true;
    milestone = 0;
    saved = false;
    $("game-score").textContent = "0";
    $("start-game").textContent = "Restart";
    $("pause-game").disabled = false;
    $("pause-game").textContent = "Pause";
    $("score-form").hidden = true;
    status("Run started. Space, ↑ or tap to jump.");
    track("game-played");
    loop();
    canvas.focus({ preventScroll: true });
  }
  function pause() {
    if (state.running) {
      state.running = false;
      $("pause-game").textContent = "Resume";
      status("Paused. Press Resume to continue.");
      draw();
    }
  }
  function togglePause() {
    if (state.over || !state.elapsed) return;
    if (state.running) pause();
    else {
      state.running = true;
      $("pause-game").textContent = "Pause";
      status("Running. Space, ↑ or tap to jump.");
      loop();
    }
  }
  function hop() {
    if (!state.elapsed && !state.running) {
      start();
      jump(state);
      return;
    }
    if (state.over) return;
    if (jump(state)) tone(420);
  }
  $("start-game").addEventListener("click", start);
  $("pause-game").addEventListener("click", togglePause);
  canvas.addEventListener("keydown", (e) => {
    if ([" ", "ArrowUp"].includes(e.key)) {
      e.preventDefault();
      if (!e.repeat) hop();
    }
    if (e.key.toLowerCase() === "p") {
      e.preventDefault();
      togglePause();
    }
  });
  canvas.addEventListener("pointerdown", (e) => {
    if (e.isPrimary) {
      canvas.focus({ preventScroll: true });
      hop();
    }
  });
  $("mute-game").addEventListener("click", () => {
    muted = !muted;
    $("mute-game").textContent = muted ? "Sound off" : "Sound on";
    $("mute-game").setAttribute("aria-pressed", String(muted));
  });
  if (!document.fullscreenEnabled) $("fullscreen-game").hidden = true;
  $("fullscreen-game").addEventListener("click", async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await $("game-panel").requestFullscreen();
    } catch {
      status(
        "Fullscreen is unavailable in this browser. You can keep playing here.",
      );
    }
  });
  $("score-form").addEventListener("submit", (e) => {
    e.preventDefault();
    if (!state.over || saved) return;
    const nickname =
      $("nickname").value.trim().slice(0, 24) || "Anonymous runner";
    const entries = storage.get("records", []);
    entries.push({ nickname, score: state.score });
    entries.sort((a, b) => b.score - a.score);
    storage.set("records", entries.slice(0, 10));
    saved = true;
    $("score-form").hidden = true;
    records();
    status("Record saved on this device only.");
  });
  function resetRecords() {
    best = 0;
    storage.remove("best");
    storage.remove("records");
    $("game-best").textContent = "0";
    records();
  }
  $("clear-records").addEventListener("click", () => {
    resetRecords();
    status("Personal records cleared on this device.");
  });
  new MutationObserver(() => {
    if (document.querySelector("dialog[open]")) pause();
  }).observe(document.body, {
    subtree: true,
    attributes: true,
    attributeFilter: ["open"],
  });
  const compact = window.matchMedia("(max-width: 720px)");
  function resize() {
    canvas.width = compact.matches ? 560 : 960;
    state.spawnX = canvas.width + 40;
    draw();
  }
  compact.addEventListener("change", resize);
  resize();
  return { pause, resetRecords };
}
