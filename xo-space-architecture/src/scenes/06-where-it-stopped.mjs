// 06 · The log at its true length, along the foot of the square: 148,285 bytes on 1,600 pixels. It comes
// out of the tea shop and only gets longer. Reading it from page one every second is tried, and struck
// out. So a mark stands where the reading stopped, and the next look reads only what came after it.
import { withKit } from "./_motion.mjs";
import { square, squareCss } from "./_square.mjs";

const X = 160, W = 1600, Y = 742, H_ = 70;
const ALL = 148285, PX = W / ALL; // pixels for one byte
// the sizes of the 33 lines the log had by day, in the lab, each with its line end
const SIZES = [213, 139, 663, 1639, 916, 1396, 3958, 13570, 83, 1393, 606, 1371, 6555, 36001, 1489, 9529, 1177, 201, 83, 91, 1597, 1436, 54124, 1223, 201, 83, 1474, 1313, 1223, 98, 1470, 1747, 1223];
const rows = () => { let a = 0; return SIZES.map((n, i) => { const x = a * PX; a += n; return `<i style="left:${x.toFixed(2)}px;width:${(n * PX).toFixed(2)}px${i % 2 ? "" : ";background:color-mix(in oklab, var(--ink) 6%, transparent)"}"></i>`; }).join(""); };

