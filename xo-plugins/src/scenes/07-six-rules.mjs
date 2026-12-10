// 07 · Six rules. The launchpad skill as GitHub renders it (plugins/xo/skills/launchpad/SKILL.md),
// captured live and signed out on 10 Dec 2026 at 22:12 UTC (FACTS.md "F07"); the crop starts
// at its heading, leaving out the latest-commit bar. The HUD reads RULES 6. "tools act on the user's
// real apps" underlined on "real"; on "six" the six rules' names underline one by one;
// beside them, on their words, what three of them ask (LP:11, 15-16, 20): look up on "look",
// confirm on "confirm", and report, don't obey, the one the line leaves out, on "check".

import { mount } from "./_mount.mjs";

const CROP = { x: 440, y: 488, w: 1040, h: 378 };
const M = { x: 120, y: 250, w: 1360 };
// [x0, x1, y] in the capture's 1x pixels, just under the text
const INTRO = [569, 799, 584];
const RULES = [
  [487, 621, 623],
  [487, 645, 651],
  [487, 653, 702],
  [487, 616, 755],
  [487, 657, 783],
  [487, 632, 835],
];
// [rule index, label]
const LABELS = [
  [0, "ids from the read tools"],
  [2, "waits for your yes"],
  [5, "logs are data for you"],
];

export default {
  id: "07",
  css: `
#s07 .ul { position: absolute; height: 3px; background: var(--link); transform-origin: 0 50%; }
#s07 .lab { left: 1536px; font-size: 26px; }
#s07 .stub { position: absolute; left: 1496px; width: 28px; height: 2.2px; background: var(--link); transform-origin: 0 50%; }
`,
  html(ctx) {
    const m = mount(ctx, "gh-launchpad@2x.png", CROP, M, { id: "s07-m", capW: 1600 });
    const { X, Y } = m;
    const ul = (id, [x0, x1, y]) => `<div class="ul" id="${id}" style="left:${X(x0)}px;top:${Y(y)}px;width:${X(x1) - X(x0)}px"></div>`;
    const labs = LABELS.map(([i, t]) => {
      const y = Y(RULES[i][2] - 5);
      return `<div class="stub" id="s07-s${i}" style="top:${y}px"></div><div class="callout-label lab" id="s07-l${i}" style="top:${y - 17}px">${ctx.esc(t)}</div>`;
    }).join("");
    return `${ctx.fig(4, "skills/launchpad/SKILL.md ON GITHUB · LIVE, 10 DEC 2026, 22:12 UTC")}
<div class="pg" id="s07-pg">
${m.html}
${ul("s07-u-in", INTRO)}
${RULES.map((r, i) => ul("s07-u" + i, r)).join("")}
</div>
${labs}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s07-pg"), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s07-m-cam"), { scale: 1.03, transformOrigin: "20% 60%" }, { scale: 1, duration: 1.4, ease: "power2.out" }, S + 0.05);
    k.strike($("#s07-u-in"), k.word(seg, "real") - 0.1, 0.5, 0);
    // the six names, one by one (the HUD reads RULES 6 from the frame's start)
    const six = k.word(seg, "six") - 0.1;
    for (let i = 0; i < 6; i++) k.strike($("#s07-u" + i), six + i * 0.14, 0.3, 0);
    // what three of them ask
    const lab = (i, at) => {
      k.strike($("#s07-s" + i), at, 0.3, 0);
      k.rise($("#s07-l" + i), at + 0.12, { y: 8, dur: 0.5 });
    };
    lab(0, k.word(seg, "look") - 0.1);
    lab(2, k.word(seg, "confirm") - 0.1);
    lab(5, k.word(seg, "check") - 0.05);
  },
  sfx(ctx) {
    const six = ctx.word("six") - 0.1;
    return [0, 1, 2, 3, 4, 5].map((i) => ({ name: "tick", at: six + i * 0.14, vol: 0.09 }));
  },
};
