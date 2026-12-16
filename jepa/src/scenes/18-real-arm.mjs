// 18 · A real arm, a real cup. The arm of frame 16 picks the cup up and puts it in the dashed place;
// the published score fills in, ten tries in each of two labs. Then two clocks start together and
// run at one speed, a full turn being four minutes: one stops after sixteen seconds, and the viewer
// waits for the other. The 2026 figure stands under them, with its own card named.

import { cupSvg } from "../../assets/plates/src/room-geo.mjs";
import { wide, WIDE } from "./_bench-arm.mjs";
import { kitCss } from "./_kit.mjs";

const u = 17, K = 0.92, P = { x: 138, y: 232 };
const R = 102, CL = [{ x: 1116, y: 568 }, { x: 1552, y: 568 }];
const dial = (i) => {
  let a = "", b = "";
  for (let m = 0; m < 48; m++) { const q = (m * Math.PI) / 24, l = m % 12 === 0 ? 15 : m % 4 === 0 ? 10 : 5, d = `M${((R - 7) * Math.sin(q)).toFixed(1)},${(-(R - 7) * Math.cos(q)).toFixed(1)}L${((R - 7 - l) * Math.sin(q)).toFixed(1)},${(-(R - 7 - l) * Math.cos(q)).toFixed(1)}`; if (m % 12 === 0) a += d; else b += d; }
  return `<g transform="translate(${CL[i].x} ${CL[i].y})"><rect class="fb m" x="-9" y="${-R - 25}" width="18" height="16"/><rect class="fb m" x="-15" y="${-R - 37}" width="30" height="13" rx="4"/><circle class="fb m" r="${R + 8}"/><circle class="d" r="${R}"/><path class="pie" id="s18-pie${i}" d="M0,0"/><path class="m" d="${a}"/><path class="d" d="${b}"/><g id="s18-hand${i}"><path class="hand" d="M0,14V${-R + 24}"/></g><circle class="blk" r="6"/></g>`;
};

