// nobuild: NO BUILD STEP. quirq orbit is plain HTML, CSS and JS (README.md:3): index.html
// maps "three" to Three.js 0.160.0 on jsDelivr (index.html:15-17) and loads js/main.js as a
// module (index.html:168), which imports the rest as written. The Docker image is Caddy 2.11.9
// copying the folders to /srv and serving them on :3000 with "Cache-Control: no-cache"
// (Dockerfile, deploy/Caddyfile). route() in js/main.js:88-109 decides what a globe opens.
// Every frame, tick() (js/scene.js:404-491, on requestAnimationFrame) turns the ring:
// yaw += autoSpin * dt * 60 + yawVel, autoSpin 0.0016 (:291, :427); a drag sets yawVel = dx *
// 0.0042 (:364); let go, it decays by 0.04 ^ dt (:423); while XO's site covers the orbit,
// pause() cancels the frames (:494-502, js/main.js:136). The crossed-out build box is a
// drawing convention for "there is none". The accent is that box's strike.
//
//   node assets/plates/src/nobuild.mjs

import { line, circle, ellipse, rect, path_, arrow, curveArrow, file, mono, note, writePlate, P, arrowHead } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const build = { tone: "det", items: [], texts: [] }; // "build": the box that is not there
const serve = { tone: "main", items: [], texts: [] }; // "browser": Caddy to the browser
const loop = { tone: "main", items: [], texts: [] }; // "tick": the loop
const frm = { tone: "det", items: [], texts: [] }; // "frame": requestAnimationFrame
const ring = { tone: "acc", items: [], texts: [] }; // "ring": the ring and its sums

// ---------------------------------------------------------------- 1 · as written
const L = { x: 70, y: 262, dy: 37 };
lbl.push(mono(L.x, 214, "1 · AS WRITTEN", { size: 20, ls: 4 }));
const tree = [
  ["index.html", ""],
  ["  importmap", "three: three@0.160.0, jsDelivr"],
  ["  <script type=\"module\">", "js/main.js"],
  ["js/main.js", "route(), panels"],
  ["js/scene.js", "globes, orbit, tick()"],
  ["js/content.js", "five sections"],
  ["js/icons.js", "the icon masks"],
  ["js/repos.js", "generated from GitHub"],
  ["css/  assets/  products/xo/", ""],
];
tree.forEach(([a, b], i) => {
  const y = L.y + i * L.dy;
  lbl.push(mono(L.x + 34, y, a, { size: 17, ls: 0 }));
  if (b) lbl.push(note(L.x + 300, y, b, { size: 22 }));
  if (!a.startsWith("  ")) main.push(file(L.x, y - 17, 16, 21, 0.3));
  else det.push(path_(`M${P(L.x + 8, y - 30)}L${P(L.x + 8, y - 6)}L${P(L.x + 26, y - 6)}`));
});
// what each globe opens (route() in js/main.js)
const R0 = L.y + tree.length * L.dy + 28;
con.push(line(L.x, R0 - 30, L.x + 520, R0 - 30));
lbl.push(mono(L.x, R0 + 6, "route(): WHAT A GLOBE OPENS", { size: 16, ls: 3 }));
const routes = [
  ["#work", "a panel, 51 showcase pages"],
  ["#xo", "products/xo/, full screen"],
  ["#process", "a panel of 5 tiles"],
  ["#research  #notes", "panels of 17 and 38"],
];
routes.forEach(([a, b], i) => {
  const y = R0 + 44 + i * 33;
  lbl.push(mono(L.x, y, a, { size: 17, ls: 0 }));
  lbl.push(note(L.x + 230, y, b, { size: 22 }));
});

