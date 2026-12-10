// 04 · Throw. A real throw on the live app (10 Dec 2026), recorded frame by frame at 1x: press
// at page (740, 160) on "Drag", drag to (580, 290), let go on "go". The new galaxy appears at
// the press point and flies along the drag (sim.ts:828 to :836), then bends round the blue core.
// On "flies" a ring picks the new galaxy up and follows it. Numbered callouts land on
// the words and a list in the margin keeps them; the HUD counts the new stars on "go"
// (4,700 to 5,510, from the app's own stats pill).

import { clip, overlay, CALLOUT_CSS } from "./_kit.mjs";

const M = { x: 110, y: 236, w: 1300 }, H = 568;
// page px to screen: the clip shows x 0 to 1600, y 100 to 800
const X = (x) => Math.round(M.x + x * 0.8125), Y = (y) => Math.round(M.y + (y - 100) * 0.8125);

export default {
  id: "04",
  css: CALLOUT_CSS("s04") + `
#s04-ov .bd circle { fill: rgba(5, 6, 12, 0.55); stroke: #a9c2ff; stroke-width: 2; }
#s04-ov .bd text { fill: #c8d7ff; font: 600 17px "JetBrains Mono", monospace; }
#s04-ov .li { position: absolute; left: ${M.x + M.w + 40}px; display: flex; gap: 14px; align-items: baseline; white-space: nowrap; }
#s04-ov .li b { font: 600 18px/1 "JetBrains Mono", monospace; color: var(--link); }
#s04-ov .li span { font: italic var(--serif-w) 29px/1.2 var(--serif); color: var(--link); }
`,
  html(ctx) {
    const m = clip(ctx, "throw.mp4", M, H, { id: "s04-m", start: ctx.seg.start, dur: ctx.seg.dur });
    return `${ctx.fig(1, "THROW · LIVE, 10 DEC 2026")}
${m.frame}`;
  },
  extra(ctx) {
    const m = clip(ctx, "throw.mp4", M, H, { id: "s04-m", start: ctx.seg.start, dur: ctx.seg.dur });
    const p = { x: X(740), y: Y(160) };
    // the aim line at frame 49 ("aim") runs from the press point to page (653, 231); the
    // callout runs beside it, 22 px to the lower right
    const a1 = { x: X(740) + 14, y: Y(160) + 17 }, a2 = { x: X(653) + 14, y: Y(231) + 17 };
    const ang = Math.atan2(a2.y - a1.y, a2.x - a1.x);
    const head = (x, y, t, s = 12) => `M${(x - s * Math.cos(t - 0.45)).toFixed(1)} ${(y - s * Math.sin(t - 0.45)).toFixed(1)}L${x} ${y}L${(x - s * Math.cos(t + 0.45)).toFixed(1)} ${(y - s * Math.sin(t + 0.45)).toFixed(1)}`;
    // "flies": a ring picks up the new galaxy where it is (frame 131, page (393, 331)) and
    // follows it to frame 180 (page (80, 331)); the path is replayed from sim.ts with the trio's
    // cores and matches the frames to a few px. By then it has bent round the blue core and runs
    // level, so only x moves.
    const g4 = { x: X(393), y: Y(331) };
    const badge = (id, n, x, y) => `<g class="bd" id="${id}"><circle cx="${x}" cy="${y}" r="15"/><text x="${x}" y="${y + 6}" text-anchor="middle">${n}</text></g>`;
    const items = ["press anywhere", "drag to aim", "let go: a new galaxy", "speed = drag × 0.016"];
    const inner = `<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <circle pathLength="100" class="cl" id="s04-c1" cx="${p.x}" cy="${p.y}" r="26"/>
  <path pathLength="100" class="cl" id="s04-c2" d="M${a1.x} ${a1.y}L${a2.x} ${a2.y}${head(a2.x, a2.y, ang)}"/>
  <circle pathLength="100" class="cl" id="s04-c3" cx="${p.x}" cy="${p.y}" r="44"/>
  ${badge("s04-b1", 1, p.x + 36, p.y - 30)}
  ${badge("s04-b2", 2, a2.x - 6, a2.y + 30)}
  ${badge("s04-b3", 3, p.x + 52, p.y - 40)}
  <g id="s04-g4"><circle pathLength="100" class="cl" id="s04-c4" cx="${g4.x}" cy="${g4.y}" r="34"/>${badge("s04-b4", 4, g4.x + 34, g4.y - 34)}</g>
</svg>
${items.map((t, i) => `<div class="li" id="s04-i${i + 1}" style="top:${300 + i * 62}px"><b>${i + 1}</b><span>${t}</span></div>`).join("\n")}`;
    return `${m.video}\n${overlay("s04-ov", ctx.seg.start, ctx.seg.dur, inner)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    tl.fromTo([$("s04-m"), $("s04-m-vw")], { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.02);
    const at = [k.word(seg, "Drag") - 0.05, k.word(seg, "aim") - 0.1, k.word(seg, "go") - 0.05, k.word(seg, "flies") - 0.15];
    at.forEach((t, i) => {
      const n = i + 1;
      k.draw([$(`s04-c${n}`)], t, n === 2 || n === 4 ? 0.5 : 0.4, 0, "power2.out");
      tl.fromTo($(`s04-b${n}`), { opacity: 0, scale: 0.6, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, transformOrigin: "50% 50%", duration: 0.3, ease: "back.out(2)" }, t + 0.2);
      k.rise($(`s04-i${n}`), t + 0.15, { y: 10, dur: 0.45 });
    });
    // the press ring and aim callouts let go as the throw lands
    tl.fromTo([$("s04-c1"), $("s04-b1"), $("s04-c2"), $("s04-b2")], { opacity: 1 }, { opacity: 0, duration: 0.35, ease: "none", immediateRender: false }, at[2] - 0.1);
    tl.fromTo([$("s04-c3"), $("s04-b3")], { opacity: 1 }, { opacity: 0, duration: 0.35, ease: "none", immediateRender: false }, at[3] - 0.1);
    // the ring follows the new galaxy: frame 131 to 156 (page x 393 to 226), then to 180 (x 80)
    const f = (n) => S + n / 30, dx = (x) => (x - 393) * 0.8125;
    tl.fromTo($("s04-g4"), { x: 0 }, { x: dx(226), duration: f(156) - at[3], ease: "none" }, at[3]);
    tl.fromTo($("s04-g4"), { x: dx(226) }, { x: dx(80), duration: f(180) - f(156), ease: "none", immediateRender: false }, f(156));
    tl.fromTo($("s04-g4"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, f(180) - 0.3);
    // the new galaxy's stars, from the app's stats pill
    k.counter(at[2] + 0.02, "STARS", 5510, 0.7);
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("go") - 0.03, vol: 0.22 }];
  },
};
