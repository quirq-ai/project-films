// 04 · Pick a tool. The tool picker in the local run (11 Dec 2026; PATH /usr/bin:/bin, so
// the list holds only macOS's own programs; FACTS.md). The caption block counts the 950
// programs; on "PATH" the search box is ringed; on "generated" curl's Generate; on "first"
// git's Saved console (git's console was made when the page first opened).

import { mount } from "./_mount.mjs";

const CROP = { x: 521, y: 166, w: 558, h: 530 };
const M = { x: 700, y: 215, w: 670 };

export default {
  id: "04",
  css: `
#s04 .cap { width: 520px; }
#s04 .callout-label { left: 1392px; }
`,
  html(ctx) {
    const m = mount(ctx, "c-picker@2x.png", CROP, M, { id: "s04-m" });
    const { X, Y } = m;
    const sb = [X(546) - 8, Y(294) - 7, X(1054) + 8, Y(335) + 7];
    const gen = { cx: Math.round((X(996) + X(1050)) / 2), cy: Math.round((Y(427) + Y(442)) / 2), rx: Math.round(36 * m.s), ry: Math.round(15 * m.s) };
    const sv = [X(971) - 6, Y(368) - 6, X(1050) + 6, Y(388) + 6];
    const ly = { sb: Math.round((sb[1] + sb[3]) / 2), gen: gen.cy, sv: Math.round((sv[1] + sv[3]) / 2) };
    return `${ctx.fig(1, "THE TOOL PICKER · LOCAL RUN")}
<div class="rig" id="s04-rig" style="position:absolute;inset:0">
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <rect pathLength="100" id="s04-c1" x="${sb[0]}" y="${sb[1]}" width="${sb[2] - sb[0]}" height="${sb[3] - sb[1]}" rx="12"/>
  <path pathLength="100" id="s04-l1" d="M${sb[2] + 4} ${ly.sb}L1382 ${ly.sb}"/>
  <rect pathLength="100" id="s04-c3" x="${sv[0]}" y="${sv[1]}" width="${sv[2] - sv[0]}" height="${sv[3] - sv[1]}" rx="10"/>
  <path pathLength="100" id="s04-l3" d="M${sv[2] + 4} ${ly.sv}L1382 ${ly.sv}"/>
  <ellipse pathLength="100" id="s04-c2" cx="${gen.cx}" cy="${gen.cy}" rx="${gen.rx}" ry="${gen.ry}"/>
  <path pathLength="100" id="s04-l2" d="M${gen.cx + gen.rx + 4} ${ly.gen}L1382 ${ly.gen}"/>
</svg>
<div class="callout-label" id="s04-t1" style="top:${ly.sb - 19}px">the programs on PATH</div>
<div class="callout-label" id="s04-t3" style="top:${ly.sv - 19}px">kept after the first open</div>
<div class="callout-label" id="s04-t2" style="top:${ly.gen - 19}px">generated when opened</div>
</div>
${ctx.cap("s04-cap", { big: "950", unit: "programs", title: "on this PATH", line: "a local run: /usr/bin and /bin" })}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s04-m"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s04-rig"), { scale: 1, transformOrigin: "60% 45%" }, { scale: 1.015, duration: T, ease: "none" }, S);
    k.capBlock("s04-cap", S + 0.2);
    k.countUp($("#s04-cap-big"), S + 0.3, 1.6, 0, 950);
    const beats = [["PATH", 1, 0], ["generated", 2, 0], ["first", 3, 0]];
    for (const [w, i] of beats) {
      const t = k.word(seg, w) - 0.15;
      k.draw([$(`#s04-c${i}`)], t, 0.6, 0, "power2.inOut");
      k.draw([$(`#s04-l${i}`)], t + 0.35, 0.35, 0, "power2.out");
      k.rise($(`#s04-t${i}`), t + 0.5, { y: 10, dur: 0.5 });
    }
  },
  sfx(ctx) {
    const S = ctx.seg.start;
    return [
      { name: "tick", at: S + 0.5, vol: 0.16 },
      { name: "tick", at: S + 1.1, vol: 0.16 },
      { name: "tick", at: S + 1.8, vol: 0.18 },
    ];
  },
};
