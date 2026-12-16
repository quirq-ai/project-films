// 17 · Never twice. Film cans on a shelf, each as big as its file by area. The film goes through
// its own compression once more: the second can is bigger, and what it holds is a little worse.
// The small dots that were dropped (the ones the eye plate let fall) lie on the shelf, and there
// is no way back up. So the second copy goes, and the master takes the place that waited for it.

import { folderCss, folderHtml, withFolder } from "./_folder.mjs";
import { N, MB } from "./_numbers.mjs";

const R = 220, r1 = R / Math.sqrt(N.master.bytes / N.film.bytes), r2 = R / Math.sqrt(N.master.bytes / N.again.bytes);
const SH = 786, C0 = 340, C1 = 800, C2 = 1180;
const worse = (N.newer.ours - N.again.score).toFixed(1);
// the dropped dots: where they lie, and how far they fall
const DOTS = Array.from({ length: 34 }, (_, i) => { const u = ((i * 61) % 34) / 33, lay = [0, 1, 0, 2, 0, 1][i % 6]; return { x: (i < 17 ? 904 + u * 176 : 900 + u * 184) + (lay % 2) * 4, y: SH - 6 - lay * 8, first: i < 17 }; });

export default {
  id: "17",
  css: `${folderCss("#s17")}
#s17 .pw { position: absolute; left: 160px; top: 40px; width: 1600px; height: 1000px; }
#s17 .plate-svg .K { color: var(--ink); } #s17 .plate-svg .K-again { color: var(--ink); } #s17 .plate-svg .L-con circle { stroke-dasharray: 0.9 1.1; stroke: color-mix(in oklab, var(--ink) 44%, var(--bg)); stroke-width: 2; }
#s17 .c { position: absolute; width: 360px; text-align: center; white-space: nowrap; }
#s17 .c b { display: block; font: var(--display-w) 80px/1 var(--display); color: var(--ink); } #s17 .c i { display: block; margin-top: 4px; font: italic var(--serif-w) 32px/1 var(--serif); color: var(--ink2); } #s17 .c u { display: block; margin-top: 13px; text-decoration: none; font: 500 18px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--ink2); }
#s17 .ov { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke: var(--link); stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; } #s17 .ov path { stroke-dasharray: 100 110; } #s17 .ov circle { fill: var(--link); stroke: none; } #s17 .ov .x { stroke: var(--ink); stroke-width: 4.4; } #s17 .ov .ring { stroke-width: 3.4; stroke-dasharray: 100 110; fill: none; stroke: var(--link); }
#s17 .w { position: absolute; font: italic var(--serif-w) 31px/1 var(--serif); color: var(--link); white-space: nowrap; }
#s17 .g { position: absolute; left: 1400px; white-space: nowrap; display: flex; align-items: baseline; gap: 16px; } #s17 .g b { font: var(--display-w) 104px/1 var(--display); color: var(--ink); } #s17 .g i { font: italic var(--serif-w) 38px/1 var(--serif); color: var(--ink2); }
#s17 .st { position: absolute; left: ${C0 - 122}px; top: ${SH - R - 72}px; width: 244px; height: 144px; box-sizing: border-box; border: 2.4px solid var(--ink); border-radius: 6px; background: var(--surface); text-align: center; white-space: nowrap; padding-top: 18px; }
#s17 .st u { display: block; text-decoration: none; font: 600 19px/1 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--link); } #s17 .st b { display: block; margin-top: 10px; font: var(--display-w) 78px/1 var(--display); color: var(--ink); }
#s17 .sm { position: absolute; left: 268px; font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 1.6px; color: var(--ink2); white-space: nowrap; }
`,
  html(ctx) {
    const label = (id, x, r, size, what, score) => `<div class="c" id="s17-${id}" style="left:${x - 180}px;top:${(SH - 2 * r - 166).toFixed(0)}px"><b>${size}</b><i data-layout-allow-overlap>${what}</i><u>SCORE ${score.toFixed(1)}</u></div>`;
    const p = `pathLength="100"`, ay = SH - 74;
    return `${ctx.fig(12, "THREE COPIES OF ONE FILM, TO SCALE BY AREA")}${folderHtml("17", { on: ["film"] })}
<div class="pw" id="s17-pw">${ctx.plate("shelf")}</div>
${label("t1", C1, r1, `${MB(N.film.bytes)} MB`, "the film", N.newer.ours)}${label("t2", C2, r2, `${MB(N.again.bytes)} MB`, "its own way, again", N.again.score)}
<svg class="ov" viewBox="0 0 1920 1080"><path ${p} id="s17-go" d="M${(C1 + r1 + 34).toFixed(0)} ${ay}H${(C2 - r2 - 18).toFixed(0)}M${(C2 - r2 - 36).toFixed(0)} ${ay - 12}L${(C2 - r2 - 17).toFixed(0)} ${ay}L${(C2 - r2 - 36).toFixed(0)} ${ay + 12}"/>
${DOTS.map((d) => `<circle class="d${d.first ? " f" : ""}" cx="${d.x.toFixed(1)}" cy="${d.y}" r="4.2" data-up="${d.y - ay}"/>`).join("")}
<path ${p} id="s17-bk" d="M${C1 + 226} ${SH + 34}C${C1 + 226} ${SH + 92} ${C1 + 6} ${SH + 92} ${C1 + 2} ${SH + 34}M${C1 - 11} ${SH + 50}L${C1 + 2} ${SH + 32}L${C1 + 15} ${SH + 50}"/><path ${p} class="x" id="s17-x1" d="M${C1 + 92} ${SH + 57}l40 42"/><path ${p} class="x" id="s17-x2" d="M${C1 + 132} ${SH + 57}l-40 42"/>
<circle ${p} class="ring" id="s17-ring" cx="${C1}" cy="${(SH - r1).toFixed(1)}" r="${(r1 + 11).toFixed(1)}"/></svg>
<div class="w" id="s17-w" style="left:${C1 + 262}px;top:${SH + 46}px">what was dropped</div>
<div class="g" id="s17-g1" style="top:392px"><b>${N.again.percent}%</b><i>bigger</i></div>
<div class="g" id="s17-g2" style="top:514px"><b>${worse}</b><i>points worse</i></div>
<div class="g" id="s17-g3" style="top:636px"><b>${N.master.times}</b><i>times the size</i></div>
<div class="st" id="s17-st"><u>MASTER</u><b>${MB(N.master.bytes)} MB</b></div>
<div class="sm" id="s17-s1" style="top:830px">SCORE: HOW CLOSE TO THE MASTER, OF 100 (VMAF)</div>
<div class="sm" id="s17-s2" style="top:854px">THE SAME SETTINGS, AND TRUE OF SIX FILMS</div>
<div class="sm" id="s17-s3" style="top:878px">${N.cut}</div>`;
  },
  motion: withFolder("17", function (tl, S, T, k, seg, el, F) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const show = (e, at, dur = 0.3) => tl.fromTo(e, { opacity: 0 }, { opacity: 1, duration: dur, ease: "none" }, at);
    const fade = (e, at, to, dur = 0.5) => tl.fromTo(e, { opacity: 1 }, { opacity: to, duration: dur, ease: "none", immediateRender: false }, at);
    const svg = $(".plate-svg"), can = (c, at, dur = 0.5, spread = 0.4) => { const g = svg.querySelector(".K-" + c); k.draw(Array.from(g.querySelectorAll("path,circle")), at, dur, spread); return g; };
    F.dots();
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    // the shelf, the film on it, and an empty place
    tl.fromTo(svg.querySelector(".L-con circle"), { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "none" }, S + 0.5);
    k.draw(Array.from(svg.querySelectorAll(".L-main path")), S + 0.05, 0.6, 0.2);
    k.draw(Array.from(svg.querySelectorAll(".L-det path")), S + 0.35, 0.3, 0.5);
    can("ours", S + 0.15);
    k.rise($("#s17-t1"), S + 0.4, { y: 12, dur: 0.4 });
    // its own way again
    const go = w("own") - 0.1;
    k.draw([$("#s17-go")], go, 0.5, 0);
    const again = can("again", w("again") - 0.1, 0.5, 0.35);
    k.rise($("#s17-t2"), w("again") + 0.2, { y: 12, dur: 0.4 });
    k.rise($("#s17-g1"), w("bigger") - 0.1, { y: 14, dur: 0.45 });
    // a little worse: more of the fine dots fall
    const ds = $$(".ov .d"), f = w("worse") - 0.35;
    ds.forEach((d, i) => { const t = f + ((i * 7) % 34) * 0.016; tl.fromTo(d, { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none" }, t); tl.fromTo(d, { y: -Number(d.dataset.up) }, { y: 0, duration: 0.5, ease: "power2.in" }, t); });
    k.rise($("#s17-g2"), w("worse") - 0.1, { y: 14, dur: 0.45 });
    show($("#s17-s1"), w("worse") + 0.2); show($("#s17-s2"), w("worse") + 0.5); show($("#s17-s3"), S + 0.9);
    // what was dropped doesn't come back
    show($("#s17-w"), w("dropped") - 0.3, 0.3);
    k.draw([$("#s17-bk")], w("dropped"), 0.5, 0);
    k.draw([$("#s17-x1")], w("doesn't"), 0.16, 0); k.draw([$("#s17-x2")], w("doesn't") + 0.16, 0.16, 0);
    // leave it alone, and keep a master
    const a = w("leave") - 0.05;
    fade([again, $("#s17-t2"), $("#s17-go"), $("#s17-g1"), $("#s17-g2")], a, 0.26);
    k.draw([$("#s17-ring")], w("alone") - 0.15, 0.45, 0);
    can("master", w("keep") - 0.05, 0.7, 0.7);
    tl.fromTo(svg.querySelector(".L-con circle"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, w("master"));
    k.pop($("#s17-st"), w("master") + 0.05, { from: 0.8, dur: 0.4 });
    k.rise($("#s17-g3"), w("many") - 0.1, { y: 14, dur: 0.45 });
  }),
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.seg.start + 0.15, vol: 0.14 },
      { name: "pencil", at: ctx.word("again") - 0.1, vol: 0.16 },
      { name: "keys", at: ctx.word("worse"), vol: 0.14 },
      { name: "tick", at: ctx.word("doesn't") + 0.1, vol: 0.2 },
      { name: "lock", at: ctx.word("alone"), vol: 0.18 },
      { name: "seal", at: ctx.word("master"), vol: 0.24 },
    ];
  },
};
