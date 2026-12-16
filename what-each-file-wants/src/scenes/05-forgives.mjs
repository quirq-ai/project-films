// 05 · Your eye forgives. The same two cats, where they were. The sizes turn over: the small one
// is at the left, the one that was there all along. A glass on each shows the same 27 x 27 dots,
// the rim under the eye, eight times closer than the photo beside it. The cat's label is written.

import { folderCss, folderHtml, withFolder } from "./_folder.mjs";
import { CAT, CREDIT, catCss, cats } from "./_cats.mjs";
import { N, com } from "./_numbers.mjs";

const D = 27 * CAT.scale * 8; // the glass: 27 dots, eight times closer
const SPOT = [154.5, 139.5], G = [566, 300]; // in the photo's dots; the glass in its pixels
const at = (s) => [CAT[s] + SPOT[0] * CAT.scale, CAT.y + SPOT[1] * CAT.scale, CAT[s] + G[0], CAT.y + G[1]];

export default {
  id: "05",
  css: `${folderCss("#s05")}${catCss("#s05")}
#s05 .sz em { display: inline-block; width: 190px; height: 34px; border: 1.6px dashed color-mix(in oklab, var(--ink) 55%, var(--bg)); border-radius: 5px; font: var(--display-w) 30px/31px var(--display); text-align: center; color: var(--link); font-style: normal; }
#s05 .sz.q { justify-content: center; } #s05 .sz.q span { font: 500 20px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--ink2); }
#s05 .glass { position: absolute; width: 300px; height: 300px; border-radius: 50%; overflow: hidden; border: 5px solid var(--surface); box-shadow: 0 0 0 2.4px var(--ink), 0 24px 44px -18px rgba(28,27,24,.6); background: var(--surface); }
#s05 .glass img { position: absolute; left: 50%; top: 50%; width: ${D.toFixed(1)}px; height: ${D.toFixed(1)}px; margin: ${(-D / 2).toFixed(1)}px 0 0 ${(-D / 2).toFixed(1)}px; image-rendering: pixelated; }
#s05 .callouts .ln { stroke: var(--surface); stroke-width: 2.6; }
#s05 .callouts .ring { stroke-width: 5; }
#s05 .tag { position: absolute; padding: 9px 16px 8px; background: var(--surface); border: 1.8px solid var(--ink); border-radius: 5px; font: 600 17px/1 "JetBrains Mono", monospace; letter-spacing: 2.5px; color: var(--ink); white-space: nowrap; }
#s05 .dots { display: flex; gap: 5px; margin-left: auto; }
#s05 .dots u { width: 15px; height: 15px; border-radius: 50%; border: 1.8px solid var(--link); box-sizing: border-box; position: relative; }
#s05 .dots u::after { content: ""; position: absolute; inset: 1.4px; border-radius: 50%; background: var(--link); }
#s05 .dots u:last-child::after { display: none; }
#s05 .nt { position: absolute; top: 845px; height: 42px; display: flex; flex-direction: column; justify-content: center; gap: 8px; text-align: right; font: 500 14.5px/1 "JetBrains Mono", monospace; letter-spacing: 1.2px; color: var(--ink2); white-space: nowrap; }
`,
  html(ctx) {
    const hid = (s) => `<div class="sz q" id="s05-q-${s}" style="left:${CAT[s]}px"><em>?</em><span>BYTES</span></div>`;
    const p = `pathLength="100"`;
    const look = (s) => {
      const [x, y, gx, gy] = at(s), h = (27 * CAT.scale) / 2, a = Math.atan2(gy - y, gx - x), r = 156;
      return `<rect ${p} class="ln" x="${(x - h).toFixed(1)}" y="${(y - h).toFixed(1)}" width="${(2 * h).toFixed(1)}" height="${(2 * h).toFixed(1)}"/><path ${p} class="ln" d="M${(x + h * 1.25 * Math.cos(a)).toFixed(1)} ${(y + h * 1.25 * Math.sin(a)).toFixed(1)}L${(gx - r * Math.cos(a)).toFixed(1)} ${(gy - r * Math.sin(a)).toFixed(1)}"/>`;
    };
    const glass = (s) => {
      const [, , gx, gy] = at(s);
      return `<div class="glass" id="s05-g-${s}" style="left:${(gx - 150).toFixed(1)}px;top:${(gy - 150).toFixed(1)}px"><img src="${ctx.capture(`glass-${s}.png`)}" alt=""></div>`;
    };
    return `${ctx.fig(2, `ONE PHOTOGRAPH · ${CREDIT}`)}${folderHtml("05", { on: ["cat"] })}
${cats(ctx, "05")}
${hid("left")}${hid("right")}
<div class="sz" id="s05-z-left" style="left:${CAT.left}px"><b>${com(N.cat.jpeg)}</b><i>bytes, as a JPEG</i><span class="dots" id="s05-dots">${"<u></u>".repeat(20)}</span></div>
<div class="sz" id="s05-z-right" style="left:${CAT.right}px"><b>${com(N.cat.bytes)}</b><i>bytes, every dot kept</i></div>
<svg class="callouts" viewBox="0 0 1920 1080"><rect ${p} class="ring" id="s05-ring" x="${CAT.left - 3}" y="${CAT.y - 3}" width="${CAT.w + 6}" height="${CAT.h + 6}"/>${look("left")}${look("right")}</svg>
${glass("left")}${glass("right")}
<div class="tag" id="s05-tag" style="left:${CAT.left + 20}px;top:${CAT.y + CAT.h - 54}px">LOOK EIGHT TIMES CLOSER</div>
<div class="tag" id="s05-tag2" style="left:${CAT.right + 20}px;top:${CAT.y + CAT.h - 54}px">A DOT IS A PIXEL</div>
<div class="nt" id="s05-nt" style="right:${1920 - CAT.right - CAT.w}px"><span>BOTH CATS COME TO YOU THROUGH</span><span>THIS FILM'S OWN COMPRESSION</span></div>`;
  },
  motion: withFolder("05", function (tl, S, T, k, seg, el, F) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    F.dots();
    // the answer: the ring, and both sizes turn over
    const a = w("left") - 0.05;
    k.draw([$("#s05-ring")], a, 0.55, 0);
    $$(".q").forEach((e) => tl.fromTo(e, { opacity: 1, scaleY: 1 }, { opacity: 0, scaleY: 0, duration: 0.18, ease: "power1.in" }, a + 0.1));
    ["left", "right"].forEach((s, i) => tl.fromTo([$(`#s05-z-${s} b`), $(`#s05-z-${s} i`)], { opacity: 0, scaleY: 0 }, { opacity: 1, scaleY: 1, duration: 0.25, ease: "power2.out" }, a + 0.28 + i * 0.12));
    // the glass: the same place on both
    const g = w("Nineteen") - 0.45;
    k.draw($$(".callouts .ln"), g, 0.35, 0.2);
    k.pop([$("#s05-g-left"), $("#s05-g-right")], g + 0.2, { from: 0.4, dur: 0.5, ease: "back.out(1.3)" });
    k.rise([$("#s05-tag"), $("#s05-tag2")], g + 0.35, { y: 8, dur: 0.35, stagger: 0.35 });
    // nineteen of twenty
    const u = $$(".dots u"), n = w("Nineteen");
    tl.fromTo(u, { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.2, ease: "power2.out", stagger: 0.045 }, n);
    tl.fromTo($("#s05-nt"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, n + 0.5);
    F.fill("cat", w("eye") - 0.1);
  }),
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("left") + 0.15, vol: 0.2 },
      { name: "seal", at: ctx.word("Nineteen") - 0.2, vol: 0.16 },
      { name: "pencil", at: ctx.word("eye") - 0.1, vol: 0.16 },
    ];
  },
};
