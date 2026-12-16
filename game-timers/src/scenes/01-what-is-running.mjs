// The tap. The castle is drawn while the phone comes in; the tap puts a scaffold round a stump, the
// screen starts to count down, the phone goes dark and leaves with you, and the question stays.
import { castle, digits, onScreen, phone, stageCss, tap } from "./_stage.mjs";
import { kit } from "./_motion.mjs";

const PH = { x: 1272, y: 206 };
export const QUESTION = ["What is", "running while", "you are gone?"];
export const questionCss = (sc) => `${sc} .qu { position: absolute; left: 1092px; font: var(--display-w) 122px/1 var(--display); color: var(--ink); white-space: nowrap; letter-spacing: -0.005em; }`;
export const question = (id) => QUESTION.map((q, i) => `<div class="qu" data-layout-allow-overlap id="${id}-q${i}" style="top:${322 + i * 124}px">${q}</div>`).join("");

export default {
  id: "01",
  css: `${stageCss("#s01")}${questionCss("#s01")}`,
  html(ctx) {
    const screen = `<div class="tm">09:00</div><div class="sm" style="top:66px">Your castle</div>${onScreen("s01-m0", "none", 352)}${onScreen("s01-m1", "work", 352)}
<div class="bt" id="s01-bt" style="top:470px">Build a tower<small>8 hours</small></div>
<div class="big" id="s01-tm" style="top:462px">${digits("8:00:00")}</div><div class="sm" id="s01-tl" style="top:532px">until the tower is ready</div>`;
    return `<div class="st">${castle(ctx, "s01-cs", { tower: ["plot", "stones", "poles-b", "stump", "poles", "tools", "hoist"] })}</div>
${phone("s01-ph", PH.x, PH.y, screen)}${tap("s01-tap", PH.x + 176, PH.y + 14 + 509)}${question("s01")}`;
  },
  motion: kit(function (tl, S, T, k, seg, el) {
    const cs = X.id("cs"), go = w("go"), tapped = w("tap");
    // the castle, stone by stone
    X.groups($(".plate-castle", cs), ["ground", "back", "walls", "gate", "keep", "dial", "green"], S + 0.04, 1.2, { gap: 0.13 });
    X.groups($(".plate-tower", cs), ["plot", "stones"], S + 0.5, 0.7);
    k.fade($(".fl", cs), S + 1.0, 0.4);
    X.flags();
    // the phone
    const ph = X.id("ph");
    X.run((t) => {
      const a = 1 - Math.pow(1 - Math.max(0, Math.min(1, (t - S - 0.05) / 0.6)), 3), b = Math.max(0, Math.min(1, (t - go + 0.12) / 0.62)), q = b * b * (2.2 * b - 1.2);
      ph.style.opacity = Math.min(1, a * 1.5).toFixed(3);
      ph.style.transform = "translate(" + (700 * q).toFixed(1) + "px," + (90 * (1 - a)).toFixed(1) + "px) rotate(" + (7 * q).toFixed(2) + "deg)";
    });
    X.tap("tap", tapped - 0.04);
    X.run((t) => { const u = (t - tapped) / 0.3; X.id("bt").style.transform = "scale(" + (u > 0 && u < 1 ? 1 - 0.07 * Math.sin(u * Math.PI) : 1).toFixed(3) + ")"; });
    X.op(X.id("bt"), [[S, 1], [tapped + 0.3, 0, 0.16]]);
    X.op([X.id("tm"), X.id("tl")], [[S, 0], [tapped + 0.4, 1, 0.2]]);
    X.digits(X.id("tm"), (t) => X.hms(28800 - Math.max(0, t - tapped)));
    X.pulse(X.id("tm"), w("eight"), { to: 1.1 });
    X.op(X.id("m0"), [[S, 1], [w("starts") - 0.1, 0, 0.2]]);
    X.op(X.id("m1"), [[S, 0], [w("starts") - 0.1, 1, 0.2]]);
    // the tower begins
    X.op($(".K-plot", cs), [[S, 1], [w("starts"), 0, 0.3]]);
    X.groups($(".plate-tower", cs), ["poles-b", "stump", "poles", "tools", "hoist"], w("starts") - 0.06, 1.15, { gap: 0.17 });
    k.pulseMeter(w("tower") + 0.5, 2.2);
    // the screen goes dark, and you go
    X.op(X.id("ph-blk"), [[S, 0], [w("close") + 0.1, 1, 0.22]]);
    X.op(X.id("ph-halo"), [[S, 1], [w("close") + 0.1, 0, 0.22]]);
    ["What", "running", "you"].forEach((x, i) => k.rise(X.id("q" + i), w(x, x === "you" ? 2 : 0) - 0.06, { y: 34, dur: 0.6 }));
  }),
  sfx: (ctx) => [{ name: "tick", at: ctx.word("tap"), vol: 0.5 }, { name: "pencil", at: ctx.word("starts"), vol: 0.2 }, { name: "lock", at: ctx.word("close") + 0.1, vol: 0.28 }],
};
