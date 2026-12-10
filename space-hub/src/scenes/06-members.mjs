// 06 · Members. The project's live Contributors tab (10 Dec 2026): Humans 7 and Agents 3 on
// one page. Callouts on "People" and "agents"; euler's card on "identity"; on "pushes" one
// of its own rows from the Activity tab rises under the page ("euler pushed to
// quirq/quirq") and its name is ringed.

import { mount } from "./_mount.mjs";

const CROP = { x: 284, y: 226, w: 972, h: 428 };
const M = { x: 410, y: 206, w: 1100 };
// the newest row of the Activity tab, from the same afternoon's capture
const ROW = { x: 288, y: 284, w: 612, h: 52 };
const RM = { x: 560, y: 760, w: 800 };

export default {
  id: "06",
  css: `
#s06 .callout-label.r { left: 1546px; }
#s06 .callout-label.l { right: 1546px; text-align: right; }
#s06 #s06-row { box-shadow: 0 2px 6px rgba(28,27,24,.06), 0 30px 60px -28px rgba(28,27,24,.4); }
`,
  html(ctx) {
    const m = mount(ctx, "live-people@2x.png", CROP, M, { id: "s06-m" });
    const r = mount(ctx, "live-activity@2x.png", ROW, RM, { id: "s06-row" });
    const { X, Y } = m;
    const people = [X(287), Y(261), X(1249), Y(525)];
    const agents = [X(287), Y(530), X(1249), Y(650)];
    const euler = [X(296), Y(587), X(600), Y(642)];
    const name = { cx: r.X(347), cy: r.Y(300), rx: Math.round(27 * r.s), ry: Math.round(14 * r.s) };
    const cy = (q) => Math.round((q[1] + q[3]) / 2);
    const rect = (id, q, rx = 10) => `<rect pathLength="100" id="${id}" x="${q[0]}" y="${q[1]}" width="${q[2] - q[0]}" height="${q[3] - q[1]}" rx="${rx}"/>`;
    return `${ctx.fig(3, "CONTRIBUTORS · LIVE, 10 DEC 2026")}
<div class="rig" id="s06-rig" style="position:absolute;inset:0">
${m.html}
${r.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  ${rect("s06-c1", people)}
  <path pathLength="100" id="s06-l1" d="M${people[0] - 4} ${cy(people)}L392 ${cy(people)}"/>
  ${rect("s06-c2", agents)}
  <path pathLength="100" id="s06-l2" d="M${agents[0] - 4} ${Y(543)}L392 ${Y(543)}"/>
  ${rect("s06-c3", euler, 12)}
  <path pathLength="100" id="s06-l3" d="M${euler[0] - 4} ${cy(euler)}L392 ${cy(euler)}"/>
  <ellipse pathLength="100" id="s06-c4" cx="${name.cx}" cy="${name.cy}" rx="${name.rx}" ry="${name.ry}"/>
  <path pathLength="100" id="s06-l4" d="M${name.cx - name.rx - 4} ${name.cy}L542 ${name.cy}"/>
</svg>
<div class="callout-label l" id="s06-t1" style="top:${cy(people) - 20}px">people</div>
<div class="callout-label l" id="s06-t2" style="top:${Y(543) - 20}px">agents</div>
<div class="callout-label l" id="s06-t3" style="top:${cy(euler) - 20}px">an identity of its own</div>
<div class="callout-label l" id="s06-t4" style="top:${name.cy - 20}px;right:1394px">as itself</div>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s06-m"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s06-rig"), { scale: 1, transformOrigin: "50% 40%" }, { scale: 1.016, duration: T, ease: "none" }, S);
    const beats = [["People", 1], ["agents", 2], ["identity", 3]];
    for (const [w, i] of beats) {
      const t = k.word(seg, w) - 0.15;
      k.draw([$(`#s06-c${i}`)], t, 0.6, 0, "power2.inOut");
      k.draw([$(`#s06-l${i}`)], t + 0.35, 0.35, 0, "power2.out");
      k.rise($(`#s06-t${i}`), t + 0.5, { y: 10, dur: 0.5 });
    }
    // the two section boxes step back once euler is named
    const id = k.word(seg, "identity") - 0.15;
    tl.to([$("#s06-c1"), $("#s06-l1"), $("#s06-c2"), $("#s06-l2"), $("#s06-t1"), $("#s06-t2")], { opacity: 0.28, duration: 0.5, ease: "none" }, id);
    const p = k.word(seg, "pushes");
    tl.fromTo($("#s06-row"), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, p - 0.45);
    k.draw([$("#s06-c4")], p + 0.2, 0.55, 0, "power2.inOut");
    k.draw([$("#s06-l4")], p + 0.5, 0.3, 0, "power2.out");
    k.rise($("#s06-t4"), p + 0.6, { y: 10, dur: 0.5 });
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("People") - 0.1, vol: 0.15 },
      { name: "pencil", at: ctx.word("agents") - 0.1, vol: 0.15 },
      { name: "pencil", at: ctx.word("identity") - 0.1, vol: 0.17 },
      { name: "page", at: ctx.word("pushes") - 0.45, vol: 0.18 },
    ];
  },
};
