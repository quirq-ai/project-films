// shop: the workshop of shop-geo.mjs, as one plate for each room, the shell they stand in, the
// roof (only drawn when the whole building is in view) and the glass that shuts a case. The plates
// carry no text: Chrome paints SVG text at the size it had before a camera move, so the letters on
// the drawers and the ruler's numbers are HTML in src/scenes/_shop.mjs.
//
//   node assets/plates/src/shop.mjs

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { P, circle, hatch, hatchCircle, line, path_, r1, rand, rect } from "./lib.mjs";
import { BRASS, CASE, DOOR, DRAWERS, H, HATCH, IN, ROLLERS, ROOM, RULER, X } from "./shop-geo.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
/** Write a plate with its own view box. keyed: { key: { w, items, cls } } become <g class="K K-key">. */
function write(id, title, [vx, vy, vw, vh], layers, keyed = {}) {
  const g = (cls, w, items) => (items?.length ? `<g class="${cls}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">\n${items.join("\n")}\n</g>` : "");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vx} ${vy} ${vw} ${vh}" fill="none" stroke="currentColor" data-plate="${id}" aria-label="${title}">
${g("L-con", 1.2, layers.con)}
${g("L-main", 2.6, layers.main)}
${g("L-det", 1.3, layers.det)}
${g("L-acc", 3.4, layers.acc)}
${layers.lbl?.length ? `<g class="L-lbl" stroke="none">\n${layers.lbl.join("\n")}\n</g>` : ""}
${Object.entries(keyed).map(([k, { w = 2.4, items }]) => `<g class="K K-${k}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">\n${items.join("\n")}\n</g>`).join("\n")}
</svg>
`;
  fs.writeFileSync(path.resolve(here, "..", `${id}.svg`), svg);
  console.log(`${id}.svg  ${(svg.length / 1024).toFixed(1)} KB  ${(svg.match(/<(path|line|circle|ellipse|rect|polyline|polygon)\b/g) ?? []).length} shapes`);
}
const M = (...pts) => pts.map(([x, y], i) => `${i ? "L" : "M"}${P(x, y)}`).join("");
const poly = (...pts) => path_(M(...pts) + "Z");
const open = (...pts) => path_(M(...pts));
const many = (list) => path_(list.map((pts) => M(...pts)).join(""));
/** Long strokes along a board, broken here and there, as an engraver shades wood. */
function grain(x, y, w, h, n, seed, vertical = false) {
  let d = "";
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n;
    let a = 0;
    while (a < 1) {
      const len = 0.16 + 0.4 * rand(i * 13 + a * 97, seed), gap = 0.02 + 0.06 * rand(i * 7 + a * 31, seed + 3);
      const b = Math.min(1, a + len);
      const j = (rand(i * 3 + a * 11, seed + 5) - 0.5) * 1.2;
      d += vertical ? `M${P(x + w * t + j, y + h * a)}L${P(x + w * t, y + h * b)}` : `M${P(x + w * a, y + h * t + j)}L${P(x + w * b, y + h * t)}`;
      a = b + gap;
    }
  }
  return path_(d);
}

// ================================================================ the case, the same in every room
function theCase(main, det) {
  const { x, y, w, h } = CASE, x1 = x + w, y1 = y + h;
  main.push(rect(x, y, w, h, 4), rect(IN.x, IN.y, IN.w, IN.h, 1));
  main.push(line(x, IN.y + IN.h + 2, x1, IN.y + IN.h + 2));
  // feet
  for (const fx of [x + 40, x1 - 40]) main.push(path_(`M${P(fx - 22, y1)}L${P(fx - 15, y1 + 9)}Q${P(fx - 24, y1 + 22)} ${P(fx - 9, y1 + 26)}L${P(fx + 9, y1 + 26)}Q${P(fx + 24, y1 + 22)} ${P(fx + 15, y1 + 9)}L${P(fx + 22, y1)}`));
  det.push(many([[[x, y], [IN.x, IN.y]], [[x1, y], [IN.x + IN.w, IN.y]]]));
  det.push(grain(x + 22, y + 3, w - 44, IN.y - y - 6, 4, 1), grain(x + 3, IN.y + 6, IN.x - x - 6, IN.h - 10, 4, 2, true), grain(x1 - 15, IN.y + 6, IN.x - x - 6, IN.h - 10, 4, 3, true));
  // the base, with room for the brass plate
  const by = IN.y + IN.h + 6, bh = y1 - by - 4;
  det.push(grain(x + 5, by, BRASS.x - x - 14, bh, 8, 4), grain(BRASS.x + BRASS.w + 9, by, x1 - BRASS.x - BRASS.w - 14, bh, 8, 5));
  // the picture light over it
  const cx = x + w / 2;
  main.push(rect(cx - 70, y - 25, 140, 13, 6.5), path_(`M${P(cx - 8, y - 12)}V${y}M${P(cx + 8, y - 12)}V${y}`));
  det.push(many([[[cx - 56, y - 21], [cx + 56, y - 21]], [[cx - 60, y - 17], [cx + 40, y - 17]]]));
}

// ================================================================ the shell
{
  const con = [], main = [], det = [];
  const L = -30, R = X.end + 30;
  // ceiling and floor, cut
  main.push(line(L, 0, R, 0), line(L, -26, R, -26), line(L, H, R, H), line(L, H + 18, R, H + 18));
  const slab = (y, h, i, n, sp = 15) => {
    let d = "";
    const a0 = L + ((R - L) * i) / n, b0 = L + ((R - L) * (i + 1)) / n;
    for (let x = L - h; x < R; x += sp) {
      if (Math.max(x, L) < a0 || Math.max(x, L) >= b0) continue;
      const a = Math.max(x, L), b = Math.min(x + h, R);
      d += `M${P(a, y + h - (a - x))}L${P(b, y + h - (b - x))}`;
    }
    return path_(d);
  };
  for (let i = 0; i < 12; i++) det.push(slab(-26, 26, i, 12), slab(H, 18, i, 12));
  // a wall that is cut right through, or a lintel with a door under it
  const wall = (x0, x1, y0, y1, sp = 11) => { main.push(rect(x0, y0, x1 - x0, y1 - y0)); det.push(hatch(x0, y0, x1 - x0, y1 - y0, sp, -45)); };
  wall(-30, 0, 0, DOOR); wall(X.end, X.end + 30, 0, H);
  const doors = [[X.style - 15, X.style + 15], [X.layout - 15, X.layout + 15], [X.pre - 13, X.pre + 13], [X.paint - 13, X.paint + 13]];
  for (const [a, b] of doors) {
    wall(a, b, 0, DOOR);
    // the jambs behind, and the sill
    det.push(many([[[a, DOOR], [a, H]], [[b, DOOR], [b, H]]]));
    con.push(many([[[a + 6, DOOR + 8], [a + 6, H]], [[b - 6, DOOR + 8], [b - 6, H]]]));
    main.push(line(a - 8, DOOR, b + 8, DOOR));
  }
  con.push(many([[[0, DOOR], [0, H]]]));
  // one way: a roundel with an arrow on the lintel of each of the three doors, over the hatching
  const way = [];
  for (const x of [X.style, X.layout, (X.pre + X.paint) / 2]) {
    way.push(`<circle class="solid" cx="${r1(x)}" cy="${DOOR - 2}" r="25"/>`);
    way.push(path_(`M${P(x - 11, DOOR - 2)}H${x + 11}M${P(x + 3, DOOR - 10)}L${P(x + 11, DOOR - 2)}L${P(x + 3, DOOR + 6)}`));
  }
  // the thick wall with its hatch
  const a = X.wall, b = X.far;
  wall(a, b, 0, HATCH.y0 - 12, 13); wall(a, b, HATCH.y1 + 12, H, 13);
  main.push(rect(a - 8, HATCH.y0 - 12, b - a + 16, 12), rect(a - 8, HATCH.y1, b - a + 16, 12));
  det.push(many([[[a + 10, HATCH.y0], [a + 10, HATCH.y1]], [[b - 10, HATCH.y0], [b - 10, HATCH.y1]]]));
  // its shelf on either side
  for (const [s, e] of [[a - 8, a - 92], [b + 8, b + 60]]) {
    main.push(open([s, HATCH.y1 + 12], [e, HATCH.y1 + 12], [e, HATCH.y1], [s, HATCH.y1]));
    det.push(path_(`M${P(e + (s - e) * 0.2, HATCH.y1 + 12)}Q${P(s, HATCH.y1 + 14)} ${P(s, HATCH.y1 + 62)}`));
  }
  // behind the rooms: the picture rail, the skirting and the boards, broken where furniture stands
  const CS = [CASE.x - 2, CASE.x + CASE.w + 2];
  const feet = { page: [[40, 360], CS], style: [[40, 372], CS], layout: [[56, 324], CS], paint: [[52, 352], CS], far: [[84, 304], CS] };
  const stand = { page: [[40, 360]], style: [[40, 372]], layout: [[56, 324]], paint: [[52, 352]], far: [[84, 304]] };
  for (const [k, x0] of Object.entries({ page: X.page, style: X.style, layout: X.layout, paint: X.paint, far: X.far })) {
    const pad = 18, spans = [], wide = k === "paint" ? X.wall - X.paint : ROOM;
    let at = pad;
    for (const [s, e] of feet[k]) { if (s > at) spans.push([at, s]); at = e; }
    spans.push([at, wide - pad]);
    det.push(many(spans.flatMap(([s, e]) => [[[x0 + s, 594], [x0 + e, 594]], [[x0 + s, 604], [x0 + e, 604]]])));
    const boards = [];
    for (let i = 0; i <= 30; i++) {
      const t = i / 30, fx = x0 + pad + (wide - 2 * pad) * t, nx = x0 + wide / 2 + (t - 0.5) * wide * 1.16;
      const lx = fx - x0;
      if ([...stand[k], [408, 466], [1054, 1112]].some(([s, e]) => lx > s - 8 && lx < e + 8) || nx < x0 + 14 || nx > x0 + wide - 14) continue;
      boards.push([[fx, lx > CS[0] && lx < CS[1] ? 609 : 606], [nx, H - 1]]);
    }
    con.push(many(boards));
  }
  // the narrow room's own floor
  con.push(line(X.pre + 14, 604, X.paint - 14, 604));
  write("shop-shell", "The workshop, cut open", [-40, -40, X.end + 80, H + 80], { con, main, det }, { way: { w: 2.6, items: way } });
}

// ================================================================ the roof
{
  const con = [], main = [], det = [];
  const y = -26;
  // the page: a flat roof with a parapet
  main.push(open([-40, y], [-40, y - 30], [X.style - 6, y - 30], [X.style - 6, y]), line(-48, y - 38, X.style, y - 38), line(-48, y - 30, -48, y - 38));
  det.push(many(Array.from({ length: 38 }, (_, i) => [[-24 + i * 31, y - 24], [-24 + i * 31, y - 5]])));
  // the three steps: a saw-tooth roof with glass on its upright side
  const n = 6, a = X.style, b = X.wall + 40, w = (b - a) / n;
  for (let i = 0; i < n; i++) {
    const x = a + i * w;
    main.push(open([x, y], [x, y - 118], [x + w, y]));
    det.push(open([x + 12, y - 4], [x + 12, y - 100], [x + w - 44, y - 4]));
    det.push(many(Array.from({ length: 22 }, (_, j) => { const t = (j + 1) / 23, px = x + w * t, py = y - 118 * (1 - t); return [[px, py], [px - 5, Math.min(y, py + 13)]]; })));
    con.push(many(Array.from({ length: 5 }, (_, j) => { const t = (j + 1) / 6, px = x + 12 + (w - 70) * t, py = y - 100 * (1 - t) - 4 * t; return [[px, py], [px, y - 3]]; })));
  }
  // the other part of Chrome: one long curved roof
  const c0 = X.far - 40, c1 = X.end + 40, mid = (c0 + c1) / 2, R = 92;
  main.push(path_(`M${P(c0, y)}Q${P(mid, y - R * 2)} ${P(c1, y)}`), path_(`M${P(c0 + 60, y)}Q${P(mid, y - R * 2 + 30)} ${P(c1 - 60, y)}`));
  det.push(many(Array.from({ length: 41 }, (_, j) => { const t = (j + 1) / 42; const q = (p0, p1, p2) => (1 - t) ** 2 * p0 + 2 * t * (1 - t) * p1 + t * t * p2; return [[q(c0, mid, c1), q(y, y - R * 2, y)], [q(c0 + 60, mid, c1 - 60), q(y, y - R * 2 + 30, y)]]; })));
  // the signal on the roof at the first door: the arm is keyed, so that a scene can drop it
  const sx = X.style - 76;
  main.push(open([sx - 5, y - 38], [sx - 5, y - 214], [sx + 5, y - 214], [sx + 5, y - 38]), circle(sx, y - 222, 7), open([sx - 22, y - 38], [sx + 22, y - 38]));
  det.push(many([[[sx - 16, y - 42], [sx - 5, y - 92]], [[sx + 16, y - 42], [sx + 5, y - 92]]]));
  write("shop-roof", "Its roof", [-60, -260, X.end + 120, 240], { con, main, det }, {
    arm: { w: 3, items: [path_(`M${P(sx + 10, y - 198)}L${P(sx - 96, y - 198)}L${P(sx - 86, y - 188)}L${P(sx - 96, y - 178)}L${P(sx + 10, y - 178)}Z`), circle(sx, y - 188, 6)] },
  });
}

// ================================================================ the page: the code is a barrel organ
{
  const con = [], main = [], det = [];
  theCase(main, det);
  // the cabinet
  main.push(rect(60, 330, 268, 196, 5), rect(48, 314, 292, 16, 3), rect(52, 526, 284, 14, 3));
  // its barrel, seen through a window
  main.push(rect(80, 350, 228, 104, 3));
  main.push(line(96, 366, 292, 366), line(96, 438, 292, 438), path_("M96,366Q84,402 96,438"), path_("M292,366Q304,402 292,438"));
  const pins = [];
  for (let r = 0; r < 6; r++) for (let c = 0; c < 15; c++) {
    const v = rand(r * 17 + c, 4);
    if (v < 0.42) continue;
    const x = 104 + c * 12.6, y = 373 + r * 11.4;
    pins.push(v > 0.84 ? [[x, y], [x + 9, y]] : [[x, y - 1.5], [x, y + 2]]);
  }
  det.push(many(pins), many([[[96, 384], [292, 384]], [[96, 420], [292, 420]]].map((l) => l)));
  // the grille, the legs and wheels
  det.push(many(Array.from({ length: 22 }, (_, i) => [[86 + i * 10.2, 468], [86 + i * 10.2, 512]])), rect(80, 462, 228, 56, 2));
  main.push(open([84, 540], [76, 596]), open([96, 540], [90, 590]), open([304, 540], [312, 596]), open([292, 540], [298, 590]));
  for (const cx of [86, 302]) { main.push(circle(cx, 600, 24)); det.push(circle(cx, 600, 17), circle(cx, 600, 4), many(Array.from({ length: 8 }, (_, i) => { const t = (i * Math.PI) / 4; return [[cx + 5 * Math.cos(t), 600 + 5 * Math.sin(t)], [cx + 17 * Math.cos(t), 600 + 17 * Math.sin(t)]]; }))); }
  det.push(grain(64, 332, 12, 190, 2, 8, true), grain(312, 332, 12, 190, 2, 9, true), grain(52, 317, 284, 10, 2, 10));
  // the lamp on top of it
  main.push(path_("M184,314V300H204V314"), path_("M178,300Q178,268 194,268Q210,268 210,300Z"));
  write("shop-page", "The page, and its code", [0, 0, ROOM, H], { con, main, det }, {
    // the crank turns about (340, 402)
    crank: { w: 2.6, items: [circle(340, 402, 30), circle(340, 402, 6), path_("M340,396V378M340,408V426M334,402H316M346,402H364"), path_("M340,402L362,424"), circle(364, 426, 6)] },
  });
}

// ================================================================ style: a cabinet of letters
{
  const main = [], det = [];
  theCase(main, det);
  const { x: x0, y: y0, w: cw, h: ch, nx, ny } = DRAWERS, w = cw * nx, h = ch * ny;
  main.push(rect(x0 - 5, y0 - 5, w + 10, h + 10, 2));
  main.push(poly([x0 - 14, y0 - 22], [x0 + w + 14, y0 - 22], [x0 + w + 8, y0 - 5], [x0 - 8, y0 - 5]));
  main.push(rect(x0 - 12, y0 + h + 5, w + 24, 14, 2));
  main.push(open([x0 + w + 5, y0 - 3], [x0 + w + 24, y0 - 14], [x0 + w + 24, y0 + h - 4], [x0 + w + 7, y0 + h + 5]));
  det.push(many(Array.from({ length: 26 }, (_, i) => { const y = y0 + 4 + ((h - 8) * i) / 25; return [[x0 + w + 8, y], [x0 + w + 22, y - 8]]; })));
  det.push(grain(x0 - 8, y0 - 20, w + 16, 12, 3, 11), grain(x0 - 8, y0 + h + 8, w + 16, 8, 2, 12));
  for (let r = 0; r < ny; r++) {
    let hold = "", shade = "";
    for (let c = 0; c < nx; c++) {
      const x = x0 + c * cw, y = y0 + r * ch;
      main.push(rect(x + 4, y + 4, cw - 8, ch - 8, 2));
      hold += `M${P(x + 15, y + 12)}H${x + cw - 15}V${y + 46}H${x + 15}Z`;
      shade += `M${P(x + 8, y + ch - 8)}H${x + cw - 8}V${y + 8}`;
      det.push(circle(x + cw / 2, y + 59, 4.5));
    }
    det.push(path_(hold), path_(shade));
  }
  write("shop-style", "Style: a cabinet of letters", [0, 0, ROOM, H], { main, det });
}

// ================================================================ layout: rulers
{
  const con = [], main = [], det = [];
  theCase(main, det);
  const { x, w, zero } = RULER;
  main.push(rect(x, zero - 10, w, 374, 2));
  for (const [from, n, len, step] of [[0, 36, 8, 10], [0, 7, 13, 50], [0, 3, 18, 100]]) {
    let d = "";
    for (let i = from; i <= n; i++) { const y = zero + i * step; d += `M${P(x + w, y)}H${x + w - len}`; }
    (step === 100 ? main : det).push(path_(d));
  }
  // a set square and a pair of dividers against the wall
  main.push(poly([58, 620], [58, 462], [242, 620]), poly([84, 596], [84, 528], [163, 596]));
  det.push(many(Array.from({ length: 14 }, (_, i) => [[58, 612 - i * 10], [i % 5 ? 65 : 71, 612 - i * 10]])), many(Array.from({ length: 16 }, (_, i) => [[68 + i * 10, 620], [68 + i * 10, i % 5 ? 613 : 607]])));
  main.push(circle(286, 446, 10), path_("M281,455L262,588L258,614"), path_("M291,455L308,588L313,614"), path_("M286,436V420"), path_("M270,530Q286,522 301,530"));
  det.push(circle(286, 446, 4), path_("M286,456L268,588"), path_("M287,456L303,588"));
  con.push(path_("M286,420V411"));
  write("shop-layout", "Layout: rulers and dividers", [0, 0, ROOM, H], { con, main, det });
}

// ================================================================ paint: an easel that stays empty, and a pen
{
  const con = [], main = [], det = [];
  theCase(main, det);
  // the easel
  const leg = (x0, x1, y) => r1(x0 + ((x1 - x0) * (y - 196)) / 426); // a leg runs from y 196 to y 622
  const pairs = [[150, 92], [162, 106], [238, 294], [250, 308]];
  main.push(path_(pairs.map(([a, b]) => `M${a},196L${leg(a, b, 230)},230`).join("")), path_(pairs.map(([a, b]) => `M${leg(a, b, 452)},452L${b},622`).join("") + "M92,622H106M294,622H308"));
  main.push(path_("M190,194V230M210,194V230"), rect(170, 176, 60, 18, 3));
  main.push(`<rect class="solid" x="64" y="232" width="272" height="200" rx="1"/>`, rect(54, 436, 292, 14, 3));
  det.push(grain(58, 438, 284, 10, 3, 21), path_(`M${leg(162, 106, 500) + 2},500H${leg(238, 294, 500) - 2}M${leg(162, 106, 508) + 2},508H${leg(238, 294, 508) - 2}`), rect(71, 239, 258, 186));
  con.push(path_("M200,450V600"), many([[[64, 232], [71, 239]], [[336, 232], [329, 239]], [[64, 432], [71, 425]], [[336, 432], [329, 425]]]));
  // a clean brush on the ledge: keyed, so that a scene can lift it and put it back
  write("shop-paint", "Paint: an easel that stays empty", [0, 0, ROOM, H], { con, main, det }, {
    brush: { w: 2.6, items: [path_("M218,431L322,419"), path_("M206,434L218,432.5L217,427L196,430Q200,435 206,434Z")] },
  });
}

// ================================================================ the far side: rollers that lay the dots
{
  const con = [], main = [], det = [];
  theCase(main, det);
  const { x: cx, r } = ROLLERS, nip = HATCH.y1 - 6, top = nip - r - 1, low = nip + r + 1;
  // the stand
  main.push(open([104, 618], [132, 570], [132, 296], [256, 296], [256, 570], [284, 618]), rect(116, 278, 156, 18, 3), open([92, 618], [296, 618]), open([146, 618], [154, 570], [234, 570], [242, 618]));
  det.push(grain(120, 281, 148, 12, 3, 31), path_("M132,326H146M242,326H256M132,552H146M242,552H256"));
  for (const cy of [top, low]) main.push(circle(cx, cy, r));
  // the wheel that turns them
  con.push(circle(cx, top, 84), circle(cx, top, 78));
  con.push(many(Array.from({ length: 6 }, (_, i) => { const t = (i * Math.PI) / 3 + 0.3; return [[cx + 50 * Math.cos(t), top + 50 * Math.sin(t)], [cx + 78 * Math.cos(t), top + 78 * Math.sin(t)]]; })));
  // the table the list comes in on, and the one the dots go out on
  main.push(path_(`M60,${HATCH.y1}H132M256,${HATCH.y1}H388`));
  det.push(path_(`M60,${HATCH.y1 + 8}H132M256,${HATCH.y1 + 8}H388M74,${HATCH.y1 + 8}V606M276,${HATCH.y1 + 8}V606M370,${HATCH.y1 + 8}V606`));
  const face = (cy, a) => [circle(cx, cy, r - 7), circle(cx, cy, 8), hatchCircle(cx, cy, r - 12, 7, a)];
  write("shop-far", "The far side: rollers that lay the dots", [0, 0, ROOM, H], { con, main, det }, { ra: { w: 1.4, items: face(top, -45) }, rb: { w: 1.4, items: face(low, 45) } });
}

// ================================================================ the glass that shuts a case
{
  const { x, y, w, h } = IN;
  const lx = CASE.x + CASE.w - 34, ly = 366;
  write("shop-glass", "A case shut behind glass", [0, 0, ROOM, H], {}, {
    pane: { w: 2, items: [rect(x + 5, y + 5, w - 10, h - 10, 2), path_(`M${P(x - 2, y + 60)}h14v30h-14M${P(x - 2, y + h - 90)}h14v30h-14`)] },
    shine: { w: 1.4, items: [path_(`M${P(x + 70, y + h - 20)}L${P(x + 250, y + 18)}`), path_(`M${P(x + 92, y + h - 20)}L${P(x + 272, y + 18)}`), path_(`M${P(x + 150, y + h - 20)}L${P(x + 330, y + 18)}`), path_(`M${P(x + w - 190, y + h - 20)}L${P(x + w - 60, y + 120)}`)] },
    shackle: { w: 8, items: [path_(`M${P(lx - 20, ly + 4)}V${ly - 24}a20,20 0 0 1 40,0V${ly + 4}`)] },
    lock: { w: 3, items: [`<rect class="solid" x="${lx - 36}" y="${ly}" width="72" height="58" rx="7"/>`, circle(lx, ly + 24, 6), path_(`M${P(lx, ly + 30)}V${ly + 42}`), path_(`M${P(lx - 28, ly + 10)}H${lx + 28}`)] },
  });
}
