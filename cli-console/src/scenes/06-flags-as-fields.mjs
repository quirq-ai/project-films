// 06 · Flags as fields. The git status console in the local run, generated from its manual
// page (11 Dec 2026; FACTS.md). Left, the Parameters card; right, the execution context of
// the same capture. On "switch" the --short switch is ringed, on "field" the --porcelain
// field, on "fifteen" the flag search and the caption block (15 flags); on "manual" the
// Reference row (Local man page), on "saved" the Cache row (Saved · refresh on change).

import { mount } from "./_mount.mjs";

const CA = { x: 324, y: 271, w: 676, h: 574 };
const MA = { x: 140, y: 215, w: 757 };
const CB = { x: 1020, y: 646, w: 508, h: 160 };
const MB = { x: 1110, y: 600, w: 620 };

export default {
  id: "06",
  css: `
#s06 .cap { left: 1012px; top: 214px; bottom: auto; width: 700px; }
#s06 .callout-label.r { left: 930px; }
`,
  html(ctx) {
    const a = mount(ctx, "c-status@2x.png", CA, MA, { id: "s06-a" });
    const b = mount(ctx, "c-status@2x.png", CB, MB, { id: "s06-b" });
    const sw = { cx: a.X(960), cy: a.Y(572), rx: 34, ry: 22 };
    const fd = [a.X(347) - 8, a.Y(770) - 7, a.X(977) + 8, a.Y(803) + 7];
    const sr = [a.X(347) - 8, a.Y(503) - 7, a.X(977) + 8, a.Y(538) + 7];
    const ref = { cx: Math.round((b.X(1443) + b.X(1522)) / 2), cy: b.Y(748), rx: Math.round(46 * b.s), ry: 17 };
    const cache = { cx: Math.round((b.X(1393) + b.X(1522)) / 2), cy: b.Y(794), rx: Math.round(70 * b.s), ry: 17 };
    const fy = Math.round((fd[1] + fd[3]) / 2);
    return `${ctx.fig(3, "ONE CONSOLE · LOCAL RUN")}
<div class="rig" id="s06-rig" style="position:absolute;inset:0">
${a.html}
${b.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <ellipse pathLength="100" id="s06-c1" cx="${sw.cx}" cy="${sw.cy}" rx="${sw.rx}" ry="${sw.ry}"/>
  <path pathLength="100" id="s06-l1" d="M${sw.cx + sw.rx + 4} ${sw.cy}L920 ${sw.cy}"/>
  <rect pathLength="100" id="s06-c2" x="${fd[0]}" y="${fd[1]}" width="${fd[2] - fd[0]}" height="${fd[3] - fd[1]}" rx="10"/>
  <path pathLength="100" id="s06-l2" d="M${fd[2] + 4} ${fy}L920 ${fy}"/>
  <rect pathLength="100" id="s06-c3" x="${sr[0]}" y="${sr[1]}" width="${sr[2] - sr[0]}" height="${sr[3] - sr[1]}" rx="10"/>
  <ellipse pathLength="100" id="s06-c4" cx="${ref.cx}" cy="${ref.cy}" rx="${ref.rx}" ry="${ref.ry}"/>
  <ellipse pathLength="100" id="s06-c5" cx="${cache.cx}" cy="${cache.cy}" rx="${cache.rx}" ry="${cache.ry}"/>
</svg>
<div class="callout-label r" id="s06-t1" style="top:${sw.cy - 19}px">a switch</div>
<div class="callout-label r" id="s06-t2" style="top:${fy - 19}px">a field</div>
</div>
${ctx.cap("s06-cap", { big: "15", unit: "flags", title: "git status", line: "parsed from its own manual page" })}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s06-a"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s06-b"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.3);
    tl.fromTo($("#s06-rig"), { scale: 1, transformOrigin: "40% 50%" }, { scale: 1.015, duration: T, ease: "none" }, S);
    const sw = k.word(seg, "switch") - 0.15;
    k.draw([$("#s06-c1")], sw, 0.6, 0, "power2.inOut");
    k.draw([$("#s06-l1")], sw + 0.35, 0.3, 0, "power2.out");
    k.rise($("#s06-t1"), sw + 0.5, { y: 10, dur: 0.5 });
    const fd = k.word(seg, "field") - 0.15;
    k.draw([$("#s06-c2")], fd, 0.6, 0, "power2.inOut");
    k.draw([$("#s06-l2")], fd + 0.35, 0.3, 0, "power2.out");
    k.rise($("#s06-t2"), fd + 0.5, { y: 10, dur: 0.5 });
    const ff = k.word(seg, "fifteen");
    k.draw([$("#s06-c3")], ff - 0.15, 0.6, 0, "power2.inOut");
    k.capBlock("s06-cap", ff - 0.35);
    k.draw([$("#s06-c4")], k.word(seg, "manual") - 0.15, 0.6, 0, "power2.inOut");
    k.draw([$("#s06-c5")], k.word(seg, "saved") - 0.15, 0.6, 0, "power2.inOut");
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("fifteen") - 0.1, vol: 0.2 }];
  },
};
