// 16 · The rule is in the record too. The ledger opened at its first page: the rule of frame 03 on
// the left, in the same words, and the member list on the right. Under it, what it takes to change
// either one: two signatures, like a sale.

import { box, pick, PL, plateCss, pos } from "./_mount.mjs";

export default {
  id: "16",
  css: `${plateCss("#s16", { hl: "edge s1 s2" })}
#s16 .pw { position: absolute; ${box(PL)}; }
#s16 .plate-svg .K-rule text:first-of-type { fill: var(--link); }
#s16 .ch { position: absolute; ${pos(150, 774)}; font: var(--display-w) 62px/1 var(--display); color: var(--ink); white-space: nowrap; }
`,
  html(ctx) {
    return `${ctx.fig(13, "EXAMPLE · THE FIRST PAGE OF THE RECORD")}
<div class="pw" id="s16-pw">${pick(ctx.plate("page"), "bd b edge ruleh rule listh mg mr mi take s1 s2")}</div>
<div class="ch" id="s16-ch">To change either one:</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const svg = $(".plate-svg");
    const w = (x, n) => k.word(seg, x, n);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    tl.fromTo($("#s16-pw"), { scale: 1.05, transformOrigin: "50% 40%" }, { scale: 1, duration: 1.6, ease: "power3.out" }, S);
    k.group(svg, "bd b", S, { dur: 0.7, spread: 0.4 });
    k.group(svg, "ruleh", S + 0.45, { dur: 0.4, txt: 0.1 });
    k.group(svg, "listh", S + 0.6, { dur: 0.4, txt: 0.1 });
    k.group(svg, "rule", w("rule") - 0.15, { txt: 0, each: 0.2 });
    k.group(svg, "edge", w("record") - 0.3, { dur: 0.8, spread: 0.1 });
    // the list's lines and badges are there with the heading; the names come on their words
    ["mg", "mr", "mi"].forEach((m, i) => {
      const at = S + 0.75 + i * 0.16;
      k.group(svg, m, at, { dur: 0.5, spread: 0.2, txt: w("beside") + 0.1 + i * 0.28 - at });
    });
    k.gone(svg, "edge", w("beside") + 0.1, 0.5);
    // changing either one
    k.rise($("#s16-ch"), w("Changing") - 0.1, { y: 16, dur: 0.5 });
    k.group(svg, "take", w("either") - 0.1, { dur: 0.45, spread: 0.2 });
    k.group(svg, "s1", w("two") - 0.2, { dur: 0.6, ease: "power1.inOut" });
    k.group(svg, "s2", w("signatures") - 0.02, { dur: 0.6, ease: "power1.inOut" });
    k.pulseMeter(w("rule") - 0.1, 1.5);
    k.counter(S, "SIGNATURES", 0, 0.1);
    k.counter(w("two") + 0.25, "SIGNATURES", 1, 0.2);
    k.counter(w("signatures") + 0.4, "SIGNATURES", 2, 0.2);
  },
  sfx(ctx) {
    return [
      { name: "page", at: ctx.seg.start + 0.1, vol: 0.3 },
      { name: "seal", at: ctx.word("record"), vol: 0.2 },
      { name: "pencil", at: ctx.word("member"), vol: 0.14 },
      { name: "pencil", at: ctx.word("two") - 0.1, vol: 0.24 },
      { name: "pencil", at: ctx.word("signatures") + 0.05, vol: 0.24 },
    ];
  },
};
