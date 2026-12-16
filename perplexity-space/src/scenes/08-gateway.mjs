// 08 · Nothing leaves by itself. The camera moves right from frame 07 without a cut: the board goes out on the
// left, the web moves on, and the gateway is built in the gap, exactly where the program's line was stopped.
// The program's own line ends there. What goes on to the web is the gateway's line, not the program's.

import { GATE as G, WORLD as W, WIDE, B, mountCss, plateCss, px, at } from "./_mount.mjs";
import { slip, screen, arrow, message, cross, board, boardCss } from "./_parts.mjs";

const b = G.box, o = G.booth, y = G.line, [ox] = at(b, B.MON[0] + B.MON[2], 0), post = o.x + 8 * o.s;
const [wx, wy, ww] = G.web.win, [sx, sy, sw] = G.sign;
const PAN = Math.round((W.box.x - b.x) * WIDE.s), bx = px(WIDE, [W.board.x, 214]);

export default {
  id: "08",
  css: `${plateCss("#s08")}${boardCss("#s08", [bx[0] - PAN, bx[1]], Math.round(W.board.w * WIDE.s))}
${mountCss("#s08 .pw", WIDE)}
#s08 .go { position: absolute; inset: 0; }
#s08 .row { fill: var(--ink); font-size: 17.5px; }
#s08 .no { fill: var(--muted); font-size: 16px; }
#s08 .call { stroke-width: 3.4; }
#s08 .gl { stroke: var(--ink); stroke-width: 2.6; }
#s08 .plan { stroke: var(--muted); stroke-width: 2; }
#s08 .rule { left: 250px; top: 806px; width: 614px; text-align: center; }
#s08 .rule span { display: block; }
#s08 .own { left: 1040px; top: 806px; width: 780px; text-align: center; }
#s08 .own span { display: block; }
`,
  html(ctx) {
    const p = `class="dr" pathLength="100"`;
    let plan = "";
    for (let x = o.x + 156 * o.s; x < wx - 24; x += 18) plan += `M${x.toFixed(1)} ${y}h10`;
    return `${ctx.fig(7, "FROM THE SOURCE · THE ADDRESS AN EXAMPLE")}
<div class="head" id="s08-h">Nothing leaves by itself</div>
<div class="go" id="s08-go">
<div class="pw">${ctx.plate("gate")}</div>
${board("s08", [["r1", "send 12", "total 12"], ["r2", "send 20", "total 32"]])}
<div class="pw"><svg class="ov" viewBox="0 0 1600 1000">
  ${screen(b, "s08", { t32: 32 })}
  <g id="s08-site">${slip("s08-c", 8, wx + ww / 2, wy + 110, { w: 66 })}<text class="mo" x="${wx + 62}" y="${wy + 20.5}" font-size="15.5" fill="currentColor">receipts.example</text></g>
  <path class="gl" id="s08-gl" d="M-269 ${G.g}H6M-219 566L-235 ${G.g}M-19 566L-3 ${G.g}M-225 606H-13"/>
  <path class="plan" id="s08-plan" d="${plan}"/>
  ${arrow("s08-out", ox + 8, post - 14, y)}
  <g id="s08-x">${cross("s08-xp", post + 18, y)}</g>
  <text class="mo row" id="s08-row" x="${sx + 14}" y="${sy + 71}">receipts.example</text>
  <text class="mo no" id="s08-none" x="${sx + 14}" y="${sy + 106}">and nothing else</text>
  <path ${p} id="s08-tick" d="M${sx + sw - 34} ${sy + 64}l7 8l13 -17"/>
  ${message("s08-m", ox + 40, y)}
  ${arrow("s08-call", o.x + 154 * o.s, wx - 12, y)}
  ${message("s08-m2", o.x + 154 * o.s + 34, y, { on: true })}
</svg></div></div>
<div class="lab rule" id="s08-rule"><span>THE RULE AT THE WALL</span><span><b>fail-closed-guest-egress</b></span></div>
<div class="lab own" id="s08-own"><span>THE GATEWAY MAKES ITS OWN CALL</span><span id="s08-own2"><b>only to an address on the list</b></span></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    const svg = $(".plate-svg"), G = (key) => svg.querySelector(".K-" + key);
    const sh = (n) => Array.from(n.querySelectorAll("path,rect,circle,line"));
    const on = (key, at, dur, spread) => {
      tl.fromTo(G(key), { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none" }, at);
      k.draw(sh(G(key)), at, dur, spread);
      const t = Array.from(G(key).querySelectorAll("text"));
      if (t.length) k.fade(t, at + dur * 0.8, 0.3);
    };
    const PAN = 292, WEB = -261;
    // one camera move out of frame 07: the ground and the box keep their places, the rest goes right
    tl.fromTo($("#s08-go"), { x: PAN }, { x: 0, duration: 1.3, ease: "power3.inOut" }, S);
    tl.fromTo([G("web"), $("#s08-site")], { x: WEB }, { x: 0, duration: 1.3, ease: "power3.inOut" }, S);
    tl.fromTo([$("#s08-b"), $("#s08-gl")], { opacity: 1 }, { opacity: 0, duration: 0.5, ease: "none" }, S + 0.25);
    tl.fromTo(G("name"), { opacity: 1 }, { opacity: 0, duration: 0.4, ease: "none" }, S + 0.1);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.5);
    k.rise($("#s08-h"), S + 0.7, { y: 14, dur: 0.5 });
    // the program's line goes out through the slot, and no further
    k.draw([$("#s08-out")], w("leaves") - 0.05, 0.75, 0);
    k.draw([$("#s08-xp")], w("itself") - 0.35, 0.35, 0);
    k.rise($("#s08-rule"), w("by") - 0.05, { y: 12, dur: 0.5 });
    // the gateway, built where it stopped
    const a = w("Every") - 0.15;
    tl.fromTo($("#s08-x"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, a + 0.3);
    on("booth", a, 0.45, 0.95);
    on("arm", a + 1.0, 0.4, 0.1);
    k.pop($("#s08-m"), w("message") - 0.15, { from: 0.5 });
    tl.fromTo($("#s08-m"), { x: 0 }, { x: 265.2, duration: 0.95, ease: "power2.inOut", immediateRender: false }, w("message") + 0.15);
    on("sign", w("outside") - 0.35, 0.4, 0.3);
    k.fade($("#s08-plan"), w("outside"), 0.4);
    // its own call, if the list allows it
    k.rise($("#s08-own"), w("makes") - 0.2, { y: 12, dur: 0.5 });
    tl.fromTo($("#s08-own2"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, w("only") - 0.1);
    k.fade($("#s08-row"), w("call") - 0.1, 0.25);
    k.fade($("#s08-none"), w("only"), 0.25);
    const go = w("allowed") - 0.1;
    k.draw([$("#s08-tick")], w("address") + 0.1, 0.35, 0);
    tl.fromTo(G("arm"), { rotation: 0 }, { rotation: -52, svgOrigin: "893.2 173.9", duration: 0.4, ease: "back.out(1.6)", immediateRender: false }, go);
    tl.fromTo($("#s08-plan"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, go);
    k.draw([$("#s08-call")], go, 0.6, 0);
    k.fade($("#s08-m2"), go, 0.12);
    tl.fromTo($("#s08-m2"), { x: 0 }, { x: 211.5, duration: 0.7, ease: "power2.inOut" }, go + 0.05);
    tl.fromTo($("#s08-m"), { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, go - 0.05);
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("itself") - 0.2, vol: 0.24 },
      { name: "pencil", at: ctx.word("Every") - 0.1, vol: 0.2 },
      { name: "seal", at: ctx.word("stops") + 0.2, vol: 0.18 },
      { name: "tick", at: ctx.word("address") + 0.15, vol: 0.2 },
      { name: "whoosh", at: ctx.word("allowed") - 0.1, vol: 0.14 },
    ];
  },
};
