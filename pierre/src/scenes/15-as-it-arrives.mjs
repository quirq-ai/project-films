// 15 · Counted as it arrives. The text streams in at the left, ten times faster than it did, and
// the wheel of 06 is at the road's front: the road is only as long as what has been counted. The
// curve is the one measured on this Mac (lab/live.mjs, first run: 15 readings from 3.83 s to
// 60.75 s). Then the text stops at its real last lines: a file has ended when the next one
// begins, so it is counted and added on, and the last one ends with the text. The lines are the
// end of DiffsHub's stored copy; places and heights from linux2-counted.json (FACTS.md, 15).

import { ROAD, roadBox, sx } from "../../assets/plates/src/geo.mjs";
import { wheelCss, wheelHtml } from "./_wheel.mjs";

const RY = 746, // low enough for the wheel's handle to pass under the text and the numbers
  WS = 0.4, LN = 31, ROWS = 11, A = 92, P = { x: 130, y: 214, w: 950 };
const ENDS = ["-\tkv = kzalloc(sizeof(*kv), GFP_KERNEL_ACCOUNT);", "+\tkv = kzalloc_obj(*kv, GFP_KERNEL_ACCOUNT);", " \tif (!kv)", " \t\treturn -ENOMEM;", " ", "-\tINIT_LIST_HEAD(&kv->group_list);", "+\tINIT_LIST_HEAD(&kv->file_list);", " \tmutex_init(&kv->lock);", " ", " \tdev->private = kv;"];
const NEXT = ["diff --git a/virt/lib/irqbypass.c b/virt/lib/irqbypass.c", "index 28fda42e4..62c160200 100644", "--- a/virt/lib/irqbypass.c", "+++ b/virt/lib/irqbypass.c", "@@ -22,8 +22,8 @@"];
const LAST = ["-\tmutex_unlock(&lock);", "-", "-\tmodule_put(THIS_MODULE);", "+\tWARN_ON_ONCE(xa_erase(&consumers, index) != consumer);", "+\tconsumer->eventfd = NULL;", " }", " EXPORT_SYMBOL_GPL(irq_bypass_unregister_consumer);"];
const MID = 12, L2 = A + ENDS.length + NEXT.length + MID, END = L2 + LAST.length;
const rnd = (i, s) => { const v = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return v - Math.floor(v); };
const strokes = (from, n) => { let d = ""; for (let i = from; i < from + n; i++) { if (rnd(i, 3) < 0.12) continue; const x = 26 + [0, 1, 1, 2, 2, 3][Math.floor(rnd(Math.floor(i / 2), 5) * 6)] * 46; d += `M${x} ${((i + 0.5) * LN).toFixed(1)}h${(90 + 420 * rnd(i, 1)).toFixed(0)}`; } return d; };

