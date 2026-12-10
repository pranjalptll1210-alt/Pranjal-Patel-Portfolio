// Authored contact, recoil, passing and flight poses. Feet trace a gait cycle;
// two-bone inverse kinematics keeps thigh/shin lengths constant through it.
const feet = [
  [20, 0],
  [7, 0],
  [-8, 0],
  [-24, -5],
  [-27, -18],
  [-12, -31],
  [11, -24],
  [25, -10],
];
const elbows = [
  [-13, -42],
  [-11, -39],
  [-5, -37],
  [6, -38],
  [16, -42],
  [18, -46],
  [11, -47],
  [-2, -46],
];
const hands = [
  [-5, -29],
  [-4, -28],
  [4, -29],
  [15, -32],
  [22, -52],
  [20, -59],
  [13, -59],
  [0, -53],
];
function sample(points, phase) {
  const t = (((phase % 1) + 1) % 1) * points.length,
    i = Math.floor(t),
    u = t - i;
  const at = (n) => points[(n + points.length) % points.length];
  // Catmull-Rom interpolation gives continuous velocity at pose boundaries.
  return [0, 1].map((axis) => {
    const a = at(i - 1)[axis],
      b = at(i)[axis],
      c = at(i + 1)[axis],
      d = at(i + 2)[axis];
    return (
      0.5 *
      (2 * b +
        (-a + c) * u +
        (2 * a - 5 * b + 4 * c - d) * u * u +
        (-a + 3 * b - 3 * c + d) * u * u * u)
    );
  });
}
export function knee(hip, foot) {
  const dx = foot[0] - hip[0],
    dy = foot[1] - hip[1],
    length = Math.hypot(dx, dy);
  const bend = Math.sqrt(Math.max(0, 25 * 25 - Math.min(50, length) ** 2 / 4));
  return [
    (hip[0] + foot[0]) / 2 + (dy / length) * bend,
    (hip[1] + foot[1]) / 2 - (dx / length) * bend,
  ];
}
export function runningPose(phase, airborne = false) {
  const bob = airborne ? 0 : -1.8 * Math.cos(phase * Math.PI * 4);
  const hip = [0, -43 + bob],
    shoulder = [7, -62 + bob];
  const frontFoot = airborne ? [20, -17] : sample(feet, phase);
  const rearFoot = airborne ? [-20, -26] : sample(feet, phase + 0.5);
  return {
    hip,
    shoulder,
    bob,
    frontFoot,
    rearFoot,
    frontKnee: knee(hip, frontFoot),
    rearKnee: knee(hip, rearFoot),
    frontElbow: airborne ? [20, -51] : sample(elbows, phase),
    frontHand: airborne ? [19, -64] : sample(hands, phase),
    rearElbow: airborne ? [-13, -50] : sample(elbows, phase + 0.5),
    rearHand: airborne ? [-5, -36] : sample(hands, phase + 0.5),
  };
}
export function drawRunner(ctx, phase, airborne) {
  const p = runningPose(phase, airborne);
  function segment(a, b, from, to, color) {
    const dx = b[0] - a[0],
      dy = b[1] - a[1],
      l = Math.hypot(dx, dy),
      nx = -dy / l,
      ny = dx / l;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(a[0] + nx * from, a[1] + ny * from);
    ctx.lineTo(b[0] + nx * to, b[1] + ny * to);
    ctx.lineTo(b[0] - nx * to, b[1] - ny * to);
    ctx.lineTo(a[0] - nx * from, a[1] - ny * from);
    ctx.closePath();
    ctx.fill();
    for (const [point, r] of [
      [a, from],
      [b, to],
    ]) {
      ctx.beginPath();
      ctx.arc(...point, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  function leg(k, foot, color) {
    segment(p.hip, k, 5.4, 4, color);
    segment(k, foot, 4, 2.6, color);
    segment(
      [foot[0] - 2, foot[1] - 1],
      [foot[0] + 7, foot[1] - 1],
      2.5,
      2,
      color,
    );
  }
  function arm(elbow, hand, color) {
    segment(p.shoulder, elbow, 3.7, 2.8, color);
    segment(elbow, hand, 2.8, 2.2, color);
  }
  leg(p.rearKnee, p.rearFoot, "#424854");
  arm(p.rearElbow, p.rearHand, "#424854");
  ctx.fillStyle = "#17191f";
  ctx.beginPath();
  ctx.moveTo(2, -64 + p.bob);
  ctx.bezierCurveTo(14, -68 + p.bob, 15, -55 + p.bob, 6, -40 + p.bob);
  ctx.quadraticCurveTo(-1, -36 + p.bob, -6, -43 + p.bob);
  ctx.quadraticCurveTo(-5, -55 + p.bob, 2, -64 + p.bob);
  ctx.fill();
  segment([8, -64 + p.bob], [10, -70 + p.bob], 3, 3, "#17191f");
  ctx.beginPath();
  ctx.ellipse(10, -77 + p.bob, 6.8, 8.5, 0.15, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(15, -79 + p.bob);
  ctx.lineTo(19, -75 + p.bob);
  ctx.lineTo(15, -73 + p.bob);
  ctx.fill();
  leg(p.frontKnee, p.frontFoot, "#17191f");
  arm(p.frontElbow, p.frontHand, "#17191f");
}
