// 02 A PAGE FOR ADA'S PARTY. You ask in the window, in plain words; it works on the folder beside
// it. The request is the lab's, typed as it was typed there. Its reason (she is turning ninety)
// is underlined: it is said here and nowhere else.
import { css, motion, tag } from "./_kit.mjs";
import { folder, partyCss, waits, win } from "./_party.mjs";

const sc = "#s02";
export default {
  id: "02",
  css: `${css(sc)}${partyCss(sc)}`,
  html: (ctx) => `
${folder(ctx, "s02")}
${win("s02", 2).replace(/(id="s02-t0"[^>]*>)[^<]*<\/span>/, (m) => m.replace(/data-text="[^"]*"/, 'data-text="Make a page for Ada\'s party."').replace(/>[^<]*</, ">Make a page for Ada's party.<") + '<span id="s02-t0b" data-text=" She is turning"> She is turning</span>')}
${waits("s02")}
${tag("LOCAL RUN", "A STAND-IN MODEL")}`,
  motion: motion(function (tl, S, T, k, seg, el, H) {
    const w = H.w;
    H.open("#s02-win", S + 0.02);
    H.show("#s02-w0 b", S + 0.4, 0.2);
    H.show("#s02-fs", S + 0.5, 0.6, { to: 0.55 });
    k.drawPlate(el, S, 2.4, { lblSpan: 0.5 });
    ["f0", "f1", "f2", "f3", "f4"].forEach((g, i) => { H.draw(`.K-${g}`, S + 0.75 + i * 0.14, 0.5, 0.2); H.show(`#s02-n${i}`, S + 1.0 + i * 0.14, 0.3); });
    H.show("#s02-tab", S + 0.7, 0.3);
    H.show("#s02-ex", S + 1.3, 0.4);
    // what this scene does not need yet
    H.show([".K-page", ".K-page2", ".K-post", ".K-g0", ".K-g1", ".K-g2", ".K-w0", ".K-w1", ".K-w2"], S + T + 5, 0.1);
    H.draw(".K-place", S + 1.5, 0.9, 0);
    // plain words, then your files
    H.type("#s02-t0", w("ask"), w("words") + 0.4 - w("ask"));
    H.rise("#s02-files", w("your") - 0.05, { y: 8, dur: 0.4 });
    // the page's place, then the reason for the large letters
    H.show(["#s02-html", "#s02-none"], w("page") - 0.1, 0.4);
    H.type("#s02-t0b", w("large") - 0.1, 0.75);
    H.type("#s02-t1", w("letters") + 0.45, w("ninety") + 0.1 - w("letters") - 0.45);
    k.strike(H.all("#s02-u0"), w("turning"), 0.35);
    k.strike(H.all("#s02-u1"), w("ninety"), 0.3);
  }),
  sfx: (ctx) => [
    { name: "pencil", at: ctx.seg.start + 0.5, vol: 0.16 },
    { name: "keys", at: ctx.word("ask"), vol: 0.2 },
    { name: "keys", at: ctx.word("large"), vol: 0.2 },
  ],
};
