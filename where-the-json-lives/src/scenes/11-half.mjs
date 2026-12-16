// 11 Almost half, without a word. The same two programs at full speed, 1,000 changes each: one mark
// for every change, in the order it was made. Which ones fade is one real run (lab/marks.json),
// chosen because it kept exactly the median of the twenty runs, 1,008.
import fs from "node:fs";
import { deskCss, who } from "./_desk.mjs";
import { at, base } from "./_mount.mjs";

const M = JSON.parse(fs.readFileSync(new URL("../../lab/marks.json", import.meta.url), "utf8"));
const COLS = 50, ROWS = 20, DX = 15, DY = 17, Y = 243, H = 396, XS = [120, 1000], WD = 800;
const ones = (t) => [...t].filter((c) => c === "1").length;
const marks = (str, x0, want, r) => Array.from({ length: COLS }, (_, c) => (str[r * COLS + c] === want ? `M${x0 + c * DX} ${Y + 40 + r * DY}L${x0 + c * DX + 3} ${Y + 29 + r * DY}` : "")).join("");
const sheet = (k, str, i) => {
  const x0 = XS[i] + 31;
  return Array.from({ length: ROWS }, (_, r) => `<g id="s11-${k}${r}"><path class="none" d="M${x0 - 2} ${Y + 27 + r * DY}H${x0 + COLS * DX}V${Y + 42 + r * DY}"/><path class="mk" d="${marks(str, x0, "1", r)}"/><path class="mk go" d="${marks(str, x0, "0", r)}"/></g>`).join("");
};
const keptA = ones(M.desk), keptB = ones(M.shelves), gone = 2000 - keptA - keptB;
if (gone !== 992) throw new Error(`11: the marks say ${gone}, the film says 992`);
export default {
  id: "11",
  css: `${base("#s11")}${deskCss("#s11")}
#s11 .sh { position: absolute; background: var(--surface); border: 2.2px solid var(--ink); border-radius: 7px; box-sizing: border-box; box-shadow: 0 2px 5px rgba(28,27,24,.07), 0 26px 50px -26px rgba(28,27,24,.42); }
#s11 .over .mk { stroke-width: 2.7; }
#s11 .over .none { display: inline; stroke: none; fill: none; }
#s11 .ct { position: absolute; width: 400px; text-align: right; font: 500 18px/1.5 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--ink2); white-space: nowrap; }
#s11 .sum { position: absolute; left: 120px; top: 656px; display: flex; align-items: baseline; gap: 22px; white-space: nowrap; }
#s11 .sum b { font: var(--display-w) 132px/1 var(--display); color: var(--ink); letter-spacing: -0.01em; }
#s11 .sum span { font: var(--display-w) 56px/1 var(--display); color: var(--ink); }
#s11 .code { font-size: 32px; }`,
  html(ctx) {
    return `<svg class="over" viewBox="0 0 1920 1080"><path d="M62 796H1857M62 814H1857M62 884H1857"/><path class="d2" stroke-width="1.3" d="M62 801H1857M62 877H1857"/></svg>
<div id="s11-sheets">${["a", "b"].map((k, i) => `${who(`s11-w${k}`, i ? "shelves" : "desk", XS[i], Y - 36)}<div class="sh" id="s11-p${k}" ${at(XS[i], Y, WD, H)}></div><div class="ct" id="s11-n${k}" ${at(XS[i] + WD - 400, Y - 34)}><span id="s11-c${k}">0</span> CHANGES</div><div class="ct" id="s11-k${k}" ${at(XS[i] + WD - 400, Y - 34)}>${i ? keptB : keptA} KEPT</div>`).join("")}
<svg class="over" viewBox="0 0 1920 1080">${sheet("a", M.desk, 0)}${sheet("b", M.shelves, 1)}</svg></div>
<div class="sum" id="s11-sum"><b>992</b><span>of 2,000 changes, gone</span></div>
<div class="code" id="s11-e0" ${at(1002, 676)}>errors:   none</div><div class="code" id="s11-e1" ${at(1002, 726)}>warnings: none</div>
<div class="lab" id="s11-m0" ${at(120, 836)}>MEDIAN OF 20 RUNS, 841 TO 1,000. AT FULL SPEED, ON PURPOSE</div>
<div class="lab r" id="s11-m1" ${at(1100, 836, 700)}>200 MORE RUNS, ON A BUSIER MAC: 882 GONE</div>
${ctx.fig(7, "LOCAL RUN · PYTHON 3.13.0 · A MARK IS ONE CHANGE, AND ALL OF THEM ARE ONE REAL RUN")}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => k.$(s, el), $$ = (s) => k.$$(s, el), w = (x, n) => k.word(seg, x, n), off = { immediateRender: false };
    const runs = w("programs"), each = w("each"), half = w("half"), lost = w("gone"), err = w("error"), warn = w("warning");
    k.fade($(".fig"), S + 0.1, 0.4);
    k.counter(S, "CHANGES LOST", 0, 0.01);
    k.rise([$("#s11-pa"), $("#s11-wa"), $("#s11-na")], S + 0.1, { y: 40, dur: 0.6 });
    k.rise([$("#s11-pb"), $("#s11-wb"), $("#s11-nb")], S + 0.22, { y: 40, dur: 0.6 });
    tl.fromTo([$("#s11-ka"), $("#s11-kb")], { opacity: 0 }, { opacity: 0, duration: 0.01 }, S);
    // a thousand each, at once, a row at a time
    const t0 = runs, D = each - runs, R = D / 20;
    for (let r = 0; r < 20; r++) tl.fromTo([$(`#s11-a${r}`), $(`#s11-b${r}`)], { clipPath: "inset(-4px 100% -4px 0%)" }, { clipPath: "inset(-4px 0% -4px 0%)", duration: R, ease: "none" }, t0 + r * R);
    const o = { v: 0 };
    tl.fromTo(o, { v: 0 }, { v: 1000, duration: D, ease: "none", onUpdate: () => { const s = Math.round(o.v).toLocaleString("en-US"); $("#s11-ca").textContent = s; $("#s11-cb").textContent = s; } }, t0);
    // the ones that are gone, in the order they were made
    const t1 = half - 0.1, G = 1.15;
    for (let r = 0; r < 20; r++) tl.fromTo([...$$(`#s11-a${r} .go`), ...$$(`#s11-b${r} .go`)], { opacity: 1 }, { opacity: 0.13, duration: 0.3, ease: "none", ...off }, t1 + (r * G) / 20);
    k.counter(t1, "CHANGES LOST", 992, G + 0.2); k.pulseMeter(lost, 0.8);
    tl.fromTo([$("#s11-na"), $("#s11-nb")], { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", ...off }, t1 + G - 0.1);
    tl.fromTo([$("#s11-ka"), $("#s11-kb")], { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", ...off }, t1 + G + 0.15);
    k.rise($("#s11-sum"), lost - 0.1, { y: 24, dur: 0.5 });
    k.fade([$("#s11-m0"), $("#s11-m1")], lost + 0.2, 0.4);
    k.rise($("#s11-e0"), err - 0.1, { y: 14, dur: 0.35 });
    k.rise($("#s11-e1"), warn - 0.1, { y: 14, dur: 0.35 });
  },
  sfx: (ctx) => [{ name: "keys", at: ctx.word("programs") + 0.1, vol: 0.24 }, { name: "keys", at: ctx.word("thousand") + 0.4, vol: 0.24 }, { name: "whoosh", at: ctx.word("half") - 0.05, vol: 0.22 }, { name: "tick", at: ctx.word("error"), vol: 0.18 }, { name: "tick", at: ctx.word("warning"), vol: 0.18 }],
};
