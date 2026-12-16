// The sixteen things the film's two lists hold, engraved for this film: our own line drawings of
// the same kinds of object, not Apple's emoji (the model saw those; see FACTS.md). Every thing is
// drawn upright around its own centre, then leaned and sized where it is used:
//
//   THINGS.<id> = { w, h, rot, m, o, d }
//     w, h   the size of the drawing, centred on 0,0
//     rot    how far it leans on a card, in degrees
//     m      main outlines       (heavier strokes, filled with the paper so they cover)
//     o      open main strokes   (heavier strokes, never filled)
//     d      details and shading (thin strokes)
//
// draw(id, { x, y, h | w, rot, sw, cls }) places one as an SVG group; every stroke has
// pathLength 100 so k.draw can draw it on.

const r1 = (n) => Math.round(n * 10) / 10;
const pt = (x, y) => `${r1(x)} ${r1(y)}`;

// ------------------------------------------------------------------ geometry
/** Points along a path made of M, L and C commands (absolute). */
function sample(d, n = 24) {
  const t = d.match(/[MLCZ]|-?\d*\.?\d+/g);
  const out = [];
  let i = 0, cx = 0, cy = 0, cmd = "";
  while (i < t.length) {
    if (/[MLCZ]/.test(t[i])) cmd = t[i++];
    if (cmd === "Z") continue;
    if (cmd === "M" || cmd === "L") {
      const x = +t[i++], y = +t[i++];
      if (cmd === "L") for (let k = 1; k <= n; k++) out.push([cx + ((x - cx) * k) / n, cy + ((y - cy) * k) / n]);
      else out.push([x, y]);
      [cx, cy] = [x, y];
    } else {
      const [x1, y1, x2, y2, x, y] = t.slice(i, i + 6).map(Number);
      i += 6;
      for (let k = 1; k <= n; k++) {
        const u = k / n, v = 1 - u;
        out.push([v * v * v * cx + 3 * v * v * u * x1 + 3 * v * u * u * x2 + u * u * u * x, v * v * v * cy + 3 * v * v * u * y1 + 3 * v * u * u * y2 + u * u * u * y]);
      }
      [cx, cy] = [x, y];
    }
  }
  return out;
}
/** Every x where the closed outline crosses height y, in order. */
function crossings(pts, y) {
  const xs = [];
  for (let i = 0; i < pts.length; i++) {
    const [x1, y1] = pts[i], [x2, y2] = pts[(i + 1) % pts.length];
    if ((y1 <= y && y2 > y) || (y2 <= y && y1 > y)) xs.push(x1 + ((y - y1) / (y2 - y1)) * (x2 - x1));
  }
  return xs.sort((a, b) => a - b);
}
/** Engraver's shade: short level strokes inside the right edge of an outline. */
function shade(d, y0, y1, step, len, inset = 3, side = 1) {
  const pts = sample(d);
  const out = [];
  let i = 0;
  for (let y = y0; y <= y1; y += step, i++) {
    const xs = crossings(pts, y);
    if (xs.length < 2) continue;
    const e = side > 0 ? xs[xs.length - 1] : xs[0];
    const l = len((y - y0) / (y1 - y0)) * (i % 2 ? 0.72 : 1);
    if (l < 1.5) continue;
    out.push(`M${pt(e - side * inset, y)}L${pt(e - side * (inset + l), y + 0.6)}`);
  }
  return out.join("");
}
/** A half outline, given from top to bottom on the right, closed with its mirror image. */
function mirror(half) {
  const t = half.match(/[MLC]|-?\d*\.?\d+/g);
  const segs = [];
  let i = 0, cmd = "", cx = 0, cy = 0;
  while (i < t.length) {
    if (/[MLC]/.test(t[i])) cmd = t[i++];
    if (cmd === "C") {
      const v = t.slice(i, i + 6).map(Number);
      i += 6;
      segs.push(["C", cx, cy, ...v]);
      [cx, cy] = [v[4], v[5]];
    } else {
      const x = +t[i++], y = +t[i++];
      if (cmd === "L") segs.push(["L", cx, cy, x, y]);
      [cx, cy] = [x, y];
    }
  }
  let d = "";
  for (const s of [...segs].reverse()) {
    if (s[0] === "C") d += `C${pt(-s[5], s[6])} ${pt(-s[3], s[4])} ${pt(-s[1], s[2])}`;
    else d += `L${pt(-s[1], s[2])}`;
  }
  return `${half}${d}Z`;
}
const flip = (d) => d.replace(/(-?\d*\.?\d+)[ ,](-?\d*\.?\d+)/g, (_, x, y) => `${r1(-x)} ${y}`);
const inner = (d, sx, sy, cy) => d.replace(/(-?\d*\.?\d+)[ ,](-?\d*\.?\d+)/g, (_, x, y) => pt(x * sx, cy + (y - cy) * sy));
const ring = (x, y, r, ry = r) => `M${pt(x - r, y)}A${r1(r)} ${r1(ry)} 0 1 1 ${pt(x + r, y)}A${r1(r)} ${r1(ry)} 0 1 1 ${pt(x - r, y)}Z`;
const box = (x, y, w, h) => `M${pt(x, y)}L${pt(x + w, y)}L${pt(x + w, y + h)}L${pt(x, y + h)}Z`;
const seg = (x1, y1, x2, y2) => `M${pt(x1, y1)}L${pt(x2, y2)}`;
const lerp = (a, b, t) => a + (b - a) * t;

