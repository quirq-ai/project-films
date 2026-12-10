// 06 · Side by side. The app's side-by-side view (docs/screens/side-by-side.png): three people,
// each in a pane that talks only to their own company's peer (the view's header, cropped out
// here, says so). Each pane is named on "peer"; Alice's 07:30 PM offer is ringed in her pane on
// "offer" and in Bob's on "Bob"; on "ledger" block 11 is underlined in both and
// COMMONS · BLOCKS ticks from 11 to 12.

import { mount } from "./_mount.mjs";

const CROP = { x: 10, y: 104, w: 2140, h: 770 };
const M = { x: 158, y: 222, w: 1605 };

export default {
  id: "06",
  css: `
#s06 .who { position: absolute; top: 826px; width: 520px; margin-left: -260px; text-align: center; }
#s06 .callouts .ul { stroke-width: 3; }
`,
  html(ctx) {
    const m = mount(ctx, "repo-side-by-side.png", CROP, M, { id: "s06-m" });
    const { X, Y } = m;
    const ring = (id, x0, y0, x1, y1, pad = 6, rx = 10) => `<rect pathLength="100" id="${id}" x="${X(x0) - pad}" y="${Y(y0) - pad}" width="${X(x1) - X(x0) + 2 * pad}" height="${Y(y1) - Y(y0) + 2 * pad}" rx="${rx}"/>`;
    const ul = (id, x0, x1) => `<path pathLength="100" class="ul" id="${id}" d="M${X(x0)} ${Y(806) + 3}L${X(x1)} ${Y(806) + 3}"/>`;
    const who = [["s06-w0", 365, "on Aster Labs' peer"], ["s06-w1", 1080, "on Birch &amp; Co's peer"], ["s06-w2", 1795, "on Cedar Works' peer"]];
    return `${ctx.fig(3, "SIDE BY SIDE · THE SANDBOX")}
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  ${ring("s06-ra", 33, 716, 700, 858)}
  ${ring("s06-rb", 748, 716, 1414, 806)}
  ${ul("s06-ua", 103, 213)}
  ${ul("s06-ub", 818, 928)}
</svg>
${who.map(([id, x, t]) => `<div class="callout-label who" id="${id}" style="left:${X(x)}px">${t}</div>`).join("")}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s06-m"), { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s06-m-cam"), { scale: 1.015, transformOrigin: "50% 40%" }, { scale: 1, duration: 1.4, ease: "power2.out" }, S);
    const peer = k.word(seg, "peer");
    k.rise([$("#s06-w0"), $("#s06-w1"), $("#s06-w2")], peer - 0.2, { y: 10, dur: 0.5, stagger: 0.15 });
    k.draw([$("#s06-ra")], k.word(seg, "offer") - 0.15, 0.6, 0, "power2.inOut");
    k.draw([$("#s06-rb")], k.word(seg, "Bob") - 0.15, 0.6, 0, "power2.inOut");
    const led = k.word(seg, "ledger");
    k.draw([$("#s06-ua"), $("#s06-ub")], led - 0.1, 0.45, 0.15, "power2.out");
    k.counter(led, "COMMONS · BLOCKS", 12, 0.6);
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("offer") - 0.15, vol: 0.16 },
      { name: "tick", at: ctx.word("ledger") + 0.05, vol: 0.24 },
    ];
  },
};
