// 08 · Still no pull request. The wagon is in, the board is empty, and for a second nothing moves.
// Then Git is asked for a pull request, and doesn't know the word (lab/out.txt, part 6). The empty
// place says what it is waiting for, and whose it is.

import { worldCss, world, heronArt, wagon, card, small, EASEL, NOTICE } from "./_world.mjs";

export default {
  id: "08",
  css: `${worldCss("#s08", { show: ["place", "ghsign", "gitsign", "branch", "bufferr"] })}
#s08 .in { font: italic 400 34px/1 Newsreader, serif; }
#s08 .none { font: italic 400 46px/1 Newsreader, serif; }
#s08 .pg2 { font: 400 70px/1 "Instrument Serif", serif; }
`,
  html(ctx) {
    const cx = NOTICE.x + NOTICE.w / 2, p = `pathLength="100"`;
    const over = `${heronArt({ ...EASEL, id: "s08-art", bold: 1.45 })}<g transform="translate(1045 815)">${wagon("s08-wg")}</g>
<text class="li in" id="s08-arr" x="1042" y="612" text-anchor="middle">it's here</text>
<text class="li none" id="s08-no" x="${cx}" y="${NOTICE.y + 152}" text-anchor="middle">no offer yet</text>
<text class="li pg2" id="s08-p1" data-layout-allow-overlap x="${cx}" y="${NOTICE.y + 132}" text-anchor="middle">a page</text><text class="li pg2" id="s08-p2" x="${cx}" y="${NOTICE.y + 202}" text-anchor="middle">at GitHub</text>
<rect class="a pen" ${p} id="s08-sign" x="1338" y="291" width="264" height="70" rx="9" stroke-width="4"/>`;
    return `${ctx.fig(6, "THE BOARD IS EMPTY")}
${small("s08-n", "GIT REQUEST-PULL ONLY PRINTS A TEXT. SENDING IT IS UP TO YOU.")}
${world(ctx, "s08", over)}
${card(ctx, "s08-k", [["c", "git pr"], ["", "git: 'pr' is not a git command. See 'git --help'."], ["q", "..."]])}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    const off = (e, at, d = 0.25) => tl.fromTo(e, { opacity: 1 }, { opacity: 0, duration: d, ease: "none", immediateRender: false }, at);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.05);
    k.rise($("#s08-arr"), w("has") - 0.1, { y: 10, dur: 0.45 });
    k.rise($("#s08-no"), w("still") - 0.1, { y: 10, dur: 0.45 });
    // git pr
    k.rise($("#s08-k"), w("And") - 0.1, { y: 14, dur: 0.4 });
    k.typeOn($("#s08-k-c0"), w("Git") - 0.15, 0.45);
    tl.fromTo([$("#s08-k-l1"), $("#s08-k-l2")], { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none", stagger: 0.1 }, w("make") - 0.1);
    // a page at GitHub
    off($("#s08-no"), w("page") - 0.35, 0.2);
    k.rise($("#s08-p1"), w("page") - 0.1, { y: 14, dur: 0.45 });
    k.rise($("#s08-p2"), w("GitHub", 1) - 0.15, { y: 14, dur: 0.45 });
    k.draw([$("#s08-sign")], w("only") - 0.05, 0.7, 0);
    k.fade($("#s08-n"), w("one") + 0.15, 0.25);
    off($("#s08-n"), w("one") + 4.6);
  },
  sfx(ctx) {
    return [{ name: "keys", at: ctx.word("Git") - 0.1, vol: 0.16 }, { name: "tick", at: ctx.word("page"), vol: 0.14 }, { name: "seal", at: ctx.word("only") + 0.2, vol: 0.18 }];
  },
};
