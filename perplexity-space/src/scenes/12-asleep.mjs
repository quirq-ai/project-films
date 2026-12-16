// 12 · A computer becomes a file. Night. Nobody calls; the memory is still taken. The line under the box runs to
// six hours, then the memory and what changed on the disk go into two files, the row changes its word, and the
// computer is an empty place. Sizes from our own stand-in (lab/out.txt, section 3), the rest from the source.

import { WIDE, B, at, rectAt } from "./_mount.mjs";
import { S, storeCss, row, filesText, cell } from "./_store.mjs";
import { screen, board } from "./_parts.mjs";

const b = S.box, [mx, my, mw, mh] = rectAt(b, B.MEM), [dx, dy, dw, dh] = rectAt(b, B.DSK);
const X0 = b.x + 12, X1 = b.x + B.W * b.s - 12, Y = 688;

export default {
  id: "12",
  css: `${storeCss("#s12")}
#s12 .bay { stroke-width: 3.6; }
#s12 .tl { stroke: var(--muted); stroke-width: 2.2; }
#s12 .tp { stroke-width: 5; }
#s12 .tx { fill: var(--ink2); font-size: 17px; }
#s12 .wait { position: absolute; left: 540px; top: 846px; width: 608px; text-align: center; font: italic var(--serif-w) 30px/1.1 var(--serif); color: var(--ink2); white-space: nowrap; }
#s12 .wait b { font-weight: var(--serif-w); color: var(--link); }
#s12 .still { position: absolute; left: 1236px; top: 396px; font: italic var(--serif-w) 30px/1.1 var(--serif); color: var(--link); white-space: nowrap; }
`,
  html(ctx) {
    const p = `class="dr bay" pathLength="100"`, n = 6, st = (X1 - X0) / n;
    return `${ctx.fig(10, "FROM THE SOURCE · FILE SIZES FROM OUR LOCAL RUN, NOT SPACE")}
<div class="head" id="s12-h">A computer becomes a file</div>
<div class="pw" id="s12-pw">${ctx.plate("store")}</div>
${board("s12", [["r1", "send 12", "total 12"], ["r2", "send 20", "total 32"], ["r3", "send  8", "total 40"]])}
${row("s12", [["run", "running"], ["sus", "suspended", 1]])}
<div class="pw"><svg class="ov" viewBox="0 0 1600 1000">
  <g id="s12-scr">${screen(b, "s12", { t40: 40 })}</g>
  <path ${p} id="s12-bm" d="M${mx} ${my}h${mw}v${mh}h${-mw}Z"/><path ${p} id="s12-bd" d="M${dx} ${dy}h${dw}v${dh}h${-dw}Z"/>
  <path class="dr" pathLength="100" id="s12-sl" style="stroke-width:2.2" d="M${mx + mw + 4} ${my + mh / 2}H1050"/>
  ${filesText("s12")}
  ${cell("s12")}
  <g id="s12-time"><path class="tl" d="M${X0} ${Y}H${X1}${Array.from({ length: n + 1 }, (_, i) => `M${(X0 + i * st).toFixed(1)} ${Y - 8}v16`).join("")}"/><path class="dr tp" pathLength="100" id="s12-tp" d="M${X0} ${Y}H${X1}"/></g>
</svg></div>
<div class="still" id="s12-still">its memory is still taken</div>
<div class="wait" id="s12-wait"><b id="s12-six">6 hours</b> without access or commands</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    const svg = $(".plate-svg"), G = (key) => svg.querySelector(".K-" + key);
    const sh = (n) => Array.from(n.querySelectorAll("path,rect,circle,line"));
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.05);
    k.rise($("#s12-h"), S + 0.05, { y: 14, dur: 0.5 });
    tl.fromTo([$("#s12-pw"), $("#s12-scr")], { opacity: 0.3 }, { opacity: 1, duration: 0.6, ease: "none" }, S);
    k.rise([$("#s12-b"), $("#s12-db")], S + 0.1, { y: 14, dur: 0.5, stagger: 0.1 });
    k.fade([G("hole1"), G("hole2")], S + 0.4, 0.5);
    G("place").style.opacity = 0;
    // nobody calls, and the memory stays full
    k.draw([$("#s12-cell rect")], S + 0.3, 0.5, 0);
    k.fade($("#s12-cell"), S + 0.3, 0.2);
    const i = w("idle") - 0.1, z = w("hours");
    k.fade($("#s12-time"), w("Then") + 0.1, 0.4);
    k.rise($("#s12-wait"), w("Then") + 0.2, { y: 10, dur: 0.5 });
    k.draw([$("#s12-tp")], w("nobody"), z - w("nobody"), 0, "none");
    k.draw([$("#s12-bm")], w("still") - 0.1, 0.6, 0);
    k.draw([$("#s12-sl")], w("still") + 0.1, 0.4, 0);
    k.rise($("#s12-still"), w("still") - 0.1, { y: 10, dur: 0.5 });
    // six hours later: into two files
    const m = w("memory", 1) - 0.1, d = w("disk") - 0.1;
    tl.fromTo([$("#s12-still"), $("#s12-sl")], { opacity: 1 }, { opacity: 0, duration: 0.4, ease: "none", immediateRender: false }, w("saves") - 0.4);
    tl.fromTo(G("mem"), { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none" }, m - 0.2);
    k.draw(sh(G("mem")), m - 0.2, 0.5, 0.15);
    tl.fromTo($("#s12-cell"), { x: 0, y: 0 }, { x: 406.7, y: 150.7, duration: 0.7, ease: "power3.inOut", immediateRender: false }, m - 0.25);
    k.fade($("#s12-f1"), m + 0.2, 0.3);
    k.draw([$("#s12-bd")], d - 0.15, 0.3, 0);
    tl.fromTo(G("dsk"), { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none" }, d - 0.05);
    k.draw(sh(G("dsk")), d - 0.05, 0.5, 0.15);
    k.fade($("#s12-f2"), d + 0.3, 0.3);
    tl.fromTo([G("hole1"), G("hole2")], { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false, stagger: d - m }, m + 0.2);
    // and the computer is gone
    const g = w("computer", 1) - 0.1;
    tl.fromTo([G("box"), $("#s12-scr"), $("#s12-bm"), $("#s12-bd"), $("#s12-time"), $("#s12-wait")], { opacity: 1 }, { opacity: 0, duration: 0.9, ease: "power1.in", immediateRender: false }, g);
    tl.fromTo(G("place"), { opacity: 0 }, { opacity: 1, duration: 0.6, ease: "none" }, g + 0.5);
    tl.fromTo($("#s12-run"), { opacity: 1 }, { opacity: 0, duration: 0.15, ease: "none" }, g);
    k.fade($("#s12-sus"), g + 0.05, 0.2);
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("hours"), vol: 0.2 },
      { name: "page", at: ctx.word("memory", 1), vol: 0.24 },
      { name: "page", at: ctx.word("disk"), vol: 0.2 },
      { name: "seal", at: ctx.word("gone"), vol: 0.22 },
    ];
  },
};
