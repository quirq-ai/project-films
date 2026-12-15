// 03 · It is not the model. First a real model: asked three times, it writes three different
// lines (EXAMPLE). Then the stand-in: the ball goes flat, a prop on a stand, and it hands out the
// same line ten times. What is left is the ring around it, drawn on "around" and named at the end.
import { NEW } from "./_ten.mjs";
import { L, at, box, inkCss } from "./_mount.mjs";
import { INSTRUMENT as I } from "../../assets/plates/src/instrument-geo.mjs";

const CX = 560, CY = 500, s = 0.78, M = at(CX, CY, s);
const R = I.rb * s;
const WAYS = ['return f"Hello, {name}"', "return f'Hello, {name}'", 'greeting = f"Hello, {name}"'];

export default {
  id: "03",
  css: `${inkCss("#s03")}
#s03 .tag { position: absolute; left: ${CX - 220}px; width: 440px; top: ${CY - R - 84}px; text-align: center; font: 500 20px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--ink2); white-space: nowrap; }
#s03 .ln { position: absolute; left: 980px; display: flex; align-items: center; gap: 24px; font: 500 30px/1 "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink); white-space: pre; }
#s03 .ln b { font: 500 18px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--muted); width: 104px; }
#s03 .one { position: absolute; left: 980px; height: 46px; display: flex; align-items: center; gap: 22px; font: 500 27px/1 "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink); white-space: pre; }
#s03 .one b { font: 500 18px/1 "JetBrains Mono", monospace; color: var(--muted); width: 28px; text-align: right; }
#s03 .ex { position: absolute; left: 980px; top: 262px; font: 500 18px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); white-space: nowrap; }
#s03 .the { position: absolute; left: 968px; top: 340px; font: var(--display-w) 72px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s03 .har { position: absolute; left: 960px; top: 430px; font: var(--display-w) 236px/1 var(--display); color: var(--link); letter-spacing: -0.01em; white-space: nowrap; }
#s03 .sub { position: absolute; left: 972px; top: 690px; font: italic var(--serif-w) 40px/1.2 var(--serif); color: var(--ink2); white-space: nowrap; }
#s03 .plate-instrument .K-ring, #s03 .plate-instrument .K-slot, #s03 .plate-instrument .K-gate, #s03 .plate-instrument .K-dial, #s03 .plate-instrument .K-hand { color: var(--link); }
#s03 .plate-instrument .K-ringd { color: color-mix(in oklab, var(--link) 70%, var(--bg)); }
#s03 .prop { stroke-width: 2.6; }
`,
  html(ctx) {
    const e = ctx.esc;
    const ways = WAYS.map((t, i) => `<div class="ln" id="s03-w${i}" style="top:${344 + i * 104}px"><b>${["1ST TIME", "2ND TIME", "3RD TIME"][i]}</b><span>${e(t)}</span></div>`).join("");
    const ten = Array.from({ length: 10 }, (_, i) => `<div class="one" id="s03-t${i}" style="top:${300 + i * 50}px"><b>${i + 1}</b><span>${e(NEW)}</span></div>`).join("");
    // the prop's stand: the ball is now a flat disc, held up from behind
    const y0 = CY + R, y1 = CY + R + 104;
    const prop = `<path ${L} class="prop pr" d="M${CX - 34} ${y0 - 5}L${CX - 62} ${y1}H${CX + 62}L${CX + 34} ${y0 - 5}"/><path ${L} class="prop pr" d="M${CX - 96} ${y1}H${CX + 96}"/><path ${L} class="d pr" d="M${CX - 50} ${y0 + 46}H${CX + 50}"/><circle ${L} class="d pr" cx="${CX}" cy="${CY}" r="${(R - 13).toFixed(1)}"/>`;
    return `${ctx.fig(2, "THE STAND-IN: A SMALL PROGRAM THAT ANSWERS IN THE MODEL'S PLACE")}
<div class="plate" id="s03-p" style="${box(M)}">${ctx.plate("instrument")}</div>
<svg class="ink" id="s03-prop" viewBox="0 0 1920 1080">${prop}</svg>
<div class="tag" id="s03-g1">A REAL MODEL</div><div class="tag" id="s03-g2">THE STAND-IN</div>
<div id="s03-ways"><div class="ex" id="s03-x1">EXAMPLE: THE SAME JOB, THREE TIMES</div>${ways}</div>
<div id="s03-ten"><div class="ex" id="s03-x2" style="top:252px">THE SAME CHANGE, TEN TIMES</div>${ten}</div>
<div class="the" id="s03-the" data-layout-allow-overlap>the</div><div class="har" id="s03-har">harness</div>
<div class="sub" id="s03-sub">the program around the model</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const svg = $("#s03-p .plate-svg");
    const part = (key) => Array.from(svg.querySelectorAll(".K-" + key + " path, .K-" + key + " line, .K-" + key + " circle, .K-" + key + " rect"));
    tl.fromTo($(".fig"), { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "none" }, w("stand-in") - 0.1);
    k.drawPlate(svg, S - 0.25, 1.9, { mainSpread: 0.1, detSpread: 0.5 });
    // the upright axis runs where the labels stand, so it waits until they are gone
    const ax = svg.querySelector(".L-con path:nth-child(2)");
    tl.fromTo(ax, { opacity: 0 }, { opacity: 0, duration: 0.1 }, S - 0.25);
    k.rise($("#s03-g1"), S + 0.1, { y: 12, dur: 0.5 });
    // three answers
    k.rise($("#s03-x1"), w("answer") - 0.2, { y: 10, dur: 0.4 });
    [w("answer"), w("differently"), w("each")].forEach((t, i) => k.rise($("#s03-w" + i), t - 0.05 + i * 0.1, { y: 14, dur: 0.45 }));
    const out = w("stand-in") - 0.3;
    tl.fromTo($("#s03-ways"), { opacity: 1 }, { opacity: 0, duration: 0.35, ease: "none" }, out);
    // the ball goes flat
    const st = w("stand-in") - 0.2;
    tl.fromTo(svg.querySelector(".L-det"), { opacity: 1 }, { opacity: 0, duration: 0.45, ease: "none" }, st);
    tl.fromTo($("#s03-g1"), { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, st);
    k.rise($("#s03-g2"), st + 0.2, { y: 12, dur: 0.45 });
    k.draw($$("#s03-prop .pr"), st + 0.05, 0.6, 0.35);
    k.rise($("#s03-x2"), w("answered") - 0.1, { y: 10, dur: 0.4 });
    // ten times the same line
    const a = w("same") - 0.15, b = w("times") + 0.1;
    for (let i = 0; i < 10; i++) k.rise($("#s03-t" + i), a + ((b - a) * i) / 9, { y: 8, dur: 0.3 });
    // what is left
    const pr = w("program") - 0.3;
    tl.fromTo(ax, { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "none", immediateRender: false }, pr + 0.3);
    tl.fromTo($(".fig"), { opacity: 1 }, { opacity: 0, duration: 0.4, ease: "none", immediateRender: false }, pr);
    tl.fromTo($("#s03-ten"), { opacity: 1 }, { opacity: 0, duration: 0.4, ease: "none" }, pr - 0.1);
    k.draw(part("ring"), pr, 0.9, 0.7);
    k.draw(part("ringd"), pr + 0.45, 0.4, 0.8);
    k.draw(part("slot"), pr + 0.9, 0.4, 0.2);
    k.draw(part("gate"), pr + 1.0, 0.4, 0.2);
    k.draw(part("dial"), pr + 1.1, 0.4, 0.4);
    k.draw(part("hand"), pr + 1.5, 0.3, 0.1);
    tl.fromTo($("#s03-prop"), { opacity: 1 }, { opacity: 0, duration: 0.4, ease: "none" }, pr - 0.05);
    tl.fromTo($("#s03-g2"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, pr - 0.05);
    tl.fromTo(svg.querySelector(".L-det"), { opacity: 0 }, { opacity: 1, duration: 0.6, ease: "none", immediateRender: false }, pr + 0.2);
    k.rise($("#s03-sub"), w("program") + 0.1, { y: 16, dur: 0.6 });
    k.rise($("#s03-the"), w("called") - 0.05, { y: 18, dur: 0.5 });
    tl.fromTo($("#s03-har"), { opacity: 0, y: 34, clipPath: "inset(0 0 100% 0)" }, { opacity: 1, y: 0, clipPath: "inset(0 0 -20% 0)", duration: 0.65, ease: "power3.out" }, w("harness") - 0.12);
    k.pulseMeter(w("same") - 0.1, 2.4);
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("stand-in"), vol: 0.22 },
      { name: "keys", at: ctx.word("change"), vol: 0.16 },
      { name: "pencil", at: ctx.word("program") - 0.1, vol: 0.2 },
      { name: "seal", at: ctx.word("harness"), vol: 0.24 },
    ];
  },
};
