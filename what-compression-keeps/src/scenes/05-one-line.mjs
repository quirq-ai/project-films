// 05 · One line, 120 bits. Fig. 2. The strip, cut short around 02:12. One line is picked out and
// laid across the frame letter by letter, fifteen cells, the space and the line's end among them.
// Under each letter stand its own eight bits, as the file holds them, and the count is all of them.

import { P, minute, paperCss, cellsCss, cells, bitsOf, strip, ov, motion } from "./_paper.mjs";

const LINE = "02:12 lamp lit\n", X = -140, Y = 178, CX = 322, CY = 246, W = 92, BY = CY + W + 48, STEP = 33;
const ly = Y + 3 * P.h; // the line's own place on the strip

export default {
  id: "05",
  css: `${paperCss("#s05")}${cellsCss("#s05")}
#s05 .ov text.bit { font-size: 28px; font-weight: 500; }
#s05 .ov text.z { fill: var(--muted); font-weight: 400; }
#s05 .fun { stroke: var(--link); stroke-width: 2; stroke-dasharray: 100 110; }
#s05 .br { stroke: var(--link); stroke-width: 2.6; stroke-dasharray: 100 110; }
#s05 .ov text.it { font-size: 40px; }
#s05 .q { position: absolute; left: 536px; top: 336px; width: 1240px; font: var(--display-w) 132px/1.02 var(--display); color: var(--ink); transform-origin: 0 0; white-space: nowrap; }
#s05 .num { position: absolute; left: 530px; top: 716px; font: var(--display-w) 176px/0.86 var(--display); color: var(--ink); font-variant-numeric: tabular-nums; white-space: nowrap; }
#s05 .num span { color: var(--link); }
#s05 .num i { font: italic var(--serif-w) 56px/1 var(--serif); color: var(--ink2); margin-left: 22px; }
#s05 .sm { position: absolute; left: 1010px; font: 500 20px/1.5 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--muted); white-space: nowrap; }
`,
  html(ctx) {
    const panels = [{ more: "1,830 lines" }, minute("02:10"), minute("02:11"), minute("02:12"), { more: "1,041 lines" }];
    const bits = [...LINE].map((c, i) => `<g id="s05-b${i}">${[...bitsOf(c)].map((b, j) => `<text class="bit ${b === "0" ? "z" : ""}" x="${CX + i * W + W / 2}" y="${BY + j * STEP}" text-anchor="middle">${b}</text>`).join("")}</g>`).join("");
    return `${ctx.fig(2, "ONE LINE OF THE LOG, LETTER BY LETTER")}
<div class="pw">${ov(`${strip({ id: "s05-st", x: X, y: Y, panels })}
<path class="fun" pathLength="100" d="M${X + P.w} ${ly + 2}L${CX} ${CY}"/><path class="fun" pathLength="100" d="M${X + P.w} ${ly + P.line - 2}L${CX} ${CY + W}"/>
<g id="s05-row">${cells({ id: "s05", x: CX, y: CY, text: LINE, w: W, z: 58 })}</g>
${bits}
<path class="br" id="s05-br" pathLength="100" d="M${CX - 14} ${BY - 24}h-12V${BY + 7 * STEP + 4}h12"/>
<text class="ds k" id="s05-big" data-layout-allow-overlap x="${CX - 70}" y="${BY + 3.5 * STEP - 2}" text-anchor="middle" font-size="104">8</text><text class="it k" id="s05-bt" data-layout-allow-overlap x="${CX - 70}" y="${BY + 3.5 * STEP + 40}" text-anchor="middle">bits</text>`)}</div>
<div class="q" id="s05-q">How can it shrink<br>and lose nothing?</div>
<div class="num" id="s05-num"><span id="s05-n">0</span><i>bits</i></div>
<div class="sm" id="s05-s1" style="top:738px">15 LETTERS, 8 BITS EACH</div>
<div class="sm" id="s05-s2" style="top:776px">THE SPACES, THE COLON AND THE LINE'S END COUNT</div>`;
  },
  motion: motion(function ($, w) {
    const at = (x, n) => w(x, n) - S;
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    k.rise($("#s05-st-m"), S, { y: 26, dur: 0.6 });
    // the question, large, then out of the way
    const q = $("#s05-q"), take = at("Take") - 0.1;
    tl.fromTo(q, { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.15);
    tl.fromTo(q, { opacity: 1, y: 0 }, { opacity: 0, y: -30, duration: 0.4, ease: "power2.in", immediateRender: false }, S + take);
    // the line leaves the strip
    const line = $("#s05-st-p3l0");
    k.draw(Array.from(el.querySelectorAll(".fun")), w("line") - 0.1, 0.5, 0.05);
    clock((t) => line.classList.toggle("on", t > at("one") - 0.05));
    tl.fromTo($("#s05-row"), { opacity: 0 }, { opacity: 1, duration: 0.45, ease: "none" }, S + take + 0.3);
    // its letters come as they are said
    const say = [w("twelve"), w("twelve") + 0.14, w("minutes") + 0.1, w("past"), w("past") + 0.16, w("two"), ...[0, 1, 2, 3].map((i) => w("lamp") - 0.06 + i * 0.09), w("lit") - 0.1, ...[0, 1, 2].map((i) => w("lit") + i * 0.09), w("lit") + 0.42];
    say.forEach((t, i) => tl.fromTo($("#s05-t" + i), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.28, ease: "power3.out" }, t - 0.06));
    // eight bits for the first, then for all of them
    const first = Array.from($("#s05-b0").children), from = w("eight") - 0.3;
    tl.fromTo(first, { opacity: 0, y: -14 }, { opacity: 1, y: 0, duration: 0.22, ease: "power2.out", stagger: 0.055 }, from);
    for (let i = 1; i < 15; i++) tl.fromTo(Array.from($("#s05-b" + i).children), { opacity: 0, y: -14 }, { opacity: 1, y: 0, duration: 0.22, ease: "power2.out", stagger: 0.025 }, w("ones") - 0.1 + i * 0.1);
    k.draw([$("#s05-br")], w("eight") - 0.1, 0.5, 0);
    k.fade(el.querySelectorAll(".fun"), w("Each") - 0.1, 0.4, 1, 0);
    k.rise($("#s05-big"), w("eight") - 0.05, { y: 10, dur: 0.4 });
    k.rise($("#s05-bt"), w("bits") - 0.1, { y: 10, dur: 0.4 });
    k.rise($("#s05-s1"), w("so") - 0.1, { y: 10, dur: 0.4 });
    k.rise($("#s05-s2"), w("letter") + 0.1, { y: 10, dur: 0.4 });
    k.rise($("#s05-num"), w("that's") - 0.15, { y: 18, dur: 0.5 });
    k.countUp($("#s05-n"), w("one", 1) - 0.1, 0.95, 0, 120);
  }),
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("line") - 0.1, vol: 0.14 },
      { name: "keys", at: ctx.word("ones"), vol: 0.14 },
      { name: "seal", at: ctx.word("twenty") + 0.05, vol: 0.2 },
    ];
  },
};
