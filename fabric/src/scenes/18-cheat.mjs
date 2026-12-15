// 18 · Two can also cheat. The desk of frame 06 again, with the roaster and the importer at it and
// the grower's ledger at the far end. Under them, what a signature does not say; then both
// programs are wired to answer yes, the two sign container 7 away, and the grower's own copy
// takes it in. It is the documentation's case and nobody here ran it, so the label says so; the
// way out takes the line's place under the picture.

import { box, PL, plateCss } from "./_mount.mjs";

export default {
  id: "18",
  css: `${plateCss("#s18", { hl: "wr wi sr si n ok" })}
#s18 .pw { position: absolute; ${box(PL)}; }
#s18 .plate-svg .K-ok rect.solid { fill: color-mix(in oklab, var(--link) 12%, var(--surface)); }
#s18 .alt { position: absolute; left: 474px; font: italic var(--serif-w) 34px/1 var(--serif); color: var(--link); white-space: nowrap; }
#s18 .says { position: absolute; left: 186px; right: 110px; top: 752px; white-space: nowrap; }
#s18 .says .h { font: 500 20px/1 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--muted); }
#s18 .says .l { display: inline-flex; align-items: center; gap: 22px; margin: 16px 86px 0 0; font: var(--display-w) 70px/1 var(--display); color: var(--ink); }
#s18 .says svg { width: 46px; height: 46px; overflow: visible; fill: none; stroke: var(--link); stroke-width: 6.5; stroke-linecap: round; stroke-linejoin: round; }
#s18 .says svg path { stroke-dasharray: 100 110; }
#s18 .says .no svg { stroke: var(--ink); }
#s18 .way { position: absolute; left: 186px; right: 110px; top: 752px; white-space: nowrap; }
#s18 .way .k { font: 500 20px/1 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--link); }
#s18 .way .t { margin-top: 16px; font: var(--display-w) 70px/1 var(--display); color: var(--ink); }
#s18 .way .t span { color: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(15, "FROM FABRIC'S DOCUMENTATION, NOT A TEST")}
<div class="pw" id="s18-pw">${ctx.plate("altered")}</div>
<div class="alt" id="s18-ar" style="top:224px">altered</div><div class="alt" id="s18-ai" style="top:482px">altered</div>
<div class="says" id="s18-says"><div class="h" id="s18-h">A SIGNATURE SAYS</div>
<div class="l" id="s18-l1"><svg viewBox="0 0 56 56"><path pathLength="100" d="M6 30L21 46L50 10"/></svg><span>who signed</span></div>
<div class="l no" id="s18-l2"><svg viewBox="0 0 56 56"><path pathLength="100" d="M10 10L46 46"/><path pathLength="100" d="M46 10L10 46"/></svg><span>what they ran</span></div></div>
<div class="way" id="s18-way"><div class="k" id="s18-wk">THE WAY OUT</div><div class="t" id="s18-wt">A rule on this one container: <span>its owner must sign.</span></div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => [...el.querySelectorAll(s)];
    const svg = $(".plate-svg");
    const w = (x, n) => k.word(seg, x, n);
    const K = (key) => svg.querySelector(".K-" + key);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    // two programs, one bill
    [["r", 262], ["i", 548]].forEach(([c, y], i) => {
      k.group(svg, `m${c}d m${c}`, S + i * 0.14, { dur: 0.5, spread: 0.3 });
      k.group(svg, `g${c}0 g${c}1`, S + 0.2 + i * 0.14, { dur: 0.4, spread: 0.1 });
      k.group(svg, `t${c}`, w("Two") - 0.15 + i * 0.3, { dur: 0.35, spread: 0.2 });
      // the gears turn until the program is altered
      const a = S + 0.7, b = w("alter") + 0.1 + i * 0.3;
      tl.fromTo(K(`g${c}0`), { rotation: 0, svgOrigin: `120 ${y - 8}` }, { rotation: 300, duration: b - a, ease: "power1.inOut" }, a);
      tl.fromTo(K(`g${c}1`), { rotation: 0, svgOrigin: `188 ${y - 18}` }, { rotation: -450, duration: b - a, ease: "power1.inOut" }, a);
      k.group(svg, `w${c}`, b - 0.05, { dur: 0.45, spread: 0 });
      k.rise($(`#s18-a${c}`), b + 0.15, { y: 10, dur: 0.4 });
    });
    k.group(svg, "pd p", S + 0.3, { dur: 0.6, spread: 0.2 });
    k.group(svg, "lr li", S + 0.75, { dur: 0.4 });
    k.group(svg, "c", S + 0.8, { txt: 0, each: 0.14 });
    // and at the far end the grower's own copy, which says whose container it is
    k.group(svg, "bgd bg", S + 0.45, { dur: 0.6, spread: 0.25 });
    k.group(svg, "tg", S + 0.75, { dur: 0.35, spread: 0.2 });
    k.group(svg, "o", S + 1.0, { txt: 0, each: 0.15 });
    // what a signature says, and what it does not
    k.rise($("#s18-h"), w("signature") - 0.1, { y: 10, dur: 0.4 });
    k.rise($("#s18-l1"), w("who") - 0.1, { y: 22, dur: 0.5 });
    k.draw($$("#s18-l1 path"), w("signed") + 0.05, 0.3, 0);
    k.rise($("#s18-l2"), w("not") - 0.05, { y: 22, dur: 0.5 });
    k.draw($$("#s18-l2 path"), w("ran") + 0.05, 0.22, 0.2);
    // so the two sign the container away
    k.group(svg, "in", w("they", 1) - 0.05, { dur: 0.35, spread: 0.2 });
    k.group(svg, "cn", w("can", 1), { txt: 0 });
    k.group(svg, "sr", w("sign") - 0.05, { dur: 0.6, txt: 0.2, ease: "power1.inOut" });
    k.group(svg, "si", w("container") + 0.05, { dur: 0.6, txt: 0.2, ease: "power1.inOut" });
    // and the grower's own copy takes it in
    k.group(svg, "to", w("grower's") - 0.1, { dur: 0.45 });
    k.group(svg, "n", w("accepts") - 0.1, { dur: 0.35, spread: 0, txt: 0.2 });
    k.group(svg, "ok", w("accepts") + 0.35, { dur: 0.35, spread: 0, txt: 0.1 });
    tl.fromTo($("#s18-says"), { opacity: 1 }, { opacity: 0, duration: 0.35, ease: "none" }, w("accepts") + 0.35);
    k.rise($("#s18-wk"), w("accepts") + 0.85, { y: 12, dur: 0.45 });
    k.rise($("#s18-wt"), w("accepts") + 0.95, { y: 20, dur: 0.55 });
    k.counter(S, "SIGNATURES", 0, 0.1);
    k.counter(w("sign") + 0.35, "SIGNATURES", 1, 0.2);
    k.counter(w("container") + 0.45, "SIGNATURES", 2, 0.2);
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.seg.start + 0.1, vol: 0.14 },
      { name: "tick", at: ctx.word("signed"), vol: 0.16 },
      { name: "lock", at: ctx.word("alter") + 0.1, vol: 0.26 },
      { name: "pencil", at: ctx.word("sign"), vol: 0.24 },
      { name: "seal", at: ctx.word("accepts") + 0.35, vol: 0.34 },
    ];
  },
};