export default {
  id: "06",
  css: `${squareCss("#s06")}
#s06 .way { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: visible; }
#s06 .way path { fill: var(--surface); stroke: var(--ink); stroke-width: 1.8; stroke-linejoin: round; }
#s06 .strip { position: absolute; left: ${X}px; top: ${Y}px; width: ${W}px; height: ${H_}px; background: var(--surface); box-shadow: inset 0 0 0 1.8px var(--ink); }
#s06 .strip::before, #s06 .strip::after { content: ""; position: absolute; left: 0; right: 0; height: 14px; background: radial-gradient(circle at 9px 7px, var(--bg) 0 2.6px, var(--con) 3px 4px, transparent 4.6px) 0 0 / 18px 14px repeat-x; }
#s06 .strip::before { top: 2px; border-bottom: 1.3px dashed var(--con); }
#s06 .strip::after { bottom: 2px; border-top: 1.3px dashed var(--con); }
#s06 .strip i { position: absolute; top: 18px; bottom: 18px; border-left: 1.2px solid var(--ink2); }
#s06 .edge { position: absolute; left: ${X}px; top: ${Y}px; width: 1.8px; height: ${H_}px; background: var(--ink); }
#s06 .lt { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
#s06 .read { position: absolute; left: ${X}px; top: ${Y}px; width: ${W}px; height: ${H_}px; background: color-mix(in oklab, var(--link) 26%, transparent); transform-origin: 0 50%; }
#s06 .bmk { position: absolute; left: ${X}px; top: ${Y - 22}px; width: 5px; height: ${H_ + 33}px; background: var(--link); }
#s06 .bmk::after { content: ""; position: absolute; left: 0; top: 0; width: 30px; height: 22px; background: var(--link); clip-path: polygon(0 0, 100% 0, 72% 50%, 100% 100%, 0 100%); }
#s06 .under { top: ${Y + H_ + 22}px; line-height: 1; }
#s06 .again { position: absolute; left: ${X}px; top: ${Y - 46}px; }
#s06 .again span { position: relative; display: inline-block; padding: 2px 8px 2px 0; text-shadow: 0 0 9px var(--bg), 0 0 5px var(--bg), 0 0 5px var(--bg); }
#s06 .again u { position: absolute; left: -6px; right: 0; top: 50%; height: 3px; background: var(--ink); transform-origin: 0 50%; }
#s06 .bl { right: ${1920 - (X + W) + 126}px; top: ${Y - 74}px; text-align: right; text-shadow: 0 0 10px var(--bg), 0 0 5px var(--bg), 0 0 5px var(--bg); font-size: 36px; }
#s06 .size { right: ${1920 - X - W}px; color: var(--ink); font-weight: 500; }
#s06 .half { right: ${1920 - X - W}px; top: ${Y + H_ + 50}px; line-height: 1; text-align: right; }`,
  html(ctx) {
    return `${ctx.fig(4, "LOCAL RUN · THE LOG AT ITS TRUE LENGTH")}
<div class="ttl" id="s06-ttl">It starts where it stopped</div>
${square(ctx, "s06-sq")}
<svg class="way" viewBox="0 0 1920 1080"><path id="s06-way" d="M0 0"/></svg>
<div class="strip" id="s06-strip">${rows()}</div><div class="edge" id="s06-edge"></div>
<div class="read" id="s06-read"></div>
<div class="bmk" id="s06-bmk"></div>
<div class="say again" id="s06-again"><span>again from page one, every second<u id="s06-x"></u></span></div>
<div class="say b bl" id="s06-bl">the bookmark</div>
<div class="sm under" style="left:${X}px" id="s06-one">PAGE ONE</div>
<div class="sm under size" id="s06-size">80,982 BYTES LONG</div>
<div class="sm half" id="s06-new">NEW SINCE THE LAST LOOK: 4,538 BYTES, 3% OF IT</div>
<div class="sm half" id="s06-half">A LINE THAT IS ONLY HALF WRITTEN WAITS FOR THE NEXT LOOK</div>`;
  },
  motion: withKit(function (tl, S, T, k, seg, el, H, G, $, $$, w) {
    const { X, Y, HH, PX } = G, sq = $("#s06-sq"), strip = $("#s06-strip"), edge = $("#s06-edge"), read = $("#s06-read"), bmk = $("#s06-bmk"), way = $("#s06-way"), size = $("#s06-size");
    const rd = w("reads") - 0.15, lo = w("gets") - 0.1, st = w("start") - 0.1, ev = w("every"), bk = w("bookmark") - 0.1, on = w("goes") - 0.05;
    const N = [80982, 139737, 143747, 148285];
    // how long the log is
    const len = (t) => H.thru(t, [[0.15, 0], [0.95, N[0]], [lo, N[0]], [lo + 0.5, N[1]], [lo + 0.95, N[1]], [lo + 1.2, N[2]], [on - 0.75, N[2]], [on - 0.45, N[3]]]);
    // how far it has been read: [from, to] in bytes, and how bright the light is
    const look = (t) => {
      if (t < rd) return [0, 0, 0];
      if (t < lo + 0.3) return [0, N[0] * H.l01(t, rd, rd + 1.2), 1 - H.s01(t, rd + 1.5, rd + 1.9)];
      if (t < bk - 0.4) { const a = t < st ? 0 : ((t - st) / 0.9) % 1, n = Math.floor((t - st) / 0.9); return t < st || n > 2 ? [0, 0, 0] : [0, N[2] * H.l01(a, 0.08, 0.8), 1 - H.s01(a, 0.82, 0.98)]; }
      if (t < on) return [N[2], N[2], 0];
      return [N[2], N[2] + (N[3] - N[2]) * H.l01(t, on + 0.1, on + 0.5), H.s01(t, on - 0.1, on + 0.1)];
    };
    H.run((t) => {
      const L = len(t), x = X + L * PX, q = look(t);
      strip.style.clipPath = "inset(0 " + (G.W - L * PX).toFixed(1) + "px 0 0)";
      edge.style.transform = "translateX(" + (L * PX - 1.8).toFixed(1) + "px)";
      edge.style.opacity = L > 100 ? 1 : 0;
      way.setAttribute("d", "M1674 634C1682 688 " + (x - 60) + " 688 " + (x - 36) + " " + Y + "L" + x + " " + Y + "C" + (x - 14) + " 694 1706 694 1700 643Z");
      way.style.opacity = L > 100 ? 1 : 0;
      size.textContent = Math.round(L).toLocaleString("en-US") + " BYTES LONG";
      // the light on the paper
      const a = X + q[0] * PX, b = X + q[1] * PX, lit = q[2] * (b - a > 1 ? 1 : 0);
      read.style.transform = "translateX(" + (a - X).toFixed(1) + "px) scaleX(" + Math.max(0.0001, (b - a) / G.W).toFixed(5) + ")";
      read.style.opacity = lit.toFixed(3);
      const back = H.s01(t, 0, rd), x0 = Math.max(a, b - 130);
      if (lit > 0) H.look(sq, H.aim(b, Y + HH / 2), lit, [x0, Y, b, Y + HH]);
      else H.look(sq, 308.8 + 40 * back, (1 - H.s01(t, 0, 0.5)) * 1);
      bmk.style.transform = "translateX(" + ((t < on + 0.6 ? N[2] : N[2] + (N[3] - N[2]) * H.s01(t, on + 0.6, on + 0.95)) * PX - 2.5).toFixed(1) + "px)";
      sq.style.setProperty("--on", 1);
    });
    k.rise($("#s06-ttl"), S + 0.1, { y: 14, dur: 0.5 });
    k.fade([$("#s06-one"), $("#s06-size")], S + 0.5, 0.4);
    k.rise($("#s06-again"), S + st - 0.1, { y: 10, dur: 0.4 });
    k.strike([$("#s06-x")], S + w("second") + 0.05, 0.45);
    H.to($("#s06-again"), { opacity: 1 }, { opacity: 0 }, S + bk - 0.35, 0.3, "none");
    tl.fromTo(bmk, { opacity: 0, clipPath: "inset(0 -40px 100% 0)" }, { opacity: 1, clipPath: "inset(0 -40px 0% 0)", duration: 0.4, ease: "power3.out" }, S + bk);
    k.rise($("#s06-bl"), S + bk + 0.1, { y: 12, dur: 0.4 });
    k.rise($("#s06-half"), S + lo + 1.5, { y: 8, dur: 0.4 });
    H.to($("#s06-half"), { opacity: 1 }, { opacity: 0 }, S + on - 0.3, 0.2, "none");
    k.rise($("#s06-new"), S + on, { y: 8, dur: 0.35 });
  }, { X, Y, HH: H_, PX, W }),
  sfx(ctx) {
    return [{ name: "keys", at: ctx.word("gets") - 0.1, vol: 0.14 }, { name: "pencil", at: ctx.word("second") + 0.05, vol: 0.18 }, { name: "tick", at: ctx.word("bookmark") - 0.05, vol: 0.22 }, { name: "keys", at: ctx.word("goes") - 0.75, vol: 0.14 }];
  },
};