// ------------------------------------------------------------------ the violin
// Proportions of a full-size violin (body 356 mm, bouts 168, 112 and 208 mm), 1 unit = 1 mm,
// the top of the scroll at y -292 and the foot of the body at y 292.
const vHalf =
  "M0 -62C10 -65 18 -65 26 -62C62 -54 84 -28 84 12C84 32 78 46 72 56C71 60 74 63 81 65C64 66 56 78 56 92C56 112 70 130 97 137C91 142 89 148 92 156C101 176 105 196 104 218C102 264 58 291 0 292";
const vBody = mirror(vHalf);
const pegs = (y, s) => [`M${pt(s * 9, y)}L${pt(s * 23, y - 1)}`, ring(s * 32, y - 1.5, 9.5, 6)];
const violin = {
  w: 212, h: 590, rot: 35,
  m: [
    vBody,
    // the scroll and its box
    "M-11 -190L-10 -246C-12 -262 -20 -270 -16 -282C-12 -294 6 -297 13 -286C18 -277 14 -266 10 -256L11 -190Z",
    // the fingerboard
    "M-11.5 -190L-19 46C-12 52 12 52 19 46L11.5 -190Z",
    // the tailpiece
    "M-17 148C-8 144 8 144 17 148C17 186 12 232 8 258L-8 258C-12 232 -17 186 -17 148Z",
    ...pegs(-236, 1).slice(1), ...pegs(-210, 1).slice(1), ...pegs(-224, -1).slice(1), ...pegs(-199, -1).slice(1),
    // the bridge
    "M-22 126L-17 113C-7 106 7 106 17 113L22 126L12 126C9 119 -9 119 -12 126Z",
  ],
  o: [
    // the f holes
    "M24 82C26 69 41 67 43 82C45 102 39 122 44 146C47 161 61 162 63 148",
    flip("M24 82C26 69 41 67 43 82C45 102 39 122 44 146C47 161 61 162 63 148"),
    ...pegs(-236, 1).slice(0, 1), ...pegs(-210, 1).slice(0, 1), ...pegs(-224, -1).slice(0, 1), ...pegs(-199, -1).slice(0, 1),
  ],
  d: [
    inner(vBody, 0.925, 0.955, 112),
    "M4 -276C-4 -283 -9 -272 -2 -268C6 -264 10 -274 5 -281",
    ring(24, 85, 4), ring(-24, 85, 4), ring(62, 145, 4.6), ring(-62, 145, 4.6),
    seg(-8, -190, -14, 110), seg(-2.8, -190, -4.8, 108), seg(2.8, -190, 4.8, 108), seg(8, -190, 14, 110),
    seg(-14, 114, -11, 146), seg(-4.8, 112, -3.8, 145), seg(4.8, 112, 3.8, 145), seg(14, 114, 11, 146),
    "M-6 258C-5 272 5 272 6 258", ring(0, 282, 4.5),
    shade(vBody, -44, 286, 6.2, (t) => 9 + 20 * Math.abs(Math.sin(t * Math.PI * 1.5)), 8),
    shade(vBody, 196, 282, 6.2, (t) => 12 * Math.sin(t * Math.PI), 8, -1),
    // grain of the belly
    [-70, -56, -42].map((x) => seg(x, 176 + Math.abs(x) * 0.1, x * 0.98, 250 - Math.abs(x) * 0.35)).join("") + [-62, -48, -34].map((x) => seg(x, -20, x, 40)).join(""),
  ],
};

