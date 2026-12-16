// 13 · Three names, one error. The third name goes to its shelf and cp starts. On the left is bash's
// own record of the run, exactly as the lab printed it; on the right is what cp makes of three
// names: the last one should be a folder for the others. It is not, and that is the error.

import { stage, stageCss, glass, staged } from "./_stage.mjs";
import { smallCss, nameCss, name, shelfTop } from "./_bench.mjs";
import { termCss, termCard } from "./_term.mjs";

const Y3 = shelfTop(3);
// the folder the third name is asked to be: a dashed line round its shelf, with a tab
function dashed(pts, on = 12, off = 8) {
  let d = "";
  for (let i = 0; i + 1 < pts.length; i++) {
    const [x1, y1] = pts[i], [x2, y2] = pts[i + 1], L = Math.hypot(x2 - x1, y2 - y1), n = Math.max(1, Math.round(L / (on + off)));
    for (let j = 0; j < n; j++) { const a = j / n, b = (j + on / (on + off)) / n; d += `M${(x1 + (x2 - x1) * a).toFixed(1)} ${(y1 + (y2 - y1) * a).toFixed(1)}L${(x1 + (x2 - x1) * b).toFixed(1)} ${(y1 + (y2 - y1) * b).toFixed(1)}`; }
  }
  return d;
}
const folder = dashed([[1264, Y3 - 3], [1274, Y3 - 12], [1420, Y3 - 12], [1430, Y3 - 3], [1736, Y3 - 3], [1736, Y3 + 63], [1264, Y3 + 63], [1264, Y3 - 3]]);

