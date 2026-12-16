// The question again. The hill is open, and there is nothing in it: the dashed hourglass goes. Then the
// number in all three places at once, on the row, at the pin and on the phone, which rings. And the close.
import { closeCss, closeHtml } from "./_close.mjs";
import { cut, cutCss } from "./_cut.mjs";
import { question, questionCss } from "./01-what-is-running.mjs";
import { NUM, phone, pick, server, stageCss, tag } from "./_stage.mjs";
import { BIG, onDial, shadowAt } from "../../assets/plates/src/castle-geo.mjs";
import { shadowArt } from "../../assets/plates/src/dial-art.mjs";
import { WIN, rowY } from "../../assets/plates/src/server-geo.mjs";
import { kit } from "./_motion.mjs";

const LINE = 644, KS = 0.48, SV = { x: 124 - 118 * KS, y: LINE - 871 * KS }, CY = (WIN.y + WIN.h / 2) * KS + SV.y;
const [PX, PY] = onDial(5, BIG.R, BIG), KD = 0.47, DL = { x: 590 - 132 * KD, y: CY - PY * KD }, PIN = PX * KD + DL.x;
const PH = { x: 1434, y: 300 }, TY = Math.round(CY - 28), T1 = Math.round((WIN.x + WIN.w / 2) * KS + SV.x - 147), T2 = 1058, T3 = PH.x + 29;
const arc = (side, i) => { const r = 26 + i * 23, x = side > 0 ? PH.x + 352 + 8 : PH.x - 8, y = PH.y + 92; return `<path class="rg" id="s17-rg${side > 0 ? "r" : "l"}${i}" stroke-width="3" d="M${x + side * r * 0.3},${y - r}A${r * 1.2},${r * 1.2} 0 0 ${side > 0 ? 1 : 0} ${x + side * r * 0.3},${y + r}"/>`; };
export default {
  id: "17",
  css: `${stageCss("#s17")}${questionCss("#s17")}${cutCss("#s17")}${closeCss("#s17")}
#s17 .ans { position: absolute; left: 124px; top: 202px; font: var(--display-w) 76px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s17 .ans span { display: inline-block; transform-origin: 0 0; }
#s17 .p1, #s17 .p2 { position: absolute; left: 0; top: 0; width: 1600px; height: 1000px; transform-origin: 0 0; }
#s17 .p1 { transform: translate(${SV.x.toFixed(1)}px, ${SV.y.toFixed(1)}px) scale(${KS}); }
#s17 .p1 .onoff { display: none; }
#s17 .p1 .rw { border-top-width: 2.5px; border-color: var(--con); }
#s17 .p2 { transform: translate(${DL.x.toFixed(1)}px, ${DL.y.toFixed(1)}px) scale(${KD}); }
#s17 .p2 > svg { position: absolute; left: 0; top: 0; width: 1600px; height: 1000px; overflow: visible; }
#s17 .p3 { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; clip-path: inset(0 0 ${1080 - LINE}px 0); }
#s17 .ph { transform-origin: 50% 60%; }
#s17 .ph .halo { left: -54px; top: -90px; width: 460px; height: 620px; }
#s17 .clk { position: absolute; left: 0; right: 0; top: 58px; text-align: center; font: 600 70px/1 "JetBrains Mono", monospace; letter-spacing: -2px; color: var(--ink); }
#s17 .msg { position: absolute; left: 0; right: 0; top: 232px; text-align: center; font: 600 28px/1 Inter, sans-serif; color: var(--ink); white-space: nowrap; }
#s17 .pin { fill: var(--link); stroke: var(--surface); stroke-width: 2; }
#s17 .lead { stroke: var(--link); stroke-width: 3; stroke-dasharray: 100 110; }
#s17 .base { left: 112px; top: ${LINE}px; width: 1696px; }`,
  html: (ctx) => `<div id="s17-a">${cut(ctx, "s17", { tower: "done" })}</div><div id="s17-q">${question("s17")}</div>
<div class="hl base" id="s17-base"></div>
<div id="s17-b1"><div class="p1">${server(ctx, "s17-sv", { on: false, inside: Array.from({ length: 7 }, (_, i) => `<div class="rw" style="top:${rowY(i) - WIN.y - 1}px"></div>`).join("") })}</div></div>
<div id="s17-b2"><div class="p2">${pick(ctx.plate("dial"), ["slab", "hours", "names", "rod"])}<svg class="ov" viewBox="0 0 1600 1000"><g class="shadow" transform="translate(${BIG.x} ${BIG.y}) rotate(${(-shadowAt(5)).toFixed(3)})"><path d="${shadowArt(BIG.R * 0.985)}"/></g></svg></div></div>
<svg class="ov" viewBox="0 0 1600 1000"><path class="lead" id="s17-lead" pathLength="100" d="M${PIN.toFixed(1)},${CY.toFixed(1)}H${T2}"/><circle class="pin" id="s17-pin" cx="${PIN.toFixed(1)}" cy="${CY.toFixed(1)}" r="9"/></svg>
<div id="s17-b3"><div class="p3">${phone("s17-ph", PH.x, PH.y, `<div class="clk">17:00</div><div class="msg">Your tower is ready</div>`, { on: false })}</div></div><svg class="ov" viewBox="0 0 1600 1000">${[1, -1].flatMap((s) => [0, 1, 2].map((i) => arc(s, i))).join("")}</svg>
${tag("s17-n2", T2, TY, NUM)}${tag("s17-n3", T3, TY, NUM)}${tag("s17-n1", T1, TY, NUM)}
<div class="ans"><span id="s17-no">Nothing.</span>&nbsp; <span id="s17-w1">Just one number,</span> <span id="s17-w2">on one row.</span>&nbsp; <span id="s17-w3">It calls you back.</span></div>
${closeHtml("s17")}`,
  motion: kit(function (tl, S, T, k, seg, el) {
    const cam = X.id("cam"), rock = X.id("rock"), cx = +rock.dataset.x, cy = +rock.dataset.y, ck = +rock.dataset.k, no = w("Nothing"), b = w("timer") - 0.3, end = seg.voStart + seg.vo.duration;
    X.whole([X.id("cs"), rock, X.id("b1"), X.id("b2")]);
    X.flags();
    // the hill, cut open, and the question
    cam.style.transform = "translate(" + cx + "px," + cy + "px) scale(" + ck + ")";
    rock.style.transform = "none";
    X.op(X.id("a"), [[S, 0], [S + 0.02, 1, 0.4], [b - 0.1, 0, 0.4]]);
    X.run((t) => { const u = Math.max(0, Math.min(1, (t - b + 0.1) / 0.5)); X.id("a").style.transform = "translateY(" + (46 * u * u).toFixed(1) + "px)"; });
    for (let i = 0; i < 3; i++) X.note(X.id("q" + i), S + 0.3 + i * 0.12, no - 0.22, { y: 30, dur: 0.5 });
    X.hour("hg", [[S, 0]], [[S, no]]);
    X.run((t) => { const u = Math.max(0, Math.min(1, (t - no + 0.12) / 0.5)); X.id("hgw").style.opacity = (1 - u).toFixed(3); });
    k.pulseMeter(no, 1.6);
    // "Nothing." stands where the question stood, then it becomes the first word of the answer
    X.run((t) => {
      const a = Math.max(0, Math.min(1, (t - no + 0.06) / 0.4)), u = Math.max(0, Math.min(1, (t - b) / 0.85)), q = u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2, s = 1 + 2.1 * (1 - q), e = X.id("no");
      e.style.opacity = Math.min(1, a * 1.4).toFixed(3);
      e.style.transform = "translate(" + (968 * (1 - q)).toFixed(1) + "px," + (170 * (1 - q) + 30 * Math.pow(1 - a, 3)).toFixed(1) + "px) scale(" + s.toFixed(4) + ")";
    });
    // one number on one row
    k.strike(X.id("base"), b + 0.1, 0.7);
    X.note(X.id("b1"), b + 0.2, null, { y: 40, dur: 0.55 });
    X.note(X.id("w1"), w("one") - 0.12, null, { y: 18 });
    X.note(X.id("w2"), w("one", 1) - 0.1, null, { y: 18 });
    X.note(X.id("b2"), w("row") - 0.25, null, { y: 40, dur: 0.55 });
    X.note(X.id("b3"), w("row") - 0.1, null, { y: 40, dur: 0.55 });
    const same = w("same") - 0.04, there = w("number", 1) + 0.08, x1 = parseFloat(X.id("n1").style.left);
    X.run((t) => { const u = Math.max(0, Math.min(1, (t - there + 0.06) / 0.3)); X.id("pin").setAttribute("r", (9 * (1 - Math.pow(1 - u, 3)) * (1 + 0.5 * Math.sin(u * Math.PI))).toFixed(2)); X.id("pin").style.opacity = u > 0 ? "1" : "0"; });
    tl.fromTo(X.id("lead"), { strokeDashoffset: 101 }, { strokeDashoffset: 0, duration: 0.25, ease: "power2.out" }, there);
    // the same number in all three places, and the phone rings
    const ring = w("calls") + 0.02, shake = (t, a) => { const u = (t - a) / 0.95; return u > 0 && u < 1 ? Math.sin((t - a) * 25) * Math.sin(u * Math.PI) : 0; };
    X.run((t) => {
      const r = shake(t, ring) + 0.7 * shake(t, ring + 1.1), turn = " rotate(" + (1.3 * r).toFixed(3) + "deg)", p = (t - there - 0.02) / 0.62, s = p > 0 && p < 1 ? 1 + 0.09 * Math.sin(Math.pow(p, 0.6) * Math.PI) : 1;
      ["n1", "n2", "n3"].forEach((n, i) => {
        const e = X.id(n), a = Math.max(0, Math.min(1, (t - w("one") + 0.06) / 0.35)), v = Math.max(0, Math.min(1, (t - same) / (there - same))), q = v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2;
        e.style.opacity = i ? (t < same ? "0" : "1") : a.toFixed(3);
        e.style.transform = (i ? "translateX(" + ((x1 - parseFloat(e.style.left)) * (1 - q) + (i === 2 ? 3 * r : 0)).toFixed(2) + "px)" : "translateY(" + (16 * Math.pow(1 - a, 3)).toFixed(1) + "px)") + (i === 2 ? turn : "") + " scale(" + s.toFixed(4) + ")";
      });
      X.id("ph").style.transform = "translateX(" + (3 * r).toFixed(2) + "px)" + turn;
      for (const d of ["l", "r"]) for (let i = 0; i < 3; i++) {
        let o = 0;
        for (const a of [ring, ring + 1.1]) { const u = (t - a - i * 0.1) / 0.75; if (u > 0 && u < 1) o = Math.max(o, Math.sin(Math.min(1, u * 1.15) * Math.PI)); }
        X.id("rg" + d + i).setAttribute("opacity", o.toFixed(3));
      }
    });
    X.op(X.id("ph-blk"), [[S, 1], [ring, 0, 0.12]]);
    X.op(X.id("ph-halo"), [[S, 0], [ring, 1, 0.16]]);
    X.note(X.id("w3"), w("calls") - 0.08, null, { y: 18 });
    k.rise($("#s17-more"), end + 0.1, { y: 16, dur: 0.7 });
    k.rise($("#s17-url"), end + 0.35, { y: 16, dur: 0.7 });
    k.rise($("#s17-credit"), end + 0.8, { y: 12, dur: 0.8 });
  }),
  sfx: (ctx) => [{ name: "tick", at: ctx.word("one"), vol: 0.34 }, { name: "whoosh", at: ctx.word("same"), vol: 0.14 }, { name: "seal", at: ctx.word("number", 1) + 0.08, vol: 0.34 }, { name: "bell", at: ctx.word("calls") + 0.02, vol: 0.36 }, { name: "bell", at: ctx.word("calls") + 1.12, vol: 0.22 }],
};
