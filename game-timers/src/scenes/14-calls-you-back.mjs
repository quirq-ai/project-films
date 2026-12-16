// The same number goes to your phone. The server is switched off, the phone sleeps, and at five it
// rings by itself. The same stage as in frame 04, where the tap went the other way.
import { CELL, NUM, onScreen, oneRow, phone, server, stageCss, tag } from "./_stage.mjs";
import { kit } from "./_motion.mjs";

const PH = { x: 1236, y: 206 }, TX = PH.x + 14 + 15, TY = PH.y + 14 + 392;
const arc = (side, i) => { const r = 30 + i * 27, x = side > 0 ? PH.x + 352 + 12 : PH.x - 12, y = PH.y + 96; return `<path class="rg" id="s14-rg${side > 0 ? "r" : "l"}${i}" stroke-width="3.4" d="M${x + side * r * 0.5},${y - r}A${r * 1.12},${r * 1.12} 0 0 ${side > 0 ? 1 : 0} ${x + side * r * 0.5},${y + r}"/>`; };
export default {
  id: "14",
  css: `${stageCss("#s14")}
#s14 .onoff { transform-origin: 100% 50%; }
#s14 .ph { transform-origin: 50% 60%; }
#s14 .clk { position: absolute; left: 0; right: 0; top: 64px; text-align: center; font: 600 78px/1 "JetBrains Mono", monospace; letter-spacing: -2px; color: var(--ink); }
#s14 .msg { position: absolute; left: 15px; right: 15px; top: 496px; height: 96px; border-radius: 18px; background: var(--ink); color: var(--surface); text-align: center; }
#s14 .msg b { display: block; margin-top: 21px; font: 600 27px/1 Inter, sans-serif; white-space: nowrap; }
#s14 .msg small { display: block; margin-top: 12px; font: 500 18px/1 "JetBrains Mono", monospace; letter-spacing: 1px; opacity: 0.86; }
#s14 .nm { position: absolute; left: 118px; font: var(--display-w) 172px/1 var(--display); color: var(--ink); white-space: nowrap; letter-spacing: -0.01em; }
#s14 .nt { left: 932px; top: 742px; }`,
  html(ctx) {
    const screen = `<div class="tm" id="s14-t0">09:00</div><div class="clk" id="s14-c0" style="opacity:0">17:00</div><div class="sm" id="s14-yc" style="top:66px">Your castle</div>${onScreen("s14-m0", "work", 352)}${onScreen("s14-m1", "done", 352)}<div class="msg" id="s14-msg"><b>Your tower is ready</b><small>since 17:00:00</small></div>`;
    return `${ctx.fig(9, "THE SAME NUMBER, ON YOUR PHONE")}<div class="st" id="s14-left">${server(ctx, "s14-sv", { inside: oneRow("s14-in1"), label: "THE GAME'S COMPUTER" })}${tag("s14-home", CELL.x, CELL.y, NUM)}</div>
<div id="s14-phw">${phone("s14-ph", PH.x, PH.y, screen)}</div><svg class="ov" viewBox="0 0 1600 1000">${[1, -1].flatMap((s) => [0, 1, 2].map((i) => arc(s, i))).join("")}</svg>
${tag("s14-hero", TX, TY, NUM)}
<div class="nm" data-layout-allow-overlap id="s14-p0" style="top:336px">play by</div><div class="nm" data-layout-allow-overlap id="s14-p1" style="top:500px">appointment</div>
<div class="nt" id="s14-nt">IF YOU ALLOWED IT.<br>SOME GAMES SEND IT<br>FROM THE SERVER<br>INSTEAD</div>`;
  },
  motion: kit(function (tl, S, T, k, seg, el) {
    const same = w("same"), land = w("phone"), off = w("At") - 0.3, ring = w("rings") - 0.06, ready = w("tower") - 0.2, gone = w("This") + 0.1;
    X.whole([X.id("sv")]);
    X.op(X.id("left"), [[S, 0], [S + 0.02, 1, 0.35], [gone, 0, 0.5]]);
    X.note(X.id("phw"), S + 0.04, null, { y: 30, dur: 0.5 });
    // the copy
    const hero = X.id("hero"), home = X.id("home");
    X.pulse(home, [same - 0.04]);
    const dx = parseFloat(home.style.left) - parseFloat(hero.style.left), dy = parseFloat(home.style.top) - parseFloat(hero.style.top), up = w("number") + 0.1, dur = land + 0.2 - up;
    // eight hours: the server off, the phone asleep
    X.power("sv", [[S, 1], [off, 0]], ["OFF", "ON"], { dim: [X.id("sv-in"), home], low: 0.4 });
    X.op(X.id("ph-blk"), [[S, 0], [off + 0.12, 1, 0.25], [ring, 0, 0.12]]);
    X.op(X.id("ph-halo"), [[S, 1], [off + 0.12, 0, 0.3], [ring, 1, 0.16]]);
    const dark = off + 0.45;
    X.run((t) => {
      const late = t > dark;
      X.id("t0").style.opacity = X.id("yc").style.opacity = X.id("m0").style.opacity = late ? "0" : "1";
      X.id("c0").style.opacity = X.id("m1").style.opacity = late ? "1" : "0";
    });
    // it rings
    const ph = X.id("ph"), shake = (t, a) => { const u = (t - a) / 0.95; return u > 0 && u < 1 ? Math.sin((t - a) * 25) * Math.sin(u * Math.PI) : 0; };
    X.run((t) => {
      const r = shake(t, ring) + 0.8 * shake(t, ring + 1.15), m = " rotate(" + (1.35 * r).toFixed(3) + "deg)";
      ph.style.transform = "translateX(" + (3 * r).toFixed(2) + "px)" + m;
      // the number flies over, stays on the screen and shakes with it
      const q = Math.max(0, Math.min(1, (t - up) / dur)), u = q < 0.5 ? 4 * q * q * q : 1 - Math.pow(-2 * q + 2, 3) / 2, p = (t - ring) / 0.62, s = p > 0 && p < 1 ? 1 + 0.07 * Math.sin(Math.pow(p, 0.6) * Math.PI) : 1;
      hero.style.opacity = t < up ? "0" : "1";
      hero.style.transform = "translate(" + (dx * (1 - u) + 3 * r).toFixed(2) + "px," + (dy * (1 - u) - 80 * Math.sin(u * Math.PI)).toFixed(2) + "px)" + m + " scale(" + s.toFixed(4) + ")";
      for (const s of ["l", "r"]) for (let i = 0; i < 3; i++) {
        let o = 0;
        for (const a of [ring, ring + 1.15]) { const u = (t - a - i * 0.1) / 0.75; if (u > 0 && u < 1) o = Math.max(o, Math.sin(Math.min(1, u * 1.15) * Math.PI)); }
        X.id("rg" + s + i).setAttribute("opacity", o.toFixed(3));
      }
    });
    X.pulse(X.id("sv-word"), [w("off") - 0.04], { to: 1.5 });
    X.note(X.id("msg"), ready, null, { y: 26, dur: 0.35 });
    X.note(X.id("nt"), w("server") + 0.1, w("appointment") - 0.02);
    // it has a name
    const left = X.id("left");
    X.run((t) => { const u = Math.max(0, Math.min(1, (t - gone) / 0.55)); left.style.transform = "translateX(" + (-90 * u * u).toFixed(1) + "px)"; });
    X.note(X.id("p0"), w("play") - 0.34, null, { y: 30, dur: 0.5 });
    X.note(X.id("p1"), w("play") - 0.06, null, { y: 30, dur: 0.5 });
  }),
  sfx: (ctx) => [{ name: "whoosh", at: ctx.word("number") + 0.15, vol: 0.12 }, { name: "tick", at: ctx.word("phone") + 0.2, vol: 0.34 }, { name: "lock", at: ctx.word("At") - 0.3, vol: 0.34 }, { name: "bell", at: ctx.word("rings") - 0.06, vol: 0.4 }, { name: "bell", at: ctx.word("rings") + 1.09, vol: 0.26 }],
};
