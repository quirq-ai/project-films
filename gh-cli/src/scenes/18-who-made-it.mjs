// 18 · The film's first picture again, with the new drawing: pull request number seven, and three
// empty lines. They fill on their words. Who made it: GitHub. Who carried the work: Git. Who asked:
// gh. Then the closing row that all these films share.

import { pageCss, page } from "./_page.mjs";
import { closeCss, closeHtml } from "./_close.mjs";

const W = 950;

export default {
  id: "18",
  css: `${pageCss("#s18")}${closeCss("#s18")}
#s18 .ink { stroke-width: 4; }
`,
  html() {
    return `${page("s18", { x: (1920 - W) / 2, y: 142, w: W, leg: 238, answers: { made: "GitHub", carried: "Git", asked: "gh" }, ink: ["made", "carried", "asked"] })}
${closeHtml("s18")}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    const p = $("#s18-page");
    tl.fromTo(p, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none" }, S + 0.05);
    tl.fromTo(p, { y: 62, rotation: -0.9, transformOrigin: "50% 0%" }, { y: 92, rotation: 0, duration: 0.8, ease: "back.out(1.3)" }, S + 0.05);
    const fill = (key, t) => {
      k.draw([$("#s18-u-" + key)], t - 0.05, 0.5, 0);
      tl.fromTo($("#s18-" + key), { opacity: 0 }, { opacity: 1, duration: 0.14, ease: "none" }, t);
      tl.fromTo($("#s18-" + key), { y: 16 }, { y: 0, duration: 0.45, ease: "power3.out" }, t);
    };
    fill("made", w("GitHub") - 0.1);
    fill("carried", w("Git") - 0.1);
    fill("asked", w("asked") - 0.2);
    const end = seg.voStart + seg.vo.duration;
    // The page hangs in the middle while it fills, then makes room for the closing row.
    tl.fromTo(p, { y: 92 }, { y: 0, duration: 0.8, ease: "power3.out", immediateRender: false }, end - 0.15);
    k.rise($("#s18-more"), end + 0.1, { y: 16, dur: 0.7 });
    k.rise($("#s18-url"), end + 0.35, { y: 16, dur: 0.7 });
    k.rise($("#s18-credit"), end + 0.8, { y: 12, dur: 0.8 });
  },
  sfx(ctx) {
    return [
      { name: "page", at: ctx.seg ? ctx.seg.start + 0.1 : ctx.word("So") - 0.6, vol: 0.2 },
      { name: "seal", at: ctx.word("GitHub"), vol: 0.22 },
      { name: "seal", at: ctx.word("Git"), vol: 0.18 },
      { name: "seal", at: ctx.word("asked"), vol: 0.18 },
    ];
  },
};
