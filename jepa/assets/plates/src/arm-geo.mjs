// The robot arm, in parts that a scene poses: the base (its foot at 0,0), the upper arm and the
// forearm (each along +x from its joint), the elbow over both, and the hand (hanging down from the
// wrist). Lengths are
// in the arm's own units: L1, L2 and the drop from the wrist to the fingertips.

const n = (v) => Math.round(v * 10) / 10;
export const ARM = { L1: 250, L2: 232, shoulder: -142, tip: 124, open: 62, shut: 14 };

const bolts = (list, r = 3.4) => `<path class="d" d="${list.map(([x, y]) => `M${n(x - r)},${n(y)}a${r},${r} 0 1,0 ${2 * r},0a${r},${r} 0 1,0 ${-2 * r},0`).join("")}"/>`;
const joint = (x, y, R) => `<circle class="fb m" cx="${x}" cy="${y}" r="${R}"/><circle class="d" cx="${x}" cy="${y}" r="${n(R * 0.68)}"/><circle class="fb m" cx="${x}" cy="${y}" r="${n(R * 0.26)}"/>${bolts([0, 60, 120, 180, 240, 300].map((a) => [x + R * 0.84 * Math.cos((a * Math.PI) / 180), y + R * 0.84 * Math.sin((a * Math.PI) / 180)]), 1.8)}`;
const link = (L, a, b) => {
  // a tapered beam from x = 0 to x = L, half heights a and b, with an inner panel and shading
  let d = "";
  for (let i = 0, x = 62; x < L - 52; i++, x += 8) { const t = x / L, h = a + (b - a) * t; d += `M${x},${n(h - 15)}L${x + 5},${n(h - 6.5)}`; }
  return `<path class="fb m" d="M0,${-a}L${L},${-b}V${b}L0,${a}Z"/><path class="d" d="M48,${n(-a + 8)}L${L - 40},${n(-b + 7)}V${n(b - 7)}L48,${n(a - 8)}Z"/><path class="d" d="${d}"/>`;
};

export function armSvg() {
  const { L1, L2, shoulder: sh } = ARM;
  let d = "";
  for (let i = 0; i < 9; i++) d += `M${n(20 + i * 4.6)},-24L${n(14 + i * 3.4)},-84`;
  const base = `<rect class="fb m" x="-92" y="-16" width="184" height="16" rx="4"/>${bolts([[-78, -8], [78, -8]], 3)}<path class="fb m" d="M-70,-16L-46,-92H46L70,-16Z"/><path class="d" d="${d}"/><path class="d" d="M-58,-30L-40,-84"/><rect class="fb m" x="-56" y="-106" width="112" height="15" rx="5"/><path class="fb m" d="M-40,-106L-34,${sh}H34L40,-106Z"/>`;
  const upper = link(L1, 31, 25) + joint(0, 0, 41);
  const fore = link(L2, 24, 17);
  const elbow = joint(0, 0, 33);
  // the hand: neck, palm, and two fingers drawn apart so that a scene can open and close them
  const finger = (m) => `<path class="fb m" d="M${m * 2},0H${m * 17}V46L${m * 12},58H${m * 2}Z"/><path class="d" d="M${m * 5},24H${m * 13}M${m * 5},31H${m * 13}M${m * 5},38H${m * 13}M${m * 5},45H${m * 12}"/>`;
  const hand = `<rect class="fb m" x="-10" y="14" width="20" height="26"/><rect class="fb m" x="-74" y="38" width="148" height="28" rx="6"/><path class="d" d="M-62,52H-20M20,52H62"/><g class="fl" transform="translate(0 66)">${finger(-1)}</g><g class="fr" transform="translate(0 66)">${finger(1)}</g>${joint(0, 0, 23)}`;
  return { base, upper, fore, elbow, hand };
}

/** Joint angles (degrees) and elbow for a wrist at (wx, wy), the arm's foot at (fx, fy), scale k. */
export function reach(fx, fy, wx, wy, k = 1) {
  const L1 = ARM.L1 * k, L2 = ARM.L2 * k, sx = fx, sy = fy + ARM.shoulder * k;
  const dx = wx - sx, dy = wy - sy, D = Math.min(L1 + L2 - 0.5, Math.hypot(dx, dy));
  const t1 = Math.atan2(dy, dx) - Math.acos((L1 * L1 + D * D - L2 * L2) / (2 * L1 * D));
  const ex = sx + L1 * Math.cos(t1), ey = sy + L1 * Math.sin(t1), deg = 180 / Math.PI;
  return { sx, sy, ex, ey, a1: t1 * deg, a2: Math.atan2(wy - ey, wx - ex) * deg };
}

/** The whole arm in one pose. grip: how far each finger stands from the middle. Ids let a scene move it. */
export function armPosed({ id, fx, fy, wx, wy, k = 1, grip = ARM.open }) {
  const A = armSvg(), q = reach(fx, fy, wx, wy, k), t = (x, y, a = 0) => `translate(${n(x)} ${n(y)}) rotate(${Math.round(a * 1000) / 1000}) scale(${k})`;
  const hand = A.hand.replace('class="fl" transform="translate(0 66)"', `class="fl" id="${id}-fl" transform="translate(${-grip} 66)"`).replace('class="fr" transform="translate(0 66)"', `class="fr" id="${id}-fr" transform="translate(${grip} 66)"`);
  return `<g transform="${t(fx, fy)}">${A.base}</g><g id="${id}-fo" transform="${t(q.ex, q.ey, q.a2)}">${A.fore}</g><g id="${id}-up" transform="${t(q.sx, q.sy, q.a1)}">${A.upper}</g><g id="${id}-el" transform="${t(q.ex, q.ey)}">${A.elbow}</g><g id="${id}-ha" transform="${t(wx, wy)}">${hand}</g>`;
}
