// 19 · Both count, or neither. Two papers on one desk: the results, and the reader's saved places,
// which are messages in a list of their own (__consumer_offsets). Once both are messages, one clip
// can hold them: both count, or neither does, and that is what "exactly once" means (FACTS.md 19).

import { cellJ, pj, clipPts } from "../../assets/plates/src/joined-geo.mjs";
import { worldCss, ov, on } from "./_world.mjs";

const f = (n) => n.toFixed(1), list = (q) => q.map(([x, y]) => `${f(x)},${f(y)}`).join(" ");
const cell = (row, i, text, { id = "", me = false, cls = "" } = {}) => {
  const { quad, mid } = cellJ(row, i);
  return `<g class="cell${me ? " me" : ""} ${cls}"${id ? ` id="${id}"` : ""}><polygon class="q" points="${list(quad)}"/>${text ? `<text x="${f(mid[0] - 21)}" y="${f(mid[1] + 8)}" text-anchor="middle" font-size="23">${text}</text>` : ""}</g>`;
};
const wire = "M" + clipPts().map(([x, y]) => `${f(x)} ${f(y)}`).join("L");
const ruled = (row, i) => { const { mid: [x, y] } = cellJ(row, i); return `<path class="w" d="M${f(x - 62)} ${f(y - 8)}h116M${f(x - 72)} ${f(y + 14)}h78"/>`; };
const lab = (row) => { const [x, y] = on(cellJ(row, -1).mid); return `left:${x - 96}px;top:${y - 22}px`; };
const [ox, oy] = on(pj(34, 34));

export default {
  id: "19",
  css: `${worldCss("#s19")}
#s19 .w { stroke: var(--ink2); stroke-width: 2; stroke-opacity: 0.6; }
#s19 .row { width: 212px; text-align: center; font-size: 38px; color: var(--ink); }
#s19 .ghost .q { fill: var(--bg); stroke: var(--ink2); stroke-width: 2; stroke-dasharray: 8 9; }
#s19 .clip { stroke: var(--bg); stroke-width: 13; }
#s19 .clip + .clip { stroke: var(--ink); stroke-width: 6; }
#s19 .t1 { left: 124px; top: 214px; font-size: 64px; }
#s19 .t3 { left: 440px; }
#s19 .once { position: absolute; left: 120px; top: 196px; font: var(--display-w) 168px/1 var(--display); color: var(--link); white-space: nowrap; }
#s19 .co { left: ${ox}px; top: ${oy - 4}px; font-size: 20px; letter-spacing: 1px; }
#s19 .co b { font-weight: 600; color: var(--ink); }
#s19 .iso { position: absolute; left: 1010px; top: 222px; font: 500 18px/1.55 "JetBrains Mono", monospace; letter-spacing: 0.6px; color: var(--muted); white-space: nowrap; }
#s19 .iso b { font-weight: 700; color: var(--ink); }
`,
  html(ctx) {
    return `${ctx.fig(14, "A RESULT, AND THE PLACE THAT GOES WITH IT")}
<div class="pw" id="s19-pw">${ctx.plate("joined")}
${ov(`${cell("results", 0, "")}${ruled("results", 0)}${cell("places", 0, "next: 0")}
<g id="s19-gh">${cell("results", 1, "", { cls: "ghost" })}${cell("places", 1, "", { cls: "ghost" })}</g>
${cell("results", 1, "result of 0", { id: "s19-r", me: true })}${cell("places", 1, "next: 1", { id: "s19-p", me: true })}
<g id="s19-clip"><path class="clip" d="${wire}"/><path class="clip" d="${wire}"/></g>`)}</div>
<div class="it row" id="s19-l1" style="${lab("results")}">results</div><div class="it row" id="s19-l2" style="${lab("places")}">places</div>
<div class="lab co" id="s19-co">KAFKA KEEPS THE SAVED PLACES IN <b>__consumer_offsets</b></div>
<div class="ttl t1" id="s19-t1">A saved place is a message too.</div><div class="ttl t1" id="s19-t2">Both count.</div><div class="ttl t1 t3" id="s19-t3">Or neither.</div>
<div class="once" id="s19-o" data-layout-allow-overlap>exactly once</div>
<div class="iso" id="s19-i">KAFKA CALLS IT A TRANSACTION. WHOEVER READS THE<br>RESULTS MUST ASK FOR FINISHED WORK ONLY:<br><b>isolation.level=read_committed</b>.<br>KAFKA'S JAVA READER DOES NOT, BY DEFAULT.</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    const gone = (e, at, d = 0.18) => tl.fromTo(e, { opacity: 1 }, { opacity: 0, duration: d, ease: "none", immediateRender: false }, at);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    k.drawPlate($(".plate-svg"), S, T, { mainSpread: 0.05, detSpread: 0.08 });
    k.fade(Array.from(el.querySelectorAll(".ov > .cell:not(.me), .ov > .w")), S + 0.8, 0.35);
    // the place is a message, in a list of its own
    const land = (id, at) => {
      tl.fromTo($(id), { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none" }, at - 0.4);
      tl.fromTo($(id), { x: 34, y: -130 }, { x: 0, y: 0, duration: 0.42, ease: "power3.in" }, at - 0.4);
    };
    k.rise($("#s19-l2"), w("place") - 0.2, { y: 10, dur: 0.4 });
    land("#s19-p", w("message") + 0.05);
    k.rise($("#s19-t1"), w("just") - 0.1, { y: 16, dur: 0.5 });
    k.rise($("#s19-co"), w("another", 1) - 0.1, { y: 8, dur: 0.4 });
    // the result is a message too
    k.rise($("#s19-l1"), w("result") - 0.2, { y: 10, dur: 0.4 });
    land("#s19-r", w("message", 1) + 0.05);
    // one clip over both
    const c = w("both") - 0.1;
    gone($("#s19-t1"), c - 0.25);
    tl.fromTo($("#s19-clip"), { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none" }, c - 0.35);
    tl.fromTo($("#s19-clip"), { x: 60, y: -190 }, { x: 0, y: 0, duration: 0.42, ease: "power3.in" }, c - 0.35);
    k.rise($("#s19-t2"), c, { y: 16, dur: 0.45 });
    // or neither
    const n = w("neither") - 0.08, pair = [$("#s19-r"), $("#s19-p")];
    k.rise($("#s19-t3"), w("or") - 0.02, { y: 16, dur: 0.45 });
    tl.fromTo($("#s19-gh"), { opacity: 0 }, { opacity: 1, duration: 0.05, ease: "none" }, n);
    tl.fromTo(pair, { opacity: 1 }, { opacity: 0, duration: 0.18, ease: "none", immediateRender: false }, n);
    tl.fromTo(pair, { opacity: 0 }, { opacity: 1, duration: 0.18, ease: "none", immediateRender: false }, w("That's") + 0.05);
    // and its name
    gone([$("#s19-t2"), $("#s19-t3")], w("called") - 0.1);
    k.rise($("#s19-o"), w("exactly") - 0.2, { y: 26, dur: 0.55 });
    k.rise($("#s19-i"), w("once") - 0.15, { y: 10, dur: 0.4 });
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("message") + 0.05, vol: 0.22 },
      { name: "tick", at: ctx.word("message", 1) + 0.05, vol: 0.22 },
      { name: "lock", at: ctx.word("both") - 0.04, vol: 0.34 },
    ];
  },
};