// ------------------------------------------------------------------ the bow
const bow = {
  w: 40, h: 600, rot: -28,
  m: ["M-7 268L7 268L8 246C6 240 -2 238 -7 240Z", "M-6 -296C2 -300 8 -292 8 -282L2 -276L-5 -280Z"],
  o: ["M-5 296C-10 180 -9 60 -2 -290"],
  d: [seg(7, 246, 6, -280), seg(9.5, 246, 8, -282), ring(0, 254, 4), [276, 280, 284, 288].map((y) => seg(-9, y, 0, y)).join("")],
};

// ------------------------------------------------------------------ the guitar (electric, as the model saw)
const gBody =
  "M12 40C22 40 30 34 36 18C42 2 64 -2 70 16C74 32 64 46 64 62C64 80 80 92 92 114C112 150 108 200 74 226C42 248 -42 248 -76 226C-112 200 -110 146 -92 112C-80 90 -66 78 -66 58C-66 38 -86 20 -82 -6C-79 -28 -50 -30 -40 -6C-34 14 -28 36 -12 40Z";
const guitar = {
  w: 220, h: 590, rot: 38,
  m: [
    gBody,
    "M-50 60C-46 40 -26 54 -14 52L30 52C44 56 52 74 46 92C40 108 58 128 66 146C72 164 60 178 44 172C30 166 26 150 10 150L-28 150C-46 146 -56 90 -50 60Z",
    "M-9 -216L-12.5 66L12.5 66L9 -216Z",
    "M-9 -216C-13 -226 -26 -232 -28 -250C-30 -270 -14 -286 2 -298C14 -306 26 -298 22 -284C16 -268 11 -246 9 -216Z",
    box(-25, 80, 50, 10), box(-25, 104, 50, 10), box(-25, 128, 50, 10), box(-24, 164, 48, 18),
    ring(52, 154, 7.5), ring(66, 176, 7.5), ring(70, 200, 7.5),
  ],
  o: [0, 1, 2, 3, 4, 5].map((i) => seg(-27.5 + i * 5.2, -246 - i * 8.6, -36 + i * 5.2, -250 - i * 8.6)),
  d: [
    Array.from({ length: 17 }, (_, i) => { const t = 1 - Math.pow(2, -(i + 1) / 12), y = -216 + t * 440, w = lerp(9, 12.5, (y + 216) / 282); return y < 64 ? seg(-w, y, w, y) : ""; }).join(""),
    seg(-5, -216, -14, 170), seg(-1.6, -216, -5, 170), seg(1.6, -216, 5, 170), seg(5, -216, 14, 170),
    [0, 1, 2, 3, 4, 5].map((i) => ring(-18 + i * 5.6, -246 - i * 8.4, 2.4)).join(""),
    [0, 1, 2, 3, 4, 5].map((i) => ring(-38.5 + i * 5.2, -251 - i * 8.6, 3.4, 4.4)).join(""),
    shade(gBody, 10, 236, 6.4, (t) => 8 + 16 * t, 7),
    shade(gBody, 150, 236, 6.4, (t) => 13 * Math.sin(t * Math.PI), 7, -1),
  ],
};

