// 12  But people go back.  The test built its trails out of links, so a press of Back could not
// show. In the server logs it does: of a hundred runs of three pages, thirteen end where they
// began. One run drawn large, the hundred beside it, and the key that makes them curl.
import { backKey, head, kitCss, page, r1 } from "./_kit.mjs";

const Y = 378, XS = [226, 498, 770], W = 196, H = 206;
const GX = 1012, GY = 346, DX = 79, DY = 42;
// thirteen in a hundred; which thirteen is the drawing's choice
const CURL = [4, 11, 19, 27, 32, 38, 46, 53, 60, 69, 75, 82, 96];
const run = (i) => {
  const x = GX + (i % 10) * DX, y = GY + Math.floor(i / 10) * DY, on = CURL.includes(i), q = (d, c) => `<rect class="q ${c}" x="${x + d}" y="${y}" width="14" height="17" rx="2"/>`;
  return `<g class="rn${on ? " cu" : ""}" id="s12-r${i}"><path class="rl" d="M${x + 15},${y + 8.5}H${x + 23}M${x + 39},${y + 8.5}H${x + 47}"/>${q(0, "a")}${q(24, "b")}${q(48, "c")}${on ? `<path class="ra" d="M${x + 55},${y - 3}C${x + 49},${y - 13} ${x + 13},${y - 13} ${x + 7},${y - 3}"/>` : ""}</g>`;
};
const link = (id, a, b) => `<path class="lk dr" id="${id}" pathLength="100" d="M${a + W / 2 + 12},${Y}H${b - W / 2 - 13}M${b - W / 2 - 24},${Y - 9}L${b - W / 2 - 12},${Y}L${b - W / 2 - 24},${Y + 9}"/>`;

