// 11 · Number seven, and no copy. The message runs along the wire; GitHub looks at the login and
// puts up the notice; the address runs back. Your screen prints it, and the prompt is there again:
// gh is gone. Then a question, as a dashed page beside your station. A reading glass goes over
// everything gh could write to, and the dashed page goes out (lab/out.txt, part 6).

import { worldCss, world, heronArt, wagon, notice, msg, glass, small, card, EASEL } from "./_world.mjs";

export default {
  id: "11",
  css: `${worldCss("#s11", { show: ["place", "ghsign", "gitsign", "branch", "bufferr", "night"] })}
#s11 .card { top: 214px; font-size: 19.5px; line-height: 29px; padding: 13px 26px 15px; width: 548px; box-sizing: border-box; }
#s11 .card div { height: 29px; }
#s11 .card .cur { display: inline-block; width: 11px; height: 20px; background: var(--ink); vertical-align: -3px; }
#s11 .found { position: absolute; left: 120px; top: 214px; width: 548px; height: 148px; box-sizing: border-box; border: 2px solid var(--ink); border-radius: 12px; background: var(--surface); color: var(--ink); }
#s11 .found b { position: absolute; top: 15px; font: var(--display-w) 84px/1 var(--display); }
#s11 .found span { position: absolute; top: 34px; font: 500 16px/24px "JetBrains Mono", monospace; letter-spacing: 1.6px; white-space: nowrap; color: var(--ink2); }
#s11 .found p { position: absolute; left: 26px; bottom: 15px; font: 400 15px/1 "JetBrains Mono", monospace; letter-spacing: 0.35px; white-space: nowrap; color: var(--ink2); }
#s11 .found .z { color: var(--link); }
#s11 .copy { font: italic 400 33px/1 Newsreader, serif; }
#s11 .dash { stroke-dasharray: 11 9; }
`,
  html(ctx) {
    const mono = `font-family="JetBrains Mono, monospace"`;
    const over = `${heronArt({ ...EASEL, id: "s11-art", bold: 1.45 })}<g transform="translate(1045 815)">${wagon("s11-wg")}</g>
${notice("s11-no")}${msg("s11-m1")}${msg("s11-m2")}
<g id="s11-log"><rect class="s" x="932" y="446" width="190" height="90" rx="4" stroke-width="2.2"/><text class="mu" x="948" y="474" ${mono} font-size="15" letter-spacing="2.5">LOGIN</text><text x="948" y="511" ${mono} font-size="20" font-weight="600">made-up-word</text><path class="a pen" pathLength="100" id="s11-tick" stroke-width="4" d="M1082 470l9 10l17 -21"/></g>
<g id="s11-copy"><rect class="a dash" x="522" y="462" width="166" height="222" rx="3" stroke-width="2.4"/><text class="li copy" x="605" y="562" text-anchor="middle">a copy</text><text class="li copy" x="605" y="600" text-anchor="middle">here?</text></g>
${glass("s11-g")}`;
    return `${ctx.fig(8, "THE ANSWER, AND WHAT gh KEEPS OF IT")}
${world(ctx, "s11", over)}
<div class="card" id="s11-k"><div><span class="ps">$ </span>gh pr create</div><div class="q">...</div><div class="l" id="s11-k2">https://github.com/heron-club/birds/pull/7</div><div id="s11-k3"><span class="ps">$ </span><span class="cur" id="s11-cur"></span></div></div>
<div class="found" id="s11-f"><b style="left:26px" id="s11-n39">39</b><span style="left:110px">FILES SEARCHED<br>FOR pull/7</span><b class="z" style="left:372px" id="s11-q">?</b><b class="z" style="left:372px" id="s11-z">0</b><span style="left:424px;top:46px">FOUND</span><p>THE SAME SEARCH FINDS THE PROJECT'S ADDRESS 4 TIMES.</p></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    const off = (e, at, d = 0.25) => tl.fromTo(e, { opacity: 1 }, { opacity: 0, duration: d, ease: "none", immediateRender: false }, at);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.05);
    // the message goes out
    const lever = $(".K-lever");
    [0.02, 0.2, 0.46, 0.64].forEach((t) => tl.fromTo(lever, { rotation: 0, svgOrigin: "376 691" }, { rotation: -5, duration: 0.07, ease: "power1.in", yoyo: true, repeat: 1, immediateRender: false }, S + t));
    tl.fromTo($("#s11-m1"), { strokeDashoffset: 170 }, { strokeDashoffset: -1012, duration: 1.1, ease: "power1.inOut" }, S + 0.05);
    // the login, and the notice
    k.rise($("#s11-log"), w("checks") - 0.12, { y: 12, dur: 0.4 });
    k.draw([$("#s11-tick")], w("login") + 0.05, 0.3, 0);
    off($("#s11-log"), w("sends") - 0.05, 0.3);
    const no = $("#s11-no"), up = w("opens") - 0.1;
    tl.fromTo(no, { opacity: 0 }, { opacity: 1, duration: 0.18, ease: "none" }, up);
    tl.fromTo(no, { y: -34, rotation: -2.2, svgOrigin: "1437 398" }, { y: 0, rotation: 0, duration: 0.65, ease: "back.out(1.6)" }, up);
    off($(".K-place"), up + 0.12, 0.2);
    k.pop($("#s11-no-n"), w("seven") - 0.12, { from: 0.4, dur: 0.5 });
    tl.fromTo($("#s11-no-st"), { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none" }, w("seven") + 0.2);
    // its address comes back, gh prints it, and the prompt is there again
    tl.fromTo($("#s11-m2"), { strokeDashoffset: -1012 }, { strokeDashoffset: 170, duration: 1.5, ease: "power1.inOut" }, w("sends") - 0.1);
    k.fade($("#s11-k2"), w("prints") - 0.1, 0.1);
    k.fade($("#s11-k3"), w("stops") - 0.1, 0.1);
    [0.45, 1.0].forEach((t) => { off($("#s11-cur"), w("stops") + t, 0.04); tl.fromTo($("#s11-cur"), { opacity: 0 }, { opacity: 1, duration: 0.04, ease: "none", immediateRender: false }, w("stops") + t + 0.25); });
    // a copy?
    k.rise($("#s11-copy"), w("copy") - 0.15, { y: 12, dur: 0.45 });
    // the search
    const at = w("We") - 0.15;
    off($("#s11-k"), at, 0.15);
    k.rise($("#s11-f"), at + 0.12, { y: 12, dur: 0.4 });
    k.countUp($("#s11-n39"), at + 0.3, w("folder") + 0.2 - at - 0.3, 0, 39);
    const g = $("#s11-g"), o = { x: 218, y: 676 };
    const put = () => g.setAttribute("transform", `translate(${o.x.toFixed(1)} ${o.y.toFixed(1)})`);
    tl.fromTo(g, { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none" }, at + 0.1);
    const stops = [[218, 676, at], [352, 668, w("every")], [268, 566, w("could")], [605, 574, w("to,")]];
    for (let i = 1; i < stops.length; i++) {
      const [x0, y0] = stops[i - 1], [x1, y1, t] = stops[i];
      tl.fromTo(o, { x: x0, y: y0 }, { x: x1, y: y1, duration: i === 3 ? 0.6 : 0.5, ease: "power2.inOut", immediateRender: i === 1, onUpdate: put }, t - 0.2);
    }
    off($("#s11-q"), w("found") - 0.12, 0.1);
    k.pop($("#s11-z"), w("found") - 0.08, { from: 0.5, dur: 0.45 });
    off($("#s11-copy"), w("none") - 0.05, 0.35);
  },
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.word("GitHub") - 0.3, vol: 0.16 },
      { name: "seal", at: ctx.word("opens") + 0.05, vol: 0.22 },
      { name: "tick", at: ctx.word("seven"), vol: 0.14 },
      { name: "keys", at: ctx.word("sends"), vol: 0.14 },
      { name: "tick", at: ctx.word("prints"), vol: 0.14 },
      { name: "page", at: ctx.word("We"), vol: 0.16 },
      { name: "tick", at: ctx.word("found"), vol: 0.16 },
    ];
  },
};