// ------------------------------------------------------------------ the boot
const bShaft = "M-56 -108C-34 -117 2 -118 24 -110C18 -74 12 -44 18 -18C24 6 46 20 70 33C94 46 104 62 100 82C66 89 30 89 6 80C-4 72 -16 69 -46 68C-50 26 -44 -14 -49 -50C-51 -74 -54 -92 -56 -108Z";
const boot = {
  w: 210, h: 240, rot: 0,
  m: [bShaft, "M100 82C101 88 100 92 98 94C62 101 28 101 4 91C-6 84 -14 80 -20 79L-22 116L-50 116L-46 68C-16 69 -4 72 6 80C30 89 66 89 100 82Z"],
  o: ["M-56 -108C-32 -99 2 -99 24 -110"],
  d: [
    seg(-20, -101, -22, -36), seg(-13, -101, -15, -36),
    Array.from({ length: 10 }, (_, i) => seg(-20.5 - i * 0.2, -95 + i * 6.2, -13.5 - i * 0.2, -95 + i * 6.2)).join(""), ring(-18.5, -29, 4, 6),
    "M18 -18C4 -10 -20 -8 -46 -14", "M6 80C10 60 2 40 -8 28", "M52 24C46 40 50 62 62 78",
    shade(bShaft, -98, 60, 6.4, (t) => 8 + 12 * Math.sin(t * Math.PI), 5),
    shade(bShaft, -60, 60, 6.4, (t) => 9 * Math.sin(t * Math.PI), 4, -1),
    [84, 91, 98, 105].map((y) => seg(-45, y, -24, y)).join(""),
  ],
};

// ------------------------------------------------------------------ the trumpet (bell to the left)
const tBell = "M-150 -54C-124 -20 -96 -10 -44 -8L70 -8L70 8L-44 8C-96 12 -124 22 -150 54Z";
const trumpet = {
  w: 330, h: 170, rot: -36,
  m: [
    "M70 -8C112 -8 112 56 70 56L-62 56C-92 56 -96 22 -66 16L-44 16L-44 8L-66 8C-106 14 -100 70 -62 70L70 70C130 70 130 -8 70 -8Z",
    tBell, ring(-150, 0, 11, 54),
    "M96 -14L134 -16L154 -23L154 5L134 -2L96 -4Z",
    ...[-26, 4, 34].flatMap((x) => [box(x, -28, 20, 96), box(x + 2, -38, 16, 10), box(x + 1, -58, 18, 7), box(x + 3, 68, 14, 9)]),
  ],
  o: [...[-26, 4, 34].map((x) => seg(x + 10, -38, x + 10, -51)), "M74 -9C84 -14 88 -14 96 -11"],
  d: [
    ring(-150, 0, 6, 42), seg(-44, -8, -44, 8), seg(70, -8, 70, 8),
    ...[-26, 4, 34].map((x) => [seg(x, -14, x + 20, -14), seg(x, 50, x + 20, 50), seg(x + 15, -24, x + 15, 46), seg(x + 12, -10, x + 12, 46)].join("")),
    [-138, -131, -124, -117, -110, -103, -96, -89, -82].map((x, i) => seg(x, 30 - i * 2.6, x, 12 - i * 0.7)).join(""),
    [-40, -32, -24].map((x) => seg(x - 6, 60, x - 6, 67)).join("") + seg(56, 60, 56, 67) + seg(64, 60, 64, 67) + seg(72, 60, 73, 67),
  ],
};

// ------------------------------------------------------------------ the saxophone
const sBody =
  "M36 -84C44 -30 46 20 34 58C20 102 -34 112 -62 72C-82 42 -76 4 -100 -34C-84 -44 -54 -44 -40 -34C-42 -6 -40 22 -28 38C-16 52 2 44 8 24C20 -14 24 -50 22 -88Z";
const saxophone = {
  w: 220, h: 240, rot: 0,
  m: [
    sBody, ring(-70, -36, 31, 10),
    "M22 -88C22 -108 36 -116 52 -112L78 -105L76 -93L52 -100C42 -102 36 -96 36 -84Z",
    "M74 -108L110 -98L112 -90L104 -85L73 -91Z",
    ring(34, -42, 8.5), ring(35, -20, 8.5), ring(33, 4, 9.5), ring(26, 28, 9.5), ring(-8, 72, 11), ring(-40, 58, 11), ring(-56, 24, 9.5),
  ],
  o: ["M48 -66C56 -20 56 24 46 60", "M20 -84L38 -80"],
  d: [
    ring(34, -42, 4), ring(35, -20, 4), ring(33, 4, 5), ring(26, 28, 5), ring(-8, 72, 6), ring(-40, 58, 6), ring(-56, 24, 5),
    ring(-70, -36, 20, 5.5), [-52, -34, -16, 2, 20, 38].map((y) => seg(42, y, 53, y - 2)).join(""),
    shade(sBody, -22, 96, 6, (t) => 8 + 8 * Math.sin(t * Math.PI), 4, -1), seg(82, -104, 81, -92), seg(88, -102, 87, -91),
  ],
};

