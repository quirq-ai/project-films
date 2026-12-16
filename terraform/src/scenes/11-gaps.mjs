// 11 · The gaps in a plan. The plan as it is printed, with two values left blank. One blank leads
// to the address plate on the planned database, the other to the password: sixteen places with
// nothing in them. Each blank fills with the words Terraform prints instead. On "hides it" the
// sixteen dots arrive, over a password that does not exist yet.

import { box, circ, drumPlan, dash, pth } from "../../assets/plates/src/shapes.mjs";
import { STRIP, art, artCss, bar, cardCss, g, strip, stripCss } from "./_art.mjs";

const CW = 64, SX = 960 - STRIP(CW).w / 2, SY = 764;
const TX = 120, TY = 214, F = 35, C = F * 0.6, LH = 56, PX = 40;
const col = (n) => TX + 2 + PX + C * n, row = (n) => TY + 46 + 16 + LH * n; // where a character stands
const A = [col(19), row(2)], W = [col(19), row(4)], D = [1530, 636, 250, 320];
const plate = [D[0] - 86, 474, 172, 46];

export default {
  id: "11",
  css: `${artCss("#s11")}${stripCss("#s11")}${cardCss("#s11", { font: F, lh: LH, pad: 16, padX: PX })}
#s11 .pl11 { left: ${TX}px; top: ${TY}px; width: 1010px; height: 476px; }
#s11 .gap { position: absolute; height: 46px; border: 2.6px dashed var(--link); border-radius: 8px; }
#s11 .v { color: var(--link); }
#s11 .lab { position: absolute; font: var(--display-w) 50px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s11 .nt { position: absolute; font: italic var(--serif-w) 36px/1 var(--serif); color: var(--ink2); white-space: nowrap; }
`,
  html(ctx) {
    const l = (s, id) => `<div class="ln"${id ? ` id="${id}"` : ""}>${s}</div>`;
    return `${ctx.fig(7, "EXAMPLE, FROM THE SOURCE")}
<div class="term pl11" id="s11-t">${bar("THE PLAN, FOR THE DATABASE")}<div class="body">${[
      l("  # aws_db_instance.shop will be created"),
      l('  + resource "aws_db_instance" "shop" {'),
      l('      + address  = <span class="v" id="s11-va">(known after apply)</span>'),
      l('      + engine   = "mysql"'),
      l('      + password = <span class="v" id="s11-vw">(sensitive value)</span>'),
      l("      ..."),
      l("    }"),
    ].join("")}</div></div>
<div class="gap" id="s11-ga" style="left:${A[0] - 8}px;top:${A[1] + 5}px;width:${C * 19 + 14}px"></div>
<div class="gap" id="s11-gw" style="left:${W[0] - 8}px;top:${W[1] + 5}px;width:${C * 17 + 14}px"></div>
${art("s11-art", [
      g("drum", drumPlan(...D)),
      g("plate", [box(...plate, 5, "m pf", 2.6), circ(plate[0] + 12, plate[1] + 23, 3, "d", 1.4), circ(plate[0] + plate[2] - 12, plate[1] + 23, 3, "d", 1.4), dash([[plate[0] + 28, plate[1] + 32], [plate[0] + plate[2] - 28, plate[1] + 32]], "a", 2.4, 8, 7)]),
      g("la", [pth(`M${A[0] + C * 19 + 14} ${A[1] + 28}C${1150} ${A[1] + 28} ${1260} ${plate[1] + 23} ${plate[0] - 10} ${plate[1] + 23}`, "a", 3), circ(plate[0] - 6, plate[1] + 23, 5, "a lf", 2)]),
      g("lw", [pth(`M${W[0] + C * 17 + 14} ${W[1] + 28}H${1030}Q${1064} ${W[1] + 28} ${1064} ${W[1] + 62}V${SY - 12}`, "a", 3), circ(1064, SY - 8, 5, "a lf", 2)]),
    ])}
<div class="lab" id="s11-ld" style="left:${D[0] - 150}px;top:248px;width:300px;text-align:center">the database</div>
<div class="nt" id="s11-nd" style="left:${D[0] - 200}px;top:660px;width:400px;text-align:center">no address yet</div>
${strip("s11-strip", SX, SY, CW, { state: "plan", dots: true })}
<div class="lab" id="s11-lw" style="left:${SX + 4}px;top:704px;color:var(--link)">the password</div>
<div class="nt" id="s11-nw" style="left:${SX + 258}px;top:714px">not made yet</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), w = (x, n) => k.word(seg, x, n);
    const G = (key, at, dur = 0.7, spread = 0.5) => {
      const g = el.querySelector(".K-" + key);
      k.draw(Array.from(g.querySelectorAll("path,rect,circle,line,ellipse")), at, dur, spread);
      tl.fromTo(g, { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none" }, at);
    };
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    tl.fromTo($("#s11-t"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }, S + 0.02);
    G("drum", S + 0.15, 0.8, 0.3); G("plate", S + 0.5, 0.4, 0.3);
    k.rise($("#s11-ld"), S + 0.35, { y: 10, dur: 0.45 });
    tl.fromTo($("#s11-strip"), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, S + 0.3);
    k.rise($("#s11-lw"), S + 0.45, { y: 10, dur: 0.45 });
    // two gaps
    const gaps = [$("#s11-ga"), $("#s11-gw")];
    tl.fromTo(gaps, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: 0.1 }, S + 0.3);
    tl.fromTo(gaps, { scale: 1 }, { scale: 1.06, duration: 0.2, ease: "power2.out", immediateRender: false, yoyo: true, repeat: 1 }, w("gaps") - 0.05);
    // the address: known after apply
    G("la", w("database") - 0.05, 0.7, 0.9);
    k.rise($("#s11-nd"), w("no") - 0.1, { y: 8, dur: 0.4 });
    const fill = (gap, v, t) => {
      tl.fromTo(gap, { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, t);
      tl.fromTo(v, { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, t + 0.05);
    };
    fill(gaps[0], $("#s11-va"), w("until") - 0.05);
    // the password: not made, and already hidden
    G("lw", w("password") - 0.05, 0.7, 0.9);
    k.rise($("#s11-nw"), w("isn't") - 0.05, { y: 8, dur: 0.4 });
    tl.fromTo(el.querySelectorAll("#s11-strip .dot"), { opacity: 0, scale: 0.2, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.2, ease: "back.out(2)", stagger: 0.045 }, w("hides") - 0.1);
    fill(gaps[1], $("#s11-vw"), w("sensitive") - 0.25);
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("database"), vol: 0.14 },
      { name: "tick", at: ctx.word("until"), vol: 0.18 },
      { name: "pencil", at: ctx.word("password"), vol: 0.14 },
      { name: "keys", at: ctx.word("hides") - 0.1, vol: 0.2 },
      { name: "seal", at: ctx.word("sensitive"), vol: 0.2 },
    ];
  },
};
