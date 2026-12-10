// 08 · Channels. The live Chat page of quirq/quirq (10 Dec 2026), read top to bottom. On
// "channels" the section heading and its note ("Workstreams: each asks for one output") are
// boxed; on "output" the five channels' output badges are ringed. On "Here" the page pans
// down to its Agents section ("Every agent connected to the space has a channel"), boxed on
// "agent"; the three agents' names are ringed on "own".

import { mount } from "./_mount.mjs";

const CROP = { x: 284, y: 380, w: 972, h: 540 };
const M = { x: 410, y: 214, w: 1100 };
const DY = 300; // how far the page pans, in capture pixels

export default {
  id: "08",
  css: `
#s08 .callout-label.r { left: 1546px; }
#s08 .callout-label.l { right: 1546px; text-align: right; }
`,
  html(ctx) {
    const m = mount(ctx, "live-channels-tall@2x.png", CROP, M, { id: "s08-m" });
    const { X, Y, s } = m;
    const Y2 = (y) => Y(y - DY);
    const cy = (q) => Math.round((q[1] + q[3]) / 2);
    const rect = (id, q, rx = 9, cls = "") => `<rect pathLength="100" id="${id}" class="${cls}" x="${q[0]}" y="${q[1]}" width="${q[2] - q[0]}" height="${q[3] - q[1]}" rx="${rx}"/>`;
    const head = [X(286), Y(386), X(532), Y(433)];
    const badges = [[471, 453, 532, 473], [1021, 453, 1082, 473], [454, 574, 530, 594], [923, 574, 997, 594], [501, 696, 584, 716]].map(([a, b, c, d]) => [X(a), Y(b), X(c), Y(d)]);
    const agents = [X(286), Y2(805), X(688), Y2(852)];
    const names = [[371, 882], [850, 882], [367, 1004]].map(([x, y]) => ({ cx: X(x), cy: Y2(y), rx: Math.round(32 * s), ry: Math.round(15 * s) }));
    return `${ctx.fig(4, "CHAT · LIVE, 10 DEC 2026")}
<div class="rig" id="s08-rig" data-pan="${Math.round(DY * s)}" style="position:absolute;inset:0">
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <g id="s08-p1">
  ${rect("s08-c1", head)}
  <path pathLength="100" id="s08-l1" d="M${head[0] - 4} ${cy(head)}L392 ${cy(head)}"/>
  ${badges.map((b, i) => rect(`s08-b${i}`, b, 8, "s08-b")).join("\n  ")}
  <path pathLength="100" id="s08-l2" d="M${badges[1][2] + 4} ${cy(badges[1])}L1530 ${cy(badges[1])}"/>
  </g>
  ${rect("s08-c3", agents)}
  <path pathLength="100" id="s08-l3" d="M${agents[0] - 4} ${cy(agents)}L392 ${cy(agents)}"/>
  ${names.map((n, i) => `<ellipse pathLength="100" class="s08-n" id="s08-n${i}" cx="${n.cx}" cy="${n.cy}" rx="${n.rx}" ry="${n.ry}"/>`).join("\n  ")}
</svg>
<div class="callout-label l" id="s08-t1" style="top:${cy(head) - 20}px">channels</div>
<div class="callout-label r" id="s08-t2" style="top:${cy(badges[1]) - 20}px">one output each</div>
<div class="callout-label l" id="s08-t3" style="top:${cy(agents) - 20}px">one for every agent</div>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const $$ = (s) => Array.from(el.querySelectorAll(s));
    tl.fromTo($("#s08-m"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s08-rig"), { scale: 1, transformOrigin: "50% 45%" }, { scale: 1.014, duration: T, ease: "none" }, S);
    const c = k.word(seg, "channels") - 0.15;
    k.draw([$("#s08-c1")], c, 0.6, 0, "power2.inOut");
    k.draw([$("#s08-l1")], c + 0.35, 0.35, 0, "power2.out");
    k.rise($("#s08-t1"), c + 0.5, { y: 10, dur: 0.5 });
    const o = k.word(seg, "output") - 0.2;
    k.draw($$(".s08-b"), o, 0.5, 0.5, "power2.inOut");
    k.draw([$("#s08-l2")], o + 0.55, 0.35, 0, "power2.out");
    k.rise($("#s08-t2"), o + 0.7, { y: 10, dur: 0.5 });
    // pan down to the agents
    const h = k.word(seg, "Here") - 0.1;
    tl.to([$("#s08-p1"), $("#s08-t1"), $("#s08-t2")], { opacity: 0, duration: 0.3, ease: "none" }, h);
    const pan = +$("#s08-rig").dataset.pan;
    tl.fromTo($("#s08-m-cam"), { y: 0 }, { y: -pan, duration: 1.0, ease: "power3.inOut" }, h + 0.1);
    const a = k.word(seg, "agent") - 0.1;
    k.draw([$("#s08-c3")], a, 0.6, 0, "power2.inOut");
    k.draw([$("#s08-l3")], a + 0.35, 0.35, 0, "power2.out");
    k.rise($("#s08-t3"), a + 0.5, { y: 10, dur: 0.5 });
    k.draw($$(".s08-n"), k.word(seg, "own") - 0.5, 0.5, 0.4, "power2.inOut");
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("channels") - 0.1, vol: 0.15 },
      { name: "pencil", at: ctx.word("output") - 0.15, vol: 0.15 },
      { name: "whoosh", at: ctx.word("Here") - 0.05, vol: 0.12 },
      { name: "pencil", at: ctx.word("agent") - 0.05, vol: 0.16 },
    ];
  },
};