// ------------------------------------------------------------------ the pushpin
const pushpin = {
  w: 120, h: 250, rot: 38,
  m: [
    "M-4.5 20L-2 124L0 130L2 124L4.5 20Z",
    "M-18 -70L-22 -22C-44 -14 -56 -2 -56 12C-40 28 40 28 56 12C56 -2 44 -14 22 -22L18 -70Z",
    "M-36 -104C-36 -90 -24 -76 -18 -70C-8 -66 8 -66 18 -70C24 -76 36 -90 36 -104Z", ring(0, -104, 36, 12),
  ],
  o: [], d: [ring(0, -105, 24, 7), "M-22 -22C-10 -17 10 -17 22 -22", "M-56 12C-40 2 40 2 56 12", [-58, -50, -42, -34].map((y, i) => seg(16, y, 7 - i, y)).join(""), [-12, -5, 1].map((y, i) => seg(42 + i * 5, y, 20 + i * 4, y - 1)).join(""), seg(1.5, 30, 0.6, 112)],
};

// ------------------------------------------------------------------ the plug
const plug = {
  w: 110, h: 250, rot: -42,
  m: [box(-33, -124, 11, 62), box(22, -124, 11, 62), "M-50 -62L50 -62L50 -50L43 4C38 28 22 30 18 46L-18 46C-22 30 -38 28 -43 4L-50 -50Z", box(-15, 46, 30, 46), "M-8 92C-8 104 -10 116 -18 124L-3 124C6 116 8 104 8 92Z"],
  o: [seg(-50, -50, 50, -50)],
  d: [ring(-27.5, -112, 3), ring(27.5, -112, 3), [55, 64, 73, 82].map((y) => seg(-15, y, 15, y)).join(""), [-40, -33, -26, -19, -12, -5, 2, 9].map((y, i) => seg(46 - i * 0.9, y, 30 - i * 0.6, y)).join(""), "M-22 -36L22 -36L18 6L-18 6Z"],
};

// ------------------------------------------------------------------ the man's shoe
const shUp = "M-96 -50C-74 -66 -42 -66 -32 -50C-18 -24 12 -8 44 2C80 12 100 28 98 50L-94 50C-104 24 -104 -18 -96 -50Z";
const shoe = {
  w: 206, h: 136, rot: 0,
  m: [shUp, "M98 50L99 62L-36 62L-38 56L-48 56L-50 70L-96 70L-94 50Z"],
  o: ["M-96 -50C-78 -38 -50 -38 -32 -50"],
  d: ["M-32 -50C-40 -22 -56 4 -94 12", "M48 4C40 18 42 36 52 50", "M-20 -32L2 -42M-8 -22L14 -32M6 -14L26 -24M20 -7L38 -16", ring(-20, -30, 2), ring(-8, -20, 2), ring(6, -12, 2), ring(20, -5, 2), shade(shUp, 14, 46, 6, () => 20, 5), [-40, -32, -24, -16, -8, 0, 8].map((y) => seg(-97 - (y > -10 ? 3 : 1), y, -86, y)).join("")],
};

// ------------------------------------------------------------------ skis and a ski boot
const ski = (a, x) => { const c = Math.cos(a), s = Math.sin(a), q = (u, v) => pt(x + u * c - v * s, u * s + v * c); return `M${q(-11, 118)}L${q(-11, -92)}C${q(-11, -112)} ${q(11, -112)} ${q(11, -92)}L${q(11, 118)}Z`; };
const kBoot = "M-86 8L-82 -44L-20 -52L-14 -6C2 4 14 18 14 40L16 74L-92 74C-98 50 -94 26 -86 8Z";
const skiboot = {
  w: 220, h: 240, rot: 0,
  m: [ski(0.2, 36), ski(-0.2, 62), kBoot, "M-92 74L16 74L18 92L-4 92L-6 86L-52 86L-54 92L-96 92Z", "M-82 -44L-84 -62C-64 -72 -38 -74 -18 -68L-20 -52Z"],
  o: ["M-86 8C-60 -2 -36 -6 -14 -6"],
  d: [box(-62, -34, 26, 9), box(-44, 12, 26, 9), box(-46, 36, 26, 9), seg(-36, -30, -18, -33), seg(-18, 16, 4, 18), seg(-20, 40, 13, 42), shade(kBoot, 12, 68, 6.4, () => 12, 4), seg(24, -84, 2, 20), seg(76, -86, 96, 14)],
};

