// 01 · Three companies, one record. The quay draws itself: three houses with fences between them
// and empty windows. The record the question asks about is the outline of a book that is not there yet.
// The names land on "three", container 7 on "container", and an arrow on "change hands".

import { at, box, HOUSES, pick, PL, plateCss, pos } from "./_mount.mjs";

const USE = `${HOUSES} boxg boxgd ask`;
const [bx, by] = at(800, 676);

export default {
  id: "01",
  css: `${plateCss("#s01", { hl: "ask" })}
#s01 .pw { position: absolute; ${box(PL)}; }
#s01 .q { position: absolute; left: ${bx + 138}px; top: ${by - 66}px; font: var(--display-w) 128px/1 var(--display); color: var(--link); white-space: nowrap; }
#s01 .bag { position: absolute; ${pos(464, 636)}; font: 500 20px/1.5 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--ink2); white-space: nowrap; }
#s01 .go { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke: var(--link); stroke-width: 3.4; stroke-linecap: round; stroke-linejoin: round; }
#s01 .go path { stroke-dasharray: 100 110; }
`,
  html(ctx) {
    const [ax, ay] = at(466, 728);
    return `${ctx.fig(1, "EXAMPLE · THREE COMPANIES ON ONE QUAY")}
<div class="pw" id="s01-pw">${pick(ctx.plate("quay"), USE)}</div>
<div class="q" id="s01-q">One record?</div>
<div class="bag" id="s01-bag">320 BAGS<br>OF COFFEE</div>
<svg class="go" viewBox="0 0 1920 1080"><path pathLength="100" id="s01-go" d="M${ax} ${ay}H${ax + 142}"/><path pathLength="100" id="s01-gh" d="M${ax + 124} ${ay - 13}L${ax + 142} ${ay}L${ax + 124} ${ay + 13}"/></svg>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const svg = $(".plate-svg");
    const w = (x, n) => k.word(seg, x, n);
    tl.fromTo($("#s01-in"), { scale: 1.05, transformOrigin: "50% 55%" }, { scale: 1, duration: T - 0.3, ease: "power2.out" }, S);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    k.drawPlate(svg, S - 0.15, 2.4, { mainSpread: 0.2, detSpread: 0.3 });
    ["g", "r", "i"].forEach((h, i) => k.group(svg, `h${h} h${h}d`, S + 0.1 + i * 0.28, { dur: 0.7, spread: 0.7 }));
    k.group(svg, "fence fenced", w("trust") - 0.35, { dur: 0.35, spread: 0.45 });
    // the record nobody has yet
    k.group(svg, "ask", w("one") - 0.15, { dur: 0.6, spread: 0.15 });
    k.rise($("#s01-q"), w("one") - 0.05, { y: 24, dur: 0.55 });
    // who they are
    ["ng", "nr", "ni"].forEach((n, i) => k.group(svg, n, w("Here") + 0.05 + i * 0.22, { txt: 0 }));
    // container 7 is set down
    const bx = [svg.querySelector(".K-boxg"), svg.querySelector(".K-boxgd")], c = w("container") - 0.25;
    k.group(svg, "boxgd boxg", c, { dur: 0.45, spread: 0.2 });
    tl.fromTo(bx, { y: -54 }, { y: 0, duration: 0.6, ease: "power3.in" }, c);
    k.rise($("#s01-bag"), w("coffee") - 0.1, { y: 12, dur: 0.5 });
    k.draw([$("#s01-go")], w("change") - 0.1, 0.45, 0);
    k.draw([$("#s01-gh")], w("change") + 0.25, 0.2, 0);
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.seg.start + 0.15, vol: 0.18 },
      { name: "pencil", at: ctx.word("one") - 0.15, vol: 0.12 },
      { name: "tick", at: ctx.word("three"), vol: 0.14 },
      { name: "seal", at: ctx.word("container") + 0.3, vol: 0.3 },
    ];
  },
};