export default {
  id: "18",
  css: `${kitCss("#s18")}
#s18 .ghost path, #s18 .ghost ellipse { fill: none !important; stroke: var(--link) !important; stroke-width: 2.8px !important; stroke-dasharray: 9 8; }
#s18 .ok .fb { fill: var(--link); }
#s18 .ok .m { stroke: var(--link); }
#s18 .ok ellipse.m { stroke: var(--bg); }
#s18 .no .m { stroke: var(--muted); }
#s18 .pie { fill: var(--link); fill-opacity: .45; stroke: none; }
#s18 .hand { stroke: var(--ink); stroke-width: 5; }
#s18 .pc { font-size: 66px; line-height: 1; color: var(--link); }
#s18 .tm { font-size: 84px; line-height: 1; text-align: center; width: 320px; }
#s18 .nm { width: 420px; text-align: center; font-size: 27px; line-height: 1.2; color: var(--ink2); white-space: nowrap; }
#s18 .sm { font-size: 22px; line-height: 1.4; white-space: nowrap; }
`,
  html(ctx) {
    const row = (r, y) => `<div class="lab" id="s18-l${r}" style="left:990px;top:${y + 22}px">LAB ${r + 1}</div><svg class="en mach ov" style="--sw:2px" width="1920" height="1080" viewBox="0 0 1920 1080"><g id="s18-o${r}">${Array.from({ length: 10 }, (_, i) => `<g class="no" transform="translate(${1100 + i * 55} ${y - 19.6 * 6 + 10})">${cupSvg({ u: 6, lod: 0 })}</g>`).join("")}</g>${Array.from({ length: 8 }, (_, i) => `<g id="s18-c${r}${i}" class="ok"><g transform="translate(${1100 + i * 55} ${y - 19.6 * 6 + 10})">${cupSvg({ u: 6, lod: 0 })}</g></g>`).join("")}</svg><div class="dis pc" id="s18-p${r}" style="left:1668px;top:${y - 4}px">80%</div>`;
    return `${ctx.fig(13, "FROM THE SOURCE")}
${wide({ id: "s18-p", x: P.x, y: P.y, u, k: K, cup: 3, wrist: [1.5, 8.5], grip: 66, ghost: `<g id="s18-gh" class="ghost" transform="translate(${13 * u} 0)">${cupSvg({ u, lod: 0 })}</g>` })}
<div class="src sm" id="s18-s0" style="left:132px;top:806px">V-JEPA 2-AC, 2025, Table 2. It was shown three photos of the goal, and the<br>camera was placed by hand. With a box it went worse: 80% and 50%.</div>
<div class="lab" id="s18-h0" style="left:990px;top:216px">CUP PUT AT THE GOAL, TEN TRIES EACH</div>
${row(0, 252)}${row(1, 324)}
<div class="lab" id="s18-h1" style="left:990px;top:394px">PLANNING ONE MOVE</div><div class="src" id="s18-h2" style="left:1290px;top:388px;width:500px;text-align:right;font-size:22px">a full turn: four minutes, run 48 times faster</div>
<svg class="en mach ov" style="--sw:2.6px" width="1920" height="1080" viewBox="0 0 1920 1080"><g id="s18-d0">${dial(0)}</g><g id="s18-d1">${dial(1)}</g></svg>
${[["V-JEPA 2-AC, 800 tries", 0], ["a video maker, Cosmos, 80 tries", 1]].map(([t, i]) => `<div class="dis tm" id="s18-t${i}" style="left:${CL[i].x - 160}px;top:692px${i ? "" : ";color:var(--link)"}">0:00</div><div class="src nm" id="s18-n${i}" style="left:${CL[i].x - 210}px;top:778px">${t}</div>`).join("")}
<div class="src sm" id="s18-s1" style="left:990px;top:818px">2025: both on one RTX 4090, the authors’ own test (V-JEPA 2, Table 3).</div>
<div class="src sm" id="s18-s2" style="left:990px;top:848px;color:var(--ink2)">2026: V-JEPA 2.1, 3 s on one A100, and 80% right again (Table 6).</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    const u = 17, K = 0.92, FX = -7.6 * u, FY = 25.75 * u, L1 = 250 * K, L2 = 232 * K, SX = FX, SY = FY - 142 * K, deg = 180 / Math.PI;
    const part = (n) => $("#s18-p-a-" + n), cup = $("#s18-p-cup");
    const DOWN = 14.65, OPEN = 66, SHUT = 54;
    const pose = (X, Y, g) => {
      const wx = X * u, wy = Y * u, dx = wx - SX, dy = wy - SY, D = Math.min(L1 + L2 - 0.5, Math.hypot(dx, dy));
      const t1 = Math.atan2(dy, dx) - Math.acos((L1 * L1 + D * D - L2 * L2) / (2 * L1 * D)), ex = SX + L1 * Math.cos(t1), ey = SY + L1 * Math.sin(t1);
      const set = (e, x, y, a) => e.setAttribute("transform", `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${a.toFixed(3)}) scale(${K})`);
      set(part("up"), SX, SY, t1 * deg); set(part("fo"), ex, ey, Math.atan2(wy - ey, wx - ex) * deg); set(part("el"), ex, ey, 0); set(part("ha"), wx, wy, 0);
      part("fl").setAttribute("transform", `translate(${(-g).toFixed(1)} 66)`); part("fr").setAttribute("transform", `translate(${g.toFixed(1)} 66)`);
    };
    // one path for the whole move: [time, wrist x, wrist y, grip, is the cup held]
    const t = [S, w("real"), w("JEPA"), w("new") - 0.1, w("put") - 0.25, w("cup") + 0.1, w("right"), w("place") + 0.25, w("place") + 0.5, w("eight") + 0.5];
    const PATH = [[t[0], 1.5, 8.5, OPEN, 0], [t[1], 4.0, 9.0, OPEN, 0], [t[2], 6.0, 10.4, OPEN, 0], [t[3], 6.0, DOWN, OPEN, 0], [t[4], 6.0, DOWN, SHUT, 1], [t[5], 6.6, 10.2, SHUT, 1], [t[6], 15.6, 10.2, SHUT, 1], [t[7], 16, DOWN, SHUT, 1], [t[8], 16, DOWN, OPEN, 0], [t[9], 15.2, 9.8, OPEN, 0]];
    const o = { v: 0 }, end = PATH[PATH.length - 1][0];
    tl.fromTo(o, { v: S }, { v: end, duration: end - S, ease: "none", onUpdate: () => {
      let i = 0;
      while (i < PATH.length - 2 && o.v > PATH[i + 1][0]) i++;
      const a = PATH[i], b = PATH[i + 1], f = k.clamp((o.v - a[0]) / (b[0] - a[0]), 0, 1), e = f < 0.5 ? 2 * f * f : 1 - Math.pow(-2 * f + 2, 2) / 2, m = (q) => a[q] + (b[q] - a[q]) * e;
      pose(m(1), m(2), m(3));
      const held = a[4] && (b[4] || 0), done = i >= 7;
      const cx = done ? 13 : held ? m(1) - 3 : 3, cy = done ? 0 : held ? m(2) - DOWN : 0;
      cup.setAttribute("transform", `translate(${(cx * u).toFixed(1)} ${(Math.min(0, cy) * u).toFixed(1)})`);
    } }, S);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    tl.fromTo($("#s18-p"), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.55, ease: "power3.out" }, S + 0.02);
    // two labs, ten tries each
    k.rise($("#s18-h0"), S + 0.35, { y: 8, dur: 0.4 });
    k.fade([$("#s18-o0"), $("#s18-o1")], S + 0.5, 0.5);
    k.rise([$("#s18-l0"), $("#s18-l1")], w("two") - 0.1, { y: 8, dur: 0.4, stagger: 0.14 });
    k.rise($("#s18-s0"), w("labs") + 0.2, { y: 8, dur: 0.5 });
    for (let r = 0; r < 2; r++) {
      for (let i = 0; i < 8; i++) tl.fromTo($("#s18-c" + r + i), { opacity: 0 }, { opacity: 1, duration: 0.16, ease: "none" }, w("place") + 0.3 + i * 0.13 + r * 0.06);
      k.rise($("#s18-p" + r), w("ten") - 0.15 + r * 0.14, { y: 12, dur: 0.45 });
    }
    // two clocks, one start, one speed
    const c0 = w("Planning") + 0.05, c1 = w("minutes") + 0.15, sp = 240 / (c1 - c0);
    k.rise([$("#s18-h1"), $("#s18-h2")], w("ten") + 0.25, { y: 8, dur: 0.4, stagger: 0.06 });
    [0, 1].forEach((i) => { tl.fromTo($("#s18-d" + i), { opacity: 0, y: 16 }, { opacity: 0.3, y: 0, duration: 0.5, ease: "power3.out" }, S + 0.75 + i * 0.1); tl.fromTo($("#s18-d" + i), { opacity: 0.3 }, { opacity: 1, duration: 0.35, ease: "none", immediateRender: false }, w("ten") + 0.15); k.rise($("#s18-t" + i), w("ten") + 0.35, { y: 10, dur: 0.4 }); k.rise($("#s18-n" + i), w("ten") + 0.45, { y: 8, dur: 0.4 }); });
    const R = 102, face = (i, s) => {
      const a = (s / 240) * 2 * Math.PI, q = Math.min(a, 2 * Math.PI - 0.0005), r = R - 2;
      $("#s18-hand" + i).setAttribute("transform", `rotate(${((s / 240) * 360).toFixed(2)})`);
      $("#s18-pie" + i).setAttribute("d", s <= 0 ? "M0,0" : `M0,0V${-r}A${r},${r} 0 ${q > Math.PI ? 1 : 0},1 ${(r * Math.sin(q)).toFixed(2)},${(-r * Math.cos(q)).toFixed(2)}Z`);
      $("#s18-t" + i).textContent = Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0");
    };
    const c = { v: 0 };
    tl.fromTo(c, { v: 0 }, { v: 240, duration: c1 - c0, ease: "none", onUpdate: () => { face(0, Math.min(16, c.v)); face(1, c.v); } }, c0);
    const pulse = (id, at) => { tl.fromTo($(id), { scale: 1, transformOrigin: "50% 60%" }, { scale: 1.16, duration: 0.18, ease: "power2.out", immediateRender: false }, at); tl.fromTo($(id), { scale: 1.16 }, { scale: 1, duration: 0.3, ease: "power2.inOut", immediateRender: false }, at + 0.18); };
    pulse("#s18-t0", w("sixteen"));
    pulse("#s18-t1", c1);
    k.rise($("#s18-s1"), w("seconds") + 0.2, { y: 8, dur: 0.5 });
    k.rise($("#s18-s2"), w("video"), { y: 8, dur: 0.5 });
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("place") + 0.3, vol: 0.2 },
      { name: "tick", at: ctx.word("Planning") + 0.05, vol: 0.22 },
      { name: "tick", at: ctx.word("sixteen"), vol: 0.18 },
      { name: "lock", at: ctx.word("minutes") + 0.15, vol: 0.2 },
    ];
  },
};
