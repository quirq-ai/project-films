// 13 · Kick. Night. The LOCAL RUN's kick: `lan kick bob` answers on "kicks" (the HUD drops to
// MEMBERS 1); bob's roster empties on "out"; his curl to localhost:8080 gets nothing on
// "access"; the caption block gives the measured time, 1.05 s from the kick to his first
// failed request, on "second"; and his old code, tried again, is refused on "cannot".

import { termCss, termCard, geom } from "./_term.mjs";
import { out, log, short } from "./_run.mjs";

const T = { font: 22, lh: 36, pad: 22, padX: 28, gap: 16 };
const b = log("bob-up");
const A = { x: 120, y: 206, w: 560, lines: [["c", "lan kick bob"], ["o", out("11-kick")[0]]] };
const B = {
  x: 900, y: 206, w: 900,
  lines: [["m", "…"], ["o", b[3]], ["o", b[4]], ["o", b[5]], ["o", b[6]], ["o", b[7]]],
};
const C = {
  x: 900, y: 560, w: 900,
  lines: [["c", "curl -s --max-time 5 localhost:8080"], ["g", ""], ["c", short("lan join lan_koq7w3ncwspedujj7m3htunfwm")], ["o", out("13-rejoin")[0]]],
};
const ga = geom({ ...T, ...A }), gb = geom({ ...T, ...B }), gc = geom({ ...T, ...C });
// a leader from alice's "removed bob" to bob's emptied roster
const ax = A.x + A.w + 10, ay = ga.mid(1);
const bx = B.x - 10, by = gb.mid(4);
const nx = C.x + 2 + T.padX + C.lines[0][1].length * T.font * 0.6 + 2 * T.font * 0.6 + 24;

export default {
  id: "13",
  css: `${termCss("#s13", T)}
#s13 .nothing { left: ${Math.round(nx)}px; top: ${gc.mid(0) - 19}px; }
`,
  html(ctx) {
    return `<div class="fig"><span>LOCAL RUN</span><i></i><span>lan kick · 11 DEC 2026</span></div>
${termCard(ctx, "s13-a", { ...A, label: "LOCAL RUN · ALICE", under: { 1: "removed bob" } })}
${termCard(ctx, "s13-b", { ...B, label: "LOCAL RUN · BOB · lan up", under: { 4: "(no other members yet)" } })}
${termCard(ctx, "s13-c", { ...C, label: "LOCAL RUN · BOB", under: { 3: "invalid, used or expired" } })}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080"><path pathLength="100" id="s13-k" d="M${ax} ${ay}C${ax + 110} ${ay} ${bx - 110} ${by} ${bx} ${by}M${bx - 13} ${by - 8}L${bx} ${by}L${bx - 13} ${by + 8}"/></svg>
<div class="callout-label nothing" id="s13-no">nothing comes back</div>
${ctx.cap("s13-cap", { big: "1.05", unit: "seconds", title: "Access ends", line: "from the kick to bob's first failed request" })}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const L = (p, a, z) => Array.from({ length: z - a + 1 }, (_, i) => $(`#${p}-l${a + i}`));
    const fade = (els, at, st = 0.08) => tl.fromTo(els, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: st }, at);
    // bob's roster as it was, and alice about to kick
    tl.fromTo([$("#s13-a"), $("#s13-b")], { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out", stagger: 0.1 }, S + 0.02);
    tl.fromTo(L("s13-b", 3, 5), { opacity: 0 }, { opacity: 0, duration: 0.01 }, S);
    tl.fromTo($("#s13-a-l1"), { opacity: 0 }, { opacity: 0, duration: 0.01 }, S);
    const kicks = k.word(seg, "kicks");
    k.typeOn($("#s13-a-c0"), kicks - 0.5, 0.45);
    fade([$("#s13-a-l1")], kicks + 0.05);
    k.strike($("#s13-a-u1"), kicks + 0.25, 0.4, 0);
    k.counter(kicks + 0.1, "MEMBERS", 1, 0.5);
    // his roster empties, then his connects fail
    const outW = k.word(seg, "out");
    fade(L("s13-b", 3, 4), outW - 0.1);
    k.strike($("#s13-b-u4"), outW + 0.2, 0.45, 0);
    k.draw([$("#s13-k")], outW - 0.3, 0.6, 0, "power2.inOut");
    fade([$("#s13-b-l5")], outW + 0.55);
    // his curl: nothing
    const acc = k.word(seg, "access");
    tl.fromTo($("#s13-c"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }, acc - 0.5);
    tl.fromTo(L("s13-c", 1, 3), { opacity: 0 }, { opacity: 0, duration: 0.01 }, S);
    k.typeOn($("#s13-c-c0"), acc - 0.3, 0.5);
    k.rise($("#s13-no"), k.word(seg, "ends") + 0.05, { y: 8, dur: 0.5 });
    k.capBlock("s13-cap", k.word(seg, "about") - 0.25);
    // the old code, refused
    const old = k.word(seg, "old");
    fade(L("s13-c", 1, 2), old - 0.25);
    k.typeOn($("#s13-c-c2"), old - 0.25, 0.55);
    fade([$("#s13-c-l3")], k.word(seg, "cannot") - 0.1);
    k.strike($("#s13-c-u3"), k.word(seg, "cannot") + 0.15, 0.5, 0);
  },
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.word("kicks") - 0.5, vol: 0.24 },
      { name: "seal", at: ctx.word("kicks") + 0.05, vol: 0.22 },
      { name: "keys", at: ctx.word("access") - 0.3, vol: 0.2 },
      { name: "lock", at: ctx.word("cannot") - 0.05, vol: 0.22 },
    ];
  },
};
