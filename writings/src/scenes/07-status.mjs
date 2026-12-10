// 07 · Status. Four live crops (10 Dec 2026), each round the mark that says how a claim is
// known: Proposition 1 in "What is a unit of work?", DERIVED; the figure "Skill separates
// from the clock", ILLUSTRATIVE; two paragraphs of the Codex teardown, DOCUMENTED and, under
// it, OS DESIGN (the author's reconstruction); and "The audit correction", OPEN and
// UNSETTLED. On its word each mark is magnified in place (a loupe of the same capture) and
// ringed. Every crop stops short of text with a dash in it.

import { mount, loupe, LOUPE_CSS } from "./_mount.mjs";

const CARDS = [
  { file: "wiq-prop1@2x.png", CROP: { x: 540, y: 82, w: 705, h: 180 }, M: { x: 130, y: 204, w: 760 } },
  { file: "wiq-skill@2x.png", CROP: { x: 540, y: 76, w: 705, h: 304 }, M: { x: 960, y: 204, w: 800 } },
  { file: "cx-badges-a@2x.png", CROP: { x: 410, y: 352, w: 715, h: 248 }, M: { x: 130, y: 446, w: 780 } },
  { file: "wiq-open@2x.png", CROP: { x: 540, y: 125, w: 705, h: 287 }, M: { x: 1000, y: 584, w: 700 } },
];

export default {
  id: "07",
  css: `
#s07 .callouts rect { stroke-width: 2.6; }
${LOUPE_CSS("s07")}
`,
  html(ctx) {
    const m = CARDS.map((c, i) => mount(ctx, c.file, c.CROP, c.M, { id: `s07-m${i + 1}` }));
    // each mark (1x capture pixels) magnified about 2.4x, kept over the mark it magnifies
    const L = [
      loupe(ctx, CARDS[0].file, { x: 881, y: 83, w: 71, h: 42 }, { x: m[0].X(916) - 85, y: m[0].Y(83), w: 170 }, { id: "s07-l1" }),
      loupe(ctx, CARDS[1].file, { x: 1136, y: 92, w: 93, h: 33 }, { x: m[1].X(1229) - 223, y: m[1].Y(92), w: 223 }, { id: "s07-l2" }),
      loupe(ctx, CARDS[2].file, { x: 414, y: 355, w: 89, h: 30 }, { x: m[2].X(414), y: m[2].Y(355), w: 214 }, { id: "s07-l3" }),
      loupe(ctx, CARDS[3].file, { x: 550, y: 121, w: 260, h: 48 }, { x: m[3].X(550), y: m[3].Y(125), w: 520 }, { id: "s07-l4" }),
      loupe(ctx, CARDS[2].file, { x: 414, y: 486, w: 82, h: 30 }, { x: m[2].X(414), y: m[2].Y(486), w: 197 }, { id: "s07-l5" }),
    ];
    const ring = (id, b) => `<rect pathLength="100" id="${id}" x="${b.x0 - 7}" y="${b.y0 - 7}" width="${b.x1 - b.x0 + 14}" height="${b.y1 - b.y0 + 14}" rx="12"/>`;
    return `${ctx.fig(4, "HOW A CLAIM IS KNOWN · LIVE, 10 DEC 2026")}
${m.map((x) => x.html).join("\n")}
${L.map((x) => x.html).join("\n")}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  ${L.map((b, i) => ring(`s07-c${i + 1}`, b)).join("\n  ")}
</svg>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    for (let i = 1; i <= 4; i++) {
      tl.fromTo($(`#s07-m${i}`), { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S + 0.05 + (i - 1) * 0.22);
      tl.fromTo($(`#s07-m${i}-cam`), { scale: 1.035, transformOrigin: "20% 20%" }, { scale: 1, duration: Math.max(0.5, T - 0.4), ease: "none" }, S);
    }
    // where each loupe grows from: the edge it shares with its mark
    const origin = ["50% 0%", "100% 0%", "0% 0%", "0% 0%", "0% 0%"];
    const at = ["derived", "illustrative", "documented", "open"].map((w) => k.word(seg, w));
    at.push(at[2] + 0.5);
    at.forEach((t, i) => {
      tl.fromTo($(`#s07-l${i + 1}`), { opacity: 0, scale: 0.45, transformOrigin: origin[i] }, { opacity: 1, scale: 1, duration: 0.45, ease: "back.out(1.5)" }, t - 0.3);
      k.draw([$(`#s07-c${i + 1}`)], t + 0.05, 0.5, 0, "power2.inOut");
    });
  },
  sfx(ctx) {
    return ["derived", "illustrative", "documented", "open"].map((w) => ({ name: "tick", at: ctx.word(w) - 0.25, vol: 0.16 }));
  },
};
