// Coming back. Two numbers side by side: the clock, and your row. Then the dial on the keep's wall
// shows how that can be enough: the shadow is the clock, the pin at five is your row, and neither
// the dial nor the pin has moved. No date anywhere near the dial.
import { BIG, DIAL, onDial, shadowAt } from "../../assets/plates/src/castle-geo.mjs";
import { shadowArt } from "../../assets/plates/src/dial-art.mjs";
import { castle, stageCss, tag } from "./_stage.mjs";
import { kit } from "./_motion.mjs";

const X0 = 1120, [PX, PY] = onDial(5, BIG.R, BIG), ROW = Math.round(PY - 28);
export default {
  id: "05",
  css: `${stageCss("#s05")}
#s05 .mv, #s05 .dl { position: absolute; left: 0; top: 0; width: 1600px; height: 1000px; transform-origin: 0 0; }
#s05 .half { position: absolute; left: 0; top: 0; width: 1600px; height: 1000px; clip-path: inset(194px 566px 116px 88px); }
#s05 .box0 { position: absolute; width: 294px; height: 56px; box-sizing: border-box; border: 2px solid var(--con); border-radius: 9px; }
#s05 .lead { stroke: var(--link); stroke-width: 3; stroke-dasharray: 100 110; }
#s05 .pin { fill: var(--link); stroke: var(--surface); stroke-width: 3; }
#s05 .it { font-size: 36px; }`,
  html(ctx) {
    return `${ctx.fig(2, "YOU COME BACK")}<div class="half"><div class="mv" id="s05-cam" data-a="${DIAL.x},${DIAL.y},${DIAL.R}" data-b="${BIG.x},${BIG.y},${BIG.R}">${castle(ctx, "s05-cs", { hour: 17.083 })}</div>
<div class="dl" id="s05-dl">${ctx.plate("dial")}<svg class="ov" viewBox="0 0 1600 1000"><g transform="translate(${BIG.x} ${BIG.y})"><g id="s05-sh" class="shadow" data-a="${[-3, -2, -1, 0, 1, 2, 3, 4, 5, 6].map((h) => shadowAt(h).toFixed(3)).join(",")}"><path d="${shadowArt(BIG.R * 0.985)}"/></g></g></svg></div></div>
<svg class="ov" viewBox="0 0 1600 1000"><path id="s05-lead" class="lead" pathLength="100" d="M${PX.toFixed(1)},${PY.toFixed(1)}H${X0}"/><circle id="s05-pin" class="pin" cx="${PX.toFixed(1)}" cy="${PY.toFixed(1)}" r="11"/></svg>
<div class="say" id="s05-hi" style="left:${X0}px;top:${ROW - 248}px">17:05. You are back.</div>
<div class="lab" id="s05-a1" style="left:${X0 + 2}px;top:${ROW - 152}px">THE CLOCK</div><div class="lab" id="s05-a2" style="left:${X0 + 2}px;top:${ROW - 152}px">THE SHADOW</div>
<div class="box0" style="left:${X0}px;top:${ROW - 122}px"></div>${tag("s05-clk", X0, ROW - 122, "1797433500", "plainn")}<div class="it" id="s05-t1" style="left:${X0 + 322}px;top:${ROW - 117}px">17:05:00</div>
<div class="lab" id="s05-b1" style="left:${X0 + 2}px;top:${ROW - 30}px">YOUR ROW</div><div class="lab" id="s05-b2" style="left:${X0 + 2}px;top:${ROW - 30}px">THE PIN</div>
<div class="box0" style="left:${X0}px;top:${ROW}px"></div>${tag("s05-hero", X0, ROW)}<div class="it" id="s05-t2" style="left:${X0 + 322}px;top:${ROW + 5}px">17:00:00</div>
<div class="hl" id="s05-rule" style="left:${X0}px;top:${ROW + 92}px;width:620px"></div>
<div class="say" id="s05-r1" style="left:${X0}px;top:${ROW + 116}px">past it, so: ready</div><div class="say" id="s05-r2" style="left:${X0}px;top:${ROW + 116}px">not past it yet</div>
<div class="nt" id="s05-nt" style="left:${X0}px;top:${ROW + 216}px">THE SERVER'S OWN CLOCK,<br>NOT YOUR PHONE'S</div><div class="nt" id="s05-nf" style="left:${X0}px;top:${ROW + 216}px">HERE EIGHT HOURS<br>TAKE THREE SECONDS</div>`;
  },
  motion: kit(function (tl, S, T, k, seg, el) {
    const cam = X.id("cam"), dl = X.id("dl"), clock = w("clock"), row = w("row"), dialAt = w("It", 1) + 0.12;
    X.whole([X.id("cs"), dl]);
    X.flags();
    k.fade(X.id("cs"), S + 0.02, 0.3);
    // you are back: the second look
    const lab = "LOOKS AT YOUR CASTLE";
    k.counter(S, lab, 1, 0.1);
    k.counter(w("back") + 0.1, lab, 2, 0.5);
    X.note(X.id("hi"), w("come") - 0.05, dialAt - 0.1);
    X.note([X.id("a1")], S + 0.25, dialAt + 0.5);
    X.note([X.id("b1")], S + 0.4, dialAt + 0.5);
    X.note([X.id("a2"), X.id("b2")], dialAt + 0.75, null);
    k.fade($$(".box0"), S + 0.3, 0.35);
    X.note([X.id("clk"), X.id("t1")], clock - 0.08, null);
    X.note([X.id("hero"), X.id("t2")], row - 0.08, null);
    k.strike(X.id("rule"), row + 0.02, 0.35);
    X.note(X.id("nt"), w("two") + 0.1, w("Nothing") - 0.35);
    X.note(X.id("nf"), w("Nothing") - 0.05, null);
    // the dial on the wall, and then the dial alone
    const a = cam.dataset.a.split(",").map(Number), b = cam.dataset.b.split(",").map(Number), Z = b[2] / a[2];
    X.run((t) => {
      const u = Math.max(0, Math.min(1, (t - dialAt) / 1.05)), q = u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2, s = Math.pow(Z, q), fx = a[0] + (b[0] - a[0]) * q, fy = a[1] + (b[1] - a[1]) * q, r = s / Z, on = Math.max(0, Math.min(1, (q - 0.45) / 0.35));
      cam.style.transform = "translate(" + (fx - s * a[0]).toFixed(2) + "px," + (fy - s * a[1]).toFixed(2) + "px) scale(" + s.toFixed(4) + ")";
      dl.style.transform = "translate(" + (fx - r * b[0]).toFixed(2) + "px," + (fy - r * b[1]).toFixed(2) + "px) scale(" + r.toFixed(4) + ")";
      dl.style.opacity = on.toFixed(3);
      cam.style.opacity = (1 - Math.max(0, Math.min(1, (q - 0.72) / 0.28))).toFixed(3);
    });
    const pin = dialAt + 1.0;
    X.run((t) => { const u = Math.max(0, Math.min(1, (t - pin) / 0.3)); X.id("pin").setAttribute("r", (11 * (1 - Math.pow(1 - u, 3)) * (1 + 0.5 * Math.sin(u * Math.PI))).toFixed(2)); X.id("pin").style.opacity = u > 0 ? "1" : "0"; });
    tl.fromTo(X.id("lead"), { strokeDashoffset: 101 }, { strokeDashoffset: 0, duration: 0.4, ease: "power2.out" }, pin + 0.1);
    // one day on the dial: only the shadow goes round
    const sh = X.id("sh"), ang = sh.dataset.a.split(",").map(Number), t0 = w("Nothing") - 0.2, t1 = w("look") - 0.06;
    const hourAt = (t) => { const u = Math.max(0, Math.min(1, (t - t0) / (t1 - t0))); return -3 + 8.0833 * (u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2); };
    X.run((t) => { const h = hourAt(t), i = Math.min(ang.length - 2, Math.floor(h + 3)), f = h + 3 - i; sh.setAttribute("transform", "rotate(" + (-(ang[i] + (ang[i + 1] - ang[i]) * f)).toFixed(3) + ")"); });
    const back = dialAt + 0.78;
    X.text(X.id("clk"), (t) => (t < back ? "1797433500" : String(1797404400 + Math.round((hourAt(t) + 3) * 3600))));
    X.text(X.id("t1"), (t) => (t < back ? "17:05:00" : X.hms(Math.round((hourAt(t) + 12) * 3600), true)));
    const five = (t) => t >= back && hourAt(t) < 5;
    X.run((t) => { X.id("r1").style.opacity = five(t) ? "0" : t < back ? Math.max(0, Math.min(1, (t - row - 0.04) / 0.2)).toFixed(3) : "1"; X.id("r2").style.opacity = five(t) && t > back + 0.1 ? "1" : "0"; });
    X.pulse(X.id("hero"), [w("look") + 0.02]);
  }),
  sfx: (ctx) => [{ name: "tick", at: ctx.word("clock"), vol: 0.35 }, { name: "tick", at: ctx.word("row"), vol: 0.35 }, { name: "whoosh", at: ctx.word("works"), vol: 0.14 }, { name: "seal", at: ctx.word("look"), vol: 0.3 }],
};