// ---------------------------------------------------------------- 2 · served
const M = { x: 700, w: 300 };
lbl.push(mono(M.x, 214, "2 · SERVED", { size: 20, ls: 4 }));
// the build step that is not there: a dashed box, struck through (the accent)
let dash = "";
const bx = M.x, by = 250, bw = M.w, bh = 92;
for (let x = bx; x < bx + bw; x += 18) dash += `M${P(x, by)}L${P(Math.min(x + 10, bx + bw), by)}M${P(x, by + bh)}L${P(Math.min(x + 10, bx + bw), by + bh)}`;
for (let y = by; y < by + bh; y += 18) dash += `M${P(bx, y)}L${P(bx, Math.min(y + 10, by + bh))}M${P(bx + bw, y)}L${P(bx + bw, Math.min(y + 10, by + bh))}`;
build.items.push(path_(dash));
build.texts.push(mono(bx + bw / 2, by + 54, "BUILD STEP", { anchor: "middle", size: 20, ls: 4 }));
acc.push(line(bx - 14, by + bh + 12, bx + bw + 14, by - 12));
lbl.push(note(bx + bw / 2, by + bh + 46, "none: files go as written", { anchor: "middle", size: 24 }));
// Caddy
const cy = 440;
main.push(rect(M.x, cy, M.w, 132, 12));
lbl.push(mono(M.x + 22, cy + 38, "caddy:2.11.9", { size: 18, ls: 1 }));
lbl.push(mono(M.x + 22, cy + 72, ":3000 file_server", { size: 18, ls: 0 }));
lbl.push(mono(M.x + 22, cy + 106, "no-cache", { size: 18, ls: 0 }));
det.push(arrow(M.x - 50, cy + 66, M.x - 8, cy + 66, 11));
lbl.push(note(M.x - 58, cy - 14, "COPY to /srv", { size: 21 }));
// to the browser
serve.items.push(arrow(M.x + M.w / 2, cy + 140, M.x + M.w / 2, cy + 222, 12));
serve.items.push(rect(M.x, cy + 232, M.w, 92, 12));
serve.items.push(line(M.x, cy + 262, M.x + M.w, cy + 262));
serve.items.push(path_(`M${P(M.x + 18, cy + 247)}L${P(M.x + 26, cy + 247)}M${P(M.x + 36, cy + 247)}L${P(M.x + 44, cy + 247)}M${P(M.x + 54, cy + 247)}L${P(M.x + 62, cy + 247)}`));
serve.texts.push(mono(M.x + M.w / 2, cy + 302, "THE BROWSER", { anchor: "middle", size: 19, ls: 4 }));
serve.texts.push(note(M.x + M.w / 2, cy + 364, "runs the modules as they are", { anchor: "middle", size: 22 }));

// ---------------------------------------------------------------- 3 · every frame
const F = { x: 1300, y: 372, r: 86 };
lbl.push(mono(1110, 214, "3 · EVERY FRAME", { size: 20, ls: 4 }));
// the loop: a circle of arrows around tick()
const arcPath = (a1, a2, r) => {
  const p1 = [F.x + r * Math.cos(a1), F.y + r * Math.sin(a1)], p2 = [F.x + r * Math.cos(a2), F.y + r * Math.sin(a2)];
  return `M${P(...p1)}A${r} ${r} 0 0 1 ${P(...p2)}` + arrowHead(p2[0], p2[1], a2 + Math.PI / 2, 12);
};
loop.items.push(path_(arcPath(-Math.PI / 2 + 0.25, Math.PI / 2 - 0.25, F.r)));
loop.items.push(path_(arcPath(Math.PI / 2 + 0.25, (3 * Math.PI) / 2 - 0.25, F.r)));
loop.texts.push(mono(F.x, F.y + 8, "tick()", { anchor: "middle", size: 24, ls: 0 }));
frm.texts.push(mono(F.x, F.y - F.r - 26, "requestAnimationFrame", { anchor: "middle", size: 17, ls: 0 }));
frm.texts.push(note(F.x + F.r + 26, F.y + 8, "once a frame", { size: 23 }));
// the ring it turns, and its sums
const O = { x: 1300, y: 596, rx: 200, ry: 48 };
ring.items.push(ellipse(O.x, O.y, O.rx, O.ry));
for (const [a, r] of [[0.35, 15], [1.61, 13], [2.86, 12], [4.12, 11], [5.38, 10]]) {
  ring.items.push(circle(O.x + O.rx * Math.cos(a), O.y + O.ry * Math.sin(a), r));
}
ring.items.push(curveArrow(O.x - 120, O.y + O.ry + 26, O.x, O.y + O.ry + 44, O.x + 120, O.y + O.ry + 26, 11));
ring.texts.push(mono(O.x, O.y + O.ry + 82, "yaw += 0.0016 × dt × 60 + yawVel", { anchor: "middle", size: 17, ls: 0 }));
ring.texts.push(mono(O.x, O.y + O.ry + 113, "drag: yawVel = dx × 0.0042", { anchor: "middle", size: 17, ls: 0 }));
ring.texts.push(mono(O.x, O.y + O.ry + 144, "let go: yawVel × 0.04 ^ dt", { anchor: "middle", size: 17, ls: 0 }));
ring.texts.push(note(O.x, O.y + O.ry + 182, "XO open: pause(), no frames at all", { anchor: "middle", size: 22 }));
loop.items.push(arrow(F.x, F.y + F.r + 14, F.x, O.y - O.ry - 14, 11));

writePlate("nobuild", "No build step: files as written, Caddy serving them, the browser turning the ring once a frame", { con, main, det, acc, lbl });
appendKeyed("nobuild", { build, serve, loop, frm, ring });
