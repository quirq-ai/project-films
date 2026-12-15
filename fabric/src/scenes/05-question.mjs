// 05 · A sale starts as a question. Back on the quay: a bill of sale is written out on the stones,
// and on "both companies" it goes to the two whose sale it is, as a question. The importer is
// not asked, so its house goes faint.

import { at, BOOKS, box, HOUSES, pick, PL, plateCss, pos } from "./_mount.mjs";

const USE = `${HOUSES} ${BOOKS} og or oi boxg boxgd bill billd billt bill1 bill2`;
const line = (a, b, c, d, e, f, g, h) => { const p = [at(a, b), at(c, d), at(e, f), at(g, h)]; return `M${p[0].join(" ")}C${p[1].join(" ")} ${p[2].join(" ")} ${p[3].join(" ")}`; };

export default {
  id: "05",
  css: `${plateCss("#s05")}
#s05 .pw { position: absolute; ${box(PL)}; }
#s05 .go { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke: var(--link); stroke-width: 3.2; stroke-linecap: round; stroke-linejoin: round; }
#s05 .go path { stroke-dasharray: 100 110; }
#s05 .qm { position: absolute; width: 62px; height: 62px; margin: -31px 0 0 -31px; border-radius: 50%; background: var(--link); color: var(--surface); text-align: center; font: var(--display-w) 50px/60px var(--display); }
#s05 .ask { position: absolute; ${pos(1004, 616)}; white-space: nowrap; }
#s05 .ask .n { font: 500 19px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); }
#s05 .ask .q { margin-top: 18px; font: var(--display-w) 71px/1 var(--display); color: var(--link); }
`,
  html(ctx) {
    const [gx, gy] = at(408, 384), [rx, ry] = at(958, 384);
    const [hx, hy] = at(414, 470), [vx, vy] = at(868, 562);
    return `${ctx.fig(4, "EXAMPLE · ONE SALE, NOT YET SIGNED")}
<div class="pw" id="s05-pw">${pick(ctx.plate("quay"), USE)}</div>
<svg class="go" viewBox="0 0 1920 1080"><path pathLength="100" id="s05-a1" d="${line(620, 600, 590, 520, 520, 474, 414, 470)}"/><path pathLength="100" id="s05-a2" d="M${hx + 14} ${hy - 9}L${hx} ${hy}L${hx + 15} ${hy + 8}"/><path pathLength="100" id="s05-b1" d="M${vx} ${vy + 36}V${vy}"/><path pathLength="100" id="s05-b2" d="M${vx - 9} ${vy + 14}L${vx} ${vy}L${vx + 9} ${vy + 14}"/></svg>
<div class="qm" id="s05-q1" style="left:${gx}px;top:${gy}px">?</div><div class="qm" id="s05-q2" style="left:${rx}px;top:${ry}px">?</div>
<div class="ask"><div class="n" id="s05-n">FABRIC'S WORD: A PROPOSAL</div><div class="q"><span id="s05-l1" style="display:inline-block">Would you accept</span> <span id="s05-l2" style="display:inline-block">this sale?</span></div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const svg = $(".plate-svg");
    const w = (x, n) => k.word(seg, x, n);
    const K = (key) => svg.querySelector(".K-" + key);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    tl.fromTo($("#s05-in"), { scale: 1.035, transformOrigin: "50% 55%" }, { scale: 1, duration: 2.6, ease: "power2.out" }, S);
    k.drawPlate(svg, S - 0.2, 1.2, { mainSpread: 0.1, detSpread: 0.15 });
    ["g", "r", "i"].forEach((h, i) => k.group(svg, `h${h} h${h}d n${h} b${h} b${h}d o${h}`, S + i * 0.1, { dur: 0.5, spread: 0.35 }));
    k.group(svg, "fence fenced", S + 0.3, { dur: 0.3, spread: 0.3 });
    k.group(svg, "boxgd boxg", S + 0.35, { dur: 0.45, spread: 0.2 });
    // the bill is written out
    k.group(svg, "billd bill billt", w("sells") - 0.2, { dur: 0.45, spread: 0.1 });
    k.group(svg, "bill1", w("container") - 0.05, { txt: 0 });
    k.group(svg, "bill2", w("roaster") - 0.1, { txt: 0 });
    // and goes to the two it concerns
    k.rise($("#s05-n"), w("question") - 0.1, { y: 12, dur: 0.45 });
    k.draw([$("#s05-a1")], w("both") - 0.15, 0.45, 0);
    k.draw([$("#s05-a2")], w("both") + 0.24, 0.16, 0);
    k.pop($("#s05-q1"), w("both") + 0.25, { dur: 0.45 });
    k.draw([$("#s05-b1")], w("companies") + 0.02, 0.2, 0);
    k.draw([$("#s05-b2")], w("companies") + 0.18, 0.16, 0);
    k.pop($("#s05-q2"), w("companies") + 0.2, { dur: 0.45 });
    ["hi", "hid", "ni", "bi", "bid", "oi"].forEach((g) => tl.fromTo(K(g), { opacity: 1 }, { opacity: 0.22, duration: 0.6, ease: "none", immediateRender: false }, w("both") - 0.1));
    k.rise($("#s05-l1"), w("would") - 0.1, { y: 20, dur: 0.5 });
    k.rise($("#s05-l2"), w("this") - 0.1, { y: 20, dur: 0.5 });
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.seg.start + 0.1, vol: 0.14 },
      { name: "keys", at: ctx.word("container") - 0.05, vol: 0.16 },
      { name: "tick", at: ctx.word("both") + 0.25, vol: 0.16 },
      { name: "tick", at: ctx.word("companies") + 0.2, vol: 0.16 },
    ];
  },
};