export default {
  id: "15",
  css: `${wheelCss("#s15")}
#s15 .rd { position: absolute; }
#s15 .full { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; }
#s15 .sheet { position: absolute; left: ${P.x}px; top: ${P.y}px; width: ${P.w}px; height: ${ROWS * LN}px; overflow: hidden; background: var(--surface); border: 1.5px solid var(--line); }
#s15 .strip { position: absolute; left: 0; top: 0; width: 100%; height: ${(END + 1) * LN}px; }
#s15 .strip svg { position: absolute; left: 0; top: 0; overflow: visible; fill: none; stroke: var(--ink2); stroke-opacity: 0.6; stroke-width: 2.2; stroke-linecap: round; }
#s15 .ln { position: absolute; left: 24px; height: ${LN}px; font: 500 21px/${LN}px "JetBrains Mono", monospace; color: var(--ink); white-space: pre; tab-size: 4; font-variant-ligatures: none; font-feature-settings: "liga" 0, "calt" 0; }
#s15 .ln.d { color: var(--link); font-weight: 600; }
#s15 .ct { position: absolute; left: 12px; right: 12px; height: 0; border-top: 2.4px dashed var(--link); }
#s15 .end { position: absolute; left: 24px; font: italic var(--serif-w) 26px/29px var(--serif); color: var(--link); }
#s15 .lab { position: absolute; font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 1.5px; color: var(--ink2); white-space: nowrap; }
#s15 .num { position: absolute; font: var(--display-w) 82px/1 var(--display); color: var(--ink); letter-spacing: -0.01em; white-space: nowrap; font-variant-numeric: tabular-nums; }
#s15 .num.c { font-size: 148px; color: var(--link); }
#s15 .add { position: absolute; left: 1398px; top: 538px; font: 600 28px/1 "JetBrains Mono", monospace; color: var(--link); white-space: nowrap; }
#s15 svg.ov { position: absolute; left: 0; top: 0; overflow: visible; fill: none; stroke: var(--link); stroke-width: 2.6; stroke-linecap: round; stroke-linejoin: round; }
#s15 svg.ov path { stroke-dasharray: 100 110; }
#s15 svg.ov .gh { stroke: var(--ink2); stroke-width: 2; stroke-dasharray: 10 9; }
#s15 .fl { position: absolute; left: 838px; top: ${P.y + 128}px; font: italic var(--serif-w) 34px/1 var(--serif); color: var(--link); white-space: nowrap; }
#s15 .fl b { display: block; margin-top: 14px; font: 500 22px/1.4 "JetBrains Mono", monospace; color: var(--ink); }
#s15 .no { position: absolute; left: 1040px; top: ${RY - 52}px; font: italic var(--serif-w) 34px/1 var(--serif); color: var(--ink2); white-space: nowrap; }
`,
  html(ctx) {
    const p = `pathLength="100"`, ln = (t, i, c = "") => `<div class="ln${c}" style="top:${i * LN}px">${ctx.esc(t)}</div>`;
    const B = A + ENDS.length;
    const strip = `<svg viewBox="0 0 ${P.w} ${(END + 1) * LN}" width="${P.w}" height="${(END + 1) * LN}"><path d="${strokes(0, A)}${strokes(B + NEXT.length, MID)}"/></svg>${ENDS.map((t, i) => ln(t, A + i)).join("")}${NEXT.map((t, i) => ln(t, B + i, i ? "" : " d")).join("")}${LAST.map((t, i) => ln(t, L2 + i)).join("")}<div class="ct" id="s15-c1" style="top:${B * LN}px"></div><div class="ct" id="s15-c2" style="top:${END * LN}px"></div><div class="end" id="s15-en" style="top:${END * LN + 1}px">the text ends here</div>`;
    return `${ctx.fig(11, "THE TEXT ARRIVING, TEN TIMES FASTER THAN IT DID ON THIS MAC")}
<div class="sheet" id="s15-sh"><div class="strip" id="s15-st">${strip}</div></div>
<svg class="ov" viewBox="0 0 1920 1080" width="1920" height="1080">
<path class="gh" id="s15-gh" d="M${ROAD.x0} ${RY}H${ROAD.x1}"/>
<g id="s15-b1"><path ${p} d="M800 ${P.y + 8}h14v${9 * LN + 16}h-14"/><path ${p} d="M814 ${P.y + 156}h12"/></g>
</svg>
<div class="fl" id="s15-f1">vfio.c has ended<b>317 lines</b></div>
<div class="lab" id="s15-l0" style="left:1124px;top:214px">SECONDS SINCE THE PAGE WAS OPENED</div>
<div class="num c" id="s15-ck" style="left:1118px;top:240px" data-layout-allow-overlap>0.0</div>
<div class="lab" id="s15-l1" style="left:1124px;top:420px">FILES COUNTED</div>
<div class="num" id="s15-fs" style="left:1120px;top:446px" data-layout-allow-overlap>0</div>
<div class="lab" id="s15-l2" style="left:1398px;top:420px">PIXELS, SO FAR</div>
<div class="num" id="s15-px" style="left:1394px;top:446px" data-layout-allow-overlap>0</div>
<div class="add" id="s15-a1">+ 6,769</div><div class="add" id="s15-a2">+ 4,884</div>
<div class="no" id="s15-no">not here yet</div>
<div class="full" id="s15-rv" style="left:${ROAD.x}px;width:${ROAD.w}px;overflow:hidden"><div class="full" id="s15-ri" style="left:${-ROAD.x}px"><div class="rd" style="${roadBox(RY)}">${ctx.plate("road-line")}</div></div></div>
${wheelHtml("s15-w", RY, WS)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    const LN = 31, A = 92, ROWS = 11, END = 92 + 10 + 5 + 12 + 7;
    // seconds, files, pixels: what the page itself said as it loaded
    const C = [[0, 0, 0], [3.83, 42, 122167], [4.47, 42, 2093262], [5.48, 2042, 4320655], [6.5, 4042, 6467584], [7.5, 5042, 9464132], [8.52, 7042, 11678521], [9.54, 8042, 15398002], [10.55, 10042, 19647612], [18.67, 22042, 60156975], [26.9, 31712, 135579399], [34.91, 43712, 195882680], [43.11, 54712, 269106577], [51.3, 65712, 334813787], [59.4, 76870, 391305058]];
    const ALL = 391316711, X0 = 130, LEN = 1660, R = 40, t0 = S + 0.45, at = (s) => t0 + s / 10, x = (px) => (LEN * px) / ALL, rot = (px) => (x(px) / R) * (180 / Math.PI);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    k.rise($("#s15-sh"), S + 0.1, { y: 24, dur: 0.6 });
    k.rise([$("#s15-l0"), $("#s15-ck"), $("#s15-l1"), $("#s15-fs"), $("#s15-l2"), $("#s15-px")], S + 0.15, { y: 14, dur: 0.5, stagger: 0.04 });
    k.fade($("#s15-gh"), S + 0.2, 0.5);
    k.fade($("#s15-w"), S + 0.25, 0.4);
    k.rise($("#s15-no"), w("hasn't") - 0.1, { y: 10, dur: 0.4 });
    tl.fromTo($("#s15-no"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, at(36));
    // the text comes in from below, then slows to its real lines
    const st = $("#s15-st"), rest = -(A - 1) * LN, t1 = at(59.4) + 0.7, v = (-rest) / (t1 - 1.1 - S + 1.1 / 3), y1 = -v * (t1 - 1.1 - S);
    tl.fromTo(st, { y: 0 }, { y: y1, duration: t1 - 1.1 - S, ease: "none" }, S);
    tl.fromTo(st, { y: y1 }, { y: rest, duration: 1.1, ease: "power2.out", immediateRender: false }, t1 - 1.1);
    // the road is as long as what has been counted
    const wh = $("#s15-w"), roll = $("#s15-w-r"), hand = $("#s15-w-h"), rv = $("#s15-rv"), ri = $("#s15-ri");
    for (let i = 1; i < C.length; i++) {
      const a = C[i - 1], b = C[i], d = (b[0] - a[0]) / 10, o = { duration: d, ease: "none", immediateRender: i === 1 }, s = at(a[0]);
      tl.fromTo(wh, { x: X0 + x(a[2]) }, { x: X0 + x(b[2]), ...o }, s);
      tl.fromTo(roll, { rotation: rot(a[2]), svgOrigin: "0 0" }, { rotation: rot(b[2]), svgOrigin: "0 0", ...o }, s);
      tl.fromTo(hand, { rotation: rot(a[2]) / 2, svgOrigin: "-62 -196" }, { rotation: rot(b[2]) / 2, svgOrigin: "-62 -196", ...o }, s);
      tl.fromTo(rv, { x: -1680 + x(a[2]) }, { x: -1680 + x(b[2]), ...o }, s);
      tl.fromTo(ri, { x: 1680 - x(a[2]) }, { x: 1680 - x(b[2]), ...o }, s);
    }
    tl.fromTo(rv, { x: -1680 + x(C[14][2]) }, { x: 0, duration: 0.3, ease: "none", immediateRender: false }, at(59.4));
    tl.fromTo(ri, { x: 1680 - x(C[14][2]) }, { x: 0, duration: 0.3, ease: "none", immediateRender: false }, at(59.4));
    // a file has ended when the next one begins
    const f = w("file") - 0.1, e = w("ends") + 0.05, c = w("counted") - 0.35, a = w("added") - 0.05, z = a + 1.1;
    tl.fromTo(st, { y: rest }, { y: rest - LN, duration: 0.3, ease: "power2.out", immediateRender: false }, f);
    k.fade($("#s15-c1"), e, 0.2);
    k.draw($("#s15-b1"), e + 0.1, 0.35, 0.2);
    k.rise($("#s15-f1"), e + 0.2, { y: 8, dur: 0.35 });
    k.fade($("#s15-f1 b"), c, 0.3);
    k.rise($("#s15-a1"), a, { y: -18, dur: 0.35 });
    // ... and the last one ends with the text
    [$("#s15-b1"), $("#s15-f1"), $("#s15-a1")].forEach((n) => tl.fromTo(n, { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, z));
    k.fade($("#s15-c2"), z, 0.1);
    k.fade($("#s15-en"), z, 0.1);
    tl.fromTo(st, { y: rest - LN }, { y: -(END + 1 - ROWS) * LN, duration: 0.7, ease: "power2.inOut", immediateRender: false }, z);
    k.rise($("#s15-a2"), z + 0.75, { y: -18, dur: 0.35 });
    // the three numbers read the same curve
    const ck = $("#s15-ck"), fs = $("#s15-fs"), px = $("#s15-px"), o = { t: S }, n = (q) => Math.round(q).toLocaleString("en-US"), m = (q) => Math.max(0, Math.min(1, q));
    const show = (t) => {
      let s = m((t - t0) / 5.94) * 59.4, i = 1;
      while (i < 14 && C[i][0] < s) i++;
      const A = C[i - 1], B = C[i], q = m((s - A[0]) / (B[0] - A[0]));
      let F = A[1] + (B[1] - A[1]) * q, X = A[2] + (B[2] - A[2]) * q;
      const u = m((t - a - 0.1) / 0.35), l = m((t - z - 0.85) / 0.35);
      if (u > 0) { F = u === 1 ? 76871 : 76870; X = 391305058 + 6769 * u; }
      if (l > 0) { F = 76872; X = 391311827 + 4884 * l; s = 59.4 + 1.4 * l; }
      ck.textContent = s.toFixed(1);
      fs.textContent = n(F);
      px.textContent = n(X);
    };
    tl.fromTo(o, { t: S }, { t: S + T, duration: T, ease: "none", onUpdate: () => show(o.t) }, S);
    k.counter(S + 0.05, "PIECES ON PAGE", 0, 0.4);
    k.counter(at(3.83), "PIECES ON PAGE", 1645, 0.6);
  },
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.seg.start + 0.4, vol: 0.12 },
      { name: "tick", at: ctx.word("ends") + 0.05, vol: 0.2 },
      { name: "tick", at: ctx.word("added"), vol: 0.18 },
      { name: "seal", at: ctx.word("added") + 1.9, vol: 0.2 },
    ];
  },
};
