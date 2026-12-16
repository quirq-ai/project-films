// 01 · A cursor where you can't type. Our own page in real Chrome: a click in the greyed-out box,
// and a cursor blinks there at its true pace, on or off every half second. It is one point wide, so
// a magnifying glass stands beside the page. Then the fix comes in, the one lime thing of the film,
// and the question is set word by word under it all.

import { act } from "./_act.mjs";
import { CURSOR, FIELD, glass, lead, page, pageCss, pointer } from "./_page.mjs";
import { fixSheet, trunkCss } from "./_trunk.mjs";

const KEYS = ["h", "e", "l", "l", "o"];
export const FIX01 = { x: 950, y: 234, w: 100, h: 125 };
export default {
  id: "01",
  css: `${pageCss("#s01")}${trunkCss("#s01")}
#s01 .fld { position: absolute; left: ${FIELD.x - 7}px; top: ${FIELD.y - 7}px; width: ${FIELD.w + 14}px; height: ${FIELD.h + 14}px; overflow: visible; fill: none; stroke: var(--link); stroke-width: 3.4; }
#s01 .fld rect { stroke-dasharray: 100 110; }
#s01 .key { position: absolute; top: ${FIELD.y - 76}px; width: 54px; height: 54px; box-sizing: border-box; border: 2px solid #1c1b18; border-bottom-width: 5px; border-radius: 9px; background: #fffefb; font: 500 26px/43px "JetBrains Mono", monospace; color: #1c1b18; text-align: center; box-shadow: 0 8px 12px -6px rgba(28,27,24,.35); }
#s01 .ex { position: absolute; left: 1196px; top: 664px; font: 500 17.5px/1.55 "JetBrains Mono", monospace; letter-spacing: .4px; color: var(--ink2); white-space: nowrap; }
#s01 .ask { position: absolute; left: 120px; top: 784px; font: var(--display-w) 98px/1 var(--display); color: var(--ink); letter-spacing: -.005em; white-space: nowrap; }
#s01 .ask span { display: inline-block; margin-right: .235em; }
#s01 .fix span { font-size: 30px; }
`,
  html(ctx) {
    const ask = "How does one change get into Chrome?".split(" ");
    return `${ctx.fig(1, "OUR OWN PAGE, IN CHROME 158, ENGINE ONLY")}
<div id="s01-view">${page(ctx, "s01", { quiet: "158-quiet.png", cursor: "158-cursor.png" })}
<svg class="fld"><rect pathLength="100" x="2" y="2" width="${FIELD.w + 10}" height="${FIELD.h + 10}" rx="6"/></svg>
${KEYS.map((c, i) => `<div class="key" id="s01-k${i}" style="left:${640 + i * 64}px" data-layout-allow-overlap>${c}</div>`).join("")}</div>
${lead("s01")}${glass(ctx, "s01", { quiet: "lens-158-quiet.png", cursor: "lens-158-cursor.png" })}
<div class="ex" id="s01-ex">ONLY WHERE THE BOX SITS IN A PART<br>OF THE PAGE THAT CAN TAKE THE FOCUS</div>
${fixSheet("s01-fix", { ...FIX01, label: "a fix" })}
${pointer("s01")}
<div class="ask" id="s01-ask">${ask.map((x, i) => `<span id="s01-q${i}">${x}</span>`).join("")}</div>`;
  },
  motion: act(({ S, T, k, w, tw, hold, show, gone, step, hop, line, fig }) => {
    const at = { x: 351.6, y: 661.4 }; // the place of the click, as in the lab
    fig(S + 0.3);
    tw("#s01-view", { opacity: 0, y: 26, scale: 0.985 }, { opacity: 1, y: 0, scale: 1 }, S + 0.05, 0.9, "power3.out");
    hold(".cur", { opacity: 0 });
    hold("#s01-ping", { opacity: 0 });
    // the box, and five keys that change nothing
    line(".fld rect", w("box") - 0.1, 0.75);
    gone(".fld", w("But") - 0.25, 0.4);
    for (let i = 0; i < 5; i++) {
      const t = w("type") - 0.1 + i * 0.11;
      tw("#s01-k" + i, { opacity: 0, y: -22 }, { opacity: 1, y: 0 }, t - 0.32, 0.26, "back.out(2)");
      tw("#s01-k" + i, { y: 0 }, { y: 7 }, t, 0.07, "power2.in");
      tw("#s01-k" + i, { y: 7 }, { y: 0 }, t + 0.07, 0.16, "power2.out");
      tw("#s01-k" + i, { opacity: 1 }, { opacity: 0 }, w("But") - 0.3 + i * 0.03, 0.22, "none");
    }
    // the click
    const c = w("click") + 0.06;
    tw("#s01-ptr", { x: 1010, y: 470, opacity: 0 }, { x: at.x, y: at.y, opacity: 1 }, c - 0.95, 0.85, "power3.inOut");
    tw("#s01-ping", { x: at.x, y: at.y, scale: 0.3, opacity: 0.95 }, { x: at.x, y: at.y, scale: 1.35, opacity: 0 }, c, 0.7);
    tw("#s01-ptr", { x: at.x, y: at.y }, { x: at.x + 76, y: at.y + 44 }, c + 0.45, 0.6, "power2.inOut");
    // it blinks: on or off every half second, for as long as the frame stands
    for (let i = 0, t = c + 0.04; t < S + T; i++, t += 0.5) step(".cur", t, i % 2 ? 1 : 0, i % 2 ? 0 : 1);
    line("#s01-ring", c + 0.35, 0.35);
    line("#s01-line", c + 0.55, 0.7);
    tw("#s01-lens", { opacity: 0, x: 90, rotation: 9 }, { opacity: 1, x: 0, rotation: 0 }, c + 0.5, 0.85, "expo.out");
    show("#s01-ex", w("as") + 0.05, 0.5);
    hop("#s01-lens", w("mistake") - 0.05, 1.035);
    // a fix
    tw("#s01-fix", { opacity: 0, x: 210, y: -50, rotation: 24 }, { opacity: 1, x: 0, y: 0, rotation: 4 }, w("someone") - 0.1, 0.85, "expo.out");
    // the question
    ["How", "does", "one", "change", "get", "into", "Chrome"].forEach((q, i) => {
      const t = w(q, q === "Chrome" ? 1 : 0) - 0.08;
      tw("#s01-q" + i, { opacity: 0, y: 34 }, { opacity: 1, y: 0 }, t, 0.5, "power3.out");
    });
  }),
  sfx(ctx) {
    const c = ctx.word("click") + 0.06;
    return [
      ...KEYS.map((_, i) => ({ name: "tick", at: ctx.word("type") - 0.1 + i * 0.11, vol: 0.1 })),
      { name: "tick", at: c, vol: 0.34 },
      { name: "whoosh", at: c + 0.45, vol: 0.1 },
      { name: "page", at: ctx.word("someone") - 0.1, vol: 0.2 },
    ];
  },
};
