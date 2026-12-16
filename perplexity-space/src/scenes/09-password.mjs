// 09 · A password it never sees. The same view goes on. The site asks for a password; the dots are kept out of
// the box and lie at the booth, where they are added to the message. Two lines under the ground say what the
// program sent and what the gateway sent: only the second has the password.

import { GATE as G, WIDE, B, mountCss, plateCss, at, rectAt, without } from "./_mount.mjs";
import { slip, screen, arrow, message, cross, tag } from "./_parts.mjs";

const b = G.box, o = G.booth, y = G.line, [ox] = at(b, B.MON[0] + B.MON[2], 0), post = o.x + 8 * o.s, mid = o.x + 65 * o.s;
const [wx, wy, ww] = G.web.win, [sx, sy, sw] = G.sign, [scx, scy, scw, sch] = rectAt(b, B.SCR);

export default {
  id: "09",
  css: `${plateCss("#s09")}
${mountCss("#s09 .pw", WIDE)}
#s09 .row { fill: var(--ink); font-size: 17.5px; }
#s09 .no { fill: var(--muted); font-size: 16px; }
#s09 .fld { fill: var(--surface); stroke: var(--ink); stroke-width: 2.2; }
#s09 .fl { fill: var(--ink); font-size: 19px; letter-spacing: 1.4px; }
#s09 .fd circle { fill: var(--link); stroke: none; }
#s09 .two { position: absolute; top: 812px; height: 78px; white-space: nowrap; }
#s09 .two i { display: block; font: 500 17px/1 "JetBrains Mono", monospace; font-style: normal; letter-spacing: 3px; color: var(--muted); }
#s09 .two span { display: inline-block; margin-top: 13px; font: 500 27px/1 "JetBrains Mono", monospace; color: var(--ink); white-space: pre; }
#s09 .two b { display: inline-block; margin-left: 18px; font: 600 27px/1 "JetBrains Mono", monospace; color: var(--link); letter-spacing: 3px; }
#s09 .l { left: 250px; } #s09 .r { left: 1010px; }
`,
  html(ctx) {
    const dots = Array.from({ length: 8 }, (_, i) => `<circle cx="${wx + 44 + i * 22}" cy="${wy + 121}" r="5"/>`).join("");
    const D = "•".repeat(8);
    return `${ctx.fig(8, "AN EXAMPLE · ADDING THE PASSWORD THERE IS A SETTING")}
<div class="head" id="s09-h">A password it never sees</div>
<div class="pw">${without(ctx.plate("gate"), ["name"])}</div>
<div class="pw"><svg class="ov" viewBox="0 0 1600 1000">
  ${screen(b, "s09", { t32: 32 })}
  <path class="dr" pathLength="100" id="s09-scr" d="M${scx} ${scy}h${scw}v${sch}h${-scw}Z"/>
  <g id="s09-c">${slip("s09-c8", 8, wx + ww / 2, wy + 110, { w: 66 })}</g><text class="mo" x="${wx + 62}" y="${wy + 20.5}" font-size="15.5" fill="currentColor">receipts.example</text>
  <g id="s09-f"><text class="mo fl" x="${wx + 24}" y="${wy + 82}">password</text><rect class="fld" x="${wx + 22}" y="${wy + 98}" width="${ww - 44}" height="46" rx="5"/></g><g class="fd" id="s09-fd">${dots}</g>
  <text class="mo row" x="${sx + 14}" y="${sy + 71}">receipts.example</text><text class="mo no" x="${sx + 14}" y="${sy + 106}">and nothing else</text>
  <path d="M${sx + sw - 34} ${sy + 64}l7 8l13 -17"/>
  ${arrow("s09-out", ox + 8, post - 14, y)}
  <g id="s09-call">${arrow("s09-callp", o.x + 154 * o.s, wx - 12, y)}</g>
  <g id="s09-gv">${arrow("s09-inp", 6, b.x - 16, y)}</g>
  ${tag("s09-t", 60, y - 34, { w: 116 })}
  <g id="s09-x">${cross("s09-xp", 60, y - 34, 26)}</g>
  ${tag("s09-k", mid, y + 43, { w: 116, on: true })}
  ${message("s09-m", ox + 40, y)}
  <g id="s09-m2">${message("s09-m2a", o.x + 154 * o.s + 46, y, { on: true, w: 60 })}${tag("s09-m2b", o.x + 154 * o.s + 46, y - 39, { w: 92, on: true })}</g>
</svg></div>
<div class="two l" id="s09-p1"><i>THE PROGRAM SENDS</i><span>GET receipts.example</span></div>
<div class="two r" id="s09-p2"><i>THE GATEWAY SENDS</i><span>GET receipts.example</span><b id="s09-d">+ ${D}</b></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    const svg = $(".plate-svg"), G = (key) => svg.querySelector(".K-" + key);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.05);
    k.rise($("#s09-h"), S + 0.05, { y: 14, dur: 0.5 });
    // the way out of frame 08 is still open; the site answers with a question
    tl.fromTo(G("arm"), { rotation: -52, svgOrigin: "893.3 173.9" }, { rotation: 0, svgOrigin: "893.3 173.9", duration: 0.45, ease: "power2.inOut" }, w("wants") - 0.1);
    tl.fromTo($("#s09-c"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none" }, w("website") - 0.1);
    k.fade($("#s09-f"), w("website") + 0.1, 0.3);
    tl.fromTo($("#s09-call"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none" }, w("wants") - 0.1);
    // give it to the program? no
    k.pop($("#s09-t"), w("password") - 0.1, { from: 0.6 });
    k.draw([$("#s09-inp")], w("this") - 0.1, 0.5, 0);
    k.draw([$("#s09-scr")], w("program") - 0.1, 0.6, 0);
    k.draw([$("#s09-xp")], w("steal") - 0.05, 0.4, 0);
    tl.fromTo([$("#s09-t"), $("#s09-x"), $("#s09-gv"), $("#s09-scr")], { opacity: 1 }, { opacity: 0, duration: 0.4, ease: "none", immediateRender: false }, w("So") - 0.05);
    // it lies at the booth instead
    k.pop($("#s09-k"), w("gateway") - 0.1, { from: 0.5 });
    k.rise($("#s09-p1"), w("gateway") - 0.1, { y: 12, dur: 0.45 });
    k.pop($("#s09-m"), w("can") - 0.4, { from: 0.5, dur: 0.35 });
    tl.fromTo($("#s09-m"), { x: 0 }, { x: 276, duration: 0.55, ease: "power2.inOut", immediateRender: false }, w("can") - 0.1);
    const go = w("way") - 0.1;
    tl.fromTo($("#s09-m"), { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, go - 0.05);
    k.rise($("#s09-p2"), w("add") - 0.1, { y: 12, dur: 0.45 });
    k.pop($("#s09-d"), w("on") - 0.05, { from: 0.6, dur: 0.4 });
    k.fade($("#s09-m2"), go, 0.15);
    tl.fromTo($("#s09-m2"), { x: 0 }, { x: 176, duration: 0.7, ease: "power2.inOut" }, go + 0.1);
    tl.fromTo($("#s09-call"), { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none", immediateRender: false }, go);
    tl.fromTo(G("arm"), { rotation: 0 }, { rotation: -52, duration: 0.4, ease: "back.out(1.6)", immediateRender: false }, go);
    tl.fromTo($("#s09-fd"), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, go + 0.75);
    // and the program has not seen it
    k.lockHud(w("never") - 0.1);
    k.pulseMeter(w("never") - 0.2, 2.2);
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("password") - 0.05, vol: 0.2 },
      { name: "tick", at: ctx.word("steal"), vol: 0.22 },
      { name: "seal", at: ctx.word("gateway"), vol: 0.2 },
      { name: "whoosh", at: ctx.word("way"), vol: 0.14 },
      { name: "seal", at: ctx.word("never") + 0.15, vol: 0.22 },
    ];
  },
};
