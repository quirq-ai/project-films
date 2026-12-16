// 15 · The page stands at GitHub, so your computer can be off: the light in your station goes out
// and the board doesn't change. Your friend opens the same page on a phone and writes a line under
// it. From here to 17 the film follows GitHub's guide; it says so once, in small print.

import { worldCss, world, heronArt, wagon, notice, phone, remark, small, EASEL, NOTICE, PHONE } from "./_world.mjs";

export default {
  id: "15",
  css: `${worldCss("#s15", { show: ["ghsign", "gitsign", "branch", "bufferr", "dark"] })}
#s15 .say { font: italic 400 37px/1 Newsreader, serif; }
`,
  html(ctx) {
    const p = `pathLength="100"`;
    const over = `${heronArt({ ...EASEL, id: "s15-art", bold: 1.45 })}<g transform="translate(1045 815)">${wagon("s15-wg")}</g>
${notice("s15-no")}${remark("s15-re")}
<rect class="a pen" ${p} id="s15-ring" x="${NOTICE.x - 12}" y="${NOTICE.y - 14}" width="${NOTICE.w + 24}" height="${NOTICE.h + 26}" rx="12" stroke-width="4.500"/>
<path class="a pen" ${p} id="s15-arc" stroke-width="3" d="M1250 500C1120 500 900 505 722 560M737 542L720 561L744 567"/>`;
    return `${ctx.fig(11, "THE PAGE, WITH YOUR COMPUTER OFF")}
${small("s15-n", "AS GITHUB'S GUIDE DESCRIBES IT, NOT PART OF OUR RUN")}
${world(ctx, "s15", over)}
${phone(ctx, "s15-ph")}
<svg class="ov" viewBox="0 0 1920 1080" data-layout-allow-overlap><ellipse class="a pen" ${p} id="s15-legs" cx="${PHONE.x + 24 + 61}" cy="${PHONE.y + 81 + 119}" rx="30" ry="17" stroke-width="3.6"/>
<g id="s15-say"><path class="s" stroke-width="2.4" d="M738 462H1074Q1088 462 1088 476V590Q1088 604 1074 604H738Q724 604 724 590V572L702 560L724 548V476Q724 462 738 462Z"/><text class="say" id="s15-c1" x="750" y="523">Lovely bird, but</text><text class="say" id="s15-c2" x="750" y="570">the legs are too short.</text></g></svg>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    const off = (e, at, d = 0.25, to = 0) => tl.fromTo(e, { opacity: 1 }, { opacity: to, duration: d, ease: "none", immediateRender: false }, at);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.05);
    k.fade($("#s15-n"), S + 0.3, 0.25); off($("#s15-n"), S + 4.6);
    // the page is at GitHub
    k.draw([$("#s15-ring")], w("page") - 0.1, 0.8, 0);
    off($("#s15-ring"), w("Your") - 0.1, 0.35);
    // your computer goes off
    const at = w("off") - 0.12;
    off($(".K-light"), at, 0.06);
    off($("#s15-art"), at, 0.35, 0.22);
    off($(".K-lamp"), at, 0.35, 0.35); off($(".K-key"), at, 0.35, 0.35); off($(".K-lever"), at, 0.35, 0.35);
    k.draw(Array.from(el.querySelectorAll(".K-dark path")), at, 0.7, 0.3);
    // a phone opens the same page
    k.draw([$("#s15-arc")], w("opens") - 0.1, 0.8, 0);
    const ph = $("#s15-ph"), up = w("opens") + 0.15;
    tl.fromTo(ph, { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, up);
    tl.fromTo(ph, { y: 46 }, { y: 0, duration: 0.6, ease: "power3.out" }, up);
    k.fade($("#s15-ph-ln"), w("writes") - 0.1, 0.3);
    // what your friend writes
    off($("#s15-arc"), w("lovely") - 0.35, 0.25);
    const say = $("#s15-say");
    tl.fromTo(say, { opacity: 0 }, { opacity: 1, duration: 0.16, ease: "none" }, w("lovely") - 0.15);
    tl.fromTo(say, { scale: 0.9, svgOrigin: "704 560" }, { scale: 1, duration: 0.45, ease: "back.out(1.5)" }, w("lovely") - 0.15);
    k.fade($("#s15-c2"), w("legs") - 0.2, 0.15);
    k.draw([$("#s15-legs")], w("legs") - 0.05, 0.6, 0);
    const re = $("#s15-re"), pin = w("too") - 0.05;
    tl.fromTo(re, { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none" }, pin);
    tl.fromTo(re, { y: -26, rotation: -3, svgOrigin: "1687 396" }, { y: 0, rotation: 0, duration: 0.5, ease: "back.out(1.6)" }, pin);
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("page") - 0.1, vol: 0.14 },
      { name: "lock", at: ctx.word("off") - 0.12, vol: 0.2 },
      { name: "page", at: ctx.word("opens") + 0.15, vol: 0.18 },
      { name: "tick", at: ctx.word("lovely") - 0.1, vol: 0.14 },
      { name: "seal", at: ctx.word("too"), vol: 0.16 },
    ];
  },
};