// ------------------------------------------------------------------ the lipstick
const lipstick = {
  w: 90, h: 240, rot: 0,
  m: ["M-24 4L-24 -62C-24 -92 20 -120 25 -94L25 4Z", box(-30, 4, 60, 34), box(-40, 38, 80, 80)],
  o: ["M-24 -62C-10 -54 14 -68 25 -94"],
  d: [seg(-30, 12, 30, 12), seg(-30, 30, 30, 30), [-56, -48, -40, -32, -24, -16, -8].map((y, i) => seg(22, y, 8 - i * 0.4, y)).join(""), [48, 56, 64, 72, 80, 88, 96, 104, 112].map((y) => seg(37, y, 18, y)).join(""), seg(-32, 46, -32, 110)],
};

// ------------------------------------------------------------------ the bow and arrow
const archer = {
  w: 200, h: 230, rot: -45,
  m: ["M-38 -112C-8 -98 52 -56 52 -14L52 14C52 56 -8 98 -38 112L-40 106C-14 92 38 54 41 14L41 -14C38 -54 -14 -92 -40 -106Z", box(40, -18, 13, 36), "M100 0L74 -13L80 0L74 13Z"],
  o: [seg(-38, -110, -60, 0), seg(-60, 0, -38, 110), seg(-72, 0, 80, 0)],
  d: ["M-72 0L-92 -14L-72 -14L-54 0M-72 0L-92 14L-72 14L-54 0", seg(-82, -14, -64, 0), seg(-82, 14, -64, 0), [-11, -4, 3, 10].map((y) => seg(40, y, 53, y + 2)).join("")],
};

// ------------------------------------------------------------------ the reading list's own
const microphone = {
  w: 90, h: 250, rot: 38,
  m: [ring(0, -82, 38, 42), "M-31 -56L31 -56L34 -40L-34 -40Z", "M-27 -40L27 -40L15 120C8 126 -8 126 -15 120Z", box(-7, -14, 14, 26)],
  o: [],
  d: ["M-34 -100C-12 -92 12 -92 34 -100M-38 -84C-14 -76 14 -76 38 -84M-36 -68C-12 -60 12 -60 36 -68M-16 -120C-24 -98 -24 -74 -14 -58M16 -120C24 -98 24 -74 14 -58M0 -124L0 -56", [-28, -18, -8, 2, 12, 22, 32, 42, 52, 62, 72, 82, 92, 102].map((y, i) => seg(24 - i * 0.85, y, 14 - i * 0.6, y)).join("")],
};
const keyboard = {
  w: 220, h: 170, rot: 0,
  m: [box(-110, -84, 220, 168), box(-100, -56, 200, 130)],
  o: [1, 2, 3, 4, 5, 6].map((i) => seg(-100 + (i * 200) / 7, -56, -100 + (i * 200) / 7, 74)),
  d: [1, 2, 4, 5, 6].map((i) => { const x = -100 + (i * 200) / 7 - 9; return box(x, -56, 18, 78) + [-46, -36, -26, -16, -6, 4, 14].map((y) => seg(x + 3, y, x + 15, y)).join(""); }).concat([seg(-100, -70, 100, -70)]),
};
const necktie = {
  w: 110, h: 250, rot: 0,
  m: ["M-22 -120L22 -120L14 -82L-14 -82Z", "M-14 -82L14 -82L34 84L0 122L-34 84Z"],
  o: [],
  d: [[0, 1, 2, 3, 4, 5].map((i) => seg(-17 - i * 3.2, -52 + i * 26, 17 + i * 2.6, -72 + i * 26)).join(""), [0, 1, 2, 3, 4].map((i) => seg(-18 - i * 3.2, -44 + i * 26, 18 + i * 2.6, -64 + i * 26)).join(""), "M-34 84L0 92L34 84", seg(-18, -108, 18, -112)],
};
const horn = {
  w: 220, h: 200, rot: -14,
  m: ["M30 -34C62 -56 92 -74 112 -78L108 -8C88 -14 64 -10 44 6C62 52 24 92 -22 88C-66 84 -92 40 -76 0C-62 -36 -18 -50 12 -32L20 -38ZM-12 -16C-40 -26 -60 -10 -62 22C-64 52 -42 72 -16 72C20 72 40 38 22 8C14 -4 2 -12 -12 -16Z", "M-92 10L-108 4L-112 18L-96 22C-88 28 -84 34 -80 36L-78 22C-84 20 -88 14 -92 10Z"],
  o: [], d: [ring(110, -43, 7, 35), "M-30 84L-34 108M-18 88L-18 112", ring(-34, 112, 4), ring(-18, 116, 4), [-34, -28, -22, -16, -10].map((x) => seg(x, 70, x - 1, 88)).join(""), "M40 -30C58 -40 78 -50 94 -56"],
};
const syringe = {
  w: 70, h: 270, rot: 42,
  m: [box(-21, -60, 42, 120), box(-32, 60, 64, 10), box(-8, 70, 16, 40), box(-24, 110, 48, 12), "M-12 -60L-7 -84L7 -84L12 -60Z"],
  o: [seg(0, -84, 0, -136)], d: [box(-17, -14, 34, 12), seg(-6, -2, -6, 60), seg(6, -2, 6, 60), [-48, -38, -28, -18, -8, 2, 12, 22, 32, 42].map((y, i) => seg(21, y, i % 2 ? 13 : 8, y)).join("")],
};

