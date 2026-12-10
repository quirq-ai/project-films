// The drawing session for the Paper film: prints shoot.mjs steps (JSON) that draw a paper
// plane with a dashed flight path, write LET IT FLI by hand, fix the I with the eraser (E),
// pick the pen back up (P) for a Y, type a note with the text tool (T) and name the note.
// Every stroke is a real drag on the live page (shoot.mjs "drag": one pointer down, a
// straight run of moves, one pointer up). Coordinates are CSS px in a 1600 x 1000 viewport.
//
//   node tools/steps.mjs [rehearse|final]   then   node ../scripts/shoot.mjs <url> "$(...)"

const mode = process.argv[2] || "rehearse";
const r = (n) => Math.round(n);
// a small deterministic wobble so the capitals read as hand printed, not plotted
const jit = (i, k = 2.2) => +(Math.sin(i * 12.9898 + 4.1) * 43758.5453 % 1 * k).toFixed(1);
let n = 0;
const drag = (a, b, ms = 260) => {
  n++;
  return { drag: [[r(a[0] + jit(n)), r(a[1] + jit(n + 50))], [r(b[0] + jit(n + 100)), r(b[1] + jit(n + 150))]], ms };
};
const wait = (ms) => ({ wait: ms });

// The plane: the classic folded dart, flying up and to the right.
const f = 13, o = [1000, 196];
const at = ([x, y]) => [o[0] + x * f, o[1] + y * f];
const NOSE = at([22, 2]), TIP = at([15, 22]), FOLD = at([11, 13]), TAIL = at([2, 9]);
const plane = [
  [TAIL, NOSE, 620],
  [NOSE, TIP, 520],
  [TIP, FOLD, 300],
  [FOLD, TAIL, 340],
  [NOSE, FOLD, 480],
];

// The flight path: short dashes along a loop the plane flew before it climbed away (a
// prolate trochoid from the bottom left to just behind the plane, sampled evenly). The dashes
// are drawn from the plane backwards, as a hand would follow it.
function trail() {
  const A = [404, 560], B = [1104, 428], R = 175, K = 0.72;
  const pts = [];
  for (let i = 0; i <= 600; i++) {
    const t = i / 600, th = t * 2 * Math.PI;
    pts.push([A[0] + (B[0] - A[0]) * t + R * Math.sin(th), A[1] + (B[1] - A[1]) * t - R * K * (1 - Math.cos(th))]);
  }
  pts.reverse();
  const L = [0];
  for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const P = (s) => {
    const i = Math.max(1, L.findIndex((v) => v >= s));
    const u = (s - L[i - 1]) / (L[i] - L[i - 1] || 1);
    return [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * u, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * u];
  };
  const out = [];
  for (let s = 8; s + 24 <= L.at(-1); s += 44) out.push([P(s), P(s + 24), 110]);
  return out;
}

// Hand-printed capitals: cap height 56, width 34.
const H = 56, Wd = 34;
const L_ = (x, y) => [[[x, y], [x, y + H]], [[x, y + H], [x + 30, y + H]]];
const E_ = (x, y) => [[[x, y], [x, y + H]], [[x, y], [x + 30, y]], [[x, y + 28], [x + 24, y + 28]], [[x, y + H], [x + 30, y + H]]];
const T_ = (x, y) => [[[x, y], [x + Wd, y]], [[x + Wd / 2, y], [x + Wd / 2, y + H]]];
const I_ = (x, y) => [[[x, y], [x, y + H]]];
const F_ = (x, y) => [[[x, y], [x, y + H]], [[x, y], [x + 30, y]], [[x, y + 28], [x + 24, y + 28]]];
const Y_ = (x, y) => [[[x - Wd / 2, y], [x, y + 28]], [[x + Wd / 2, y], [x, y + 28]], [[x, y + 28], [x, y + H]]];
const X0 = 440, Y0 = 668;
const IX = X0 + 356; // the I of FLI, later erased and replaced by a Y centred on it
const words = [...L_(X0, Y0), ...E_(X0 + 48, Y0), ...T_(X0 + 96, Y0), ...I_(X0 + 166, Y0), ...T_(X0 + 186, Y0), ...F_(X0 + 256, Y0), ...L_(X0 + 304, Y0), ...I_(IX, Y0)];
const eraser = [[IX, Y0 - 12], [IX, Y0 + H + 12]];
const yStrokes = Y_(IX, Y0);

