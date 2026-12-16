// 07 Straight to the blue umbrellas. Eight rows of the list, eight threads, eight drawers: nothing
// else is read. Then a question the list was not made for, and the whole wall darkens again.
import { at, base } from "./_mount.mjs";
import { slip, slipCss } from "./_close-wall.mjs";
import { L, ROWS, list, listCss, rowY } from "./_list.mjs";
import { BLUE, TIMED, cell, nameplate, pins, roomCss, wall } from "./_room.mjs";

const MAX = 600, ONE = 10.4, LIST = 4.7, X = 296;
const threads = BLUE.map(([t], i) => {
  const [x, y] = cell(t), v = rowY(ROWS.findIndex((r) => r[2] === t)), m = x + (L.x - x) * 0.62;
  return `M${L.x - 2} ${v}C${(L.x - 60 - i * 4).toFixed(0)} ${v} ${m.toFixed(0)} ${(y + (v - y) * 0.12).toFixed(0)} ${x} ${y}`;
});
export default {
  id: "07",
  css: `${base("#s07")}${slipCss("#s07")}${roomCss("#s07")}${listCss("#s07")}
#s07 .plate-wall .fr { stroke-dasharray: none; }
#s07 .bar { position: absolute; height: 26px; transform-origin: 0 50%; background: var(--link); }
#s07 .bar.f { background: var(--ink); }
#s07 .v { position: absolute; font: var(--display-w) 46px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s07 .v small { font: 400 18px/1 "JetBrains Mono", monospace; color: var(--ink2); margin-left: 12px; }`,
  html(ctx) {
    return `<div class="pw">${wall(ctx, "07")}</div>
<svg class="over" viewBox="0 0 1920 1080">${threads.map((d, i) => `<path class="halo" id="s07-h${i}" stroke-width="6" opacity="0" d="${d}"/>`).join("")}${threads.map((d, i) => `<path class="a dr" id="s07-t${i}" pathLength="100" stroke-width="2.2" d="${d}"/>`).join("")}</svg>${pins("s07")}
${nameplate("s07", "SQLite", "A DATABASE, IN ONE FILE")}
<div class="bd">
  <div id="s07-race" style="left:0;top:0">
    <div class="lab" style="left:24px;top:24px">ONE FILE, OPENED</div><div class="bar f" id="s07-b0" style="left:${X}px;top:24px;width:${MAX}px"></div><div class="v" id="s07-v0" style="left:${X + MAX + 20}px;top:13px">10.4<small>millionths of a second</small></div>
    <div class="lab" style="left:24px;top:68px">ALL 8, BY THE LIST</div><div class="bar" id="s07-b1" style="left:${X}px;top:68px;width:${((MAX * LIST) / ONE).toFixed(1)}px"></div><div class="v" id="s07-v1" style="left:${X + (MAX * LIST) / ONE + 20}px;top:57px">4.7<small>millionths of a second</small></div>
    <div class="lab" style="left:24px;top:110px;font-size:16px">A NEW SCALE: MILLIONTHS NOW, NOT THOUSANDTHS. SHOWN 100,000 TIMES SLOWER</div>
  </div>
  <div class="ttl" id="s07-ans" style="left:0;right:0;top:38px;text-align:center;font-size:66px">First: what will you ask?</div>
</div>
${list("s07", { head: "An index", on: true })}
<div id="s07-no"><div class="lab" ${at(L.x, 440 - 24)}>SQLITE'S OWN PLAN</div><div class="code" ${at(L.x, 468 - 24)}><span style="font-size:34px">SCAN items</span></div><div class="note" ${at(L.x, 520)}>The list is no help here.</div><div class="note" ${at(L.x, 562)}>845 found, in 8.1 thousandths<br>of a second.</div></div>
${slip("s07-s", L.x, 214, L.w, "WHAT DO YOU KNOW?", [["handle", "wooden"]])}
${ctx.fig(4, `LOCAL RUN · SQLITE 3.47.0, PYTHON 3.13.0 · ${TIMED}`)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => k.$(s, el), $$ = (s) => k.$$(s, el), w = (x, n) => k.word(seg, x, n), off = { immediateRender: false };
    const go = w("straight"), less = w("less"), ask = w("ask", 0), hand = w("handle"), reads = w("reads"), first = w("first");
    k.fade($(".fig"), S + 0.1, 0.5);
    k.counter(S, "RECORDS READ", 0, 0.01);
    tl.fromTo($(".K-open"), { opacity: 0 }, { opacity: 0, duration: 0.01 }, S);
    // from each of the eight rows, a thread to its drawer
    for (let i = 0; i < 8; i++) {
      const t = go - 0.1 + i * 0.07;
      tl.fromTo($(`#s07-h${i}`), { opacity: 0 }, { opacity: 0.85, duration: 0.3, ease: "none", ...off }, t + 0.2);
      k.draw([$(`#s07-t${i}`)], t, 0.6, 0, "power2.inOut");
      const p = $(`#s07-p${i}`), o = p.dataset.o;
      tl.fromTo(p, { scale: 0.3, opacity: 0, svgOrigin: o }, { scale: 1, opacity: 1, svgOrigin: o, duration: 0.4, ease: "back.out(1.7)" }, t + 0.5);
      k.counter(t + 0.55, "RECORDS READ", i + 1, 0.05);
    }
    // a new scale, one clock
    const t0 = less + 0.35;
    k.fade($$("#s07-race .lab"), less - 0.25, 0.35);
    tl.fromTo($("#s07-b0"), { scaleX: 0 }, { scaleX: 1, duration: 1.04, ease: "none" }, t0);
    tl.fromTo($("#s07-b1"), { scaleX: 0 }, { scaleX: 1, duration: 0.47, ease: "none" }, t0);
    k.fade($("#s07-v1"), t0 + 0.5, 0.2);
    k.fade($("#s07-v0"), t0 + 1.07, 0.2);
    // another question
    tl.fromTo([$("#s07-paper"), $("#s07-lst")], { opacity: 1, x: 0 }, { opacity: 0, x: 40, duration: 0.45, ease: "power2.in", ...off }, ask - 0.15);
    tl.fromTo([...$$(".pin"), ...$$(".over .dr")], { opacity: 1 }, { opacity: 0, duration: 0.35, ease: "none", ...off }, ask - 0.1);
    tl.fromTo($$(".over > .halo"), { opacity: 0.85 }, { opacity: 0, duration: 0.35, ease: "none", ...off }, ask - 0.1);
    k.rise($("#s07-s"), ask + 0.25, { y: 24, dur: 0.45 });
    tl.fromTo($("#s07-s-v0"), { clipPath: "inset(-10px 100% -10px 0)" }, { clipPath: "inset(-10px -10px -10px 0)", duration: 0.45, ease: "power1.inOut" }, w("wooden") - 0.05);
    k.rise($("#s07-no"), hand + 0.55, { y: 12, dur: 0.4 });
    const D = 1.25, t1 = reads - 0.08;
    tl.fromTo($(".K-open"), { opacity: 0 }, { opacity: 1, duration: 0.01, ...off }, t1 - 0.05);
    k.counter(t1 - 0.3, "RECORDS READ", 0, 0.2);
    $$(".K-open g").forEach((g, i) => {
      tl.fromTo(g.firstElementChild, { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: D / 20, ease: "none" }, t1 + (i * D) / 20);
      k.counter(t1 + (i * D) / 20, "RECORDS READ", (i + 1) * 1000, D / 20);
    });
    // the chapter's answer
    tl.fromTo($("#s07-race"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", ...off }, first - 0.5);
    k.rise($("#s07-ans"), first - 0.1, { y: 20, dur: 0.55 });
  },
  sfx: (ctx) => [{ name: "whoosh", at: ctx.word("straight") - 0.05, vol: 0.18 }, { name: "tick", at: ctx.word("less") + 0.82, vol: 0.25 }, { name: "pencil", at: ctx.word("wooden"), vol: 0.2 }, { name: "keys", at: ctx.word("reads"), vol: 0.26 }, { name: "seal", at: ctx.word("first"), vol: 0.22 }],
};
