// 05 · One mention, one arrow. Above, the two blocks; below, the two things they ask for. The
// database block holds another block's name: a ring goes round the mention, and a copy of the ring
// flies to the block that has that name. Below, the same fact as the arrow the whole film walks on.
// It runs from what needs to what is needed. The password keeps its sixteen places, still empty.

import { arrowHead, P } from "../../assets/plates/src/lib.mjs";
import { drumPlan } from "../../assets/plates/src/shapes.mjs";
import { STRIP, art, artCss, cardCss, g, strip, stripCss } from "./_art.mjs";

const R = { x: 120, y: 222, w: 720, h: 276 }, D = { x: 940, y: 222, w: 860, h: 276 }; // the password's block, the database's
const CH = 19.8, CW = 34, SX = R.x + (R.w - STRIP(CW).w) / 2, SY = 762;
// the mention is characters 13 to 30 of the third line; the name is characters 9 to 30 of the first
const M = { x: D.x + 34 + 13 * CH - 8, y: D.y + 22 + 2 * 58 + 5, w: 18 * CH + 14 };
const N = { x: R.x + 34 + 9 * CH - 8, y: R.y + 22 + 5, w: 22 * CH + 14 };
const A0 = [1440, 770], A1 = [SX + STRIP(CW).w + 22, SY + 24];
const arrow = `M${P(...A0)}C${P(1240, 812)} ${P(1010, 812)} ${P(...A1)}${arrowHead(...A1, Math.PI + 0.13, 30)}`;

export default {
  id: "05",
  css: `${artCss("#s05")}${stripCss("#s05")}${cardCss("#s05", { font: 33, lh: 58, pad: 20, padX: 32 })}
#s05 .db { left: ${D.x}px; top: ${D.y}px; width: ${D.w}px; height: ${D.h}px; }
#s05 .rp { left: ${R.x}px; top: ${R.y}px; width: ${R.w}px; height: ${R.h}px; border-color: var(--link); }
#s05 .ring { position: absolute; height: 48px; border: 3.4px solid var(--link); border-radius: 10px; }
#s05 .art .arw { stroke: var(--link); stroke-width: 8; }
#s05 .lab { position: absolute; font: var(--display-w) 52px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s05 .lab.p { color: var(--link); }
#s05 .nd { position: absolute; left: 800px; top: 690px; width: 640px; text-align: center; font: italic var(--serif-w) 50px/1 var(--serif); color: var(--link); white-space: nowrap; }
#s05 .hand { position: absolute; left: 742px; top: 846px; width: 720px; text-align: center; font: italic var(--serif-w) 29px/1.2 var(--serif); color: var(--ink2); white-space: nowrap; }
#s05 .hand b { font: 500 25px/1 "JetBrains Mono", monospace; color: var(--ink); }
`,
  html(ctx) {
    return `${ctx.fig(2, "EXAMPLE, FROM THE SOURCE")}
<div class="term rp" id="s05-rp"><div class="body"><div class="ln">resource "random_password" "db" {</div><div class="ln q">  length  = 16</div><div class="ln q">  special = false</div><div class="ln">}</div></div></div>
<div class="term db" id="s05-db"><div class="body"><div class="ln">resource "aws_db_instance" "shop" {</div><div class="ln q" id="s05-e">  engine   = "mysql"</div><div class="ln">  password = random_password.db.result</div><div class="ln">}</div></div></div>
<div class="ring" id="s05-m" style="left:${M.x}px;top:${M.y}px;width:${M.w}px"></div>
<div class="ring" id="s05-f" style="left:${N.x}px;top:${N.y}px;width:${N.w}px"></div>
${art("s05-art", [g("drum", drumPlan(1570, 862, 190, 214)), `<path pathLength="100" class="arw" id="s05-a" d="${arrow}"/>`])}
<div class="lab" id="s05-l1" style="left:1420px;top:582px;width:300px;text-align:center">the database</div>
<div class="lab p" id="s05-l2" style="left:${R.x}px;top:682px;width:${R.w}px;text-align:center">the password</div>
${strip("s05-strip", SX, SY, CW, { state: "plan" })}
<div class="nd" id="s05-nd">needs this first</div>
<div class="hand" id="s05-h">No mention to find? <b>depends_on</b> draws the arrow by hand.</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), w = (x, n) => k.word(seg, x, n);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    tl.fromTo($("#s05-db"), { opacity: 0, scale: 0.94, transformOrigin: "100% 0%" }, { opacity: 1, scale: 1, duration: 0.6, ease: "power3.out" }, S + 0.02);
    tl.fromTo($("#s05-rp"), { opacity: 0, y: 16 }, { opacity: 0.3, y: 0, duration: 0.5, ease: "power3.out" }, S + 0.3);
    k.draw(Array.from(el.querySelectorAll(".K-drum path")), S + 0.4, 0.7, 0.3);
    k.rise($("#s05-l1"), S + 0.55, { y: 10, dur: 0.45 });
    // the password waits where it stands, faint, until its line is read
    for (const x of ["l2", "strip"]) {
      tl.fromTo($("#s05-" + x), { opacity: 0 }, { opacity: 0.28, duration: 0.5, ease: "none" }, S + 0.6);
      tl.fromTo($("#s05-" + x), { opacity: 0.28 }, { opacity: 1, duration: 0.45, ease: "none", immediateRender: false }, w("password") - 0.1);
    }
    tl.fromTo($("#s05-e"), { opacity: 1 }, { opacity: 0.35, duration: 0.4, ease: "none", immediateRender: false }, w("password") - 0.1);
    // the mention, and the block that has that name: the ring is copied across
    const m = $("#s05-m"), f = $("#s05-f"), dx = m.offsetLeft - f.offsetLeft, dy = m.offsetTop - f.offsetTop;
    tl.fromTo(m, { clipPath: "inset(-10% 100% -10% 0)" }, { clipPath: "inset(-10% -2% -10% 0)", duration: 0.45, ease: "power2.inOut" }, w("names") - 0.15);
    const fly = w("another") - 0.1;
    tl.fromTo(f, { opacity: 0 }, { opacity: 1, duration: 0.05, ease: "none" }, fly);
    tl.fromTo(f, { x: dx, y: dy, width: m.offsetWidth }, { x: 0, y: 0, width: f.offsetWidth, duration: 0.65, ease: "power3.inOut" }, fly);
    tl.fromTo($("#s05-rp"), { opacity: 0.3 }, { opacity: 1, duration: 0.35, ease: "none", immediateRender: false }, w("block", 1) - 0.2);
    // one mention, one arrow
    for (const r of [m, f]) tl.fromTo(r, { scale: 1 }, { scale: 1.05, duration: 0.18, ease: "power2.out", immediateRender: false, yoyo: true, repeat: 1 }, w("mention") - 0.05);
    k.draw([$("#s05-a")], w("arrow") - 0.15, 0.8, 0);
    k.rise($("#s05-nd"), w("needs") - 0.3, { y: 12, dur: 0.45 });
    k.rise($("#s05-h"), w("mention") + 0.1, { y: 10, dur: 0.5 });
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("names") - 0.1, vol: 0.15 },
      { name: "page", at: ctx.word("another") - 0.05, vol: 0.18 },
      { name: "pencil", at: ctx.word("arrow") - 0.1, vol: 0.2 },
      { name: "seal", at: ctx.word("needs"), vol: 0.2 },
    ];
  },
};
