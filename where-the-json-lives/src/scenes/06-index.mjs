// 06 Tell it what you'll ask. The slip becomes one line of SQL on the counter, and a list writes
// itself on the side: the same records, sorted by the two facts the line names.
import { at, base } from "./_mount.mjs";
import { slip, slipCss } from "./_close-wall.mjs";
import { L, SQL, list, listCss } from "./_list.mjs";
import { nameplate, pins, roomCss, wall } from "./_room.mjs";

const X0 = 524, CH = 20.4, SY = 756; // the line of SQL: its left edge, one letter's width, its top
const a = X0 + 39 * CH, b = X0 + 55 * CH, la = L.cx[0] + 52, lb = L.cx[1] + 38, LB = L.y + L.h;
export default {
  id: "06",
  css: `${base("#s06")}${slipCss("#s06")}${roomCss("#s06")}${listCss("#s06")}
#s06 .sql { position: absolute; left: ${X0}px; top: ${SY}px; font: 500 34px/1.2 "JetBrains Mono", monospace; font-variant-ligatures: none; white-space: pre; color: var(--ink); }
#s06 .sql em { font-style: normal; color: var(--link); }
#s06 .plate-wall .fr { stroke-dasharray: none; }
#s06-s { transform-origin: 0 0; }`,
  html(ctx) {
    const [p, q] = [SQL.indexOf("'what'"), SQL.indexOf("'colour'")], e = ctx.esc;
    return `<div class="pw">${wall(ctx, "06")}</div>${pins("s06")}
${nameplate("s06", "SQLite", "A DATABASE, IN ONE FILE")}
<div id="s06-old"><div class="lab" ${at(L.x, 440)}>SQLITE'S OWN PLAN</div><div class="code" ${at(L.x, 468)}><span style="font-size:34px">SCAN items</span></div><div class="note" ${at(L.x, 536)}>One record after another,<br>all 20,000 of them.</div></div>
<div class="big c acc" id="s06-q" style="left:500px;top:734px;width:1294px;font-size:118px">?</div>
${list("s06", { head: "An index" })}
<div class="note" id="s06-side" style="left:${L.x + 24}px;top:${L.y + 20}px;font-size:30px">A list, on the side</div>
<svg class="over" viewBox="0 0 1920 1080">${[[a, la], [b, lb]].map(([u, v], i) => `<path class="halo" id="s06-h${i}" stroke-width="8" opacity="0" d="M${u} ${SY - 4}C${u} ${SY - 60} ${v} ${LB + 60} ${v} ${LB + 2}"/><path class="a dr" id="s06-j${i}" pathLength="100" stroke-width="2.8" d="M${u} ${SY - 4}C${u} ${SY - 60} ${v} ${LB + 60} ${v} ${LB + 2}"/><circle class="al" id="s06-d${i}" cx="${v}" cy="${LB}" r="5"/>`).join("")}</svg>
<div class="sql" id="s06-sql">${e(SQL.slice(0, p))}<em>${e(SQL.slice(p, p + 6))}</em>${e(SQL.slice(p + 6, q))}<em>${e(SQL.slice(q, q + 8))}</em>${e(SQL.slice(q + 8))}</div>
<div class="note" id="s06-cost" ${at(X0, 814)}>The list takes 11% more space, and a change of colour takes twice as long.</div>
${slip("s06-s", L.x, 214, L.w, "WHAT DO YOU KNOW?", [["what", "umbrella"], ["colour", "blue"]])}
${ctx.fig(3, "LOCAL RUN · SQLITE 3.43.2 · MADE-UP RECORDS, A REAL LINE, 12 REAL ROWS OF 20,000")}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => k.$(s, el), $$ = (s) => k.$$(s, el), w = (x, n) => k.word(seg, x, n), off = { immediateRender: false };
    const ask = w("ask"), tell = w("tell"), line = w("line"), list = w("list"), thing = w("thing"), col = w("colour"), idx = w("index");
    // the last picture shuts
    tl.fromTo([$(".K-open"), ...$$(".pin"), $("#s06-old")], { opacity: 1 }, { opacity: 0, duration: 0.45, ease: "none" }, S + 0.06);
    k.fade($(".fig"), S + 0.1, 0.5);
    k.pop($("#s06-q"), w("what") - 0.05, { from: 0.7, dur: 0.45 });
    tl.fromTo($("#s06-q"), { opacity: 1 }, { opacity: 0, duration: 0.22, ease: "none", ...off }, tell - 0.12);
    // the slip goes down to the counter and becomes one line
    tl.fromTo($("#s06-s"), { x: 0, y: 0, scale: 1 }, { x: -360, y: 520, scale: 0.42, duration: 0.6, ease: "power3.in" }, tell - 0.45);
    tl.fromTo($("#s06-s"), { opacity: 1 }, { opacity: 0, duration: 0.16, ease: "none" }, tell + 0.02);
    tl.fromTo($("#s06-sql"), { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: line - tell + 0.35, ease: "steps(60)" }, tell + 0.05);
    // the list writes itself
    k.rise($("#s06-paper"), w("keeps") - 0.1, { y: 26, dur: 0.5 });
    k.fade($("#s06-side"), list - 0.1, 0.35);
    k.fade([$("#s06-h0"), $("#s06-h1"), $("#s06-h2"), $("#s06-lst .rule")], list + 0.05, 0.3);
    $$("#s06-lst .lr").forEach((r, i) => tl.fromTo(r, { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.2, ease: "power2.out" }, list + 0.2 + i * 0.1));
    k.rise($("#s06-cost"), w("side"), { y: 8, dur: 0.45 });
    // the two facts in the line are the two columns
    const join = (i, t) => {
      tl.fromTo($(`#s06-h${i}`), { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none", ...off }, t);
      k.draw([$(`#s06-j${i}`)], t, 0.42, 0, "power2.out");
      k.pop($(`#s06-d${i}`), t + 0.34, { from: 0.2, dur: 0.3 });
      tl.fromTo($(`#s06-c${i}`), { scaleY: 0, opacity: 0 }, { scaleY: 1, opacity: 1, duration: 0.45, ease: "power2.out" }, t + 0.3);
    };
    join(0, thing - 0.2);
    join(1, col - 0.2);
    tl.fromTo($("#s06-side"), { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", ...off }, idx - 0.35);
    k.rise($("#s06-lh"), idx - 0.12, { y: 14, dur: 0.45 });
  },
  sfx: (ctx) => [{ name: "page", at: ctx.word("tell") - 0.35, vol: 0.18 }, { name: "keys", at: ctx.word("tell") + 0.1, vol: 0.28 }, { name: "pencil", at: ctx.word("list") + 0.2, vol: 0.24 }, { name: "tick", at: ctx.word("thing"), vol: 0.22 }, { name: "tick", at: ctx.word("colour"), vol: 0.22 }, { name: "seal", at: ctx.word("index"), vol: 0.24 }],
};
