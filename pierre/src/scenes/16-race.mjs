// 16 · As quick as two files. Two recordings of the real page, opened at the same moment and
// played at the speed they happened: all of Linux at the left, a change of two files at the
// right. A picture every tenth of a second (lab/shots.mjs; cut by .hyperframes/race.mjs), the
// lines landing at the medians of five runs each, 3.71 s and 3.67 s (lab/first.mjs). Then how
// many pieces each finished page is made of. FACTS.md, frame 16.

const M = { y: 268, w: 800, h: 375, x: [128, 992] }, SEC = 200, PX = 0.72, BX = 300;
const CELLS = 18;

export default {
  id: "16",
  css: `
#s16 .hd { position: absolute; top: 196px; font: var(--display-w) 46px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s16 .hd em { font: italic var(--serif-w) 33px/1 var(--serif); color: var(--ink2); margin-left: 16px; }
#s16 .rt { position: absolute; top: 217px; font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 1.5px; color: var(--ink2); white-space: nowrap; }
#s16 .ck { position: absolute; top: 190px; width: 200px; text-align: right; font: var(--display-w) 54px/1 var(--display); color: var(--link); white-space: nowrap; font-variant-numeric: tabular-nums; }
#s16 .mount .st { position: absolute; left: 0; top: 0; width: ${M.w}px; height: ${M.h * CELLS}px; }
#s16 .mount .fi { position: absolute; left: 0; top: 0; width: ${M.w}px; height: ${M.h}px; }
#s16 .tk { position: absolute; top: ${M.y + M.h + 32}px; width: ${M.w}px; height: 5px; background: var(--line); }
#s16 .tk i { position: absolute; top: 0; height: 5px; transform-origin: 0 50%; background: var(--ink2); }
#s16 .tk i.b { background: var(--link); }
#s16 .tl { position: absolute; top: ${M.y + M.h + 48}px; font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--ink2); white-space: nowrap; }
#s16 .tl.b { color: var(--link); }
#s16 .ph { position: absolute; left: 128px; top: 746px; font: 500 18px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--ink2); white-space: nowrap; }
#s16 .rw { position: absolute; left: 128px; font: italic var(--serif-w) 32px/44px var(--serif); color: var(--ink); white-space: nowrap; }
#s16 .tr { position: absolute; left: ${BX}px; width: ${(1645 * PX).toFixed(0)}px; height: 44px; border: 1.5px solid var(--line); border-left-color: var(--ink2); }
#s16 .bar { position: absolute; left: ${BX}px; height: 44px; transform-origin: 0 50%; background: var(--ink2); }
#s16 .bar.a { background: var(--link); }
#s16 .n { position: absolute; font: var(--display-w) 50px/44px var(--display); color: var(--ink); white-space: nowrap; }
#s16 .n.a { color: var(--link); }
#s16 .mo { position: absolute; right: 128px; top: 728px; font: italic var(--serif-w) 34px/1 var(--serif); color: var(--link); white-space: nowrap; }
`,
  html(ctx) {
    const one = (i, name, title, files, alt) => `<div class="hd" id="s16-h${i}" style="left:${M.x[i]}px">${title}<em>${files}</em></div>
<div class="rt" id="s16-r${i}t" style="right:${1920 - M.x[i] - M.w + 112}px">REAL TIME</div><div class="ck" id="s16-c${i}" style="left:${M.x[i] + M.w - 200}px">0.00 s</div>
<div class="mount" id="s16-m${i}" style="left:${M.x[i]}px;top:${M.y}px;width:${M.w}px;height:${M.h}px"><div class="shot"><img class="st" id="s16-s${i}" src="${ctx.capture(`race-${name}.png`)}" alt=""><img class="fi" id="s16-f${i}" src="${ctx.capture(`first-${name}.png`)}" alt="${alt}"></div></div>
<div class="tk" id="s16-t${i}" style="left:${M.x[i]}px"><i class="a" style="left:0;width:${2.08 * SEC}px"></i><i class="b" style="left:${2.08 * SEC}px;width:${((i ? 3.67 : 3.71) - 2.08) * SEC}px"></i></div>
<div class="tl" id="s16-a${i}" style="left:${M.x[i]}px">THE SITE ITSELF STARTING</div><div class="tl b" id="s16-b${i}" style="right:${1920 - M.x[i] - 3.71 * SEC}px">FIRST LINES</div>`;
    return `${ctx.fig(12, "MEDIANS OF FIVE ON THIS MAC, MOSTLY THE SITE STARTING · LINUX FROM DIFFSHUB'S OWN COPY")}
${one(0, "linux", "All of Linux", "76,872 files", "The first lines of the Linux change on DiffsHub's page")}
${one(1, "small", "A small change", "2 files", "The first lines of a change of two files on DiffsHub's page")}
<div class="ph" id="s16-ph">PIECES ON THE FINISHED PAGE</div>
<div class="rw" id="s16-r0" style="top:776px">All of Linux</div><div class="rw" id="s16-r1" style="top:832px">2 files</div>
<div class="tr" id="s16-e0" style="top:776px"></div><div class="tr" id="s16-e1" style="top:832px"></div>
<div class="bar a" id="s16-p0" style="top:776px;width:${(1645 * PX).toFixed(1)}px"></div><div class="bar" id="s16-p1" style="top:832px;width:${(1428 * PX).toFixed(1)}px"></div>
<div class="n a" id="s16-n0" style="left:${(BX + 1645 * PX + 20).toFixed(0)}px;top:776px">1,645</div><div class="n" id="s16-n1" style="left:${(BX + 1645 * PX + 20).toFixed(0)}px;top:832px">1,428</div>
<div class="mo" id="s16-mo">217 more pieces, for 76,870 more files</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    const t0 = S + 0.35, H = 375, END = [3.71, 3.67], AT = [[2089, 2190, 2289, 2389, 2491, 2589, 2689, 2789, 2889, 2990, 3089, 3190, 3290, 3389, 3489, 3589, 3690], [2086, 2186, 2285, 2385, 2486, 2586, 2686, 2786, 2888, 2986, 3086, 3186, 3286, 3385, 3485, 3586, 3616]];
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    for (const i of [0, 1]) {
      k.rise([$("#s16-h" + i), $("#s16-c" + i), $("#s16-r" + i + "t")], S + 0.1, { y: 14, dur: 0.4 });
      tl.fromTo($("#s16-m" + i), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }, S + 0.05);
      k.fade($("#s16-t" + i), S + 0.2, 0.3);
      // the recording, cell by cell
      AT[i].forEach((ms, j) => tl.fromTo($("#s16-s" + i), { y: -j * H }, { y: -(j + 1) * H, duration: 0.001, ease: "none", immediateRender: j === 0 }, t0 + ms / 1000));
      tl.fromTo($("#s16-f" + i), { opacity: 0 }, { opacity: 1, duration: 0.001, ease: "none" }, t0 + END[i]);
      // the same seconds as a line
      tl.fromTo($("#s16-t" + i + " .a"), { scaleX: 0 }, { scaleX: 1, duration: 2.08, ease: "none" }, t0);
      tl.fromTo($("#s16-t" + i + " .b"), { scaleX: 0 }, { scaleX: 1, duration: END[i] - 2.08, ease: "none" }, t0 + 2.08);
      k.fade($("#s16-a" + i), t0 + 0.4, 0.4);
      k.rise($("#s16-b" + i), t0 + END[i], { y: 8, dur: 0.35 });
      tl.fromTo($("#s16-c" + i), { scale: 1, transformOrigin: "100% 60%" }, { scale: 1.14, duration: 0.18, ease: "power2.out", immediateRender: false }, t0 + END[i]);
      tl.fromTo($("#s16-c" + i), { scale: 1.14, transformOrigin: "100% 60%" }, { scale: 1, duration: 0.4, ease: "power2.inOut", immediateRender: false }, t0 + END[i] + 0.3);
    }
    const c = [$("#s16-c0"), $("#s16-c1")], o = { t: S };
    tl.fromTo(o, { t: S }, { t: S + T, duration: T, ease: "none", onUpdate: () => c.forEach((e, i) => { e.textContent = Math.max(0, Math.min(END[i], o.t - t0)).toFixed(2) + " s"; }) }, S);
    // what the finished pages are made of
    k.fade([$("#s16-ph"), $("#s16-r0"), $("#s16-r1"), $("#s16-e0"), $("#s16-e1")], S + 0.5, 0.5);
    const b = [w("sixteen") - 0.15, w("fourteen") - 0.15];
    [0, 1].forEach((i) => {
      tl.fromTo($("#s16-p" + i), { scaleX: 0 }, { scaleX: 1, duration: 0.75, ease: "power3.out" }, b[i]);
      k.rise($("#s16-n" + i), b[i] + 0.1, { y: 10, dur: 0.4 });
      k.countUp($("#s16-n" + i), b[i] + 0.1, 0.65, 0, i ? 1428 : 1645);
    });
    k.rise($("#s16-mo"), w("hundred", 1) + 0.1, { y: 10, dur: 0.45 });
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.seg.start + 4.03, vol: 0.22 },
      { name: "tick", at: ctx.word("sixteen"), vol: 0.16 },
      { name: "seal", at: ctx.word("fourteen") + 0.2, vol: 0.2 },
    ];
  },
};
