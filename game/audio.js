// Unlock audio only from a genuine input handler; never from an animation frame.
export function createSound({ onState, onMessage, contextFactory } = {}) {
  let context,
    enabled = false;
  const nodes = new Set();
  const report = () => onState?.(enabled && context?.state === "running");
  function silence() {
    for (const node of nodes) {
      try {
        node.stop();
      } catch {}
    }
    nodes.clear();
  }
  async function toggle() {
    if (enabled) {
      enabled = false;
      silence();
      report();
      onMessage?.("Sound is muted.");
      return false;
    }
    try {
      const Audio = globalThis.AudioContext || globalThis.webkitAudioContext;
      context ??= contextFactory ? contextFactory() : new Audio();
      // iOS/WebKit must receive resume synchronously within the click/tap handler.
      await context.resume();
      enabled = context.state === "running";
      context.onstatechange = () => {
        if (context.state !== "running") {
          enabled = false;
          silence();
        }
        report();
      };
      report();
      onMessage?.(
        enabled
          ? "Sound is on. A short chime confirms playback; check your device volume if needed."
          : "Audio is paused by your browser. Tap Sound on to try again.",
      );
      if (enabled) play("confirm");
      return enabled;
    } catch {
      enabled = false;
      report();
      onMessage?.(
        "Audio is unavailable in this browser. You can keep playing muted.",
      );
      return false;
    }
  }
  function note(frequency, end, delay, duration, type = "sine", volume = 0.09) {
    const start = context.currentTime + delay;
    const oscillator = context.createOscillator(),
      gain = context.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, start);
    oscillator.frequency.exponentialRampToValueAtTime(end, start + duration);
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(volume, start + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.onended = () => {
      nodes.delete(oscillator);
      oscillator.disconnect();
      gain.disconnect();
    };
    nodes.add(oscillator);
    oscillator.start(start);
    oscillator.stop(start + duration + 0.02);
  }
  function play(event) {
    if (!enabled || context?.state !== "running") return;
    try {
      if (event === "jump") note(300, 650, 0, 0.13, "sine");
      else if (event === "collision") note(170, 55, 0, 0.25, "triangle", 0.12);
      else {
        note(523, 523, 0, 0.13);
        note(784, 784, 0.1, 0.18);
      }
    } catch {
      enabled = false;
      silence();
      report();
      onMessage?.("Audio was interrupted. Tap Sound on to retry.");
    }
  }
  return { toggle, play, silence };
}
