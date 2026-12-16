// 13 · Look before you ask again. It starts where 12 ended: a failure at the left, an open page at
// the right. The line is mended and the reading glass goes to look. Then the two real runs on your
// screen: for the pull request gh finds number 7 by itself; for the bug report it asks again, and
// the board gets 8 and 9 with one title (lab/out.txt, parts 9 and 10).

import { worldCss, world, heronArt, wagon, notice, slip, glass, card, EASEL, NOTICE, SLIPS } from "./_world.mjs";

export default {
  id: "13",
  css: `${worldCss("#s13", { show: ["ghsign", "gitsign", "branch", "bufferr", "night", "standin", "wing"], hide: ["wire2", "github"] })}
#s13 .card { top: 226px; font-size: 20px; line-height: 31px; padding: 14px 26px 16px; }
#s13 .card div { height: 31px; }
#s13 .card u { text-decoration: none; background: linear-gradient(var(--link), var(--link)) 0 100% / 100% 3px no-repeat; color: var(--link); }
#s13 #s13-k3 { top: 214px; padding: 12px 26px 14px; font-size: 19px; line-height: 28.500px; }
#s13 #s13-k3 div { height: 28.500px; }
`,
  html(ctx) {
    const p = `pathLength="100"`, [a, b] = SLIPS;
    const over = `${heronArt({ ...EASEL, id: "s13-art", bold: 1.45 })}<g transform="translate(1045 815)">${wagon("s13-wg")}</g>
<path id="s13-h1" d="M912 368Q913 424 919.600 476.700" stroke-width="2.4"/><path id="s13-h2" d="M1128 358Q1127 415 1120.300 468.700" stroke-width="2.4"/>
<g id="s13-fix"><path class="a" stroke-width="2.6" d="M1008 377l8 12M1014 376l8 13M1020 377l8 12M1026 377l7 11"/></g>
${notice("s13-no")}${slip("s13-s8", 0, 8)}${slip("s13-s9", 1, 9)}
<rect class="a pen" ${p} id="s13-ring" x="${NOTICE.x - 12}" y="${NOTICE.y - 14}" width="${NOTICE.w + 24}" height="${NOTICE.h + 26}" rx="12" stroke-width="4.500"/>
<rect class="a pen" ${p} id="s13-both" x="${a.x - 9}" y="${a.y - 12}" width="${a.w + 18}" height="${b.y + b.h - a.y + 22}" rx="11" stroke-width="4"/>
${glass("s13-g")}`;
    return `${ctx.fig(10, "ASKING TWICE")}
${world(ctx, "s13", over)}
<div class="card" id="s13-k1"><div><span class="ps">$ </span>gh pr create</div><div class="q">...</div><div>pull request create <u id="s13-u1">failed</u>: Post "https://api.github.com/graphql": EOF</div></div>
<div class="card" id="s13-k2"><div><span class="ps">$ </span><span id="s13-c2" data-text="gh pr create">gh pr create</span></div><div id="s13-k2b">a pull request for branch "heron" into branch "main" <u id="s13-u2">already exists</u>:</div><div class="l" id="s13-k2c">https://github.com/heron-club/birds/pull/7</div></div>
<div class="card" id="s13-k3"><div><span class="ps">$ </span>gh issue create --title "The wren is missing a wing" ...</div><div id="s13-k3b">Post "https://api.github.com/graphql": EOF</div><div id="s13-k3c"><span class="ps">$ </span>gh issue create --title "The wren is missing a wing" ...</div><div class="l" id="s13-k3d">https://github.com/heron-club/birds/issues/9</div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    const off = (e, at, d = 0.25) => tl.fromTo(e, { opacity: 1 }, { opacity: 0, duration: d, ease: "none", immediateRender: false }, at);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.05);
    k.counter(S + 0.01, "ANSWERS LOST", 1, 0.05);
    // an error, and what happened all the same
    tl.fromTo($("#s13-u1"), { backgroundSize: "0% 3px" }, { backgroundSize: "100% 3px", duration: 0.45, ease: "power2.inOut" }, w("error") - 0.05);
    k.draw([$("#s13-ring")], w("nothing") - 0.05, 0.75, 0);
    // the line is mended, and somebody looks
    const h1 = $("#s13-h1"), h2 = $("#s13-h2"), o = { p: 1 }, R = Math.PI / 180;
    const arm = (e, x, y, len, dir, a0, p) => {
      const t = a0 + (4 * R - a0) * p, m = t - 0.16 * Math.sin(Math.PI * p) - 0.09 * (1 - p);
      e.setAttribute("d", `M${x} ${y}Q${(x + dir * len * 0.52 * Math.sin(m)).toFixed(1)} ${(y + len * 0.52 * Math.cos(m)).toFixed(1)} ${(x + dir * len * Math.sin(t)).toFixed(1)} ${(y + len * Math.cos(t)).toFixed(1)}`);
    };
    const both = () => { arm(h1, 912, 368, 109, 1, 1.431, o.p); arm(h2, 1128, 358, 111, -1, 1.342, o.p); };
    tl.fromTo(o, { p: 1 }, { p: 0, duration: 0.5, ease: "power2.inOut", onUpdate: both }, w("happened") + 0.15);
    k.pop($("#s13-fix"), w("happened") + 0.6, { from: 0.3, dur: 0.4 });
    const g = $("#s13-g"), q = { x: 352, y: 660, r: 0 };
    const put = () => g.setAttribute("transform", `translate(${q.x.toFixed(1)} ${q.y.toFixed(1)}) rotate(${q.r.toFixed(1)})`);
    tl.fromTo(g, { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, w("happened") + 0.4);
    tl.fromTo(q, { x: 352, y: 660, r: 0 }, { x: 1460, y: 540, r: -40, duration: 1.15, ease: "power2.inOut", onUpdate: put }, w("Look") - 0.15);
    // a pull request: gh looks by itself
    off($("#s13-k1"), w("For") - 0.25, 0.15);
    k.fade($("#s13-k2"), w("For") - 0.1, 0.15);
    k.typeOn($("#s13-c2"), w("For") + 0.05, 0.6);
    k.fade($("#s13-k2b"), w("gh") - 0.05, 0.1); k.fade($("#s13-k2c"), w("gh") + 0.1, 0.1);
    tl.fromTo($("#s13-u2"), { backgroundSize: "0% 3px" }, { backgroundSize: "100% 3px", duration: 0.5, ease: "power2.inOut" }, w("itself") - 0.1);
    // a bug report: it does not
    const c = w("For", 1);
    off(g, c - 0.25); off($("#s13-ring"), c - 0.25); off($("#s13-k2"), c - 0.25, 0.15);
    k.fade($("#s13-k3"), c - 0.1, 0.15);
    tl.fromTo($(".K-wing"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, w("bug") - 0.1);
    const pin = (id, t, x, y) => { tl.fromTo($(id), { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none" }, t); tl.fromTo($(id), { y: -26, rotation: -3, svgOrigin: `${x} ${y}` }, { y: 0, rotation: 0, duration: 0.5, ease: "back.out(1.6)" }, t); };
    pin("#s13-s8", w("report") - 0.1, 1687, 396);
    k.fade($("#s13-k3b"), w("report") + 0.35, 0.1);
    k.counter(w("report") + 0.35, "ANSWERS LOST", 2, 0.2);
    k.fade($("#s13-k3c"), w("and") - 0.15, 0.1);
    pin("#s13-s9", w("became") - 0.1, 1687, 544);
    k.fade($("#s13-k3d"), w("became") + 0.1, 0.1);
    k.draw([$("#s13-both")], w("two") - 0.1, 0.6, 0);
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("nothing"), vol: 0.14 },
      { name: "whoosh", at: ctx.word("Look"), vol: 0.1 },
      { name: "keys", at: ctx.word("For") + 0.05, vol: 0.14 },
      { name: "tick", at: ctx.word("gh"), vol: 0.14 },
      { name: "seal", at: ctx.word("report"), vol: 0.2 },
      { name: "seal", at: ctx.word("became"), vol: 0.22 },
    ];
  },
};
