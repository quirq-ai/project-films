// 07 · Git carries the heron. Question 9 large, with the answer that matters. The drawing is hung
// on the wire for a moment and weighs it down: no job for a telegraph. Then gh's key sets Git's
// signal to go, GitHub gets a branch line of its own, and the wagon rolls across with its 65,784
// bytes. The line at the top is what the run really printed (lab/out.txt, part 3).

import { worldCss, world, heronArt, wagon, card, small, EASEL } from "./_world.mjs";

export default {
  id: "07",
  css: `${worldCss("#s07", { show: ["place", "ghsign", "gitsign", "branch", "bufferr"], hide: ["wire1", "arm", "lever"] })}
#s07 .card { font-size: 20px; line-height: 31px; padding: 14px 26px 16px; }
#s07 .card div { height: 31px; }
#s07 .card u { text-decoration: none; background: linear-gradient(var(--link), var(--link)) 0 100% / 100% 3px no-repeat; color: var(--link); }
#s07 .by { font: 600 17px/1 "JetBrains Mono", monospace; letter-spacing: 1.5px; }
`,
  html(ctx) {
    const over = `<path id="s07-w1" d="M704 368Q808 408 912 368" stroke-width="2.4"/>
<g id="s07-hang"><path class="d" d="M786 388V400M830 388V400"/>${heronArt({ x: 764, y: 400, w: 88, id: "s07-ha", bold: 1.8 })}</g>
${heronArt({ ...EASEL, id: "s07-art", bold: 1.45 })}
<g id="s07-lever"><path d="M337 689L403 692" stroke-width="3"/><path class="s" stroke-width="2.2" d="M326 679h22q3 4 -2 8h-18q-5 -4 -2 -8Z"/></g>
<g id="s07-arm"><path class="s" stroke-width="2.2" d="M448 597H508L502 604L508 611H448Z"/><path class="a" stroke-width="4" d="M490 597V611"/></g>
<path class="a pen" pathLength="100" id="s07-go" stroke-width="3.4" d="M410 676C430 660 440 640 450 618M434 627L451 616L455 636"/>
<g id="s07-mv" transform="translate(545 815)">${wagon("s07-wg")}<text class="li by" id="s07-by" x="0" y="-196" text-anchor="middle" style="paint-order:stroke;stroke:var(--bg);stroke-width:12px;stroke-linejoin:round">65,784 BYTES</text></g>`;
    return `${ctx.fig(5, "THE BRANCH GOES BY RAIL")}
${small("s07-n", "IN A SCRIPT, WITH NOBODY TO ASK, GH STOPS HERE AND SAYS: PUSH FIRST.")}
${world(ctx, "s07", over)}
<div class="card" id="s07-k1"><div><span class="ps">$ </span>git show-ref --verify -- HEAD refs/remotes/origin/heron</div><div class="q" id="s07-k1a">...</div><div id="s07-k1b">fatal: 'refs/remotes/origin/heron' - <u id="s07-k1u">not a valid ref</u></div></div>
${card(ctx, "s07-k2", [["", "? Where should we push the 'heron' branch? heron-club/birds"], ["q", "..."], ["l", " * [new branch]      HEAD -> heron"]])}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const off = (e, at, d = 0.25) => tl.fromTo(e, { opacity: 1 }, { opacity: 0, duration: d, ease: "none", immediateRender: false }, at);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.05);
    // question 9 and its answer
    k.rise($("#s07-k1"), S + 0.02, { y: 14, dur: 0.45 });
    tl.fromTo([$("#s07-k1a"), $("#s07-k1b")], { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none", stagger: 0.1 }, w("most") - 0.1);
    tl.fromTo($("#s07-k1u"), { backgroundSize: "0% 3px" }, { backgroundSize: "100% 3px", duration: 0.5, ease: "power2.inOut" }, w("never") - 0.1);
    // too heavy for a wire
    const hang = $("#s07-hang"), wire = $("#s07-w1"), gh = $(".K-ghsign"), o = { p: 0 };
    const sag = () => { const s = 20 + 74 * o.p; wire.setAttribute("d", `M704 368Q808 ${(368 + 2 * s).toFixed(1)} 912 368`); hang.setAttribute("transform", `translate(0 ${(s - 20).toFixed(1)})`); };
    const a = w("Carrying") - 0.1, b = w("telegraph") + 0.7;
    off(gh, a - 0.15, 0.2);
    tl.fromTo(hang, { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, a);
    tl.fromTo(o, { p: 0 }, { p: 1, duration: 1.5, ease: "bounce.out", onUpdate: sag }, a + 0.1);
    off(hang, b, 0.2);
    tl.fromTo(o, { p: 1 }, { p: 0, duration: 0.8, ease: "elastic.out(1, 0.4)", immediateRender: false, onUpdate: sag }, b + 0.1);
    tl.fromTo(gh, { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none", immediateRender: false }, b + 0.35);
    // gh sets the signal; Git goes
    off($("#s07-k1"), w("So") - 0.3);
    k.rise($("#s07-k2"), w("So") - 0.05, { y: 14, dur: 0.4 });
    const s = w("starts");
    tl.fromTo($("#s07-lever"), { rotation: 0, svgOrigin: "376 691" }, { rotation: -5, duration: 0.14, ease: "power2.in", yoyo: true, repeat: 1 }, s - 0.15);
    k.draw([$("#s07-go")], s - 0.05, 0.45, 0);
    tl.fromTo($("#s07-arm"), { rotation: 0, svgOrigin: "456 604" }, { rotation: -42, duration: 0.6, ease: "back.out(2)" }, s + 0.3);
    off($("#s07-go"), w("Git", 1), 0.3);
    // GitHub's branch line, and the trip
    const br = [...$$(".K-branch path, .K-branch line"), ...$$(".K-bufferr path, .K-bufferr rect")];
    const go = w("Git", 1) - 0.05;
    k.draw(br, go - 0.2, 0.5, 0.35);
    tl.fromTo([$("#s07-k2-l1"), $("#s07-k2-l2")], { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none", stagger: 0.08 }, go + 0.15);
    k.rise($("#s07-by"), go - 0.1, { y: 8, dur: 0.35 });
    const sm = (p, q, x) => { const t = Math.max(0, Math.min(1, (x - p) / (q - p))); return t * t * (3 - 2 * t); };
    const y = (x) => 815 + 34 * (sm(644, 748, x) - sm(776, 880, x));
    const mv = $("#s07-mv"), wh = [$("#s07-wg-w0"), $("#s07-wg-w1")], r = { x: 545 };
    tl.fromTo(r, { x: 545 }, { x: 1045, duration: 2.15, ease: "power2.inOut", onUpdate: () => {
      const x = r.x, tilt = (Math.atan2(y(x + 38) - y(x - 38), 76) * 180) / Math.PI;
      mv.setAttribute("transform", `translate(${x.toFixed(2)} ${((y(x + 38) + y(x - 38)) / 2).toFixed(2)}) rotate(${tilt.toFixed(2)})`);
      wh.forEach((q, i) => q.setAttribute("transform", `translate(${i ? 38 : -38} -14) rotate(${(((x - 545) / 14) * 180) / Math.PI % 360})`));
    } }, go + 0.15);
    // the exception, four seconds
    k.fade($("#s07-n"), w("So") - 0.1, 0.25);
    off($("#s07-n"), w("So") + 4.3);
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("starts") - 0.1, vol: 0.2 },
      { name: "lock", at: ctx.word("starts") + 0.45, vol: 0.16 },
      { name: "whoosh", at: ctx.word("takes") - 0.1, vol: 0.14 },
    ];
  },
};