// ------------------------------------------------------------------ more violins (frame 16)
const back = {
  w: 212, h: 590, rot: 0,
  m: [
    vBody, "M-11 -190L-10 -246C-12 -262 -20 -270 -16 -282C-12 -294 6 -297 13 -286C18 -277 14 -266 10 -256L11 -190C13 -120 12 -84 15 -60C8 -46 -8 -46 -15 -60C-12 -84 -13 -120 -11 -190Z",
    ...pegs(-236, -1).slice(1), ...pegs(-210, -1).slice(1), ...pegs(-224, 1).slice(1), ...pegs(-199, 1).slice(1),
  ],
  o: [...pegs(-236, -1).slice(0, 1), ...pegs(-210, -1).slice(0, 1), ...pegs(-224, 1).slice(0, 1), ...pegs(-199, 1).slice(0, 1)],
  d: [inner(vBody, 0.925, 0.955, 112), seg(0, -46, 0, 290), shade(vBody, -44, 286, 6.2, (t) => 16 + 22 * Math.abs(Math.sin(t * Math.PI * 1.5)), 8), shade(vBody, -20, 282, 8, (t) => 10 + 14 * Math.abs(Math.sin(t * Math.PI * 2)), 8, -1), [-40, -20, 20, 40].map((x, i) => seg(x, 10 + i * 9, x * 1.1, 60 + i * 9) + seg(x, 190 + i * 6, x * 1.2, 250 - i * 5)).join("")],
};
const sideOut = "M-16 -62L-10 -240C-12 -258 -22 -268 -14 -280C-6 -292 10 -290 12 -278C13 -268 6 -262 2 -254L2 -190L12 -180L20 46L10 46L6 -60L32 -58C40 -20 38 0 33 30C29 60 29 90 33 120C40 170 42 230 34 290L-18 290C-26 230 -24 170 -20 120C-17 90 -17 60 -20 30C-24 0 -24 -30 -16 -62Z";
const side = {
  w: 80, h: 590, rot: 0, m: [sideOut, "M33 108L46 112L46 124L33 128Z"], o: ["M30 148C44 150 46 200 36 262", seg(14, -186, 46, 112)],
  d: [seg(-14, -50, -13, 284), seg(27, -50, 28, 284), [0, 1, 2, 3].map((i) => ring(-4 + (i % 2) * 5, -238 + i * 13, 5)).join(""), Array.from({ length: 30 }, (_, i) => seg(24, -40 + i * 10.6, 12 - (i % 2) * 4, -40 + i * 10.6)).join("")],
};
const cse = "M-52 -292C-20 -306 20 -306 52 -292C66 -230 84 -150 110 -90C130 -20 130 60 122 150C120 220 112 270 96 292C40 306 -40 306 -96 292C-112 270 -120 220 -122 150C-130 60 -130 -20 -110 -90C-84 -150 -66 -230 -52 -292Z";
const kase = { w: 260, h: 606, rot: 0, m: [cse, "M-26 -300C-26 -318 26 -318 26 -300"], o: [inner(cse, 0.88, 0.95, 0)], d: [shade(cse, -270, 286, 7, () => 11, 4), ring(0, 301, 6), seg(-120, 40, -108, 40), seg(120, 40, 108, 40)] };

