// 13 · Never a green zero (night). The live Blockers counts in dark mode (10 Dec 2026): waiting
// on you "?", red or held "?", both "some sources unread", and unknown, stale or failing 84.
// The page's subtitle (it names the owner's login) and banner are cropped away. Under the
// tiles, the plate: what feeds each count (lib/model/build.ts:426-499), then how a count that
// could not finish reads (components/count-tiles.tsx:7-10): a floor on "floor", "?" on
// "question", and never a green zero, in the accent, on "zero".

import { PL, mount } from "./_mount.mjs";

// The three tiles, 1x capture pixels (rawdark-blockers: x 416 to 1184, y 297 to 438).
const CROP = { x: 408, y: 289, w: 784, h: 157 };
const M = { x: 360, y: 222, w: 1200 };

export default {
  id: "13",
  css: `
#s13 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s13 .plate-svg .K { color: var(--ink); }
#s13 .plate-svg .K text { fill: var(--ink2); }
#s13 .plate-svg .K-zero { color: var(--link); }
#s13 .plate-svg .K-zero text { fill: var(--link); }
`,
  html(ctx) {
    const m = mount(ctx, "rawdark-blockers@2x.png", CROP, M, { id: "s13-m" });
    const { X, Y } = m;
    const q = { cx: X(448), cy: Y(377), rx: Math.round(26 * m.s), ry: Math.round(26 * m.s) };
    return `${ctx.fig(9, "BLOCKERS · LIVE, 10 DEC 2026")}
<div class="pw" id="s13-pw">${ctx.plate("counts")}</div>
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <ellipse pathLength="100" id="s13-c1" cx="${q.cx}" cy="${q.cy}" rx="${q.rx}" ry="${q.ry}"/>
</svg>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s13-m"), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.6, lblSpan: 0.8, mainSpread: 0.1, detSpread: 0.1 });
    const at = {
      wait: k.word(seg, "waits") - 0.15,
      rest: k.word(seg, "you;") + 0.25,
      floor: k.word(seg, "floor") - 0.15,
      q: k.word(seg, "question") - 0.15,
      zero: k.word(seg, "green") - 0.1,
    };
    for (const key of Object.keys(at)) {
      const g = svg.querySelector(".K-" + key);
      if (!g) continue;
      k.draw(Array.from(g.querySelectorAll("path,rect,circle")), at[key], 0.55, 0.15, "power2.inOut");
      tl.fromTo(Array.from(g.querySelectorAll("text")), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: 0.04 }, at[key] + 0.15);
    }
    k.draw([$("#s13-c1")], k.word(seg, "question") - 0.1, 0.6, 0, "power2.inOut");
  },
  sfx(ctx) {
    return [{ name: "seal", at: ctx.word("zero.") - 0.05, vol: 0.22 }];
  },
};
