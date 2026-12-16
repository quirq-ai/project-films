// 02 · It has its own name, its own files, only two programs. The camera is inside the dashed
// screen now: one pane for each thing it claims, every line as the lab's shell printed it, and
// then the one answer that does not fit a new computer.

import { keyedCss, tagCss } from "./_mount.mjs";
import { termCss } from "./_term.mjs";
import { dashed, roundRect } from "../../assets/plates/src/dashes.mjs";

const pane = (ctx, id, x, w, head, cmd, rows) => `<div class="pane" id="s02-${id}" style="left:${x}px;width:${w}px"><div class="head">${head}</div><div class="term"><div class="body"><div class="ln"><span class="ps">/ # </span><span id="s02-${id}c" data-text="${cmd}">${cmd}</span></div>${rows.map((r, i) => `<div class="ln out" id="s02-${id}${i}">${r}</div>`).join("")}</div></div></div>`;

export default {
  id: "02",
  css: `${keyedCss("#s02")}${tagCss("#s02")}${termCss("#s02", { font: 20, lh: 32, pad: 18, padX: 22 })}
#s02 .edge { position: absolute; inset: 0; overflow: visible; color: var(--ink); }
#s02 .edge path { stroke: currentColor; stroke-width: 2.4; fill: none; stroke-dasharray: 100 110; stroke-linecap: round; }
#s02 .edge .in path { stroke: var(--ink2); stroke-width: 1.3; }
#s02 .tag { left: 120px; top: 168px; }
#s02 .pane { position: absolute; top: 262px; }
#s02 .head { font: var(--display-w) 50px/1 var(--display); color: var(--ink); white-space: nowrap; margin: 0 0 18px 4px; }
#s02 .term { position: relative; height: 168px; box-shadow: none; border-width: 1.6px; }
#s02 .ask { position: absolute; left: 188px; top: 556px; width: 1544px; height: 150px; }
#s02 .ask .term { height: 150px; border-width: 2px; }
#s02 .ask .body { font-size: 33px; line-height: 50px; padding: 22px 30px; }
#s02 .ask .ln { height: 50px; }
#s02 .cur { display: inline-block; width: 19px; height: 37px; background: var(--link); vertical-align: -7px; }
#s02 .b { color: var(--link); }
#s02 .ring path { stroke-width: 3; }
#s02 .ans { position: absolute; left: 200px; top: 748px; display: flex; align-items: baseline; gap: 26px; white-space: nowrap; }
#s02 .ans b { font: var(--display-w) 92px/1 var(--display); color: var(--link); }
#s02 .ans i { font: italic var(--serif-w) 38px/1 var(--serif); color: var(--ink2); }`,
  html(ctx) {
    const e = ctx.esc;
    return `<svg class="edge" viewBox="0 0 1920 1080"><g id="s02-edge">${dashed(roundRect(130, 208, 1660, 670, 40), 17, 11).join("")}</g><g class="in" id="s02-edge2">${dashed(roundRect(148, 226, 1624, 634, 28), 9, 7).join("")}</g></svg>
<div class="tag" id="s02-tag">LOCAL RUN · ASKED FROM THE INSIDE</div>
${pane(ctx, "n", 188, 340, "Its own name", "hostname", ["0beb89ee8392"])}
${pane(ctx, "f", 548, 768, "Its own files", "ls /", ["bin    etc    lib    mnt    proc   run    srv    tmp    var", "dev    home   media  opt    root   sbin   sys    usr"].map((r) => e(r)))}
${pane(ctx, "p", 1336, 396, "Two programs", "ps", ["PID   USER     TIME  COMMAND", "    1 root      0:00 sh", "    8 root      0:00 ps"].map((r) => e(r)))}
<div class="ask" id="s02-ask"><div class="term"><div class="body"><div class="ln"><span class="ps">/ # </span><span id="s02-uc" data-text="uptime">uptime</span><span class="cur" id="s02-cur"></span></div><div class="ln" id="s02-u"> 22:35:59 <span class="b">up 4 days, 17:10</span>,  0 users,  load average: 2.44, 1.15, 0.95</div></div></div></div>
<svg class="callouts ring" viewBox="0 0 1920 1080"><path id="s02-ring" pathLength="100" d="M604,628C520,622 420,628 414,654C410,682 520,690 600,688C690,686 742,676 740,652C738,630 660,624 560,628"/></svg>
<div class="ans" id="s02-ans"><b>4 days, 17 hours</b><i id="s02-new">a new computer?</i></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    k.draw($$("#s02-edge path"), S + 0.02, 0.7, 0.7);
    k.draw($$("#s02-edge2 path"), S + 0.3, 0.6, 0.7);
    k.rise($("#s02-tag"), S + 0.1, { y: 8, dur: 0.5 });
    const show = (id, at, n, i) => {
      const p = "#s02-" + id;
      k.rise($(p + " .term"), S + 0.2 + i * 0.1, { y: 22, dur: 0.6 }); // the pane waits, empty, for its word
      k.rise($(p + " .head"), at - 0.35, { y: 14, dur: 0.5 });
      k.fade($(p + " .body"), at - 0.25, 0.2);
      k.typeOn($(p + "c"), at + 0.05, 0.25);
      for (let i = 0; i < n; i++) k.fade($("#s02-" + id + i), at + 0.4 + i * 0.1, 0.12);
    };
    show("n", w("name") - 0.2, 1, 0);
    show("f", w("files") - 0.2, 2, 1);
    show("p", w("programs") - 0.35, 3, 2);
    // the prompt is there from the start, waiting; the last question is typed into it
    k.rise($("#s02-ask"), S + 0.3, { y: 22, dur: 0.6 });
    for (let t = S + 1.1; t < w("long") - 0.6; t += 1.1) { tl.fromTo($("#s02-cur"), { opacity: 1 }, { opacity: 0, duration: 0.05, ease: "none", immediateRender: false }, t); tl.fromTo($("#s02-cur"), { opacity: 0 }, { opacity: 1, duration: 0.05, ease: "none", immediateRender: false }, t + 0.5); }
    tl.fromTo($("#s02-cur"), { opacity: 1 }, { opacity: 0, duration: 0.01, ease: "none", immediateRender: false }, w("says") - 0.06);
    tl.fromTo($("#s02-ask .term"), { borderColor: "rgba(28,27,24,.4)" }, { borderColor: "rgba(28,27,24,1)", duration: 0.4, ease: "none" }, w("ask") - 0.1);
    k.typeOn($("#s02-uc"), w("long") - 0.1, 0.5);
    k.fade($("#s02-u"), w("says") - 0.05, 0.15);
    k.draw([$("#s02-ring")], w("over") - 0.05, 0.7, 0);
    k.rise($("#s02-ans"), w("four") - 0.1, { y: 18, dur: 0.6 });
    k.fade($("#s02-new"), w("four") + 0.35, 0.35);
    tl.fromTo($$(".pane"), { opacity: 1 }, { opacity: 0.42, duration: 0.8, ease: "none", immediateRender: false }, w("says") - 0.1);
  },
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.word("name") - 0.15, vol: 0.2 }, { name: "keys", at: ctx.word("files") - 0.15, vol: 0.2 }, { name: "keys", at: ctx.word("programs") - 0.3, vol: 0.2 },
      { name: "keys", at: ctx.word("long") - 0.1, vol: 0.28 }, { name: "pencil", at: ctx.word("over") - 0.05, vol: 0.22 },
    ];
  },
};
