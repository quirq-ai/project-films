// 12 · A journey is one file (night). Left, a file card: two nodes of the repository's own
// .quirq/journeys/default.json, abridged (some keys elided as "…") and reflowed onto fewer
// lines. Right, what /journey performs from it (LOCAL RUN, 11 Dec 2026): the root's prompt and
// its three choices, then, after "The bill" was chosen, the bill node's beat on its drained
// pose. The card's lines light up as the narrator names beats, poses and choices; the chosen
// button is ringed on "choices"; the screen walks to the bill node on "walk".

import { still, termCss, bar, CALLOUT_CSS } from "./_kit.mjs";

const CARD = { x: 120, y: 214, w: 770 };
const FONT = 18, LH = 31, PAD = 20, PADX = 26;
const LINES = [
  '"root": {',
  '  "pose": { "base": "centre" },',
  '  "beat": { "title": ["Every journey", "starts running."], … },',
  '  "prompt": "What keeps you up at night?",',
  '  "choices": [',
  '    { "label": "The bill", "to": "bill" },',
  '    { "label": "The trust", "to": "trust" },',
  '    { "label": "The scale", "to": "scale" }',
  "  ]",
  "},",
  '"bill": {',
  '  "pose": { "base": "drained" },',
  '  "beat": {',
  '    "marker": "the bill",',
  '    "title": ["The meter only", "counts one way."],',
  "    …",
  "  },",
  "  …",
];
const M = { x: 960, y: 222, w: 850 };
const ASK = { x: 400, y: 200, w: 800, h: 602 };
const BILL = { x: 240, y: 300, w: 860, h: 648 };

export default {
  id: "12",
  css: `${termCss("#s12", { font: FONT, lh: LH, pad: PAD, padX: PADX })}${CALLOUT_CSS("s12")}
#s12 .fc { left: ${CARD.x}px; top: ${CARD.y}px; width: ${CARD.w}px; }
#s12 .fc .hl { opacity: 0; }
#s12 .bill { opacity: 0; }
`,
  html(ctx) {
    const e = ctx.esc;
    const body = LINES.map((s, i) => `<div class="ln${s.trim() === "…" ? " m" : ""}" id="s12-r${i}">${e(s)}</div>`).join("");
    // highlight bars: rows [first, count] for each thing the narrator names
    const HL = { beat: [[2, 1], [12, 5]], pose: [[1, 1], [11, 1]], choice: [[4, 5]], walk: [[5, 1], [10, 1]] };
    const bars = Object.entries(HL)
      .map(([key, spans]) => spans.map(([r, n], j) => `<div class="hl hl-${key}" id="s12-h-${key}-${j}" style="top:${PAD + r * LH}px;height:${n * LH}px"></div>`).join(""))
      .join("");
    const a = still(ctx, "journey-ask@2x.png", ASK, M, { id: "s12-a" });
    const b = still(ctx, "journey-bill@2x.png", BILL, M, { id: "s12-b", cls: "bill" });
    // capture pixels (1x) of the chosen button, THE BILL: x 572 to 708, y 592 to 636
    const btn = { x0: a.X(564), y0: a.Y(586), x1: a.X(716), y1: a.Y(642) };
    return `${ctx.fig(9, "/journey · LOCAL RUN, 11 DEC 2026")}
<div class="term fc" id="s12-card">${bar(".quirq/journeys/default.json · ABRIDGED")}<div class="body">${bars}${body}</div></div>
${a.html}
${b.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <rect pathLength="100" class="cl" id="s12-btn" x="${btn.x0}" y="${btn.y0}" width="${btn.x1 - btn.x0}" height="${btn.y1 - btn.y0}" rx="26"/>
</svg>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const $$ = (s) => Array.from(el.querySelectorAll(s));
    tl.fromTo($("#s12-card"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s12-a"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.25);
    tl.fromTo($("#s12-a-cam"), { scale: 1.0, transformOrigin: "50% 60%" }, { scale: 1.03, duration: T, ease: "none" }, S);
    // each named part lights its lines, then hands over to the next
    const at = { beat: k.word(seg, "beats") - 0.1, pose: k.word(seg, "poses") - 0.1, choice: k.word(seg, "choices") - 0.1, walk: k.word(seg, "walk") - 0.15 };
    const keys = ["beat", "pose", "choice", "walk"];
    keys.forEach((key, i) => {
      const bars = $$(".hl-" + key);
      tl.fromTo(bars, { opacity: 0, scaleX: 0.6 }, { opacity: 1, scaleX: 1, duration: 0.35, ease: "power2.out" }, at[key]);
      const next = keys[i + 1];
      if (next) tl.fromTo(bars, { opacity: 1 }, { opacity: 0.0, duration: 0.3, ease: "none", immediateRender: false }, at[next] - 0.05);
    });
    k.draw([$("#s12-btn")], at.choice + 0.05, 0.6, 0, "power2.inOut");
    // the walk: the chosen node's beat replaces the question, on its drained pose
    tl.fromTo($("#s12-btn"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, at.walk);
    tl.fromTo($("#s12-b"), { opacity: 0 }, { opacity: 1, duration: 0.6, ease: "power1.inOut" }, at.walk + 0.1);
    tl.fromTo($("#s12-b-cam"), { scale: 1.03, transformOrigin: "40% 50%" }, { scale: 1, duration: 1.6, ease: "power2.out" }, at.walk + 0.1);
  },
};
