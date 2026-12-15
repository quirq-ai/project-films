// 16 · Three versions, by name. The lab's merge as a table (lab/out.txt, step 6): the shared
// commit, main and fix, each as the name it holds. A name that is unchanged is faint; the side
// that changed is ringed and crosses over to the result. The last row is the case Git will not
// decide, and is labelled EXAMPLE because the lab's merge had no conflict.

const COLS = [[150, ""], [520, "SHARED"], [850, "main"], [1180, "fix"], [1530, "MERGED"]];
const ROWS = [
  ["README", ["8048f6b", "9df4243", "8048f6b", "9df4243"], 1],
  ["src", ["76ccf78", "76ccf78", "9e5b92f", "9e5b92f"], 2],
];
const Y0 = 320, RH = 150;

export default {
  id: "16",
  css: `
#s16 .h { position: absolute; top: 246px; font: 500 23px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--ink2); white-space: nowrap; }
#s16 .h.t { color: var(--link); letter-spacing: 1px; font-weight: 600; font-size: 27px; top: 243px; }
#s16 .rule { position: absolute; left: 150px; width: 1620px; height: 2px; background: var(--line); transform-origin: 0 50%; }
#s16 .rule.top { background: var(--ink); }
#s16 .nm { position: absolute; left: 150px; font: 600 34px/1 "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; }
#s16 .c { position: absolute; font: 500 46px/1 "JetBrains Mono", monospace; letter-spacing: -0.5px; color: var(--ink); white-space: nowrap; }
#s16 .c.res { color: var(--link); }
#s16 .ov { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke: var(--link); stroke-width: 3.6; stroke-linecap: round; stroke-linejoin: round; }
#s16 .ov path, #s16 .ov rect { stroke-dasharray: 100 110; }
#s16 .ex { position: absolute; left: 150px; top: 678px; font: 500 18px/1 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--muted); }
#s16 .both { position: absolute; left: 150px; top: 716px; font: 600 34px/1 "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; }
#s16 .cf { position: absolute; top: 672px; font: 400 25px/1.46 "JetBrains Mono", monospace; color: var(--ink); white-space: pre; }
#s16 .cf b { font-weight: 600; color: var(--link); }
#s16 .you { position: absolute; left: 1530px; top: 694px; font: var(--display-w) 70px/1 var(--display); color: var(--ink); white-space: nowrap; }
`,
  html(ctx) {
    const p = `pathLength="100"`;
    const heads = COLS.map(([x, t], i) => (t ? `<div class="h ${i === 2 || i === 3 ? "t" : ""}" id="s16-h${i}" style="left:${x}px">${t}</div>` : "")).join("");
    const rows = ROWS.map(([n, v], r) => `<div class="nm" id="s16-n${r}" style="top:${Y0 + r * RH + 52}px">${n}</div>${v.map((x, c) => `<div class="c ${c === 3 ? "res" : ""}" id="s16-c${r}${c}" style="left:${COLS[c + 1][0]}px;top:${Y0 + r * RH + 46}px">${x}</div>`).join("")}<div class="rule" id="s16-u${r}" style="top:${Y0 + (r + 1) * RH}px"></div>`).join("");
    const ov = ROWS.map(([, , w], r) => {
      const x = COLS[w + 1][0] - 22, y = Y0 + r * RH + 28, cx = x + 236, ty = y + 42, ex = COLS[4][0] - 18;
      return `<rect ${p} id="s16-b${r}" x="${x}" y="${y}" width="236" height="82" rx="10"/><path ${p} id="s16-a${r}" d="${r === 0 ? `M${cx + 8} ${ty}C${cx + 90} ${ty - 44} ${ex - 110} ${ty - 44} ${ex} ${ty}M${ex - 20} ${ty - 14}L${ex} ${ty}L${ex - 22} ${ty + 4}` : `M${cx + 8} ${ty}H${ex}M${ex - 16} ${ty - 11}L${ex} ${ty}L${ex - 16} ${ty + 11}`}"/>`;
    }).join("");
    return `${ctx.fig(11, "LOCAL RUN · THE MERGE")}
${heads}<div class="rule top" id="s16-top" style="top:${Y0 - 22}px"></div>
${rows}
<svg class="ov" viewBox="0 0 1920 1080">${ov}</svg>
<div class="ex" id="s16-ex">EXAMPLE</div><div class="both" id="s16-both">same lines</div>
<div class="cf" id="s16-cf" style="left:850px"><b>&lt;&lt;&lt;&lt;&lt;&lt;&lt;</b> main
=======
<b>&gt;&gt;&gt;&gt;&gt;&gt;&gt;</b> fix</div>
<div class="you" id="s16-you">You choose</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    const dim = (id, t) => tl.fromTo($(id), { opacity: 1 }, { opacity: 0.38, duration: 0.35, ease: "none", immediateRender: false }, t);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    tl.fromTo($("#s16-top"), { scaleX: 0 }, { scaleX: 1, duration: 0.9, ease: "expo.inOut" }, S + 0.05);
    k.rise([$("#s16-n0"), $("#s16-n1")], S + 0.2, { y: 12, dur: 0.45, stagger: 0.12 });
    tl.fromTo([$("#s16-u0"), $("#s16-u1")], { scaleX: 0 }, { scaleX: 1, duration: 0.8, ease: "expo.inOut", stagger: 0.12 }, S + 0.3);
    // three versions, a column each
    const v = w("three") - 0.15;
    [0, 1, 2].forEach((c) => {
      k.rise($("#s16-h" + (c + 1)), S + 0.35 + c * 0.18, { y: 8, dur: 0.4 });
      k.rise([$("#s16-c0" + c), $("#s16-c1" + c)], v + 0.08 + c * 0.28, { y: 14, dur: 0.45, stagger: 0.08 });
    });
    // the side that changed
    const ch = w("changed") - 0.35;
    ["#s16-c00", "#s16-c02", "#s16-c10", "#s16-c11"].forEach((id) => dim(id, ch));
    k.draw([$("#s16-b0"), $("#s16-b1")], ch + 0.1, 0.5, 0.3);
    const tk = w("takes") - 0.1;
    k.rise($("#s16-h4"), tk - 0.2, { y: 8, dur: 0.4 });
    k.draw([$("#s16-a0"), $("#s16-a1")], tk, 0.6, 0.3);
    k.rise([$("#s16-c03"), $("#s16-c13")], tk + 0.4, { y: 12, dur: 0.45, stagger: 0.14 });
    // the case it will not decide
    const b = w("both") - 0.15;
    tl.fromTo($("#s16-ex"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, b);
    k.rise($("#s16-both"), b + 0.05, { y: 10, dur: 0.4 });
    k.rise($("#s16-cf"), w("same") - 0.2, { y: 12, dur: 0.45 });
    k.rise($("#s16-you"), w("asks") - 0.1, { y: 16, dur: 0.5 });
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("changed") - 0.2, vol: 0.15 },
      { name: "seal", at: ctx.word("takes") + 0.4, vol: 0.18 },
      { name: "tick", at: ctx.word("asks"), vol: 0.16 },
    ];
  },
};
