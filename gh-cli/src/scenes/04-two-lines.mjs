// 04 · A railway and a telegraph. Two things have to reach GitHub: the work (the wagon) and the
// offer (a slip at the start of the wire). On its word the main line lights and Git gets its
// name; then the wire lights, gh gets its name, and dots and dashes run along it. From here to
// the end, Git is written over the rails and gh over the wire.

import { worldCss, world, heronArt, wagon, msg, small, wirePath, EASEL } from "./_world.mjs";

export default {
  id: "04",
  css: `${worldCss("#s04", { show: ["place", "ghsign", "gitsign"] })}
#s04 .two { font: italic 400 34px/1 Newsreader, serif; }
#s04 .gl { font: italic 400 30px/1 Newsreader, serif; paint-order: stroke; stroke: var(--bg); stroke-width: 7px; }
#s04 .rail { stroke: var(--link); stroke-width: 4; }
`,
  html(ctx) {
    const p = `pathLength="100"`;
    const over = `<path class="rail pen" ${p} id="s04-r1" d="M64 843H1856"/><path class="rail pen" ${p} id="s04-r2" d="M64 855H1856"/>
${heronArt({ ...EASEL, id: "s04-art", bold: 1.45 })}<g transform="translate(545 815)">${wagon("s04-wg")}</g>
<rect class="a pen" ${p} id="s04-ring" x="484" y="623" width="122" height="157" rx="4" stroke-width="3.6"/><text class="li two" id="s04-t1" x="548" y="582" text-anchor="middle">the work</text>
<path class="rail pen" ${p} id="s04-w" d="${wirePath()}"/>${msg("s04-m1")}${msg("s04-m2")}
<g id="s04-slip"><rect class="s" x="122" y="318" width="156" height="72" rx="3" stroke-width="2.4"/><text x="200" y="347" text-anchor="middle" font-family="Newsreader, serif" font-style="italic" font-size="22">Please</text><text x="200" y="373" text-anchor="middle" font-family="Newsreader, serif" font-style="italic" font-size="22">take it in.</text></g><text class="li two" id="s04-t2" x="294" y="366">the offer</text>
<text class="li gl" id="s04-g1" text-anchor="middle"><tspan x="808" y="702">carries</tspan><tspan x="808" y="734">the work</tspan></text><text class="li gl" id="s04-g2" text-anchor="middle"><tspan x="808" y="484">a program</tspan><tspan x="808" y="516">from GitHub</tspan></text><text class="li gl" id="s04-g3" text-anchor="middle"><tspan x="808" y="566">it carries</tspan><tspan x="808" y="598">messages</tspan></text>`;
    return `${ctx.fig(3, "TWO THINGS TO SEND, AND TWO WAYS TO SEND THEM")}
${small("s04-n", "GH CAN ADD A PICTURE TO THE OFFER'S TEXT. THE WORK ITSELF GOES BY GIT.")}
${world(ctx, "s04", over)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.05);
    // the two things
    k.draw([$("#s04-ring")], w("work") - 0.35, 0.6, 0);
    k.rise($("#s04-t1"), w("work") - 0.15, { y: 10, dur: 0.45 });
    k.rise($("#s04-slip"), w("two") - 0.1, { y: 16, dur: 0.5 });
    k.rise($("#s04-t2"), w("offer") - 0.15, { y: 10, dur: 0.45 });
    // Git is the railway
    const a = w("Git") - 0.1;
    k.draw([$("#s04-r1"), $("#s04-r2")], a, 1.3, 0.1, "power2.inOut");
    k.rise($(".K-gitsign"), a + 0.02, { y: 18, dur: 0.5 });
    tl.fromTo($("#s04-ring"), { opacity: 1 }, { opacity: 0, duration: 0.4, ease: "none", immediateRender: false }, a);
    k.rise($("#s04-g1"), w("carries") - 0.1, { y: 10, dur: 0.45 });
    // the telegraph is gh
    const b = w("telegraph") - 0.1;
    tl.fromTo([$("#s04-r1"), $("#s04-r2")], { opacity: 1 }, { opacity: 0, duration: 0.5, ease: "none", immediateRender: false }, b);
    k.draw([$("#s04-w")], b, 1.2, 0, "power2.inOut");
    tl.fromTo($(".K-ghsign"), { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none" }, w("gh") - 0.15);
    tl.fromTo($(".K-ghsign"), { rotation: -14, svgOrigin: "808 384" }, { rotation: 0, duration: 1.1, ease: "elastic.out(1, 0.45)" }, w("gh") - 0.15);
    k.rise($("#s04-g2"), w("program") - 0.1, { y: 10, dur: 0.4 });
    const c = w("carries", 1) - 0.1;
    k.rise($("#s04-g3"), c + 0.02, { y: 10, dur: 0.4 });
    tl.fromTo($("#s04-w"), { opacity: 1 }, { opacity: 0, duration: 0.4, ease: "none", immediateRender: false }, c - 0.2);
    const run = (id, at, d) => tl.fromTo($(id), { strokeDashoffset: 170 }, { strokeDashoffset: -1012, duration: d, ease: "power1.inOut" }, at);
    run("#s04-m1", c, 1.2); run("#s04-m2", c + 0.55, 1.2);
    // the exception, four seconds
    k.fade($("#s04-n"), w("gh") + 0.2, 0.3);
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("Git") - 0.1, vol: 0.16 },
      { name: "pencil", at: ctx.word("telegraph") - 0.1, vol: 0.14 },
      { name: "keys", at: ctx.word("carries", 1), vol: 0.16 },
    ];
  },
};
