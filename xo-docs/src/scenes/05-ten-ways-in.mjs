// 05 · Ten ways in. FIG. 2: the guides home's "What do you want to do?" cards, live and signed
// out (docs.xo.builders/docs, 11 Dec 2026; content/docs/index.mdx:47-110). The ten cards are
// numbered on "ten"; the four the line names are ringed on their words: run it locally (the
// Local OSS card), in the cloud (Managed Cloud), pick an agent (Agent guides), fix a problem.

import { mount } from "./_kit.mjs";

const CROP = { x: 372, y: 128, w: 1124, h: 744 };
const M = { x: 469, y: 212, w: 982 };
// The ten cards in the capture (1x): [x0, y0, x1, y1], in reading order.
const COLS = [[383, 927], [941, 1485]];
const ROWS = [[137, 259], [273, 415], [429, 551], [565, 707], [721, 863]];
const CARDS = ROWS.flatMap(([y0, y1]) => COLS.map(([x0, x1]) => [x0, y0, x1, y1]));

export default {
  id: "05",
  css: `
#s05 .stage { position: absolute; inset: 0; }
#s05 .num { position: absolute; width: 34px; height: 34px; margin: -17px 0 0 -17px; border-radius: 17px; border: 1.5px solid var(--link); background: var(--surface); display: grid; place-items: center; font: 500 14px/1 "JetBrains Mono", monospace; letter-spacing: 0; color: var(--link); }
#s05 .callout-label.l { text-align: right; }
`,
  html(ctx) {
    const m = mount(ctx, "docs-ways-in@2x.png", CROP, M, { id: "s05-m" });
    const { X, Y } = m;
    const nums = CARDS.map(([, y0, x1], i) => `<div class="num" id="s05-n${i}" style="left:${X(x1 - 30)}px;top:${Y(y0 + 30)}px">${String(i + 1).padStart(2, "0")}</div>`).join("");
    // ringed cards: index, label, side
    const RING = [[0, "run it locally", "l"], [1, "or in the cloud", "r"], [6, "pick an agent", "l"], [9, "fix a problem", "r"]];
    const rings = RING.map(([i, , side], j) => {
      const [x0, y0, x1, y1] = CARDS[i];
      const a = X(x0) - 4, b = X(x1) + 4, c = Y(y0) - 4, d = Y(y1) + 4, cy = Math.round((c + d) / 2);
      const lead = side === "l" ? `M${a - 6} ${cy}L${a - 34} ${cy}` : `M${b + 6} ${cy}L${b + 34} ${cy}`;
      return `<rect pathLength="100" id="s05-r${j}" x="${a}" y="${c}" width="${b - a}" height="${d - c}" rx="12"/><path pathLength="100" id="s05-k${j}" d="${lead}"/>`;
    }).join("");
    const labels = RING.map(([i, text, side], j) => {
      const [x0, y0, x1, y1] = CARDS[i];
      const cy = Math.round((Y(y0) + Y(y1)) / 2);
      const pos = side === "l" ? `right:${1920 - (X(x0) - 44)}px` : `left:${X(x1) + 44}px`;
      return `<div class="callout-label ${side}" id="s05-l${j}" style="${pos};top:${cy - 18}px">${ctx.esc(text)}</div>`;
    }).join("");
    return `${ctx.fig(2, "TEN WAYS IN · THE GUIDES HOME, LIVE, 11 DEC 2026")}
<div class="stage" id="s05-stage">${m.html}${nums}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">${rings}</svg>
${labels}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s05-m"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s05-stage"), { scale: 1.015, transformOrigin: "50% 50%" }, { scale: 1, duration: T, ease: "none" }, S);
    const nums = Array.from({ length: 10 }, (_, i) => $("#s05-n" + i));
    k.pop(nums, k.word(seg, "ten") - 0.1, { from: 0.4, dur: 0.4, stagger: 0.07 });
    const at = [k.word(seg, "locally"), k.word(seg, "cloud"), k.word(seg, "agent"), k.word(seg, "problem")];
    at.forEach((t, j) => {
      k.draw([$("#s05-r" + j)], t - 0.25, 0.6, 0, "power2.inOut");
      k.draw([$("#s05-k" + j)], t + 0.15, 0.25, 0, "power1.out");
      k.rise($("#s05-l" + j), t + 0.2, { y: 10, dur: 0.45 });
    });
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("ten") - 0.05, vol: 0.16 }];
  },
};
