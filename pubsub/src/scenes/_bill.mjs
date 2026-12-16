// The bill: the film's second character. One slip of paper that always hangs from the same nail,
// at the right of the picture, and asks the same two things: HELD BY and PAID BY. When the answer
// to the second changes, a new hand takes the slip and the old name is struck out (07, 09, 11).
// In 12 and 22 the bills hang side by side.
//
// A scene puts billCss(scope) in its css and billHtml(id, ...) in its html, and moves the parts by
// id: -bill (swings from the nail), -h<i> (who holds it), -p<i> (who pays), -s<i> (the line
// through a name), -a<i> (what it cost), and the hands, each in two parts, behind the paper and in
// front of it: .hd-r (from the right: the report), .hd-l (from the left: the shop), .hd-b1 and
// .hd-b2 (from below). Nothing here is drawn on; it slides.

export const BILL = { x: 1416, y: 212, w: 316, h: 536 };

// One hand, gripping an edge of the paper at (0, 0): the palm and fingers are behind the paper,
// the thumb is in front. Wrist to the right. Drawn once, then turned for each side.
const BACK = `<path class="pf" d="M-70 -34C-50 -46 -18 -50 4 -52C30 -58 52 -58 72 -48C94 -38 110 -30 138 -28L138 46C114 50 96 60 76 63C50 68 16 64 -8 54C-30 46 -56 40 -70 34Z"/><path class="pl" d="M-8 -18C14 -24 34 -28 52 -26M8 40C26 48 44 52 62 50M78 -36C84 -30 88 -22 90 -14M84 54C94 48 106 44 120 43M76 47C88 40 102 37 118 36M92 -30C100 -24 108 -20 118 -19"/>`;
const THUMB = `<path class="pf" d="M84 24C66 -8 40 -22 12 -21C-12 -20 -34 -19 -52 -13C-68 -8 -69 10 -53 14C-34 19 -12 17 6 22C28 28 46 40 60 50"/><path class="pn" d="M-62 -2C-58 -9 -44 -12 -33 -10C-29 -4 -29 4 -33 9C-44 11 -56 9 -61 5C-63 3 -63 0 -62 -2Z"/><path class="pl" d="M-6 -15C-1 -8 -1 8 -6 14M1 -14C6 -7 6 8 1 15M22 -12C34 -8 46 0 54 9M20 18C30 20 42 27 50 35"/>`;
// The sleeve tells whose hand it is: the report's is plain with a stud, the shop's is striped.
const CUFF = {
  plain: `<path class="pf" d="M132 -42L170 -44L170 62L132 60Z"/><path class="pl" d="M138 -42V60M164 -44V62"/><circle class="pl" cx="151" cy="40" r="4.5"/><path class="pf" d="M170 -50L214 -57L214 75L170 68Z"/><path class="pl" d="M182 -52V70M182 67L214 45M182 49L214 26M182 31L214 7M182 14L214 -12M182 -4L214 -31M182 -22L212 -52M196 72L214 60"/>`,
  shop: `<path class="pf" d="M132 -42L170 -44L170 62L132 60Z"/><path class="pl" d="M138 -42V60M164 -44V62"/><circle class="pl" cx="151" cy="40" r="4.5"/><path class="pf" d="M170 -50L214 -57L214 75L170 68Z"/><path class="pt" d="M170 -50L214 -57L214 -38L170 -33ZM170 -13L214 -16L214 2L170 2ZM170 19L214 21L214 40L170 37ZM170 54L214 59L214 75L170 68Z"/>`,
  bare: `<path class="pf" d="M132 -42L170 -44L170 62L132 60Z"/><path class="pl" d="M138 -42V60M164 -44V62M150 -43V61"/>`,
};
// where each hand takes the paper, and how it is turned: [x, y, angle, mirrored]
const GRIP = {
  r: [BILL.w, 476, 24, 1], l: [0, 476, -24, -1],
  b1: [96, BILL.h - 34, 84, 1, 0.84], b2: [222, BILL.h - 34, 96, -1, 0.84],
  b: [158, BILL.h - 8, 90, 1, 0.92],
};
const tf = ([x, y, a, f]) => `translate(${x} ${y}) rotate(${a})${f < 0 ? " scale(-1 1)" : ""}`;
const bottomTf = ([x, y, a, f]) => `translate(${x} ${y}) rotate(${a})${f < 0 ? " scale(1 -1)" : ""}`;
const g = (k, cuff, part) => {
  const t = k.startsWith("b") ? bottomTf(GRIP[k]) : tf(GRIP[k]), s = GRIP[k][4] ?? 0.92;
  return `<g class="hd hd-${k}"><g transform="${t} scale(${s})">${part === "back" ? BACK + CUFF[cuff] : THUMB}</g></g>`;
};

/** One hand from below, for a slip drawn elsewhere (22): "back" goes under the paper, "front" over it. */
export const grip = (cuff, x, y, s, part, flip) => `<g class="hd"><g transform="translate(${x} ${y}) rotate(90) scale(${s} ${flip ? -s : s})">${part === "back" ? BACK + CUFF[cuff] : THUMB}</g></g>`;

/** The paper: straight at the top with the nail, torn at the bottom. */
export const paper = (w, h, teeth = 18) => {
  const n = Math.round(w / teeth), t = w / n;
  let d = `M0 0H${w}V${h - 8}`;
  for (let i = 0; i < n; i++) d += `L${(w - (i + 0.5) * t).toFixed(1)} ${h}L${(w - (i + 1) * t).toFixed(1)} ${h - 8}`;
  return `${d}Z`;
};

