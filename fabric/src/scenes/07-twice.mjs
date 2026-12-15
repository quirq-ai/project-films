// 07 · The same container, sold twice. The signed bill of frame 06 is already there. A second one
// leaves the same container for the importer, and it gets its two signatures as easily, because
// neither sale is in a ledger yet. Both pass the rule, so the rule cannot say which came first.

import { box, PL, plateCss } from "./_mount.mjs";

export default {
  id: "07",
  css: `${plateCss("#s07", { hl: "ga oa gb ob" })}
#s07 .pw { position: absolute; ${box(PL)}; }
#s07 .ok { position: absolute; left: 1346px; display: flex; align-items: center; gap: 20px; white-space: nowrap; font: var(--display-w) 76px/1 var(--display); color: var(--ink); }
#s07 .ok svg { width: 48px; height: 48px; overflow: visible; fill: none; stroke: var(--link); stroke-width: 5; stroke-linecap: round; stroke-linejoin: round; }
#s07 .ok path { stroke-dasharray: 100 110; }
#s07 .ok i { font: italic var(--serif-w) 34px/1 var(--serif); color: var(--ink2); }
#s07 .q { position: absolute; left: 1342px; top: 492px; font: var(--display-w) 68px/1 var(--display); color: var(--link); white-space: nowrap; }
`,
  html(ctx) {
    const ok = (id, y) => `<div class="ok" id="s07-${id}" style="top:${y}px"><span>2 of 3</span><svg viewBox="0 0 48 48"><path pathLength="100" d="M5 26L18 40L44 8"/></svg><i>enough</i></div>`;
    return `${ctx.fig(6, "LOCAL RUN · FABRIC'S ARITHMETIC ON MADE-UP DATA")}
<div class="pw" id="s07-pw">${ctx.plate("twice")}</div>
${ok("k1", 322)}${ok("k2", 648)}
<div class="q" id="s07-q">Which came first?</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const svg = $(".plate-svg");
    const w = (x, n) => k.word(seg, x, n);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    // the first sale, as frame 06 left it
    k.group(svg, "boxd box own", S, { dur: 0.45, spread: 0.2 });
    k.group(svg, "pad pa ca la", S + 0.1, { dur: 0.45, spread: 0.15 });
    k.group(svg, "ga oa", S + 0.35, { dur: 0.45, spread: 0.1, ease: "power1.inOut" });
    k.group(svg, "to1", S + 0.25, { dur: 0.4 });
    k.rise($("#s07-k1"), S + 0.6, { y: 12, dur: 0.45 });
    k.draw([$("#s07-k1 path")], S + 0.8, 0.3, 0);
    // the second
    k.group(svg, "to2", w("sell") - 0.2, { dur: 0.5 });
    k.group(svg, "pbd pb", w("sell") - 0.05, { dur: 0.5, spread: 0.15 });
    const cb = svg.querySelectorAll(".K-cb text");
    tl.fromTo(cb[0], { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, w("same") - 0.05);
    tl.fromTo(cb[1], { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, w("importer") - 0.2);
    k.group(svg, "lb", w("importer") + 0.2, { dur: 0.35, spread: 0.1 });
    k.counter(S, "SIGNATURES", 2, 0.1);
    k.group(svg, "gb", w("two") - 0.2, { dur: 0.65, ease: "power1.inOut" });
    k.counter(w("two") + 0.3, "SIGNATURES", 3, 0.2);
    k.group(svg, "ob", w("signatures") + 0.02, { dur: 0.65, ease: "power1.inOut" });
    k.counter(w("signatures") + 0.5, "SIGNATURES", 4, 0.2);
    k.rise($("#s07-k2"), w("too") - 0.15, { y: 12, dur: 0.45 });
    k.draw([$("#s07-k2 path")], w("too") + 0.1, 0.3, 0);
    k.rise($("#s07-q"), w("which") - 0.15, { y: 22, dur: 0.55 });
  },
  sfx(ctx) {
    return [
      { name: "page", at: ctx.word("sell") - 0.1, vol: 0.24 },
      { name: "pencil", at: ctx.word("two") - 0.1, vol: 0.24 },
      { name: "pencil", at: ctx.word("signatures") + 0.05, vol: 0.24 },
      { name: "tick", at: ctx.word("which"), vol: 0.16 },
    ];
  },
};
