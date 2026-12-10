// 04 · Four opponents. The live page's settings block after each opponent answered 1.e4
// (10 Dec 2026, FACTS.md, opp-0..3): the select reads doodler, classmate, club player, shows off
// (index.html:46-49), and under the buttons the page's own readout of that reply's search,
// depth 1 to 4 and 30, 651, 4,216, 40,579 positions. All four arrive at once; each is ringed
// on its name, its readout underlined, and the HUD's POSITIONS takes the number.

import { mount, side } from "./_nc.mjs";

const B = side(1);
const CROP = { x: 1030, y: B.set - 10, w: 344, h: 191 };
const W = 533, GAP = 56;
const POS = [
  { x: 960 - W - GAP / 2, y: 206 },
  { x: 960 + GAP / 2, y: 206 },
  { x: 960 - W - GAP / 2, y: 560 },
  { x: 960 + GAP / 2, y: 560 },
];

export default {
  id: "04",
  css: ``,
  html(ctx) {
    let mounts = "", marks = "";
    POS.forEach((p, i) => {
      const m = mount(ctx, `opp-${i}@2x.png`, CROP, { ...p, w: W }, { id: `s04-m${i}` });
      mounts += m.html;
      const [sx, sy, sw, sh] = B.skill;
      const cx = m.X(sx + sw / 2), cy = m.Y(sy + sh / 2);
      const rx = Math.round((sw / 2 + 12) * m.s), ry = Math.round((sh / 2 + 6) * m.s);
      const [tx, ty] = B.thinking;
      marks += `<ellipse pathLength="100" id="s04-c${i}" cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/>`;
      marks += `<path pathLength="100" id="s04-u${i}" d="M${m.X(tx - 2)} ${m.Y(ty + 24)}L${m.X(tx + 222)} ${m.Y(ty + 24)}"/>`;
    });
    return `${ctx.fig(1, "FOUR OPPONENTS · LIVE, 10 DEC 2026")}
<div class="rig" id="s04-rig" style="position:absolute;inset:0">
${mounts}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">${marks}</svg>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    for (let i = 0; i < 4; i++) tl.fromTo($(`#s04-m${i}`), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S + 0.05 + i * 0.12);
    tl.fromTo($("#s04-rig"), { scale: 1, transformOrigin: "50% 50%" }, { scale: 1.015, duration: T, ease: "none" }, S);
    const names = [["doodler", 0], ["classmate", 0], ["club", 0], ["shows", 0]];
    const counts = [30, 651, 4216, 40579];
    names.forEach(([w, n], i) => {
      const t = k.word(seg, w, n) - 0.12;
      k.draw([$(`#s04-c${i}`)], t, 0.5, 0, "power2.inOut");
      k.draw([$(`#s04-u${i}`)], t + 0.25, 0.4, 0, "power2.out");
      k.counter(t + 0.3, "POSITIONS", counts[i], 0.4);
    });
  },
  sfx(ctx) {
    return ["doodler", "classmate", "club", "shows"].map((w) => ({ name: "tick", at: ctx.word(w) + 0.18, vol: 0.16 }));
  },
};