/** The violin's bare outline, to lay over other things (frame 05). */
const ghost = { w: 212, h: 590, rot: 35, m: [], d: [], o: [vBody.replace(/Z$/, ""), "M-13 -62L-10 -246C-12 -262 -20 -270 -16 -282C-12 -294 6 -297 13 -286C18 -277 14 -266 10 -256L13 -62"] };

export const THINGS = { violin, ghost, back, side, kase, bow, guitar, boot, trumpet, saxophone, pushpin, plug, shoe, skiboot, lipstick, archer, microphone, keyboard, necktie, horn, syringe };

// The two lists, in the order the lab gave them (lab/out.txt, part 1), with the drawing of each.
// The names are Unicode's own, as the models got them: "womans boots", without the apostrophe.
export const SEES = [["guitar", "guitar"], ["womans boots", "boot"], ["trumpet", "trumpet"], ["saxophone", "saxophone"], ["pushpin", "pushpin"], ["electric plug", "plug"], ["mans shoe", "shoe"], ["ski and ski boot", "skiboot"], ["lipstick", "lipstick"], ["bow and arrow", "archer"]];
export const READS = ["saxophone", "trumpet", "musical keyboard", "microphone", "postal horn", "necktie", "guitar", "syringe", "gemini", "libra"];

// ------------------------------------------------------------------ placing
/** The violin's outline as polygons (body, neck, pegs), so that a wall can bend its shadow. */
export function violinShadow() {
  const oval = (x, y, rx, ry) => Array.from({ length: 28 }, (_, i) => [x + rx * Math.cos((i * Math.PI) / 14), y + ry * Math.sin((i * Math.PI) / 14)]);
  return [
    sample(vBody, 16),
    sample("M-12 -60L-10 -246C-12 -262 -20 -270 -16 -282C-12 -294 6 -297 13 -286C18 -277 14 -266 10 -256L12 -60L-12 -60", 10),
    ...[[32, -237.5], [32, -211.5], [-32, -225.5], [-32, -200.5]].flatMap(([x, y]) => [oval(x, y, 10, 6.5), [[0, y - 2.5], [x, y - 2.5], [x, y + 2.5], [0, y + 2.5]]]),
  ];
}
const p100 = `pathLength="100"`;
/** One thing as an SVG group, centred on x, y, sized by its height h (or width w, or the side of
 *  a square it must fit in, fit), leaned by rot degrees. sw: the main stroke in screen pixels. */
export function draw(id, { x = 0, y = 0, h, w, fit, rot, sw = 2.4, cls = "", gid = "" } = {}) {
  const t = THINGS[id], a = rot ?? t.rot ?? 0;
  let s;
  if (fit) {
    const r = (a * Math.PI) / 180, c = Math.abs(Math.cos(r)), n = Math.abs(Math.sin(r));
    s = Math.min(fit / (t.w * c + t.h * n), fit / (t.w * n + t.h * c));
  } else s = h ? h / t.h : w / t.w;
  const g = (arr, c, k) => (arr.length ? `<g class="${c}" stroke-width="${r1((sw * k) / s * 10) / 10}">${arr.filter(Boolean).map((d) => `<path ${p100} d="${d}"/>`).join("")}</g>` : "");
  return `<g class="th th-${id} ${cls}"${gid ? ` id="${gid}"` : ""} transform="translate(${r1(x)} ${r1(y)}) rotate(${a}) scale(${s.toFixed(4)})" stroke-linecap="round" stroke-linejoin="round">${g(t.m, "tm", 1)}${g(t.o, "to", 1)}${g(t.d, "td", 0.5)}</g>`;
}
/** The paper shows through nothing: main shapes cover what is behind them. */
export const thingCss = (sc) => `
${sc} .th path { stroke: var(--ink); fill: none; stroke-dasharray: 100 110; }
${sc} .th .tm path { fill: var(--bg); }
${sc} .th .td path { stroke: var(--ink2); }
`;
