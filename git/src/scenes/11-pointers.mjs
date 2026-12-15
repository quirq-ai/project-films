// 11 · All that ever changes. The whole machine in one picture: three small files on the left,
// each pointing (HEAD at a branch, the branch at a commit, the index at the files of the next
// commit), and on the right the store with its eight objects, which never change. Contents from
// lab/out.txt, step 4; the arrows end on the drawers those names really live in.

import { CAB, box, drawerAt, keyedCss } from "./_mount.mjs";

const X = 120, W = 520;
const F = { head: [232, 112], main: [418, 112], index: [604, 152] }; // top, height
const R = X + W;

export default {
  id: "11",
  css: `${keyedCss("#s11")}
#s11 .pw { position: absolute; ${box(CAB)}; }
#s11 .fl { position: absolute; left: ${X}px; width: ${W}px; background: var(--surface); border: 2.5px solid var(--link); border-radius: 12px; box-shadow: 0 24px 50px -28px rgba(28,27,24,.4); font: 400 25px/1 "JetBrains Mono", monospace; color: var(--ink); }
#s11 .fl .h { position: absolute; left: 24px; top: 18px; font: 600 23px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--link); white-space: nowrap; }
#s11 .fl .r { position: absolute; left: 24px; right: 24px; display: flex; justify-content: space-between; white-space: nowrap; }
#s11 .wire { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke: var(--link); stroke-width: 3.2; stroke-linecap: round; stroke-linejoin: round; }
#s11 .wire path { stroke-dasharray: 100 110; }
#s11 .foot { position: absolute; top: 822px; font: italic var(--serif-w) 38px/1.1 var(--serif); white-space: nowrap; }
#s11 .f1 { left: ${X}px; color: var(--link); }
#s11 .f2 { left: 1042px; color: var(--ink2); }
#s11 .br { position: absolute; left: ${X}px; top: 800px; width: ${W}px; height: 3px; background: var(--link); transform-origin: 0 50%; }
#s11 .br2 { position: absolute; left: 1042px; top: 800px; width: 714px; height: 3px; background: var(--ink2); transform-origin: 0 50%; }
`,
  html(ctx) {
    const p = `pathLength="100"`;
    const wire = (id, x1, y1, h, bend = 0) => {
      const [x2, y2] = drawerAt(h), ex = x2 - 26;
      return `<path ${p} id="s11-${id}" d="M${x1} ${y1}C${x1 + 150 + bend} ${y1} ${ex - 190} ${y2} ${ex} ${y2}M${ex - 15} ${y2 - 10}L${ex} ${y2}L${ex - 15} ${y2 + 10}"/>`;
    };
    const [hy, hh] = F.head, [my, mh] = F.main, [iy] = F.index;
    return `${ctx.fig(7, "LOCAL RUN · THE WHOLE MACHINE")}
<div class="pw" id="s11-pw">${ctx.plate("cabinet")}</div>
<svg class="wire" viewBox="0 0 1920 1080">
  <path ${p} id="s11-a0" d="M${X + 60} ${hy + hh + 6}V${my - 10}M${X + 50} ${my - 26}L${X + 60} ${my - 10}L${X + 70} ${my - 26}"/>
  ${wire("a1", R + 8, my + mh / 2, "7d", 40)}
  ${wire("a2", R + 8, iy + 72, "80")}
  ${wire("a3", R + 8, iy + 112, "31", -40)}
</svg>
<div class="fl" id="s11-head" style="top:${hy}px;height:${hh}px"><div class="h">HEAD</div><div class="r" style="top:64px"><span>ref: refs/heads/main</span></div></div>
<div class="fl" id="s11-main" style="top:${my}px;height:${mh}px"><div class="h">refs/heads/main</div><div class="r" style="top:64px"><span>7d77d7357c1b90ef…</span></div></div>
<div class="fl" id="s11-index" style="top:${iy}px;height:${F.index[1]}px"><div class="h">index</div><div class="r" style="top:62px"><span>README</span><span>8048f6b</span></div><div class="r" style="top:102px"><span>src/main.c</span><span>31dbf45</span></div></div>
<div class="br" id="s11-b1"></div><div class="br2" id="s11-b2"></div>
<div class="foot f1" id="s11-f1">the few files that change</div><div class="foot f2" id="s11-f2">eight objects that never do</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    const svg = $(".plate-svg");
    const have = ["ce", "31", "76", "9b", "91", "80", "d3", "7d"];
    svg.querySelectorAll(".K").forEach((g) => (g.style.display = have.some((h) => g.classList.contains("K-d-" + h)) ? "" : "none"));
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    k.drawPlate(svg, S, T, { lbl: 0.9, mainSpread: 0.08, detSpread: 0.1 });
    have.forEach((h, i) => {
      const g = svg.querySelector(".K-d-" + h);
      tl.fromTo(g, { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, S + 1.3 + i * 0.06);
      k.draw(Array.from(g.querySelectorAll("rect")), S + 1.3 + i * 0.06, 0.4, 0);
      tl.fromTo(Array.from(g.querySelectorAll("text")), { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none" }, S + 1.45 + i * 0.06);
    });
    k.rise($("#s11-main"), S + 0.05, { y: 16, dur: 0.5 });
    k.draw([$("#s11-a1")], S + 1.5, 0.7, 0);
    k.rise($("#s11-head"), w("HEAD") - 0.35, { y: 16, dur: 0.5 });
    k.draw([$("#s11-a0")], w("branch") - 0.1, 0.4, 0);
    k.rise($("#s11-index"), w("index") - 0.2, { y: 16, dur: 0.5 });
    k.draw([$("#s11-a2"), $("#s11-a3")], w("next") - 0.1, 0.7, 0.4);
    k.strike($("#s11-b1"), w("handful") - 0.1, 0.7, 0);
    k.rise($("#s11-f1"), w("handful") + 0.1, { y: 12, dur: 0.5 });
    k.strike($("#s11-b2"), w("ever") - 0.3, 0.7, 0);
    k.rise($("#s11-f2"), w("ever") - 0.1, { y: 12, dur: 0.5 });
    k.pulseMeter(w("ever") - 0.2, 1.8);
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("HEAD"), vol: 0.15 },
      { name: "tick", at: ctx.word("index"), vol: 0.15 },
      { name: "seal", at: ctx.word("ever"), vol: 0.18 },
    ];
  },
};
