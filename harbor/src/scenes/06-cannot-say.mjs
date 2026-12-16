// 06 · What a fingerprint cannot say. Three tags hang from the same seal, blank from the first
// second. Each question is written on its word, and the line under it stays empty.
import { MODEL, quay, stageCss } from "./_stage.mjs";

const TAGS = [["whose image is it?", 340], ["what is it called?", 462], ["who may download it?", 584]];
const X = 1504, W = 306, H = 96;
export default {
  id: "06",
  css: `${stageCss("#s06")}
#s06 .ov { position: absolute; left: 0; top: 0; width: 1600px; height: 1000px; overflow: visible; }
#s06 .ov path, #s06 .ov circle { fill: none; stroke: var(--ink); stroke-width: 2.4; stroke-linejoin: round; stroke-linecap: round; stroke-dasharray: 100 110; }
#s06 .ov .tagp { fill: var(--surface); }
#s06 .ov .thin { stroke: var(--ink2); stroke-width: 1.6; }
#s06 .q { position: absolute; left: ${X + 46}px; font: italic var(--serif-w) 27px/1 var(--serif); color: var(--ink); white-space: nowrap; }`,
  html(ctx) {
    const tag = (y, i) => {
      const m = y + H / 2;
      return `<g id="s06-g${i}"><path pathLength="100" class="thin" d="M${X + 20},${m}C${X - 20},${m} ${X - 30},${500 + (m - 500) * 0.5} 1462,${500 + (i - 1) * 38}"/>
<path pathLength="100" class="tagp" d="M${X + 26},${y}H${X + W}V${y + H}H${X + 26}L${X},${m + 18}V${m - 18}Z"/><circle pathLength="100" class="thin" cx="${X + 21}" cy="${m}" r="6"/>
<path pathLength="100" class="thin" d="M${X + 46},${y + 76}H${X + W - 24}"/></g>`;
    };
    return `${ctx.fig(5, MODEL)}
<div class="ttl">What the name cannot say</div>
${quay(ctx, "s06")}
<svg class="ov" viewBox="0 0 1600 1000">${TAGS.map(([, y], i) => tag(y, i)).join("")}</svg>
<div class="st" id="s06-seal">${ctx.plate("seal")}</div>
${TAGS.map(([q, y], i) => `<div class="q" id="s06-q${i}" style="top:${y + 26}px">${q}</div>`).join("")}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    k.rise($(".ttl"), S + 0.05, { y: 16, dur: 0.5 });
    for (let i = 0; i < 3; i++) {
      tl.fromTo($("#s06-g" + i), { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none" }, S + 0.1 + i * 0.15);
      k.draw($$("#s06-g" + i + " path, #s06-g" + i + " circle"), S + 0.1 + i * 0.15, 0.7, 0.3);
    }
    k.rise($("#s06-q0"), w("whose") - 0.1, { y: 8, dur: 0.4 });
    k.rise($("#s06-q1"), w("what") - 0.1, { y: 8, dur: 0.4 });
    k.rise($("#s06-q2"), w("who") - 0.1, { y: 8, dur: 0.4 });
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("whose") - 0.1, vol: 0.18 }, { name: "tick", at: ctx.word("what") - 0.1, vol: 0.18 }, { name: "tick", at: ctx.word("who") - 0.1, vol: 0.18 }];
  },
};