export const billCss = (sc) => `
${sc} .billbox { position: absolute; left: 0; top: 0; width: 1874px; height: 1080px; overflow: hidden; -webkit-mask-image: linear-gradient(transparent 187px, #000 200px); mask-image: linear-gradient(transparent 187px, #000 200px); }
${sc} .bill { position: absolute; left: ${BILL.x}px; top: ${BILL.y}px; width: ${BILL.w}px; height: ${BILL.h}px; transform-origin: 50% 18px; }
${sc} .bill > svg { position: absolute; left: 0; top: 0; width: ${BILL.w}px; height: ${BILL.h}px; overflow: visible; fill: none; stroke: var(--ink); stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; }
${sc} .bill .pf { fill: var(--bg); }
${sc} .bill .pn { fill: color-mix(in oklab, var(--ink) 7%, var(--bg)); stroke-width: 1.6; }
${sc} .bill .pl { stroke: var(--ink2); stroke-width: 1.5; }
${sc} .bill .pt { fill: color-mix(in oklab, var(--ink) 80%, var(--bg)); stroke: none; }
${sc} .bill .sheet { fill: var(--surface); stroke: var(--ink); filter: drop-shadow(0 22px 26px rgba(28,27,24,.2)); }
${sc} .bill .rule { stroke: var(--ink2); stroke-width: 1.4; }
${sc} .bill .rule.da { stroke-dasharray: 7 6; }
${sc} .bill .nail { fill: var(--ink); stroke: none; }
${sc} .bill .t { position: absolute; left: 0; right: 0; top: 40px; text-align: center; font: var(--display-w) 44px/1 var(--display); color: var(--ink); white-space: nowrap; }
${sc} .bill .k { position: absolute; left: 28px; font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); white-space: nowrap; }
${sc} .bill .v { position: absolute; left: 26px; white-space: nowrap; }
${sc} .bill .v b { font: var(--display-w) 42px/1 var(--display); color: var(--ink); display: inline-block; position: relative; }
${sc} .bill .v em { display: block; margin-top: 5px; font: italic var(--serif-w) 25px/1.1 var(--serif); color: var(--ink2); }
${sc} .bill .pay b { color: var(--link); }
${sc} .bill .ask { position: absolute; left: 28px; width: 190px; height: 44px; border-bottom: 2.4px dashed var(--ink2); font: var(--display-w) 46px/1 var(--display); color: var(--link); }
${sc} .bill .ask span { display: inline-block; transform-origin: 50% 80%; }
${sc} .bill .pay b.was { position: absolute; left: 0; top: 0; color: var(--ink2); }
${sc} .bill .pay u { position: absolute; left: -5px; right: -5px; top: 54%; height: 3px; background: var(--ink); transform-origin: 0 50%; }
${sc} .bill .amt { position: absolute; left: 28px; font: italic var(--serif-w) 26px/1.15 var(--serif); color: var(--ink2); white-space: nowrap; }
`;

// The names stand close, as on a real slip: their line boxes touch their neighbours', the ink does not.
const OK = "data-layout-allow-overlap";

/** The frame the bill lives in: an arm that reaches in from the right is cut at the plate's border, and
 *  a slip that drops in comes out from just under the badge. */
export const billBox = (html) => `<div class="billbox">${html}</div>`;

/**
 * id: prefix for ids. held: [[name, where], ...] laid over each other. paid: [name, ...] written
 * under each other. strike: which of them are struck out in this scene: the accent name (-pn<i>)
 * gives way to the same name in ink (-o<i>) with a line through it (-s<i>); old: which already are.
 * amounts: [text, ...]
 * laid over each other, or [text, dy] for a line that is added below. hands: { r: "plain", ... }. ask: [true, true] leaves the two answers blank,
 * a dotted line (-b1, -b2) with a question mark on it (-q1, -q2).
 */
export function billHtml(id, { title = "The bill", held = [], paid = [], strike = [], old = [], amounts = [], hands = {}, ask = [] } = {}) {
  const ks = Object.keys(hands);
  const W = BILL.w, H = BILL.h;
  return `<div class="bill" id="${id}-bill">
<svg viewBox="0 0 ${W} ${H}">${ks.map((k) => g(k, hands[k], "back")).join("")}
<path class="sheet" d="${paper(W, H)}"/><circle class="nail" cx="${W / 2}" cy="18" r="6"/>
<path class="rule" d="M28 98H${W - 28}M28 103H${W - 28}"/><path class="rule da" d="M28 233H${W - 28}"/></svg>
<div class="t">${title}</div>
<div class="k" style="top:124px">HELD BY</div>${held.map(([n, w], i) => `<div class="v" id="${id}-h${i}" style="top:146px"><b ${OK}>${n}</b><em>${w}</em></div>`).join("")}
${ask[0] ? `<div class="ask" id="${id}-b1" style="top:146px"><span id="${id}-q1">?</span></div>` : ""}${ask[1] ? `<div class="ask" id="${id}-b2" style="top:274px"><span id="${id}-q2">?</span></div>` : ""}
<div class="k" style="top:254px">PAID BY</div>${paid.map((n, i) => {
    const was = old.includes(i), cut = was || strike.includes(i);
    return `<div class="v pay" id="${id}-p${i}" style="top:${274 + i * 42}px">${was ? "" : `<b id="${id}-pn${i}" ${OK}>${n}</b>`}${cut ? `<b class="was" id="${id}-o${i}" ${OK}>${n}<u id="${id}-s${i}"></u></b>` : ""}</div>`;
  }).join("")}
${amounts.map((a) => [a, 0].flat()).map(([a, dy], i) => `<div class="amt" id="${id}-a${i}" style="top:${282 + paid.length * 42 + dy}px">${a}</div>`).join("")}
<svg viewBox="0 0 ${W} ${H}">${ks.map((k) => g(k, hands[k], "thumb")).join("")}</svg>
</div>`;
}
