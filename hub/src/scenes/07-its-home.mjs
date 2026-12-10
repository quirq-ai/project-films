// 07 · Its home (FIG. 4). The project euler in the LOCAL RUN's app (Code tab), as two crops of
// one capture: its header, and the files the CLI's template made (cli/src/agenttemplate.ts:4-62).
// Callouts land on the words: the project's name on "name", IDENTITY.md on "who", AGENTS.md on
// "works", MEMORY.md and memory/ on "remembers".

import { mount } from "./_mount.mjs";

const HEAD = { x: 292, y: 76, w: 348, h: 56 };
const MH = { x: 800, y: 204, w: 522 };
const TABLE = { x: 292, y: 276, w: 508, h: 354 };
const MT = { x: 800, y: 328, w: 762 };

export default {
  id: "07",
  css: `
#s07 .callout-label.l { right: ${1920 - 770}px; text-align: right; }
`,
  html(ctx) {
    const h = mount(ctx, "local-euler-code@2x.png", HEAD, MH, { id: "s07-h" });
    const t = mount(ctx, "local-euler-code@2x.png", TABLE, MT, { id: "s07-t" });
    const name = { x: h.X(344), y: h.Y(78), w: Math.round(66 * h.s), h: Math.round(32 * h.s) };
    const cell = (y) => ({ x: t.X(301), y: t.Y(y) - Math.round(15 * t.s), w: Math.round(130 * t.s), h: Math.round(30 * t.s), cy: t.Y(y) });
    const who = cell(439);
    const how = cell(404);
    const mem = cell(473);
    const dir = cell(336);
    const ny = Math.round(name.y + name.h / 2);
    const end = 778;
    return `${ctx.fig(4, "ITS HOME · LOCAL RUN, ACME")}
<div class="rig" id="s07-rig" style="position:absolute;inset:0">
${h.html}
${t.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <rect pathLength="100" id="s07-c1" x="${name.x}" y="${name.y}" width="${name.w}" height="${name.h}" rx="10"/>
  <path pathLength="100" id="s07-l1" d="M${name.x - 4} ${ny}L${end} ${ny}"/>
  <rect pathLength="100" id="s07-c2" x="${who.x}" y="${who.y}" width="${who.w}" height="${who.h}" rx="8"/>
  <path pathLength="100" id="s07-l2" d="M${who.x - 4} ${who.cy}L${end} ${who.cy}"/>
  <rect pathLength="100" id="s07-c3" x="${how.x}" y="${how.y}" width="${how.w}" height="${how.h}" rx="8"/>
  <path pathLength="100" id="s07-l3" d="M${how.x - 4} ${how.cy}L${end} ${how.cy}"/>
  <rect pathLength="100" id="s07-c4" x="${mem.x}" y="${mem.y}" width="${mem.w}" height="${mem.h}" rx="8"/>
  <rect pathLength="100" id="s07-c5" x="${dir.x}" y="${dir.y}" width="${dir.w}" height="${dir.h}" rx="8"/>
  <path pathLength="100" id="s07-l4" d="M${mem.x - 4} ${mem.cy}L${end} ${mem.cy}"/>
</svg>
<div class="callout-label l" id="s07-t1" style="top:${ny - 20}px">the project with its name</div>
<div class="callout-label l" id="s07-t2" style="top:${who.cy - 20}px">who it is</div>
<div class="callout-label l" id="s07-t3" style="top:${how.cy - 20}px">how it works</div>
<div class="callout-label l" id="s07-t4" style="top:${mem.cy - 20}px">what it remembers</div>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s07-h"), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s07-t"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.2);
    tl.fromTo($("#s07-rig"), { scale: 1, transformOrigin: "50% 50%" }, { scale: 1.012, duration: T, ease: "none" }, S);
    const beats = [["name", [1], 1], ["who", [2], 2], ["works", [3], 3], ["remembers", [5, 4], 4]];
    for (const [w, boxes, i] of beats) {
      const t = k.word(seg, w) - 0.2;
      k.draw(boxes.map((b) => $(`#s07-c${b}`)), t, 0.5, 0.15, "power2.inOut");
      k.draw([$(`#s07-l${i}`)], t + 0.3, 0.4, 0, "power2.out");
      k.rise($(`#s07-t${i}`), t + 0.45, { y: 10, dur: 0.45 });
    }
  },
};
