// 08 · The brief. The build sub-channel's Input as the hub renders it (live-build-readme,
// 10 Dec 2026), cut into slips of the real page, one per thing the narrator names: the
// Input's opening, "Where it goes.", "Libraries.", "Physics.", "Quality." (the checks) and
// "Open one pull request..." (its second line is the fallback the worker used in frame 10).
// Each bold lead-in is underlined as its slip lands. The number: 769 words of Input, from a
// 37-word request (FACTS.md, Numbers).

import { mount } from "./_mount.mjs";

const X0 = 306, W0 = 928, S = 1290 / 928;
// crop y and height (1x capture px) of each slip, and its lead-in [x1, x2, y] to underline
const SLIPS = [
  { y: 620, h: 85, word: "input" },
  { y: 716, h: 48, word: "where", u: [320, 417, 739] },
  { y: 895, h: 48, word: "libraries", u: [320, 386, 918] },
  { y: 1135, h: 59, word: "physics", u: [320, 371, 1157] },
  { y: 1825, h: 48, word: "checks", u: [320, 370, 1847] },
  { y: 1909, h: 48, word: "pull", u: [352, 462, 1931] },
];
const GAP = 26;

export default {
  id: "08",
  css: `
#s08 .ex .mount { outline: none; }
#s08 .ex .mount::before, #s08 .ex .mount::after { display: none; }
#s08 .cap { left: 1478px; top: 262px; bottom: auto; width: 332px; }
#s08 .cap-line { max-width: 332px; }
#s08 .callouts .u { stroke-width: 3; }
`,
  html(ctx) {
    let y = 240;
    const parts = [], lines = [];
    SLIPS.forEach((sl, i) => {
      const m = mount(ctx, "live-build-readme@2x.png", { x: X0, y: sl.y, w: W0, h: sl.h }, { x: 150, y, w: 1290 }, { id: `s08-x${i}` });
      parts.push(m.html);
      if (sl.u) lines.push(`<path class="u" id="s08-u${i}" d="M ${m.X(sl.u[0])} ${m.Y(sl.u[2])} H ${m.X(sl.u[1])}" pathLength="100"/>`);
      y += m.h + GAP;
    });
    return `${ctx.fig(5, "THE BRIEF · build/README.md, WRITTEN BY euler")}
<div class="ex">${parts.join("\n")}</div>
${ctx.cap("s08", { big: "769", unit: "words", title: "The brief", line: "of Input, from a 37-word request" })}
<svg class="callouts" viewBox="0 0 1920 1080">${lines.join("")}</svg>`;
  },
  motion(tl, S0, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    const words = ["input", "where", "libraries", "physics", "checks", "pull"];
    words.forEach((w, i) => {
      const at = i === 0 ? S0 + 0.1 : k.word(seg, w) - 0.2;
      tl.fromTo($("s08-x" + i), { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, at);
      const u = $("s08-u" + i);
      if (u) k.draw([u], at + 0.25, 0.45);
    });
    k.capBlock("s08", k.word(seg, "brief") - 0.3);
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("pull") - 0.1, vol: 0.16 }];
  },
};