// The rehearsal draws everything with stills between; the final run is the one the film uses:
// one fresh profile, two recordings timed to the narration (F01 the plane, F04 the fix), the
// stills, then the browser closed and opened again, a reload, IndexedDB read back, and the
// backup exported. Marks print when each action lands inside a recording.
const out = "tools/session";
const mark = (m) => ({ mark: m });
const planeTimed = [
  [TAIL, NOSE, 400], [NOSE, TIP, 340], [TIP, FOLD, 200], [FOLD, TAIL, 220], [NOSE, FOLD, 300],
].flatMap(([a, b, ms], i) => [mark(`plane ${i + 1} down`), drag(a, b, ms), mark(`plane ${i + 1} up`), wait(110)]);
const steps = [wait(3500), { shot: "a0-empty" }];
if (mode === "final") steps.push({ record: "clip-plane", ms: 5200, during: [wait(760), ...planeTimed] });
else steps.push(...plane.flatMap(([a, b, ms], i) => [drag(a, b, ms), wait(240)]));
steps.push(wait(300), { shot: "a1-plane" });
steps.push(...trail().flatMap(([a, b, ms]) => [drag(a, b, ms), wait(60)]));
steps.push(...words.map(([a, b]) => drag(a, b, 200)), wait(800), { shot: "a2-fli" });
if (mode === "final") {
  steps.push({
    record: "clip-fix",
    ms: 8000,
    during: [
      wait(980), mark("E"), { key: "KeyE" },
      wait(1220), mark("erase down"), drag(eraser[0], eraser[1], 380), mark("erase up"),
      wait(710), mark("P"), { key: "KeyP" },
      wait(330), ...yStrokes.flatMap(([a, b], i) => [mark(`Y ${i + 1} down`), drag(a, b, 170), mark(`Y ${i + 1} up`), wait(90)]),
      wait(660), mark("T"), { key: "KeyT" },
      wait(150), mark("click"), { click: [1010, 700] },
      wait(60), mark("type"), { type: "fold, throw, try again.", delay: 30 }, mark("typed"),
      wait(140), mark("add"), { click: "#add-text" }, mark("added"),
    ],
  });
} else {
  steps.push({ key: "KeyE" }, wait(400), { shot: "a3-eraser" }, drag(eraser[0], eraser[1], 420), wait(500), { shot: "a4-erased" }, { key: "KeyP" }, wait(300), ...yStrokes.flatMap(([a, b]) => [drag(a, b, 220), wait(120)]));
  steps.push({ key: "KeyT" }, wait(300), { click: [1010, 700] }, wait(400), { type: "fold, throw, try again." }, wait(400), { shot: "a6-typing" }, { click: "#add-text" });
}
steps.push(wait(800), { shot: "a7-note" }, { key: "KeyP" });
steps.push({ click: [528, 58] }, wait(200), ...Array.from({ length: 13 }, () => ({ key: "Backspace" })), { type: "Paper plane" }, { key: "Enter" }, wait(1800), { shot: "a8-final" });
if (mode === "final") {
  steps.push({ idb: `${out}/idb-1-before-closing.json` });
  steps.push({ relaunch: true }, wait(3500), { shot: "b1-reopened" }, { idb: `${out}/idb-2-reopened.json` });
  steps.push({ reload: true }, wait(3500), { shot: "b2-reloaded" });
  steps.push({ click: "#export-button" }, wait(700), { shot: "e1-menu" });
  steps.push({ download: "#export-backup", to: `${out}/paper-backup.json` }, wait(900), { shot: "e2-toast" });
  steps.push(wait(400), { idb: `${out}/idb-3-after-export.json` });
}
console.log(JSON.stringify(steps));
