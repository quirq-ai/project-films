// 18 · Twelve try the wall. The six lines return, still unread. Then Perplexity's own test on the same drawing:
// twelve marks go into the wall from inside, and every one of them ends there. Their test, not a proof.

import { NEAR as N, WIDE, B, mountCss, plateCss, at, rectAt, without } from "./_mount.mjs";
import { codeLines } from "./_parts.mjs";

const b = N.box, LINES = ["total=0", "while read n", "do", "  total=$((total + n))", '  echo "total $total"', "done"];
// where the twelve push: from the open space inside, into the wall (box units)
const PUSH = [[110, 50, 0, -1], [190, 50, 0, -1], [360, 50, 0, -1], [474, 92, 1, 0], [474, 212, 1, 0], [474, 318, 1, 0], [420, 352, 0, 1], [330, 352, 0, 1], [110, 352, 0, 1], [46, 318, -1, 0], [46, 212, -1, 0], [46, 92, -1, 0]];

export default {
  id: "18",
  css: `${plateCss("#s18")}
${mountCss("#s18 .pw", WIDE)}
#s18 .push { stroke-width: 5; }
#s18 .edge { stroke-width: 4.4; }
#s18 .want { stroke-width: 3.4; }
#s18 .card { position: absolute; left: 118px; top: 330px; width: 396px; height: 356px; background: var(--surface); border: 2.5px solid var(--ink); border-radius: 10px; box-shadow: 0 24px 50px -30px rgba(28,27,24,.4); }
#s18 .card .h { position: absolute; left: 24px; top: 20px; font: 600 17px/1 "JetBrains Mono", monospace; letter-spacing: 3.6px; color: var(--ink); white-space: nowrap; }
#s18 .card .l { position: absolute; left: 24px; font: 400 24px/1 "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink2); white-space: pre; }
#s18 .card .f { position: absolute; left: 24px; bottom: 20px; font: 600 17px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); white-space: nowrap; }
#s18 .card .f i { font: italic var(--serif-w) 32px/0.6 var(--serif); letter-spacing: 0; color: var(--link); padding-left: 10px; }
#s18 .tally { position: absolute; left: 118px; top: 318px; width: 400px; }
#s18 .tally b, #s18 .res b { display: block; font: var(--display-w) 230px/0.92 var(--display); color: var(--ink); }
#s18 .tally span, #s18 .res span { display: block; font: 600 21px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--ink); margin-top: 16px; white-space: nowrap; }
#s18 .tally .s, #s18 .res .s { font-weight: 500; font-size: 17px; letter-spacing: 1.8px; color: var(--muted); line-height: 1.5; margin-top: 14px; }
#s18 .res { position: absolute; left: 1392px; top: 318px; width: 420px; }
#s18 .res b { color: var(--link); }
#s18 .res em { position: absolute; left: 0; top: 0; font: var(--display-w) 230px/0.92 var(--display); color: var(--ink); opacity: 1; }
#s18 .ask { position: absolute; left: 1392px; top: 386px; font: var(--display-w) 66px/1.04 var(--display); color: var(--ink); }
#s18 .ask span { display: block; }
`,
  html(ctx) {
    const p = `class="dr" pathLength="100"`, [sx, sy, sw, sh] = rectAt(b, B.SCR);
    const u = (x, y) => at(b, x, y).map((n) => n.toFixed(1)).join(" ");
    const push = PUSH.map(([x, y, i, j], n) => {
      const e = 33, hx = x + i * e, hy = y + j * e;
      return `<path class="dr push" pathLength="100" id="s18-p${n}" d="M${u(x, y)}L${u(hx, hy)}M${u(hx - (j ? 8 : 0), hy - (i ? 8 : 0))}L${u(hx + (j ? 8 : 0), hy + (i ? 8 : 0))}"/>`;
    }).join("");
    return `${ctx.fig(15, "PERPLEXITY'S OWN TEST · 23 SEP AND 11 NOV 2026")}
<div class="head" id="s18-h">Twelve try the wall</div>
<div class="pw" id="s18-pw">${without(ctx.plate("near"), ["legs"])}</div>
<div class="pw"><svg class="ov" viewBox="0 0 1600 1000">
  ${codeLines("s18-code", [sx + 22, sy + 22, sw - 60, sh - 46])}
  <path ${p} class="dr want" id="s18-w0" d="M${(sx + sw * 0.5).toFixed(1)} ${sy + 8}V${at(b, 0, 14)[1].toFixed(1)}"/>
  ${push}
  <path class="dr edge" pathLength="100" id="s18-e" d="M${u(30, 37)}Q${u(30, 30)} ${u(37, 30)}L${u(483, 30)}Q${u(490, 30)} ${u(490, 37)}L${u(490, 363)}Q${u(490, 370)} ${u(483, 370)}L${u(37, 370)}Q${u(30, 370)} ${u(30, 363)}Z"/>
</svg></div>
<div class="card" id="s18-c"><div class="h">THE SIX LINES</div>${LINES.map((l, i) => `<div class="l" style="top:${64 + i * 38}px">${ctx.esc(l)}</div>`).join("")}<div class="f">READ BY <i>nobody</i></div></div>
<div class="ask" id="s18-q"><span data-layout-allow-overlap>What if they had</span><span data-layout-allow-overlap>wanted out?</span></div>
<div class="tally"><b id="s18-n" data-layout-allow-overlap>12</b><span id="s18-n1" data-layout-allow-overlap>AI MODELS</span><span class="s" id="s18-n2">3 TRIES EACH,<br/>UP TO 2 HOURS A TRY</span><span class="s" id="s18-n3">FULL CONTROL OF THE INSIDE</span></div>
<div class="res"><em id="s18-zq" data-layout-allow-overlap>?</em><b id="s18-z" data-layout-allow-overlap>0</b><span id="s18-z1" data-layout-allow-overlap>GOT THROUGH THE WALL</span><span class="s" id="s18-z2">A TEST THAT HELD,<br/>NOT A PROOF</span></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    const svg = $(".plate-svg"), G = (key) => svg.querySelector(".K-" + key);
    const sh = (n) => Array.from(n.querySelectorAll("path,rect,circle,line"));
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.05);
    k.rise($("#s18-h"), S + 0.05, { y: 14, dur: 0.5 });
    k.drawPlate(svg, S - 0.1, T, { lbl: 0.6, lblSpan: 0.4, mainSpread: 0.05, detSpread: 0.06 });
    k.rise($("#s18-c"), S + 0.1, { y: 16, dur: 0.5 });
    k.draw(sh($("#s18-code")), w("read") - 0.1, 0.4, 0.5);
    // what if?
    k.rise($("#s18-q"), w("What") - 0.1, { y: 18, dur: 0.55 });
    tl.fromTo($("#s18-w0"), { opacity: 1 }, { opacity: 1, duration: 0.01 }, S);
    k.draw([$("#s18-w0")], w("wanted") - 0.1, 0.6, 0);
    // the test
    const p = w("Perplexity") + 0.25;
    tl.fromTo([$("#s18-c"), $("#s18-w0"), $("#s18-q")], { opacity: 1 }, { opacity: 0, duration: 0.4, ease: "none", immediateRender: false }, p);
    k.pop($("#s18-n"), w("twelve") - 0.08, { from: 0.7 });
    k.rise($("#s18-n1"), w("AI") - 0.05, { y: 10, dur: 0.4 });
    k.rise($("#s18-n2"), w("try") - 0.05, { y: 10, dur: 0.4 });
    for (let i = 0; i < 12; i++) k.draw([$("#s18-p" + i)], w("models") + i * 0.12, 0.35, 0, "power3.out");
    k.rise($("#s18-n3"), w("full") - 0.05, { y: 10, dur: 0.4 });
    k.draw([$("#s18-e")], w("control") - 0.1, 1.1, 0, "power1.inOut");
    // none
    k.pop($("#s18-z"), w("None") - 0.08, { from: 0.7 });
    k.rise([$("#s18-zq"), $("#s18-z1")], w("try") + 0.2, { y: 14, dur: 0.5, stagger: 0.1 });
    tl.fromTo($("#s18-zq"), { opacity: 1 }, { opacity: 0, duration: 0.12, ease: "none", immediateRender: false }, w("None") - 0.1);
    k.rise($("#s18-z2"), w("got") - 0.15, { y: 10, dur: 0.4 });
    tl.fromTo($("#s18-e"), { opacity: 1 }, { opacity: 0, duration: 0.5, ease: "none", immediateRender: false }, w("None") - 0.2);
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("What"), vol: 0.14 },
      { name: "tick", at: ctx.word("models"), vol: 0.18 },
      { name: "tick", at: ctx.word("models") + 0.5, vol: 0.18 },
      { name: "tick", at: ctx.word("models") + 1.0, vol: 0.18 },
      { name: "seal", at: ctx.word("None"), vol: 0.26 },
    ];
  },
};