export default {
  id: "13",
  css: `${stageCss("#s13")}${smallCss("#s13")}${nameCss("#s13")}${termCss("#s13", { font: 28, lh: 54, pad: 18, padX: 28 })}
#s13 .t { left: 134px; top: 486px; width: 800px; }
#s13 .lin { left: 134px; top: 762px; }
#s13 .slit { position: absolute; left: calc(50% - 50px); top: -5px; bottom: -5px; width: 8px; box-sizing: border-box; background: var(--bg); border: solid var(--link); border-width: 0 2.4px; }
#s13 .sd { position: absolute; right: 734px; text-align: right; font: italic var(--serif-w) 38px/1.12 var(--serif); color: var(--link); white-space: nowrap; }
#s13 .one { top: 588px; } #s13 .fol { top: ${Y3 - 9}px; }
#s13 .fol u { position: absolute; left: -8px; right: -8px; top: 24px; height: 4px; background: var(--ink); transform-origin: 0 50%; }
#s13 .ct { position: absolute; left: 1277px; width: 34px; height: 34px; box-sizing: border-box; border-radius: 50%; background: var(--link); color: var(--surface); text-align: center; font: 600 21px/34px "JetBrains Mono", monospace; }
#s13 #s13-wl-echo, #s13 #s13-wl-saved { color: var(--ink2); }
#s13 .x { stroke: var(--ink); stroke-width: 5; }`,
  html(ctx) {
    return `${ctx.fig(9, "BASH · CP STARTS")}
${stage(ctx, "s13", { words: ["cp", "bare", "quoted", "echo", "saved"], labels: { bare: "two words", quoted: "one word" }, frame: true, soft: [16, 21, 26], patch: [["bare", 3, 7, `my notes.txt<u class="slit"></u>`, 22], ["date", 10, 25, "16 Dec", 38], ["again", 27, 31, "my notes.txt", 22]] })}
<div class="wl" id="s13-never" style="left:1589px">never runs</div>
<div class="term t" id="s13-t">${termCard("s13", { note: "WHAT RAN, IN ORDER", lines: [["o2", "++ date '+%d %b'"], ["o", "+ cp my notes.txt '16 Dec my notes.txt'", "my", "notes.txt", "'16 Dec my notes.txt'"], ["o", "cp: 16 Dec my notes.txt is not a directory", "is not a directory"]] })}</div>
<div class="small lin" id="s13-lin">LINUX WORDS THIS ERROR DIFFERENTLY</div>
<div class="pw" id="s13-pr">${ctx.plate("press")}</div>
<div class="st" id="s13-st">NOT STARTED</div><div class="st" id="s13-ru">RUNNING</div><div class="st" id="s13-er">STOPPED</div>
${name("s13-n1", 1, "my")}${name("s13-n2", 2, "notes.txt")}${name("s13-n3", 3, "16 Dec my notes.txt")}
${[1, 2, 3].map((n) => `<div class="ct" id="s13-k${n}" style="top:${shelfTop(n) + 12}px" data-layout-allow-overlap>${n}</div>`).join("")}
<svg class="ov"><path id="s13-br" pathLength="100" stroke="var(--link)" stroke-width="3" d="M1208 ${shelfTop(1) + 4}H1198V${shelfTop(2) + 54}H1208"/>
<path id="s13-fo" pathLength="100" stroke="var(--link)" stroke-width="3.4" d="${folder}"/>
<g id="s13-arr"><path id="s13-a1" pathLength="100" stroke="var(--link)" stroke-width="3" d="M1396 ${shelfTop(1) + 29}H1690V${Y3 - 16}M1681 ${Y3 - 26}L1690 ${Y3 - 16}L1699 ${Y3 - 26}"/><path id="s13-a2" pathLength="100" stroke="var(--link)" stroke-width="3" d="M1524 ${shelfTop(2) + 29}H1640V${Y3 - 16}M1631 ${Y3 - 26}L1640 ${Y3 - 16}L1649 ${Y3 - 26}"/></g></svg>
<div class="sd one" id="s13-one">one name,<br>cut in two</div>
<div class="sd fol" id="s13-fol">a folder?<u id="s13-no"></u></div>
${glass("s13", { n: 2, pairs: [[34.5, "&&"]] })}`;
  },
  motion: staged((tl, S, T, k, seg, el, G) => {
    const { own, w } = G;
    G.start(32);
    G.go(34.5, S + 0.1, 0.4); // it waits at the hinge: the second command only runs if this one works
    const bar = own("pr").querySelector(".K-bar");
    // the third name goes to its shelf
    tl.fromTo(own("n3"), { x: 606 - 1318, y: 690 - 715, scale: 1.4, transformOrigin: "0 0" }, { x: 0, y: 0, scale: 1, duration: 0.55, ease: "power3.inOut" }, S + 0.02);
    tl.fromTo(own("t"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }, S + 0.4);
    // cp starts
    const st = w("starts") - 0.08;
    const swap = (a, b, t) => { tl.fromTo(own(a), { opacity: 1 }, { opacity: 0, duration: 0.1, ease: "none", immediateRender: false }, t); tl.fromTo(own(b), { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none" }, t + 0.06); };
    swap("st", "ru", st);
    for (let i = 0; i < 6; i++) tl.fromTo(bar, { scaleX: i % 2 ? -1 : 1, svgOrigin: "1500 450" }, { scaleX: i % 2 ? 1 : -1, duration: 0.26, ease: "sine.inOut", immediateRender: i === 0 }, st + i * 0.26);
    tl.fromTo(own("l1"), { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none" }, st + 0.1);
    // with three names: the record and the shelves are counted together
    [0, 1, 2].forEach((i) => {
      const t = w("three") + i * 0.26;
      k.pop(own("k" + (i + 1)), t, { from: 0.4, dur: 0.3 });
      k.strike([own("u1-" + i)], t, 0.3);
    });
    k.draw([own("br")], w("instead") - 0.05, 0.5, 0);
    G.in(own("one"), w("instead") + 0.1, { y: 10, dur: 0.45 });
    // the last one should be a folder, to put the others in
    k.draw([own("fo")], w("last") - 0.1, 1, 0, "power1.inOut");
    G.in(own("fol"), w("folder") - 0.2, { y: 10, dur: 0.45 });
    k.draw([own("a1")], w("put") - 0.05, 0.6, 0);
    k.draw([own("a2")], w("others") - 0.1, 0.5, 0);
    // it isn't one
    const no = w("isn't") - 0.04;
    swap("ru", "er", no);
    k.strike([own("no")], no, 0.3);
    tl.fromTo(own("l2"), { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none" }, no + 0.1);
    tl.fromTo([own("fo"), own("arr")], { opacity: 1 }, { opacity: 0.28, duration: 0.3, ease: "none", immediateRender: false }, no + 0.1);
    G.in(own("lin"), no + 0.35, { y: 10, dur: 0.45 });
    k.strike([own("u2-0")], w("That's") - 0.05, 0.5);
    // and so the second command's turn never comes
    tl.fromTo(G.$$(".run .c").filter((c) => { const n = Number(c.id.split("-c")[1]); return n >= 37; }), { opacity: 1 }, { opacity: 0.3, duration: 0.5, ease: "none", immediateRender: false }, w("That's") - 0.2);
    tl.fromTo(own("never"), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none" }, w("That's") - 0.15);
  }),
  sfx(ctx) {
    return [
      { name: "page", at: ctx.seg.start + 0.2, vol: 0.14 },
      { name: "lock", at: ctx.word("starts"), vol: 0.24 },
      { name: "tick", at: ctx.word("three"), vol: 0.16 },
      { name: "tick", at: ctx.word("three") + 0.26, vol: 0.16 },
      { name: "tick", at: ctx.word("three") + 0.52, vol: 0.16 },
      { name: "pencil", at: ctx.word("last"), vol: 0.14 },
      { name: "seal", at: ctx.word("isn't"), vol: 0.28 },
    ];
  },
};
