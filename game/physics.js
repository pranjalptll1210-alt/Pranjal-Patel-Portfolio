export const GROUND = 280;
export const GRAVITY = 1850;
export const JUMP = -690;
export function createState(random = Math.random) {
  return {
    running: false,
    over: false,
    elapsed: 0,
    distance: 0,
    score: 0,
    speed: 270,
    y: 0,
    vy: 0,
    spawn: 1.7,
    obstacles: [],
    random,
    crashTime: 0,
    spawnX: 1000,
  };
}
export function jump(state) {
  if (state.running && state.y === 0) {
    state.vy = JUMP;
    return true;
  }
  return false;
}
export function playerBox(state) {
  return { x: 99, y: GROUND + state.y - 61, w: 20, h: 57 };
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
    state.speed = Math.min(490, 270 + state.elapsed * 3.5);
    state.distance += state.speed * delta;
    state.score = Math.floor(state.distance / 20);
    state.vy += GRAVITY * delta;
    state.y += state.vy * delta;
    if (state.y >= 0) {
      state.y = 0;
      state.vy = 0;
    }
    state.spawn -= delta;
    if (state.spawn <= 0) {
      const kind = Math.floor(state.random() * 4);
      state.obstacles.push({
        x: state.spawnX,
        w: kind === 2 ? 42 : 30,
        h: kind === 1 ? 52 : 38,
        kind,
      });
      // Minimum 1.3s remains longer than the ~0.75s jump arc at every speed.
      state.spawn = 1.3 + state.random() * 0.8;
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