export default {
  id: "12",
  css: `${kitCss("#s12")}
#s12 .lk { stroke: var(--ink); stroke-width: 3; }
#s12 .arc { stroke: var(--link); stroke-width: 4; }
#s12 .qm { position: absolute; left: 0; right: 0; top: 34px; text-align: center; font: var(--display-w) 118px/1 var(--display); color: var(--muted); }
#s12 .ord { position: absolute; width: ${W}px; text-align: center; top: ${Y + H / 2 + 14}px; font: 500 19px/1.3 "JetBrains Mono", monospace; letter-spacing: 3.2px; color: var(--muted); }
#s12 .ring { position: absolute; left: ${XS[2] - W / 2 - 9}px; top: ${Y - H / 2 - 9}px; width: ${W + 18}px; height: ${H + 18}px; border: 3.6px solid var(--link); border-radius: 13px; box-sizing: border-box; }
#s12-same { left: ${XS[1]}px; top: ${Y - H / 2 - 62}px; transform: translateX(-50%); padding: 3px 12px; background: var(--bg); color: var(--link); }
#s12-no { left: 342px; top: 628px; font-size: 38px; }
#s12-nos { left: 342px; top: 688px; width: 560px; }
#s12-go { left: 338px; top: 606px; font-size: 104px; color: var(--link); }
#s12-gq { left: 342px; top: 736px; width: 600px; white-space: normal; font-size: 33px; line-height: 1.3; }
#s12-gs { left: 342px; top: 832px; }
#s12-x { stroke: var(--ink); stroke-width: 5; }
#s12-13 { left: ${GX - 4}px; top: 206px; font-size: 118px; color: var(--link); }
#s12-end { left: ${GX + 108}px; top: 246px; font-size: 38px; }
#s12-lab { left: ${GX}px; top: 246px; }
#s12 .q { fill: var(--surface); stroke: var(--ink2); stroke-width: 1.7; }
#s12 .rl { stroke: var(--muted); stroke-width: 1.7; }
#s12 .ra { stroke: var(--link); stroke-width: 2.4; opacity: 0; }
#s12 .on .q { stroke: var(--link); stroke-width: 2; }
#s12 .on .rl { stroke: var(--link); }
#s12 .end .a, #s12 .end .c { fill: var(--link); }
#s12 .end .ra { opacity: 1; }
#s12-src { left: ${GX}px; top: 778px; width: 786px; }
`,
  html: (ctx) => `${ctx.fig(7, "ANY THREE PAGES READ IN A ROW")}
<svg class="ov">${link("s12-k1", XS[0], XS[1])}${link("s12-k2", XS[1], XS[2])}<path class="arc dr" id="s12-arc" pathLength="100" d="M${XS[2]},${Y - H / 2 - 14}C${XS[2] - 6},${Y - H / 2 - 62} ${XS[0] + 6},${Y - H / 2 - 62} ${XS[0]},${Y - H / 2 - 14}"/><path class="arc dr" id="s12-arh" pathLength="100" d="M${XS[0] + 15},${Y - H / 2 - 30}L${XS[0]},${Y - H / 2 - 12}L${XS[0] - 11},${Y - H / 2 - 33}"/></svg>
${page({ id: "s12-p1", k: "tiger", x: XS[0], y: Y, w: W, h: H, lines: 1 })}${page({ id: "s12-p2", k: "leopard", x: XS[1], y: Y, w: W, h: H, lines: 1 })}${page({ id: "s12-p3", x: XS[2], y: Y, w: W, h: H, inner: `<span class="qm" data-layout-allow-overlap>?</span>` })}${page({ id: "s12-p4", k: "tiger", x: XS[2], y: Y, w: W, h: H, lines: 1 })}<div class="ring" id="s12-ring"></div>
${["FIRST", "SECOND", "THIRD"].map((t, i) => `<div class="ord" id="s12-o${i}" style="left:${XS[i] - W / 2}px">${t}</div>`).join("")}
<div class="lab" id="s12-same">THE SAME PAGE</div>
<svg class="ov"><g id="s12-kg">${backKey({ id: "s12-key", x: 220, y: 700, r: 76 })}</g><path class="dr" id="s12-x" pathLength="100" d="M140,780L300,620"/></svg>
<div class="it" id="s12-no">not in the test</div><div class="src" id="s12-nos">Its trails were built from links alone, so going back could not show.</div>
<div class="dis" id="s12-go">People go back.</div>
<div class="it" id="s12-gq">Google's reader "keeps clicking on links, never&nbsp;hitting&nbsp;'back'"</div><div class="lab" id="s12-gs">BRIN AND PAGE, 1998</div>
<svg class="ov">${Array.from({ length: 100 }, (_, i) => run(i)).join("")}</svg>
<div class="lab" id="s12-lab">A HUNDRED RUNS OF THREE PAGES</div><div class="dis" id="s12-13">13</div><div class="it" id="s12-end">in a hundred end where they began</div>
<div class="src" id="s12-src">From 2.98 billion such runs in the server logs of English Wikipedia, 1&nbsp;to&nbsp;28&nbsp;March&nbsp;2021. Piccardi, Gerlach, Arora, West, 2023.</div>`,
  motion(tl, S, T, k, seg, el) {
    const w = (x, n) => k.word(seg, x, n), $ = (q) => el.querySelector(q), $$ = (q) => [...el.querySelectorAll(q)];
    const out = (els, at, d = 0.3, from = 1) => tl.fromTo(els, { opacity: from }, { opacity: 0, duration: d, ease: "none", immediateRender: false }, at);
    // a trail, as the test saw it: links
    tl.fromTo($$("#s12-p1, #s12-p2, #s12-p3"), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out", stagger: 0.12 }, S + 0.05);
    tl.fromTo($("#s12-kg"), { opacity: 0, y: 16 }, { opacity: 0.5, y: 0, duration: 0.5, ease: "power3.out" }, S + 0.25);
    tl.fromTo($$(".rn"), { opacity: 0 }, { opacity: 0.45, duration: 0.35, ease: "none", stagger: 0.004 }, S + 0.3);
    k.draw([$("#s12-k1")], w("test") - 0.1, 0.5, 0);
    k.draw([$("#s12-k2")], w("followed") - 0.1, 0.5, 0);
    k.draw([$("#s12-x")], w("only") + 0.1, 0.35, 0);
    k.rise($("#s12-no"), w("only") + 0.1, { y: 10, dur: 0.4 });
    k.fade($("#s12-nos"), w("followed") + 0.1, 0.45);
    // any three pages read in a row
    const a = w("three") - 0.15;
    k.fade($$("#s12-o0, #s12-o1, #s12-o2"), a, 0.35);
    k.fade($("#s12-lab"), a + 0.1, 0.4);
    tl.fromTo($$(".rn"), { opacity: 0.45 }, { opacity: 1, duration: 0.5, ease: "none", stagger: 0.006, immediateRender: false }, a + 0.1);
    tl.fromTo($$("#s12-p1, #s12-p2, #s12-p3"), { scale: 1 }, { scale: 1.05, duration: 0.2, ease: "power2.out", yoyo: true, repeat: 1, stagger: 0.16, immediateRender: false }, a + 0.1);
    k.fade($("#s12-src"), w("row"), 0.5);
    // thirteen in a hundred
    const b = w("Thirteen") - 0.1, curl = $$(".cu");
    out($("#s12-lab"), b, 0.2);
    curl.forEach((e, i) => tl.set(e, { attr: { class: "rn cu on" } }, b + i * 0.085));
    k.countUp($("#s12-13"), b, 1.1, 0, 13);
    k.fade($("#s12-13"), b, 0.2);
    // the third is the first again
    const c = w("third") - 0.1, d = w("first") - 0.1;
    tl.fromTo($("#s12-p3"), { scaleX: 1 }, { scaleX: 0, duration: 0.22, ease: "power2.in", immediateRender: false }, c);
    out($("#s12-p3"), c + 0.2, 0.02);
    tl.fromTo($("#s12-p4"), { scaleX: 0, opacity: 0 }, { scaleX: 1, opacity: 1, duration: 0.3, ease: "power2.out" }, c + 0.22);
    k.draw([$("#s12-arc")], d, 0.5, 0);
    k.draw([$("#s12-arh")], d + 0.42, 0.18, 0);
    tl.fromTo($("#s12-ring"), { opacity: 0, scale: 1.08 }, { opacity: 1, scale: 1, duration: 0.35, ease: "power3.out" }, d);
    tl.fromTo($("#s12-same"), { opacity: 0, xPercent: -50, x: 0 }, { opacity: 1, xPercent: -50, x: 0, duration: 0.3, ease: "none" }, w("again"));
    k.rise($("#s12-end"), w("again") - 0.1, { y: 8, dur: 0.4 });
    curl.forEach((e, i) => tl.set(e, { attr: { class: "rn cu on end" } }, d + i * 0.03));
    // people go back
    const g = w("People") - 0.1, p = w("back") - 0.02;
    out($$("#s12-no, #s12-nos, #s12-x"), g - 0.25, 0.25);
    tl.fromTo($("#s12-kg"), { opacity: 0.5 }, { opacity: 1, duration: 0.3, ease: "none", immediateRender: false }, g - 0.1);
    k.rise($("#s12-go"), g, { y: 16, dur: 0.45 });
    tl.fromTo($("#s12-key-cap"), { y: 0 }, { y: 9, duration: 0.1, ease: "power2.in" }, p);
    tl.fromTo($("#s12-key-cap"), { y: 9 }, { y: 0, duration: 0.35, ease: "back.out(2)", immediateRender: false }, p + 0.18);
    // Google's reader never did
    k.rise($("#s12-gq"), w("Google's") - 0.25, { y: 12, dur: 0.4 });
    k.fade($("#s12-gs"), w("never"), 0.4);
  },
  sfx: (ctx) => [
    { name: "pencil", at: ctx.word("test"), vol: 0.16 },
    { name: "tick", at: ctx.word("Thirteen"), vol: 0.2 },
    { name: "page", at: ctx.word("third") + 0.1, vol: 0.24 },
    { name: "lock", at: ctx.word("back"), vol: 0.32 },
  ],
};
