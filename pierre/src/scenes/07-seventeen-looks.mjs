// 07 · Anywhere in seventeen looks. The halving search CodeView does, run on the running totals
// of the real change: each strip is what is left, opened out to full width again, and the look
// is its middle file. The place looked for is halfway down, 195,658,355 px. All seventeen are
// the real ones, with each file's real start (lab/count.mjs; FACTS.md, frame 07).

import fs from "node:fs";

// [first file left, last file left, the file looked at, where it starts, verdict, name]
const LOOKS = JSON.parse(fs.readFileSync(new URL("../../assets/plates/src/looks.json", import.meta.url), "utf8"));
const X0 = 130, X1 = 1110, W = X1 - X0;
const Y = (i) => (i ? 392 + (i - 1) * 30.4 : 312), H = (i) => (i ? 13 : 52);
const num = (n) => n.toLocaleString("en-US");
const B = { x: 130, y: 424, w: 1660, h: 112, m: 960 }; // the first look, large, before it becomes the first strip

export default {
  id: "07",
  css: `
#s07 svg.st { position: absolute; left: 0; top: 0; overflow: visible; fill: none; stroke-linecap: butt; stroke-linejoin: round; }
#s07 .out { stroke: var(--ink); stroke-width: 1.7; }
#s07 .big .out { stroke-width: 2.6; }
#s07 .keep { fill: color-mix(in oklab, var(--link) 26%, transparent); stroke: none; }
#s07 .gone { stroke: var(--con); stroke-width: 1.3; }
#s07 .mid { stroke: var(--link); stroke-width: 3; stroke-linecap: round; }
#s07 .wd { stroke: var(--link); stroke-width: 1.3; stroke-opacity: 0.55; stroke-dasharray: 100 110; }
#s07 .ttl { position: absolute; left: 126px; top: 204px; font: var(--display-w) 62px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s07 .lab { position: absolute; font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--ink2); white-space: nowrap; }
#s07 .tar { position: absolute; left: 1146px; top: 230px; font: var(--display-w) 60px/1 var(--display); color: var(--link); white-space: nowrap; font-variant-numeric: tabular-nums; }
#s07 .end { position: absolute; top: 288px; font: 500 18px/1 "JetBrains Mono", monospace; color: var(--ink2); white-space: nowrap; }
#s07 .flag { position: absolute; left: ${B.x}px; width: ${B.w}px; top: ${B.y - 72}px; text-align: center; font: italic var(--serif-w) 38px/1 var(--serif); color: var(--link); }
#s07 .bend { position: absolute; top: ${B.y - 34}px; font: 500 22px/1 "JetBrains Mono", monospace; color: var(--ink2); white-space: nowrap; }
#s07 .say { position: absolute; top: ${B.y + B.h + 44}px; font: italic var(--serif-w) 32px/1 var(--serif); color: var(--ink2); white-space: nowrap; }
#s07 .bn { position: absolute; top: ${B.y + B.h + 84}px; font: var(--display-w) 92px/1 var(--display); color: var(--ink); white-space: nowrap; font-variant-numeric: tabular-nums; }
#s07 .vd { position: absolute; top: ${B.y + B.h + 206}px; font: var(--display-w) 58px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s07 .sk { position: absolute; left: -6px; right: -6px; top: 34px; height: 3px; background: var(--ink); transform-origin: 0 50%; }
#s07 .L { right: ${1920 - B.m + 34}px; text-align: right; }
#s07 .R { left: ${B.m + 34}px; }
#s07 .ac { color: var(--link); }
#s07 .tr { position: absolute; left: 0; width: 1920px; height: 24px; font: 500 20px/24px "JetBrains Mono", monospace; color: var(--ink); }
#s07 .tr span { position: absolute; top: 0; white-space: nowrap; }
#s07 .tr .a { right: 734px; color: var(--muted); }
#s07 .tr .b { right: 632px; font-weight: 600; }
#s07 .tr .c { right: 468px; }
#s07 .tr .d { left: 1480px; font: italic var(--serif-w) 25px/24px var(--serif); color: var(--ink2); }
#s07 .tr .e { left: 1612px; font-size: 17px; font-weight: 400; color: var(--muted); }
#s07 .tr.hit .b, #s07 .tr.hit .c, #s07 .tr.hit .d, #s07 .tr.hit .e { color: var(--link); font-weight: 600; }
`,
  html(ctx) {
    const p = `pathLength="100"`;
    const strip = ([lo, hi, file, , v], i) => {
      const n = hi - lo + 1, m = X0 + (W * (file - lo + 0.5)) / n, y = Y(i), h = H(i);
      const keep = v === "after" ? [m, X1] : v === "before" ? [X0, m] : [X0, X1];
      let hatch = "";
      if (!i) for (let x = X0 + 8; x < m - 4; x += 12) hatch += `M${x} ${y + h - 2}L${Math.min(m - 3, x + 26)} ${y + h - 2 - (Math.min(m - 3, x + 26) - x) * 1.84}`;
      const nx = i < LOOKS.length - 1 ? Y(i + 1) : 0;
      return `<g id="s07-g${i}"${i ? "" : ` class="big"`}><rect class="keep" id="s07-k${i}" x="${keep[0].toFixed(1)}" y="${y}" width="${(keep[1] - keep[0]).toFixed(1)}" height="${h}"/>${hatch ? `<path class="gone" id="s07-x" d="${hatch}"/>` : ""}<rect class="out" x="${X0}" y="${y}" width="${W}" height="${h}"/>${v === "here" ? "" : `<path class="mid" id="s07-m${i}" d="M${m.toFixed(1)} ${y - (i ? 3 : 12)}V${y + h + 3}"/>`}</g>${nx ? `<path ${p} class="wd" d="M${keep[0].toFixed(1)} ${y + h}L${X0} ${nx}"/><path ${p} class="wd" d="M${keep[1].toFixed(1)} ${y + h}L${X1} ${nx}"/>` : ""}`;
    };
    const row = ([, , file, start, v, name], i) => `<div class="tr${v === "here" ? " hit" : ""}" id="s07-t${i}" style="top:${(Y(i) + H(i) / 2 - 12).toFixed(1)}px"><span class="a">${i + 1}</span><span class="b">${num(file)}</span><span class="c">${num(start)}</span><span class="d">${v === "here" ? "here" : v + " it"}</span><span class="e">${name.split("/").pop()}</span></div>`;
    const total = LOOKS[0][1];
    let bh = "";
    for (let x = B.x + 4; x < B.m - 6; x += 20) { const e = Math.min(B.m - 4, x + 58); bh += `M${x} ${B.y + B.h - 3}L${e} ${(B.y + B.h - 3 - (e - x) * 1.83).toFixed(1)}`; }
    return `${ctx.fig(5, "HALVING THE FILES, WITH THE REAL RUNNING TOTALS")}
<div class="ttl" id="s07-t-a">What's halfway down?</div>
<div class="ttl" id="s07-t-b">Seventeen looks, 76,872 files</div>
<div class="lab" id="s07-l0" style="left:1150px;top:206px">HALFWAY, IN PIXELS FROM THE TOP</div>
<div class="tar" id="s07-tar">195,658,355</div>
<div class="end" id="s07-e0" style="left:${X0}px">file 1</div><div class="end" id="s07-e1" style="right:${1920 - X1}px">file ${num(total)}</div>
<div id="s07-big"><div class="bend" id="s07-b0" style="left:${B.x}px">file 1</div><div class="bend" id="s07-b1" style="right:${1920 - B.x - B.w}px">file ${num(total)}</div>
<div class="flag" id="s07-flag">the middle file, ${num(LOOKS[0][2])}</div>
<div class="say L" id="s07-s0">it starts at pixel</div><div class="bn L" id="s07-n0">${num(LOOKS[0][3])}</div>
<div class="say R" id="s07-s1">halfway is pixel</div><div class="bn R ac" id="s07-n1">195,658,355</div>
<div class="vd L" id="s07-v0">before it?<i class="sk" id="s07-sk"></i></div><div class="vd R ac" id="s07-v1">after it</div></div>
<svg class="st" viewBox="0 0 1920 1080" width="1920" height="1080"><path class="mid" id="s07-dv" pathLength="100" style="stroke-dasharray:100 110" d="M${B.m} ${B.y - 20}V${B.y + B.h + 262}"/>
<g id="s07-bg"><rect class="keep" id="s07-bk" x="${B.m}" y="${B.y}" width="${B.w / 2}" height="${B.h}"/><path class="gone" id="s07-bx" d="${bh}"/><rect class="out" style="stroke-width:3" x="${B.x}" y="${B.y}" width="${B.w}" height="${B.h}"/></g></svg>
<svg class="st" viewBox="0 0 1920 1080" width="1920" height="1080">${LOOKS.map(strip).join("\n")}</svg>
<div id="s07-hd"><div class="lab" style="right:734px;top:302px">LOOK</div><div class="lab" style="right:632px;top:302px">FILE</div><div class="lab" style="right:468px;top:302px">STARTS AT</div><div class="lab" style="left:1480px;top:302px">YOU ARE</div></div>
${LOOKS.map(row).join("\n")}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const wd = $$(".wd"), N = 17;
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    k.rise($("#s07-t-a"), S + 0.12, { y: 18, dur: 0.6 });
    // the first look, large: all the files in a row, and the one in the middle
    const bg = $("#s07-bg"), O = "130 424";
    tl.fromTo(bg, { opacity: 0, scaleX: 0.12, scaleY: 1, y: 0, svgOrigin: O }, { opacity: 1, scaleX: 1, scaleY: 1, y: 0, svgOrigin: O, duration: 0.85, ease: "power3.out" }, S + 0.12);
    k.fade([$("#s07-b0"), $("#s07-b1")], S + 0.6, 0.4);
    k.rise([$("#s07-s1"), $("#s07-n1")], w("halfway") - 0.15, { y: 14, dur: 0.5, stagger: 0.06 });
    const m = w("middle") - 0.25;
    k.draw([$("#s07-dv")], m, 0.7, 0);
    k.rise($("#s07-flag"), m + 0.1, { y: -10, dur: 0.45 });
    k.rise([$("#s07-s0"), $("#s07-n0")], w("file") - 0.05, { y: 14, dur: 0.5, stagger: 0.06 });
    k.rise($("#s07-v0"), w("before") - 0.15, { y: 12, dur: 0.4 });
    k.rise($("#s07-v1"), w("after") - 0.1, { y: 12, dur: 0.4 });
    // that rules out half
    const h = w("rules") - 0.05;
    k.strike($("#s07-sk"), h, 0.4, 0);
    k.fade($("#s07-bx"), h, 0.45);
    k.fade($("#s07-bk"), h + 0.15, 0.45);
    // it becomes the first strip
    const c = w("half") + 0.5, cd = 0.6;
    tl.fromTo($("#s07-big"), { opacity: 1 }, { opacity: 0, duration: 0.28, ease: "none" }, c - 0.05);
    tl.fromTo($("#s07-dv"), { opacity: 1 }, { opacity: 0, duration: 0.28, ease: "none" }, c - 0.05);
    tl.fromTo(bg, { scaleX: 1, scaleY: 1, y: 0, svgOrigin: O }, { scaleX: 980 / 1660, scaleY: 52 / 112, y: 312 - 424, svgOrigin: O, duration: cd, ease: "power3.inOut", immediateRender: false }, c);
    k.fade($("#s07-g0"), c + cd - 0.04, 0.12);
    tl.fromTo(bg, { opacity: 1 }, { opacity: 0, duration: 0.12, ease: "none", immediateRender: false }, c + cd + 0.06);
    k.fade([$("#s07-e0"), $("#s07-e1"), $("#s07-hd")], c + cd - 0.15, 0.3);
    k.rise([$("#s07-l0"), $("#s07-tar"), $("#s07-t0")], c + cd - 0.25, { y: 12, dur: 0.4, stagger: 0.05 });
    // the rest, quick at first and slow at the end
    const a = w("same") + 0.1, b = w("looks") - 0.1, at = [0];
    for (let i = 1; i < N; i++) at.push(i < 12 ? a + (i - 1) * 0.21 : Math.max(a + 2.35, b) + (i - 12) * 0.52);
    for (let i = 1; i < N; i++) {
      const slow = i >= 12, d = slow ? 0.34 : 0.2;
      k.draw([wd[2 * i - 2], wd[2 * i - 1]], at[i] - (slow ? 0.2 : 0.1), d, 0);
      tl.fromTo($("#s07-g" + i), { opacity: 0 }, { opacity: 1, duration: d * 0.8, ease: "none" }, at[i]);
      tl.fromTo($("#s07-t" + i), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: d, ease: "power2.out" }, at[i] + 0.04);
    }
    const s = w("Seventeen") - 0.1;
    tl.fromTo($("#s07-t-a"), { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, s - 0.2);
    k.rise($("#s07-t-b"), s, { y: 14, dur: 0.5 });
  },
  sfx(ctx) {
    const b = Math.max(ctx.word("same") + 2.3, ctx.word("looks") - 0.1);
    return [
      { name: "tick", at: ctx.word("middle") - 0.1, vol: 0.18 },
      { name: "keys", at: ctx.word("same"), vol: 0.14 },
      { name: "tick", at: b + 1.04, vol: 0.14 },
      { name: "tick", at: b + 1.56, vol: 0.14 },
      { name: "seal", at: b + 2.08, vol: 0.22 },
    ];
  },
};
