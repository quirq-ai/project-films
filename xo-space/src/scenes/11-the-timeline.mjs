// 11 · The timeline. Timeline, by project (demo workspace, from the product's own
// screenshots). The four lanes' names are underlined on "project's"; on "commits" the two
// lanes with history are ringed and counted (8 and 3; the HUD turns to COMMITS 11); on
// "watch" the Play button that sweeps it from start to end is ringed.

import { mount, CALLOUT_CSS } from "./_xo.mjs";

const CROP = { x: 0, y: 78, w: 1600, h: 776 };
const M = { x: 300, y: 216, w: 1320 };

const two = (tag, attrs, id) => `<${tag} class="halo" pathLength="100" id="${id}h" ${attrs}/><${tag} pathLength="100" id="${id}" ${attrs}/>`;

export default {
  id: "11",
  css:
    CALLOUT_CSS("#s11") +
    `
#s11 .rig { position: absolute; inset: 0; }
#s11 .callout-label.l { right: 1650px; }
`,
  html(ctx) {
    const m = mount(ctx, "timeline.jpg", CROP, M, { id: "s11-m" });
    const { X, Y } = m;
    // the lane names (centred at 277, 643, 1010, 1376) and their widths on the screen
    const lanes = [[246, 308], [615, 672], [975, 1045], [1334, 1418]];
    const uy = Y(255);
    const box = (x0, y0, x1, y1, r) => `x="${X(x0)}" y="${Y(y0)}" width="${X(x1) - X(x0)}" height="${Y(y1) - Y(y0)}" rx="${r}"`;
    const b8 = { x: X(262), y: Y(728) }, b3 = { x: X(629), y: Y(360) };
    return `${ctx.fig(7, "THE TIMELINE · DEMO DATA")}
<div class="rig" id="s11-rig">
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  ${lanes.map(([a, b], i) => two("path", `d="M${X(a)} ${uy}L${X(b)} ${uy}"`, `s11-u${i}`)).join("\n  ")}
  ${two("rect", box(262, 668, 290, 788, 10), "s11-c1")}
  ${two("path", `d="M${b8.x - 4} ${b8.y}L282 ${b8.y}"`, "s11-l1")}
  ${two("rect", box(629, 351, 657, 398, 10), "s11-c2")}
  ${two("path", `d="M${b3.x - 4} ${b3.y}L282 ${b3.y}"`, "s11-l2")}
  ${two("rect", box(1395, 83, 1485, 124, 18), "s11-c3")}
</svg>
<div class="callout-label l" id="s11-t1" style="top:${b8.y - 20}px">8 commits</div>
<div class="callout-label l" id="s11-t2" style="top:${b3.y - 20}px">3 commits</div>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const W = (w, n) => k.word(seg, w, n);
    const pair = (id) => [$(`#${id}h`), $(`#${id}`)];
    tl.fromTo($("#s11-m"), { opacity: 0.4, y: 16 }, { opacity: 1, y: 0, duration: 0.55, ease: "power2.out" }, S);
    tl.fromTo($("#s11-rig"), { scale: 1, transformOrigin: "50% 50%" }, { scale: 1.015, duration: T, ease: "none" }, S);

    // every project's
    const pr = W("project's");
    [0, 1, 2, 3].forEach((i) => k.draw(pair(`s11-u${i}`), pr - 0.15 + i * 0.1, 0.35, 0, "power2.out"));

    // commits
    const c = W("commits");
    k.counter(c - 0.05, "COMMITS", 11, 0.6);
    [1, 2].forEach((i) => {
      const t = c - 0.1 + (i - 1) * 0.25;
      k.draw(pair(`s11-c${i}`), t, 0.5, 0, "power2.inOut");
      k.draw(pair(`s11-l${i}`), t + 0.3, 0.35, 0, "power2.out");
      k.rise($(`#s11-t${i}`), t + 0.45, { y: 10, dur: 0.45 });
    });

    // so you can watch the work grow
    k.draw(pair("s11-c3"), W("watch") - 0.15, 0.6, 0, "power2.inOut");
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("commits"), vol: 0.14 }];
  },
};
