// 06 · Link kinds. The live graph in its Chronology layout (positions by year and domain lane,
// so they hold still while the filter changes), Electric Telegraph Networks focused, the
// Relationship select set in turn to All, Enabled, Improved, Inspired, Replaced: five real
// captures, cross-faded on the words. The select is shown enlarged above the column. The other
// end of each kind is ringed: Continuous Electric Battery (enabled), Telephone Networks
// (improved), Packet-Switched Networking (inspired), Regular International Postal Networks
// (replaced). Each row carries the link's own label from the data.

import { mount, CALLOUT_CSS } from "./_kit.mjs";

const FILES = ["kind-all@2x.png", "kind-enabled@2x.png", "kind-improved@2x.png", "kind-inspired@2x.png", "kind-replaced@2x.png"];
// the graph around the telegraph, and the Relationship select (1x capture pixels)
const CB = { x: 700, y: 136, w: 880, h: 514 };
const MB = { x: 130, y: 214, w: 1100 };
const CA = { x: 372, y: 70, w: 214, h: 44 };
const MA = { x: 1290, y: 214, w: 470 };
// node centres (kind-*.boxes.json)
const TELE = { x: 1002.95, y: 338.85 };
const KINDS = [
  { kind: "ENABLED", label: "CURRENT FOR SIGNALING", node: "Continuous Electric Battery", at: { x: 937.5, y: 435.75 }, cue: "A", ring: "battery" },
  { kind: "IMPROVED", label: "FROM CODE TO LIVE VOICE", node: "Telephone Networks", at: { x: 1071.65, y: 332.25 }, cue: "the", ring: "telephone" },
  { kind: "INSPIRED", label: "MESSAGES ENCODED AND ROUTED", node: "Packet-Switched Networking", at: { x: 1299.15, y: 397.25 }, cue: "it", ring: "packet" },
  { kind: "REPLACED", label: "MESSAGES OUTRUN COURIERS", node: "Regular International Postal Networks", at: { x: 746.5, y: 346.7 }, cue: "it", ring: "replaced" },
];

export default {
  id: "06",
  css: CALLOUT_CSS("s06") + `
#s06 .row { left: 1290px; width: 520px; }
#s06 .row .k { letter-spacing: 2.5px; }
#s06 .row .k em { font-style: normal; color: var(--link); }
#s06 .row .v { font-size: 30px; }
#s06 .sel { position: absolute; left: ${MA.x}px; top: ${MA.y + 118}px; font: 400 15px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); white-space: nowrap; }
`,
  html(ctx) {
    const b = mount(ctx, FILES, CB, MB, { id: "s06-b" });
    const a = mount(ctx, FILES, CA, MA, { id: "s06-a" });
    const ring = (id, p) => `<circle pathLength="100" class="cl" id="s06-${id}" cx="${b.X(p.x)}" cy="${b.Y(p.y)}" r="19"/>`;
    return `${ctx.fig(ctx.seg.fig, "LINK KINDS, AS THE ATLAS DRAWS THEM")}
${b.html}
${a.html}
<div class="sel" id="s06-sel">THE RELATIONSHIP FILTER</div>
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  ${ring("tele", TELE)}
  ${KINDS.map((r, i) => ring(`n${i}`, r.at)).join("\n  ")}
</svg>
${KINDS.map((r, i) => `<div class="row" id="s06-r${i}" style="top:${384 + i * 104}px"><div class="k"><em>${r.kind}</em> · ${r.label}</div><div class="v">${r.node}</div></div>`).join("\n")}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const W = (w, n) => k.word(seg, w, n);
    tl.fromTo($("#s06-b"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s06-a"), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S + 0.2);
    k.rise(el.querySelector(".fig"), S + 0.15, { y: 8, dur: 0.5 });
    k.rise($("#s06-sel"), S + 0.4, { y: 6, dur: 0.5 });
    k.draw([$("#s06-tele")], W("Links") + 0.15, 0.5, 0, "power2.out");
    // each kind: both mounts change state together, the other end is ringed, its row lands
    const cue = [W("A") - 0.2, W("the") - 0.15, W("it", 1) - 0.15, W("it", 2) - 0.15];
    const ring = [W("battery"), W("telephone"), W("packet"), W("replaced")];
    cue.forEach((t, i) => {
      tl.fromTo([$(`#s06-b .im${i + 1}`), $(`#s06-a .im${i + 1}`)], { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power1.inOut" }, t);
      if (i) tl.fromTo($(`#s06-n${i - 1}`), { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, t);
      k.draw([$(`#s06-n${i}`)], ring[i] - 0.1, 0.45, 0, "power2.out");
      k.rise($(`#s06-r${i}`), t + 0.2, { y: 10, dur: 0.5 });
    });
  },
  sfx(ctx) {
    return [ctx.word("A"), ctx.word("the"), ctx.word("it", 1), ctx.word("it", 2)].map((t, i) => ({ name: "tick", at: t - (i ? 0.15 : 0.2), vol: 0.13 }));
  },
};
