// 04 · The file has no order. The same file, its blocks now loose on the sheet. Which comes first:
// three tags with nothing on them. The blocks trade places twice, and the plan on the right is
// asked for again and says the same thing.

import { artCss, bar, cardCss } from "./_art.mjs";
import { block } from "./_file.mjs";

const X = 120, Y = 212, W = 720, H = 650; // the sheet
export default {
  id: "04",
  css: `${artCss("#s04")}${cardCss("#s04", { font: 26, lh: 40, pad: 20, padX: 34 })}
#s04 .sheet { left: ${X}px; top: ${Y}px; width: ${W}px; height: ${H}px; }
#s04 .bk { position: absolute; left: ${X + 88}px; width: ${W - 112}px; padding: 10px 20px; border: 2px solid var(--ink); border-radius: 10px; background: var(--surface); font: 400 25px/38px "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink); box-shadow: 0 14px 30px -18px rgba(28,27,24,.45); }
#s04 .bk .ln { height: 38px; }
#s04 .bk.p { border-color: var(--link); }
#s04 .tag { position: absolute; left: ${X + 22}px; width: 46px; height: 46px; border: 2px dashed var(--ink2); border-radius: 50%; display: grid; place-items: center; font: var(--display-w) 34px/1 var(--display); color: var(--ink2); }
#s04 .hd { position: absolute; left: 950px; top: 226px; font: var(--display-w) 84px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s04 .sb { position: absolute; left: 954px; top: 330px; font: italic var(--serif-w) 40px/1 var(--serif); color: var(--ink2); white-space: nowrap; }
#s04 .run { left: 950px; width: 846px; height: 160px; }
#s04 .run .body { font-size: 29px; padding: 14px 30px; line-height: 44px; }
#s04 .run .ln { height: 44px; }
#s04 .same { position: absolute; left: 950px; top: 628px; width: 846px; display: flex; align-items: center; justify-content: center; gap: 26px; font: italic var(--serif-w) 40px/1 var(--serif); color: var(--link); }
#s04 .same b { font: var(--display-w) 84px/60px var(--display); }
`,
  html(ctx) {
    const run = (p, top, label) => `<div class="term run" id="s04-${p}" style="top:${top}px">${bar(label)}<div class="body"><div class="ln"><span class="ps">$ </span>terraform plan</div><div class="ln" id="s04-${p}l">Plan: 3 to add, 0 to change, 0 to destroy.</div></div></div>`;
    return `${ctx.fig(1, "EXAMPLE, FROM THE SOURCE")}
<div class="term sheet" id="s04-sheet">${bar("main.tf")}</div>
${[0, 1, 2].map((i) => `<div class="tag" id="s04-t${i}"><span id="s04-q${i}">?</span></div>`).join("")}
<div class="bk" id="s04-a" data-layout-allow-overlap>${block("db")}</div>
<div class="bk" id="s04-b" data-layout-allow-overlap>${block("photos")}</div>
<div class="bk p" id="s04-c" data-layout-allow-overlap>${block("pw")}</div>
<div class="hd" id="s04-hd">Which comes first?</div>
<div class="sb" id="s04-sb">the file doesn’t say</div>
${run("r1", 440, "THE FILE AS YOU WROTE IT")}
<div class="same" id="s04-same"><b>=</b><span>the same plan</span></div>
${run("r2", 702, "THE SAME BLOCKS, SHUFFLED")}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), w = (x, n) => k.word(seg, x, n);
    const TOP = 284, GAP = 62, h = { a: 176, b: 62, c: 176 };
    const at = (order) => { let y = TOP; const r = {}; for (const i of order) { r[i] = y; y += h[i] + GAP; } return r; };
    const o = [at(["a", "b", "c"]), at(["c", "a", "b"]), at(["b", "c", "a"])];
    const shift = { a: -14, b: 22, c: 30 };
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    tl.fromTo($("#s04-sheet"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }, S + 0.02);
    const id = { a: $("#s04-a"), b: $("#s04-b"), c: $("#s04-c") };
    for (const [i, key] of ["a", "b", "c"].entries()) {
      id[key].style.top = "0px";
      tl.fromTo(id[key], { opacity: 0, y: o[0][key] + 16, x: 0 }, { opacity: 1, y: o[0][key], x: 0, duration: 0.45, ease: "power3.out" }, S + 0.12 + i * 0.1);
    }
    // the tags keep to the three places; what stands in a place changes
    const mid = (r, order, i) => r[order[i]] + h[order[i]] / 2 - 23;
    const places = [["a", "b", "c"], ["c", "a", "b"], ["b", "c", "a"]];
    [0, 1, 2].forEach((i) => {
      const t = $("#s04-t" + i);
      t.style.top = "0px";
      tl.fromTo(t, { opacity: 0, y: mid(o[0], places[0], i) }, { opacity: 1, y: mid(o[0], places[0], i), duration: 0.35, ease: "none" }, S + 0.4 + i * 0.1);
      tl.fromTo($("#s04-q" + i), { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(2)" }, w("first") - 0.1 + i * 0.12);
    });
    k.rise($("#s04-hd"), S + 0.15, { y: 18, dur: 0.55 });
    k.rise($("#s04-sb"), w("file") - 0.05, { y: 12, dur: 0.5 });
    k.rise($("#s04-r1"), S + 0.5, { y: 18, dur: 0.5 });
    tl.fromTo($("#s04-r2"), { opacity: 0 }, { opacity: 0.32, duration: 0.5, ease: "none" }, S + 0.8);
    $("#s04-r2l").style.opacity = 0;
    // two shuffles
    const move = (from, to, t) => {
      for (const key of ["a", "b", "c"]) {
        tl.fromTo(id[key], { y: o[from][key] }, { y: o[to][key], duration: 0.8, ease: "power3.inOut", immediateRender: false }, t);
        tl.fromTo(id[key], { x: 0, rotation: 0 }, { x: shift[key], rotation: key === "a" ? -1.6 : 1.4, duration: 0.4, ease: "power2.out", immediateRender: false }, t);
        tl.fromTo(id[key], { x: shift[key], rotation: key === "a" ? -1.6 : 1.4 }, { x: 0, rotation: 0, duration: 0.4, ease: "power2.in", immediateRender: false }, t + 0.4);
      }
      [0, 1, 2].forEach((i) => tl.fromTo($("#s04-t" + i), { y: mid(o[from], places[from], i) }, { y: mid(o[to], places[to], i), duration: 0.8, ease: "power3.inOut", immediateRender: false }, t));
    };
    move(0, 1, w("Shuffle") - 0.05);
    move(1, 2, w("way") - 0.2);
    // and the same answer
    tl.fromTo($("#s04-r2"), { opacity: 0.32 }, { opacity: 1, duration: 0.35, ease: "none", immediateRender: false }, w("plan") - 0.1);
    tl.fromTo($("#s04-r2l"), { opacity: 0 }, { opacity: 1, duration: 0.08, ease: "none" }, w("plan") - 0.05);
    k.rise($("#s04-same"), w("out") - 0.1, { y: 10, dur: 0.45 });
  },
  sfx(ctx) {
    return [
      { name: "page", at: ctx.word("Shuffle"), vol: 0.26 },
      { name: "page", at: ctx.word("way") - 0.15, vol: 0.22 },
      { name: "tick", at: ctx.word("comes", 1), vol: 0.18 },
      { name: "seal", at: ctx.word("same"), vol: 0.2 },
    ];
  },
};
