// 05 · A second person must agree. The list from the top shelf comes out large: blank lines, for the
// people on it are nobody's business here. One line is the author's. Beside the list, not in it,
// stands the other thing the rules ask for: the yes of a second person, still dark.

import { act } from "./_act.mjs";
import { AT, fixSheet, form, ROOMS, TR, trunk, trunkCss, WAIT } from "./_trunk.mjs";

const L = { x: 1090, y: 210, w: 372, h: 448 }, ROW = 41, Y0 = 108, MINE = 5;
const wide = [236, 268, 214, 250, 276, 244, 226, 262];
const small = { x: AT.x + TR.rx + 62, y: AT.y + ROOMS.list.y + 5, w: 258, h: 76 };
export default {
  id: "05",
  css: `${trunkCss("#s05")}
#s05 .big { position: absolute; left: ${L.x}px; top: ${L.y}px; overflow: visible; fill: none; stroke: var(--ink); stroke-width: 2.4; stroke-linejoin: round; stroke-linecap: round; transform-origin: 0 0; filter: drop-shadow(0 18px 18px rgba(28,27,24,.2)); }
#s05 .big .ln { stroke-width: 2; stroke: var(--ink2); }
#s05 .big .me { stroke: var(--link); stroke-width: 7; }
#s05 .ray { stroke: color-mix(in oklab, var(--ink) 40%, var(--bg)); stroke-width: 1.5; }
#s05 .hd { position: absolute; left: ${L.x + 36}px; top: ${L.y + 38}px; font: 700 40px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--ink); }
#s05 #s05-me { left: ${L.x + L.w + 76}px; top: ${L.y + Y0 + MINE * ROW - 62}px; color: var(--link); font-size: 56px; line-height: .98; white-space: normal; width: 260px; }
#s05 #s05-here { left: ${L.x + L.w + 76}px; top: ${L.y + 30}px; font-size: 36px; line-height: 1.12; }
#s05 #s05-nb { left: ${L.x + L.w + 76}px; top: ${L.y + 372}px; font-size: 17px; }
`,
  html(ctx) {
    const my = L.y + Y0 + MINE * ROW;
    return `${ctx.fig(4, "WHO MAY APPROVE")}
<svg class="wire"><path pathLength="100" class="ray" d="M${small.x + small.w} ${small.y}L${L.x} ${L.y}"/><path pathLength="100" class="ray" d="M${small.x + small.w} ${small.y + small.h}L${L.x} ${L.y + L.h}"/></svg>
${trunk(ctx, "s05", { tag: "MAIN", n: 30, rings: ["list"] })}
<svg class="big" id="s05-big" viewBox="0 0 ${L.w} ${L.h}" width="${L.w}" height="${L.h}"><path class="pf" d="M0 0H${L.w - 46}L${L.w} 46V${L.h}H0Z"/><path class="pf" d="M${L.w - 46} 0V46H${L.w}"/>${wide.map((b, i) => `<path class="ln" d="M36 ${Y0 + i * ROW}h${b}"/>`).join("")}<path class="me" pathLength="100" id="s05-mine" stroke-dasharray="100 110" d="M36 ${Y0 + MINE * ROW}h${wide[MINE]}"/></svg>
<div class="hd" id="s05-hd">OWNERS</div>
<div class="say" id="s05-here">the list for<br>this part of the code</div>
<svg class="wire"><path pathLength="100" id="s05-to" d="M${L.x + 36 + wide[MINE] + 18} ${my}H${L.x + L.w + 58}"/></svg>
<div class="word" id="s05-me">the author is on it</div>
<div class="lab" id="s05-nb">NAMES LEFT BLANK. IF THE<br>AUTHOR IS NOT ON THE LIST,<br>SOMEONE WHO IS MUST SAY YES.</div>
${form("s05", ["on the list", "not yet"])}
${fixSheet("s05-fix", { x: WAIT.x, y: WAIT.list })}`;
  },
  motion: act(({ S, T, k, w, tw, hold, show, rise, hop, line, fig, $, $$, G }) => {
    fig();
    tw("#s05-tk", { opacity: 0, x: -24 }, { opacity: 1, x: 0 }, S + 0.05, 0.7, "power3.out");
    tw("#s05-fix", { opacity: 0, x: 70, rotation: 8 }, { opacity: 1, x: 0, rotation: 0 }, S + 0.3, 0.7, "expo.out");
    // two people: two lines, two lamps
    for (const i of [0, 1]) {
      const at = w("people") - 0.1 + i * 0.22;
      rise("#s05-a" + i + " .word", at, 16, 0.5);
      tw("#s05-a" + i + " .blank", { scaleX: 0 }, { scaleX: 1 }, at + 0.1, 0.7, "power2.inOut");
      tw("#s05-l" + i, { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1 }, at + 0.35, 0.45, "back.out(1.8)", { transformOrigin: "50% 50%" });
      hold("#s05-l" + i + "-y", { opacity: 0 });
      hold("#s05-l" + i + "-n", { opacity: 0 });
      hold("#s05-said" + i, { opacity: 0 });
    }
    // the list comes out of its shelf
    const f = w("file") - 0.2;
    tw("#s05-rg-list", { opacity: 0, scale: 1.06 }, { opacity: 1, scale: 1 }, f - 0.15, 0.35, "power2.out", { transformOrigin: "50% 50%" });
    line(".ray", f + 0.1, 0.6);
    tw("#s05-big", { x: G.small.x - G.L.x, y: G.small.y - G.L.y, scaleX: G.small.w / G.L.w, scaleY: G.small.h / G.L.h, opacity: 0 }, { x: 0, y: 0, scaleX: 1, scaleY: 1, opacity: 1 }, f, 0.8, "expo.out");
    show("#s05-hd", f + 0.45, 0.3);
    rise("#s05-here", w("change") - 0.1, 12);
    // the author is on it
    const a = w("author");
    line("#s05-mine", a - 0.1, 0.5);
    line("#s05-to", a + 0.25, 0.3);
    tw("#s05-me", { opacity: 0, x: -18 }, { opacity: 1, x: 0 }, a + 0.3, 0.5, "power3.out");
    tw("#s05-l0-y", { opacity: 0 }, { opacity: 1 }, w("on") + 0.05, 0.18, "none");
    hop("#s05-l0", w("on") + 0.05, 1.18);
    tw("#s05-said0", { opacity: 0, x: -12 }, { opacity: 1, x: 0 }, w("on") + 0.1, 0.4);
    // the other lamp stays dark
    const b = w("second");
    tw("#s05-a1 .word", { x: 0 }, { x: 10 }, b - 0.05, 0.2, "power2.out");
    tw("#s05-a1 .word", { x: 10 }, { x: 0 }, b + 0.15, 0.4, "power1.inOut");
    hop("#s05-l1", w("yes") - 0.05, 1.22);
    tw("#s05-said1", { opacity: 0, x: -12 }, { opacity: 1, x: 0 }, w("yes") + 0.1, 0.4);
    show("#s05-nb", w("still") - 0.1, 0.5);
  }, { L, small }),
  sfx(ctx) {
    return [
      { name: "page", at: ctx.word("file") - 0.2, vol: 0.26 },
      { name: "pencil", at: ctx.word("author") - 0.1, vol: 0.26 },
      { name: "tick", at: ctx.word("on") + 0.05, vol: 0.3 },
    ];
  },
};
