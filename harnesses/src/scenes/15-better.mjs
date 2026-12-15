// 15 · What this test cannot say. A pair of scales with one page on one pan, eighteen on the other,
// and a dial that has no hand: a stand-in shows what was sent (filled), not whose work is good
// (outlined). Then the scales step aside for a published test that did use real models, on one
// scale from 0 to 70: swap the harness, swap the model. Numbers: FACTS.md, frame 15.
import { L, ONE, box, inkCss } from "./_mount.mjs";
import { BALANCE as B } from "../../assets/plates/src/balance-geo.mjs";

const X0 = 920, PCT = 12, px = (v) => X0 + v * PCT;
const ROW = [372, 634];
const A = { a: [15.7, "OpenHands"], b: [32.6, "Terminus 2"] };
const C = { a: [11.5, "GPT-5-Nano"], b: [62.9, "GPT-5.2"] };

export default {
  id: "15",
  css: `${inkCss("#s15")}
#s15 #s15-left { position: absolute; inset: 0; }
#s15 .plate-svg .face { fill: var(--surface); stroke: none; }
#s15 .plate-svg [class*="K-s"] { color: var(--link); }
#s15 .plate-svg [class*="K-f"] { color: var(--ink2); }
#s15 .plate-svg .K-hand { color: var(--link); }
#s15 .pgs { position: absolute; width: 300px; text-align: center; font: var(--display-w) 50px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s15 .q { position: absolute; left: ${B.cx - 300}px; width: 600px; top: 226px; text-align: center; font: var(--display-w) 76px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s15 .no { position: absolute; left: ${B.cx - 300}px; width: 600px; top: 700px; text-align: center; font: italic var(--serif-w) 42px/1 var(--serif); color: var(--link); white-space: nowrap; }
#s15 .mk { position: absolute; display: flex; align-items: center; gap: 16px; font: var(--serif-w) 33px/1 var(--serif); color: var(--ink); white-space: nowrap; }
#s15 .mk i { width: 34px; height: 24px; border: 2.4px solid var(--ink); border-radius: 5px; box-sizing: border-box; flex: none; } #s15 .mk i.f { background: var(--ink); }
#s15 .h { position: absolute; left: ${X0}px; font: var(--display-w) 56px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s15 .u { position: absolute; left: ${X0 + 2}px; font: 500 19px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--ink2); white-space: nowrap; }
#s15 .pt { position: absolute; right: ${1920 - 1800}px; font: var(--display-w) 84px/1 var(--display); color: var(--link); white-space: nowrap; }
#s15 .src { position: absolute; right: ${1920 - 1800}px; font: 500 18px/1 "JetBrains Mono", monospace; letter-spacing: 1.6px; color: var(--ink2); white-space: nowrap; }
#s15 .v { position: absolute; width: 160px; text-align: center; font: 600 23px/1 "JetBrains Mono", monospace; color: var(--ink); }
#s15 .nm { position: absolute; width: 180px; text-align: center; font: 600 20px/1 Inter, sans-serif; color: var(--ink); white-space: nowrap; }
#s15 .tk { position: absolute; width: 60px; text-align: center; font: 400 17px/1 "JetBrains Mono", monospace; color: var(--muted); }
#s15 .dot { fill: var(--ink); stroke: var(--bg); stroke-width: 3; }
#s15 .gap { stroke: var(--link); stroke-width: 6; }
#s15 .base { stroke: var(--con); stroke-width: 1.5; }
#s15 .qt { position: absolute; left: ${X0}px; top: 762px; font: italic var(--serif-w) 29px/1.1 var(--serif); color: var(--ink); white-space: nowrap; }
`,
  html(ctx) {
    const row = (r, i) => ["a", "b"].map((k) => `<div class="v" id="s15-v${i}${k}" style="left:${(px(r[k][0]) - 80).toFixed(0)}px;top:${ROW[i] - 44}px">${r[k][0]}%</div><div class="nm" id="s15-n${i}${k}" style="left:${(px(r[k][0]) - 90).toFixed(0)}px;top:${ROW[i] + 22}px">${r[k][1]}</div>`).join("");
    const grid = ROW.map((y) => [0, 10, 20, 30, 40, 50, 60, 70].map((v) => `<path ${L} class="c gr" d="M${px(v)} ${y - (v % 20 ? 5 : 10)}v${v % 20 ? 10 : 20}"/>`).join("")).join("");
    const line = (r, i) => `<path ${L} class="base gr" d="M${X0} ${ROW[i]}H${px(70)}"/><path ${L} class="gap" id="s15-g${i}" d="M${px(r.a[0])} ${ROW[i]}H${px(r.b[0])}"/>${["a", "b"].map((k) => `<circle class="dot" id="s15-d${i}${k}" cx="${px(r[k][0])}" cy="${ROW[i]}" r="11" style="stroke-dasharray:none"/>`).join("")}`;
    return `${ctx.fig(11, "PUBLISHED TEST: TERMINAL-BENCH 2.0, JANUARY 2026, 89 TASKS, REAL MODELS")}
<div id="s15-left"><div class="plate" id="s15-p" style="${box(ONE)}">${ctx.plate("balance")}</div>
<div class="q" id="s15-q">better?</div>
<div class="pgs" id="s15-p1" style="left:${B.cx - B.pan - 150}px;top:384px">1 page</div><div class="pgs" id="s15-p2" style="left:${B.cx + B.pan - 138}px;top:284px">18 pages</div>
<div class="no" id="s15-no">this test cannot say</div>
<div class="mk" id="s15-m1" style="left:118px;top:786px"><i class="f"></i>what was sent</div><div class="mk" id="s15-m2" style="left:428px;top:786px"><i></i>whose work is good</div></div>
<svg class="ink" viewBox="0 0 1920 1080">${grid}${line(A, 0)}${line(C, 1)}</svg>
<div class="h" id="s15-h0" style="top:224px">Swap the harness</div><div class="u" id="s15-u0" style="top:290px">ONE MODEL: GEMINI 2.5 PRO</div><div class="pt" id="s15-t0" style="top:214px">17 points</div><div class="src" id="s15-s0" style="top:308px">TERMINAL-BENCH 2.0, 2026</div>
<div class="h" id="s15-h1" style="top:480px">Swap the model</div><div class="u" id="s15-u1" style="top:546px">ONE HARNESS: CODEX CLI</div><div class="pt" id="s15-t1" style="top:470px">51 points</div>
${row(A, 0)}${row(C, 1)}
<div id="s15-ax">${[0, 20, 40, 60].map((v) => `<div class="tk" style="left:${px(v) - 30}px;top:704px">${v}</div>`).join("")}<div class="tk" style="left:${px(60) + 34}px;top:704px;width:auto">TASKS DONE, %</div></div>
<div class="qt" id="s15-qt">"model selection is usually more important than agent scaffold"</div>
<div class="small" id="s15-sm" style="left:${X0 + 2}px;top:812px;white-space:pre">THE PAPER, arXiv 2601.11868. SCORES, GIVE OR TAKE ABOUT 3 POINTS.
OPENHANDS AND TERMINUS 2 ARE NOT AMONG THE TEN.</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const svg = $("#s15-p .plate-svg");
    const grp = (key) => svg.querySelector(".K-" + key);
    const part = (key) => Array.from(svg.querySelectorAll(".K-" + key + " path, .K-" + key + " line, .K-" + key + " circle, .K-" + key + " ellipse"));
    // the scales, in the middle of the frame while the question is open
    const left = $("#s15-left");
    tl.fromTo(left, { x: 520 }, { x: 520, duration: 0.1 }, S);
    k.drawPlate(svg, S - 0.25, 1.3, { mainSpread: 0.5, detSpread: 0.5 });
    k.draw(part("dial"), S + 0.3, 0.4, 0.4);
    const pile = (i, t, sp) => {
      tl.fromTo(grp("z" + i), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, t + sp);
      k.draw(part("p" + i), t, 0.3, sp, "power1.out");
      k.draw(part("t" + i), t + sp + 0.05, 0.3, 0.1);
      k.draw(part("s" + i), t + sp + 0.2, 0.3, 0);
      k.draw(part("f" + i), t + sp + 0.2, 0.3, 0.1);
    };
    pile(0, w("short") - 0.35, 0.05);
    pile(1, w("letter") - 0.15, 0.45);
    k.rise($("#s15-p1"), w("short") - 0.1, { y: 12, dur: 0.4 });
    k.rise($("#s15-p2"), w("letter") + 0.35, { y: 12, dur: 0.4 });
    k.rise($("#s15-q"), w("better") - 0.12, { y: 18, dur: 0.5 });
    // no hand on the dial
    const no = w("cannot") - 0.15;
    tl.fromTo(grp("hand"), { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none" }, no);
    k.draw(part("hand"), no, 0.3, 0.3);
    k.rise($("#s15-no"), w("cannot") - 0.1, { y: 16, dur: 0.5 });
    k.rise($("#s15-m1"), w("sent") - 0.3, { y: 14, dur: 0.45 });
    k.rise($("#s15-m2"), w("whose") - 0.1, { y: 14, dur: 0.45 });
    // the scales step aside for a test with real models
    const go = w("published") - 0.55;
    tl.fromTo(left, { x: 520 }, { x: 0, duration: 0.8, ease: "power3.inOut", immediateRender: false }, go);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, w("published") - 0.05);
    k.draw($$(".gr"), w("published") + 0.1, 0.6, 0.3);
    k.fade($("#s15-ax"), w("published") + 0.5, 0.4);
    const dots = (i, t, both) => {
      k.pop($(`#s15-d${i}a`), t, { dur: 0.35, from: 0.3 });
      k.fade([$(`#s15-v${i}a`), $(`#s15-n${i}a`)], t + 0.1, 0.3);
      k.draw([$("#s15-g" + i)], both - 0.1, 0.5, 0, "power3.inOut");
      k.pop($(`#s15-d${i}b`), both + 0.25, { dur: 0.35, from: 0.3 });
      k.fade([$(`#s15-v${i}b`), $(`#s15-n${i}b`)], both + 0.35, 0.3);
    };
    k.rise($("#s15-u0"), w("real") + 0.2, { y: 10, dur: 0.4 });
    k.rise($("#s15-h0"), w("swapping") - 0.12, { y: 16, dur: 0.5 });
    dots(0, w("harness") - 0.1, w("score") - 0.1);
    k.rise($("#s15-t0"), w("seventeen") - 0.12, { y: 20, dur: 0.5 });
    k.fade($("#s15-s0"), w("seventeen") + 0.2, 0.4);
    k.rise($("#s15-h1"), w("choice") - 0.15, { y: 16, dur: 0.5 });
    k.rise($("#s15-u1"), w("choice") + 0.1, { y: 10, dur: 0.4 });
    dots(1, w("model") - 0.1, w("usually") - 0.05);
    k.rise($("#s15-t1"), w("mattered") + 0.05, { y: 20, dur: 0.5 });
    k.fade($("#s15-sm"), w("points") - 0.2, 0.5);
    k.rise($("#s15-qt"), w("usually") - 0.1, { y: 10, dur: 0.5 });
  },
  sfx(ctx) {
    return [
      { name: "page", at: ctx.word("short") - 0.2, vol: 0.18 },
      { name: "page", at: ctx.word("letter") + 0.1, vol: 0.2 },
      { name: "tick", at: ctx.word("cannot"), vol: 0.2 },
      { name: "whoosh", at: ctx.word("published") - 0.5, vol: 0.14 },
      { name: "pencil", at: ctx.word("score") - 0.1, vol: 0.18 },
      { name: "pencil", at: ctx.word("usually") - 0.1, vol: 0.18 },
    ];
  },
};
