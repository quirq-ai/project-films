// 16 Marked out of date. The rack of the last two frames, in the same place, with the old card
// first. The agent files the new sentence with the project's own tool; the old card gets its
// mark, and the two change places. Nothing else moves: the likeness stays what it was.

import { css, house, homeLabel, mini, drawerFront, head } from "./_parts.mjs";
import { rack, pair, asked, like, rackCss, PLACE } from "./_rack.mjs";
import { drawer, drawerMid, DESK } from "../../assets/plates/src/house-geo.mjs";

const D = [0, 40].map((i) => drawer(i)), M = [0, 40].map((i) => drawerMid(i));
const SLIP = "M1,1H779L805,27V133H1Z";
export default {
  id: "16",
  css: `
${css("#s16")}
${rackCss("#s16")}
#s16 #s16-old { z-index: 1; } #s16 #s16-new { z-index: 2; } #s16 .over { z-index: 3; }
#s16 .stamp { position: absolute; right: -34px; top: -15px; padding: 9px 12px 8px 14px; font: 600 23px/1 "JetBrains Mono", monospace; letter-spacing: 2.4px; color: var(--ink); border: 3px solid var(--ink); border-radius: 5px; background: var(--bg); white-space: nowrap; }
#s16 .slip { position: absolute; left: 1000px; top: 668px; width: 806px; height: 134px; }
#s16 .slip svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
#s16 .slip .b { fill: var(--surface); stroke: var(--ink); stroke-width: 2.4; stroke-linejoin: round; } #s16 .slip .f { fill: color-mix(in oklab, var(--ink) 14%, var(--surface)); stroke: var(--ink); stroke-width: 2; stroke-linejoin: round; } #s16 .slip .r { fill: none; stroke: var(--ink); stroke-width: 1.3; opacity: 0.5; }
#s16 .wait { fill: none; stroke: var(--ink2); stroke-width: 2; stroke-dasharray: 8 7; }
#s16 .slip b, #s16 .slip i { position: absolute; white-space: nowrap; }
#s16 .slip b { left: 22px; font: 500 20px/1 "JetBrains Mono", monospace; color: var(--ink); } #s16 .slip b.k { color: var(--muted); }
#s16 .slip i { left: 150px; font: normal var(--serif-w) 28px/1 var(--serif); color: var(--ink); }
#s16 .ans { position: absolute; left: 1000px; top: 702px; font: italic var(--serif-w) 54px/1.1 var(--serif); color: var(--ink); white-space: nowrap; }
#s16 .ring { fill: none; stroke: var(--link); stroke-width: 3; stroke-dasharray: 100 110; }
`,
  html(ctx) {
    const [x, y1] = PLACE[0], r = x + 388, o = y1 + 61;
    return `${ctx.fig(11, "FIRST PLACE CHANGES HANDS")}
${house(ctx, "s16", { on: ["cab", "row0", "row1", "row2", "row3", "row4", "desk"], hide: ["night", "light", "hands3"] })}
${homeLabel("s16")}
<svg class="ov" viewBox="0 0 1920 1080">${drawerFront({ id: "s16-d0", x: D[0][0], y: D[0][1], w: D[0][2], h: D[0][3] })}${drawerFront({ id: "s16-d40", me: false, x: D[1][0], y: D[1][1], w: D[1][2], h: D[1][3] })}
<path class="hot" pathLength="100" id="s16-tie" d="M${M[1][0]},${M[1][1] - 18}C${M[1][0]},${M[1][1] - 70} ${M[0][0] + 80},${M[0][1] + 10} ${M[0][0] + 26},${M[0][1] + 4}"/><path class="hot" pathLength="100" id="s16-tieh" d="${head(M[0][0] + 22, M[0][1] + 3, 186, 13)}"/>
${mini({ id: "s16-go", x: DESK.x + 50, y: DESK.y - 16, w: 40, h: 27 })}</svg>
${rack(ctx, "s16")}
${asked("s16", "AGAIN:")}
${pair("s16", PLACE[0], PLACE[1], { oldX: { extra: `<div class="stamp" id="s16-stamp" data-layout-allow-overlap>OUT OF DATE</div>` } })}
${like("s16", "old", "0.918", 1)}${like("s16", "new", "0.898", 2)}
<svg class="ov" viewBox="0 0 1920 1080"><path class="go one" pathLength="100" id="s16-arr" d="M${r + 68},${o + 142}V${o + 32}Q${r + 68},${o + 20} ${r + 56},${o + 20}H${r + 14}"/><path class="go one" pathLength="100" id="s16-arrh" d="${head(r + 10, o + 20, 180)}"/></svg>
<div class="say" id="s16-cor" style="left:${r + 14}px;top:${o + 146}px">corrects</div>
<svg class="ov" viewBox="0 0 1920 1080"><path class="wait" id="s16-wait" transform="translate(1000,668)" d="${SLIP}"/></svg>
<div class="slip" id="s16-slip"><svg viewBox="0 0 806 134"><path class="b" d="${SLIP}"/><path class="f" d="M779,1V27H805Z"/><path class="r" d="M22,46H766"/></svg>
<b id="s16-tool" style="top:15px">memory_contradict</b><b class="k" style="top:62px">id</b><i id="s16-id" style="top:57px">the remark of 2 June</i><b class="k" style="top:101px">new_fact</b><i id="s16-fact" style="top:95px">She takes the bus now. Nine is fine.</i></div>
<div class="tag" id="s16-says" style="left:1000px;top:668px">THE AGENT NOW (EXAMPLE)</div>
<div class="ans" id="s16-ans">Yes, nine is fine.</div>
<div class="fine" id="s16-fine" style="left:1000px;top:826px;font-size:17px">The project's rule since 29 July 2026, when both are among the first ten.</div>`;
  },
  motion(tl, S, T, k, seg) {
    const { $ } = k, w = (x, n) => k.word(seg, x, n), UP = 162; // one place up, one place down
    // the same picture as before; a slip is still to be filled in
    k.fade($("#s16-wait"), S + 0.15, 0.5);
    // what the numbers cannot know: they step back
    const c = w("can't") - 0.1;
    for (const e of ["#s16-lold", "#s16-lnew"]) tl.fromTo($(e), { opacity: 1 }, { opacity: 0.45, duration: 0.6, ease: "none" }, c);
    // the agent files it, with the project's own tool
    const f = w("files") - 0.35;
    k.rise($("#s16-slip"), f, { y: 14, dur: 0.45 });
    tl.fromTo($("#s16-wait"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, f + 0.1);
    k.typeOn($("#s16-tool"), f + 0.2, 0.5);
    k.typeOn($("#s16-id"), f + 0.75, 0.45);
    k.typeOn($("#s16-fact"), f + 1.1, 0.8);
    const go = $("#s16-go");
    k.fade(go, f + 0.3, 0.12);
    tl.fromTo(go, { x: 818, y: 754 }, { x: 596, y: 786, duration: 0.7, ease: "power2.inOut" }, f + 0.6);
    tl.fromTo(go, { opacity: 1 }, { opacity: 0, duration: 0.15, ease: "none", immediateRender: false }, f + 1.3);
    const r = w("correction") - 0.2;
    k.fade($("#s16-cor"), r, 0.3);
    k.draw([$("#s16-arr")], r + 0.1, 0.45, 0);
    k.draw([$("#s16-arrh")], r + 0.5, 0.15, 0);
    k.draw([$("#s16-tie")], r + 0.1, 0.5, 0);
    k.draw([$("#s16-tieh")], r + 0.55, 0.15, 0);
    // the mark
    const m = w("marked") + 0.15, st = $("#s16-stamp");
    tl.fromTo(st, { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none" }, m);
    tl.fromTo(st, { scale: 1.5, rotation: -5 }, { scale: 1, rotation: -5, duration: 0.28, ease: "power3.in" }, m);
    tl.fromTo($("#s16-old .t"), { opacity: 1 }, { opacity: 0.62, duration: 0.4, ease: "none" }, m + 0.3);
    k.fade($("#s16-fine"), m + 0.1, 0.5);
    // and the two change places
    const s = w("longer") - 0.1, e = "power2.inOut";
    tl.fromTo([$("#s16-cor"), $("#s16-arr"), $("#s16-arrh")], { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, s - 0.1);
    tl.fromTo([$("#s16-old"), $("#s16-lold")], { y: 0 }, { y: UP, duration: 0.95, ease: e }, s);
    tl.fromTo([$("#s16-new"), $("#s16-lnew")], { y: 0 }, { y: -UP, duration: 0.95, ease: e }, s);
    tl.fromTo($("#s16-new"), { x: 0 }, { x: 22, duration: 0.45, ease: "sine.out" }, s);
    tl.fromTo($("#s16-new"), { x: 22 }, { x: 0, duration: 0.5, ease: "sine.in", immediateRender: false }, s + 0.45);
    // so the same question has another answer
    const a = w("above") + 0.15;
    tl.fromTo($("#s16-slip"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, a - 0.15);
    k.fade($("#s16-says"), a + 0.2, 0.3);
    k.rise($("#s16-ans"), a + 0.3, { y: 14 });
  },
  sfx(ctx) {
    const t = (x, o = 0) => ctx.word(x) + o;
    return [{ name: "page", at: t("files", -0.3), vol: 0.2 }, { name: "keys", at: t("files"), vol: 0.24 }, { name: "keys", at: t("files", 0.9), vol: 0.2 }, { name: "seal", at: t("marked", 0.32), vol: 0.34 }, { name: "whoosh", at: t("longer", 0.1), vol: 0.2 }, { name: "tick", at: t("longer", 0.85), vol: 0.28 }];
  },
};
