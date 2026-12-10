// 06 · Sources. The live topic page again (10 Dec 2026), its findings column, scrolling
// slowly down the first section. Every "Source:" is underlined on "source" and every
// "Verified:" date ringed on "checked"; the caption numeral and the HUD count the
// topic's findings up to 26 as the narrator says it (26 Source lines and 26 Verified
// dates on the page, FACTS.md).

import { mount } from "./_mount.mjs";

const CROP = { x: 200, y: 1770, w: 700, h: 440 };
const M = { x: 790, y: 200, w: 980 };
const PAN = 500; // capture pixels scrolled over the scene
// "Source:" and "Verified: YYYY-MM-DD." boxes measured on the live page (1x, FACTS.md).
const SRC = [[377, 2020, 444, 2046], [297, 2189, 365, 2215], [686, 2294, 753, 2320], [587, 2399, 654, 2425], [591, 2633, 659, 2659], [503, 2770, 570, 2796]];
const VER = [[248, 2052, 428, 2078], [670, 2189, 849, 2215], [432, 2326, 612, 2352], [248, 2431, 428, 2457], [248, 2665, 428, 2691]];

export default {
  id: "06",
  css: `
#s06 .cap { width: 600px; bottom: 236px; }
#s06 .cap-title { font-size: 54px; }
#s06 .callouts path, #s06 .callouts rect { stroke-width: 2.6; }
`,
  html(ctx) {
    const s = M.w / CROP.w;
    const lx = (x) => +((x - CROP.x) * s).toFixed(1), ly = (y) => +((y - CROP.y) * s).toFixed(1);
    const w = M.w, h = Math.round((CROP.h + PAN + 120) * s);
    const svg = `<svg class="callouts" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="height:${h}px">
${SRC.map((b, i) => `  <path pathLength="100" class="s06-u" id="s06-u${i}" d="M${lx(b[0])} ${ly(b[3]) + 4}L${lx(b[2])} ${ly(b[3]) + 4}"/>`).join("\n")}
${VER.map((b, i) => `  <rect pathLength="100" class="s06-v" id="s06-v${i}" x="${lx(b[0]) - 7}" y="${ly(b[1]) - 5}" width="${+((b[2] - b[0]) * s).toFixed(1) + 14}" height="${+((b[3] - b[1]) * s).toFixed(1) + 10}" rx="10"/>`).join("\n")}
</svg>`;
    const m = mount(ctx, "live-topic-tall@2x.png", CROP, M, { id: "s06-m", extra: svg });
    return `${ctx.fig(3, "EVERY FINDING · LIVE, 10 DEC 2026")}
${m.html}
<i id="s06-pan" data-y="${Math.round(PAN * s)}" hidden></i>
${ctx.cap("s06c", { big: "0", unit: "FINDINGS", title: "Each one sourced and dated", line: "on the topic's own page, from its README" })}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const $$ = (s) => Array.from(el.querySelectorAll(s));
    tl.fromTo($("#s06-m"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    // a slow scroll down the findings
    tl.fromTo($("#s06-m-cam"), { y: 0 }, { y: -Number($("#s06-pan").dataset.y), duration: T - 0.3, ease: "power1.inOut" }, S + 0.3);
    k.capBlock("s06c", S + 0.2);
    // the count: the HUD switches to FINDINGS at zero, then both count up to 26 on the line
    const from = k.word(seg, "Every");
    const to = k.word(seg, "twenty-six") + 0.25;
    k.counter(S + 0.01, "FINDINGS", 0, 0.01);
    k.counter(from, "FINDINGS", 26, to - from);
    k.countUp($("#s06c-big"), from, to - from, 0, 26);
    k.draw($$(".s06-u"), k.word(seg, "source") - 0.15, 0.45, 0.9, "power2.out");
    k.draw($$(".s06-v"), k.word(seg, "checked") - 0.3, 0.6, 0.9, "power2.inOut");
  },
  sfx(ctx) {
    const a = ctx.word("Every"), b = ctx.word("twenty-six");
    const ticks = [0, 0.25, 0.5, 0.75, 1].map((f) => ({ name: "tick", at: +(a + (b - a) * f).toFixed(3), vol: 0.14 }));
    return [...ticks, { name: "pencil", at: ctx.word("source") - 0.15, vol: 0.16 }, { name: "pencil", at: ctx.word("checked") - 0.3, vol: 0.16 }];
  },
};
