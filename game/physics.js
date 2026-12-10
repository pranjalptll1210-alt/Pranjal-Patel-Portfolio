export const GROUND = 280;
export const GRAVITY = 2100;
export const JUMP = -640;
export function createState(random = Math.random) {
  return {
    running: false,
    over: false,
    elapsed: 0,
    distance: 0,
    score: 0,
    speed: 250,
    speedLimit: 440,
    jumpBuffer: 0,
    y: 0,
    vy: 0,
    spawn: 1.8,
    obstacles: [],
    random,
    crashTime: 0,
    spawnX: 1000,
  };
}
export function jump(state) {
  if (state.running && !state.over && state.y === 0 && state.vy === 0) {
    state.vy = JUMP;
    state.jumpBuffer = 0;
    return true;
  }
  // A late tap just before landing is remembered briefly, without a double jump.
  if (state.running && state.vy > 0 && state.y > -22) state.jumpBuffer = 0.1;
  return false;
}
export function playerBox(state) {
  return { x: 101, y: GROUND + state.y - 76, w: 18, h: 68 };
}
export function overlaps(a, b) {
  return (
    a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y
  );
}
export function step(state, dt) {
  if (!state.running || state.over) return;
  // Fixed substeps keep collision and jumps consistent at low refresh rates.
  const steps = Math.ceil(Math.min(dt, 0.1) / (1 / 120));
  const delta = Math.min(dt, 0.1) / steps;
  for (let i = 0; i < steps; i++) {
    state.elapsed += delta;
    state.speed = Math.min(state.speedLimit, 250 + state.elapsed * 2.4);
    state.distance += state.speed * delta;
    state.score = Math.floor(state.distance / 20);
    state.jumpBuffer = Math.max(0, state.jumpBuffer - delta);
    state.vy += GRAVITY * delta;
    state.y += state.vy * delta;
    if (state.y >= 0) {
      state.y = 0;
      state.vy = 0;
      if (state.jumpBuffer > 0) jump(state);
    }
    state.spawn -= delta;
    if (state.spawn <= 0) {
      const kind = state.elapsed < 8 ? 0 : Math.floor(state.random() * 4);
      state.obstacles.push({
        x: state.spawnX,
        w: kind === 2 ? 42 : 30,
        h: kind === 1 ? 52 : 38,
        kind,
      });
      // At least 1.25s between obstacles, over twice the ~0.61s jump arc.
      state.spawn =
        Math.max(1.25, 1.65 - state.elapsed * 0.004) + state.random() * 0.65;
    }
    for (const obstacle of state.obstacles) {
      obstacle.x -= state.speed * delta;
      if (
        overlaps(playerBox(state), {
          x: obstacle.x + 3,
          y: GROUND - obstacle.h + 3,
          w: obstacle.w - 6,
          h: obstacle.h - 3,
        })
      ) {
        state.over = true;
        state.running = false;
        return;
      }
    }
    state.obstacles = state.obstacles.filter((o) => o.x + o.w > -20);
  }
}
