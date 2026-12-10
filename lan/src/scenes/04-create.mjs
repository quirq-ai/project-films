// 04 · Create. `lan create design-team` from the LOCAL RUN, typed at once; the network's line
// on "Alice", with a leader to its id on "network"; the invite lines on "invite", the code
// annotated (16 random bytes, server/main.go:247-253); "(24h, single use)" underlined on
// "person" and the caption block (24 hours) on "good". `lan networks` beside it shows alice
// as the owner of a network of one (the HUD: MEMBERS 1).

import { termCss, termCard, geom } from "./_term.mjs";
import { out, short } from "./_run.mjs";

const T = { font: 21, lh: 33, pad: 22, padX: 30, gap: 12 };
const cr = out("01-create").map(short);
const C = {
  x: 120, y: 214, w: 800,
  lines: [["c", "lan create design-team"], ["o", cr[0]], ["g", ""], ["o", cr[2]], ["o", cr[3]], ["g", ""], ["o", cr[5]], ["o", cr[6]]],
};
const N = { x: 1080, y: 640, w: 700, lines: [["c", "lan networks"], ["o", out("03-networks-alice")[0]]] };
const gc = geom({ ...T, ...C }), gn = geom({ ...T, ...N });
const LX = 1010; // where the annotation leaders end
const leader = (i, endCol) => `M${Math.round(gc.col(i, endCol) + 14)} ${gc.mid(i)}H${LX}`;

export default {
  id: "04",
  css: `${termCss("#s04", T)}
#s04 .lab { left: ${LX + 18}px; }
`,
  html(ctx) {
    return `<div class="fig"><span>LOCAL RUN</span><i></i><span>lan create · 11 DEC 2026</span></div>
${termCard(ctx, "s04-t", { ...C, label: "LOCAL RUN · ALICE", under: { 3: "(24h, single use)", 1: "(68sd6m)" } })}
${termCard(ctx, "s04-n", { ...N, label: "LOCAL RUN · ALICE · A NETWORK OF ONE", under: { 1: "(owner)" } })}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
<path pathLength="100" id="s04-k1" d="${leader(1, C.lines[1][1].length)}"/>
<path pathLength="100" id="s04-k4" d="${leader(4, C.lines[4][1].length)}"/>
</svg>
<div class="callout-label lab" id="s04-l1" style="top:${gc.mid(1) - 18}px">a network, its id, and alice its owner</div>
<div class="callout-label lab" id="s04-l4" style="top:${gc.mid(4) - 18}px">the invite: 16 random bytes</div>
${ctx.cap("s04-cap", { big: "24", unit: "hours", title: "One invite", line: "for one person, then it is spent" })}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const L = (i) => $("#s04-t-l" + i);
    tl.fromTo($("#s04-t"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, S + 0.02);
    k.typeOn($("#s04-t-c0"), S + 0.2, 0.7);
    const fade = (els, at) => tl.fromTo(els, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: 0.08 }, at);
    const alice = k.word(seg, "Alice");
    fade([L(1)], alice - 0.25);
    k.strike($("#s04-t-u1"), k.word(seg, "network") - 0.05, 0.4, 0);
    k.draw([$("#s04-k1")], k.word(seg, "network"), 0.45, 0, "power2.out");
    k.rise($("#s04-l1"), k.word(seg, "network") + 0.25, { y: 8, dur: 0.5 });
    // a network of one: lan networks, the HUD already at 1
    tl.fromTo($("#s04-n"), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, alice + 0.3);
    k.typeOn($("#s04-n-c0"), alice + 0.45, 0.4);
    fade([$("#s04-n-l1")], alice + 0.95);
    k.strike($("#s04-n-u1"), alice + 1.2, 0.4, 0);
    const inv = k.word(seg, "invite");
    fade([L(3), L(4)], inv - 0.2);
    k.draw([$("#s04-k4")], inv + 0.1, 0.45, 0, "power2.out");
    k.rise($("#s04-l4"), inv + 0.35, { y: 8, dur: 0.5 });
    fade([L(6), L(7)], inv + 0.5);
    k.strike($("#s04-t-u3"), k.word(seg, "person") - 0.1, 0.5, 0);
    k.capBlock("s04-cap", k.word(seg, "good") - 0.35);
  },
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.seg.start + 0.2, vol: 0.3 },
      { name: "tick", at: ctx.word("person") - 0.1, vol: 0.18 },
    ];
  },
};
