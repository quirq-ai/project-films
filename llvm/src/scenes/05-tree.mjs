// 05 · A tree says what belongs where. The 41 words stand in a row, and the row cannot say whether
// the adding is in the loop or after it. On "go" 23 of them fly to their place in clang's tree
// (tree.mjs, lab/out.txt step 3), the 18 signs and types fade, and six reads appear that nobody
// wrote. The += and all it needs then hang from the loop in the accent.

import { PL, at, box, keyedCss, run } from "./_mount.mjs";
import { ROW, TILES } from "./_row.mjs";
import { ADDING, NODES, pos } from "../../assets/plates/src/tree-geo.mjs";

const home = new Map(NODES.filter((n) => n.tok !== null).map((n) => [n.tok, n]));

export default {
  id: "05",
  css: `${keyedCss("#s05")}
#s05 .pw { position: absolute; ${box(PL)}; }
#s05 .plate-tree .K-e0, #s05 .plate-tree .K-e1, #s05 .plate-tree .K-e2, #s05 .plate-tree .K-e3, #s05 .plate-tree .K-e4, #s05 .plate-tree .K-e5, #s05 .plate-tree .K-e6, #s05 .plate-tree .K-e7 { color: var(--ink2); }
#s05 .plate-tree .K-adde, #s05 .plate-tree .K-addn, #s05 .plate-tree .K-loop, #s05 .plate-tree .K-again { color: var(--link); }
#s05 .plate-tree .K-kinds text { fill: var(--muted); }
#s05 .plate-tree .K-words { display: none; }
#s05 .wt { position: absolute; top: ${ROW.y}px; height: ${ROW.h}px; box-sizing: border-box; display: grid; place-items: center; font: 500 22px/1 "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink); }
#s05 .wt u { position: absolute; inset: 0; border: 2px solid var(--line); border-radius: 6px; background: var(--surface); text-decoration: none; }
#s05 .wt span { position: relative; white-space: pre; }
#s05 .wt .late { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); opacity: 0; }
#s05 .qs { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke: var(--link); stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; }
#s05 .qs path { stroke-dasharray: 100 110; }
#s05 .qt { position: absolute; left: 560px; width: 800px; top: 628px; text-align: center; font: italic var(--serif-w) 62px/1.1 var(--serif); color: var(--link); white-space: nowrap; }
#s05 .ag { position: absolute; left: 760px; width: 388px; top: 712px; text-align: right; font: italic var(--serif-w) 37px/1.12 var(--serif); color: var(--link); white-space: nowrap; }
#s05 .cap { width: 400px; bottom: 206px; }
#s05 .cap .cap-big { font-size: 190px; }
#s05 .cap .cap-line { max-width: 400px; }
#s05 .ex { position: absolute; left: 620px; top: 854px; font: 400 18px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--muted); white-space: nowrap; }
`,
  html(ctx) {
    const tiles = TILES.map((t, i) => {
      const n = home.get(i), late = { "{": "{ }", "[": "[ ]" }[t.w];
      const to = n ? at(...pos(n)) : null;
      const d = n ? ` data-l="${n.level}" data-x="${(to[0] - (t.x + t.width / 2)).toFixed(1)}" data-y="${(to[1] - (ROW.y + ROW.h / 2)).toFixed(1)}"${ADDING.has(n.id) ? ' data-add="1"' : ""}` : "";
      return `<div class="wt" id="s05-w${i}"${d} style="left:${t.x}px;width:${t.width.toFixed(1)}px"><u></u><span${late ? ' class="early"' : ""}>${ctx.esc(t.w)}</span>${late ? `<span class="late">${late}</span>` : ""}</div>`;
    }).join("");
    // a bracket under `s += a[i];`, and the question it asks of the loop
    const l = TILES[30].x + 2, r = TILES[36].x + TILES[36].width - 2, b = (l + r) / 2, a = TILES[16].x + TILES[16].width / 2, y = ROW.y + ROW.h + 12;
    return `${ctx.fig(3, run("-ast-dump"))}
<div class="pw" id="s05-pw">${ctx.plate("tree").replace('class="K K-words"', 'data-layout-ignore class="K K-words"')}</div>
<svg class="qs" viewBox="0 0 1920 1080"><path pathLength="100" id="s05-q0" d="M${l.toFixed(1)} ${y}V${y + 16}H${r.toFixed(1)}V${y}"/><path pathLength="100" id="s05-q" d="M${b.toFixed(1)} ${y + 18}C${b.toFixed(1)} ${y + 160} ${a.toFixed(1)} ${y + 160} ${a.toFixed(1)} ${y + 6}"/><path pathLength="100" id="s05-q1" d="M${(a - 12).toFixed(1)} ${y + 20}L${a.toFixed(1)} ${y + 2}L${(a + 12).toFixed(1)} ${y + 20}"/></svg>
<div class="qt" id="s05-qt">in the loop, or after it?</div>
${tiles}
<div class="ag" id="s05-ag">again, for<br>every number</div>
${ctx.cap("s05", { big: "29", unit: "PARTS", title: "A tree", line: "23 words, and 6 reads that clang adds itself" })}
<div class="ex" id="s05-ex">CLANG CUTS AND BUILDS AT ONCE, ONE WORD AFTER ANOTHER</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const svg = $(".plate-tree");
    const shapes = (key) => Array.from(svg.querySelectorAll(".K-" + key + " path,.K-" + key + " rect,.K-" + key + " circle"));
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    const tiles = $$(".wt");
    tl.fromTo(tiles, { opacity: 0, x: 0, y: -14 }, { opacity: 1, y: 0, duration: 0.3, ease: "power2.out", stagger: 0.008 }, S);
    // what the row cannot say
    k.draw([$("#s05-q0")], w("doesn't") - 0.1, 0.4, 0);
    tl.fromTo([$("#s05-w16"), ...[30, 31, 32, 33, 34, 35, 36].map((i) => $("#s05-w" + i))], { color: "var(--ink)" }, { color: "var(--link)", duration: 0.2, ease: "none" }, w("doesn't") - 0.1);
    k.draw([$("#s05-q")], w("say") - 0.1, 0.65, 0);
    k.draw([$("#s05-q1")], w("say") + 0.45, 0.25, 0);
    k.rise($("#s05-qt"), w("say") - 0.1, { y: 14, dur: 0.45 });
    const t0 = w("go") - 0.15;
    tl.fromTo([$(".qs"), $("#s05-qt")], { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, t0 - 0.2);
    tl.fromTo([$("#s05-w16"), ...[30, 31, 32, 33, 34, 35, 36].map((i) => $("#s05-w" + i))], { color: "var(--link)" }, { color: "var(--ink)", duration: 0.2, ease: "none", immediateRender: false }, t0);
    // the row lets go: words to their places, level by level
    k.drawPlate(svg, t0 - 0.3, 1.2, {});
    tiles.forEach((t) => {
      const box = t.querySelector("u"), early = t.querySelector(".early"), late = t.querySelector(".late");
      if (t.dataset.l === undefined) {
        tl.fromTo(t, { opacity: 1, y: 0 }, { opacity: 0, y: 26, duration: 0.45, ease: "power1.in", immediateRender: false }, t0 + 0.02 * (+t.id.slice(5) % 7));
        return;
      }
      const at = t0 + t.dataset.l * 0.13;
      tl.fromTo(t, { x: 0, y: 0 }, { x: +t.dataset.x, y: +t.dataset.y, duration: 0.8, ease: "power3.inOut", immediateRender: false }, at);
      tl.fromTo(box, { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none" }, at + 0.5);
      if (late) {
        tl.fromTo(early, { opacity: 1 }, { opacity: 0, duration: 0.12, ease: "none" }, at + 0.72);
        tl.fromTo(late, { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none" }, at + 0.72);
      }
    });
    for (let l = 0; l < 8; l++) {
      k.draw(shapes("n" + l), t0 + l * 0.13 + 0.5, 0.35, 0.1);
      if (l) k.draw(shapes("e" + l), t0 + l * 0.13 + 0.3, 0.4, 0.15);
    }
    k.capBlock("s05", w("tree") - 0.1);
    k.counter(w("tree"), "PARTS OF A TREE", 29, 0.3);
    tl.fromTo(Array.from(svg.querySelectorAll(".K-kinds text")), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: 0.07 }, w("tree") + 0.55);
    k.fade($("#s05-ex"), w("Now"), 0.5);
    // the adding hangs under the loop
    const add = w("adding") - 0.1;
    k.draw(shapes("addn"), add, 0.45, 0.4);
    tl.fromTo(tiles.filter((t) => t.dataset.add), { color: "var(--ink)" }, { color: "var(--link)", duration: 0.2, ease: "none", stagger: 0.04, immediateRender: false }, add);
    k.draw(shapes("adde").slice().reverse(), w("hangs") - 0.1, 0.5, 0.35);
    k.draw(shapes("loop"), w("loop") - 0.15, 0.5, 0);
    k.draw(shapes("again"), w("that's") - 0.05, 0.6, 0);
    k.rise($("#s05-ag"), w("that's") + 0.15, { y: 10, dur: 0.45 });
  },
  sfx(ctx) {
    return [
      { name: "whoosh", at: ctx.word("go"), vol: 0.12 },
      { name: "seal", at: ctx.word("tree") + 0.35, vol: 0.2 },
      { name: "tick", at: ctx.word("adding"), vol: 0.16 },
      { name: "tick", at: ctx.word("loop"), vol: 0.2 },
    ];
  },
};
