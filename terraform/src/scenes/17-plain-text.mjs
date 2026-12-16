// 17 · The password is in the file. The state, read closely, under its light: the entry for the
// database and the entry for the password. Every value is underlined, and the password is a value.
// Its sixteen dots turn over, place by place, into sixteen letters: here and nowhere else in the
// film. Then the second entry does it too.

import { CW, ENTRY, PAGE, SX, stripY } from "../../assets/plates/src/ledger-geo.mjs";
import { STRIP } from "../../assets/plates/src/shapes.mjs";
import { artCss, strip, stripCss } from "./_art.mjs";

const NX = SX + STRIP(CW).w + 36; // the notes beside the strips
export default {
  id: "17",
  css: `${artCss("#s17")}${stripCss("#s17")}
#s17 .glow { position: absolute; left: ${PAGE[0] + 4}px; top: 246px; width: ${PAGE[2] - 8}px; height: ${PAGE[3] + 10}px; background: radial-gradient(62% 92% at 51% 0%, color-mix(in oklab, var(--ink) 17%, transparent), transparent 100%); clip-path: polygon(38% 0, 64% 0, 100% 100%, 2% 100%); }
#s17 .fl { position: absolute; left: 232px; top: ${PAGE[1] + 20}px; font: 500 28px/1 "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; }
#s17 .ts { position: absolute; left: 1360px; top: ${PAGE[1] + 6}px; width: 350px; text-align: right; font: var(--display-w) 54px/1 var(--display); color: var(--link); white-space: nowrap; }
#s17 .j { position: absolute; left: 232px; font: 400 29px/44px "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink2); white-space: pre; }
#s17 .j b { position: relative; display: inline-block; font-weight: 500; color: var(--ink); }
#s17 .j u { position: absolute; left: 0; right: 0; bottom: 2px; height: 3px; background: var(--link); transform-origin: 0 50%; }
#s17 .wh { position: absolute; left: ${NX}px; font: italic var(--serif-w) 36px/1 var(--serif); color: var(--ink); white-space: nowrap; }
#s17 .tg { position: absolute; left: ${NX}px; font: 500 16px/25px "JetBrains Mono", monospace; letter-spacing: 2.2px; color: var(--muted); white-space: nowrap; }
#s17 .tg b { font-weight: 600; color: var(--link); }
#s17 .ct { position: absolute; left: ${SX + STRIP(CW).cap}px; width: ${CW * 16}px; text-align: center; font: italic var(--serif-w) 34px/1 var(--serif); color: var(--link); white-space: nowrap; }
#s17 .tw { position: absolute; left: 1608px; top: ${(stripY(0) + stripY(1)) / 2 + 3}px; font: var(--display-w) 58px/1 var(--display); color: var(--link); white-space: nowrap; }
`,
  html(ctx) {
    let n = 0;
    const v = (s) => `<b>${s}<u id="s17-u${n++}"></u></b>`;
    const line = (i, k, s, id) => `<div class="j" id="s17-${id}" style="top:${ENTRY[i] + [4, 50, 118][k]}px">${s}</div>`;
    return `<div class="pw" id="s17-pw">${ctx.plate("ledger")}</div>
<div class="glow" id="s17-glow"></div>
${ctx.fig(12, "SHAPE FROM THE SOURCE · THE VALUE IS FROM THE ARTICLE'S LAB, OCT 2026")}
<div class="fl" id="s17-fl">terraform.tfstate</div>
<div class="ts" id="s17-ts">the state file</div>
${line(0, 0, `"type": ${v('"aws_db_instance"')}, "name": ${v('"shop"')},`, "j00")}
${line(0, 1, `"engine": ${v('"mysql"')},`, "j01")}
${line(0, 2, `"password":`, "j02")}
${line(1, 0, `"type": ${v('"random_password"')}, "name": ${v('"db"')},`, "j10")}
${line(1, 1, `"length": ${v("16")},`, "j11")}
${line(1, 2, `"result":`, "j12")}
${[0, 1].map((i) => strip(`s17-s${i}`, SX, stripY(i), CW, { state: "made", dots: true, letters: true })).join("\n")}
<div class="wh" id="s17-w0" style="top:${stripY(0) + 2}px">where it is used</div>
<div class="tg" id="s17-t0" style="top:${stripY(0) + 46}px"><b>LAB VALUE</b></div>
<div class="wh" id="s17-w1" style="top:${stripY(1) + 2}px">where it is made</div>
<div class="tg" id="s17-t1" style="top:${stripY(1) + 46}px">FROM THE PROVIDERS'<br>DOCUMENTATION</div>
<div class="ct" id="s17-c0" style="top:${stripY(0) + STRIP(CW).ch + 40}px">sixteen characters</div>
<div class="tw" id="s17-c1">twice</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), w = (x, n) => k.word(seg, x, n);
    const K = (key) => el.querySelector(".K-" + key);
    const G = (key, at, dur = 0.7, spread = 0.5) => {
      const g = K(key);
      k.draw(Array.from(g.querySelectorAll("path,rect,circle,line,ellipse")), at, dur, spread);
      tl.fromTo(g, { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none" }, at);
      const pf = g.querySelectorAll(".pf");
      if (pf.length) tl.fromTo(pf, { fillOpacity: 0 }, { fillOpacity: 1, duration: dur * 0.6, ease: "none" }, at + dur * 0.5);
    };
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    G("page", S + 0.02, 0.7, 0.4); G("lamp", S + 0.1, 0.5, 0.4);
    k.fade(K("bulb"), S + 0.55, 0.15); k.fade($("#s17-glow"), S + 0.55, 0.5);
    k.fade($("#s17-fl"), S + 0.3, 0.35); k.rise($("#s17-ts"), S + 0.35, { y: 10, dur: 0.45 });
    ["j00", "j01", "j02", "j10", "j11", "j12"].forEach((i, n) => k.fade($("#s17-" + i), S + 0.35 + n * 0.07, 0.35));
    const dots = [0, 1].map((i) => Array.from($("#s17-s" + i).querySelectorAll(".dot"))), lets = [0, 1].map((i) => Array.from($("#s17-s" + i).querySelectorAll(".let")));
    [0, 1].forEach((i) => tl.fromTo($("#s17-s" + i), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }, S + 0.5 + i * 0.12));
    // it has to remember every value, and the password is one of them
    [0, 1, 2, 3, 4, 5].forEach((i) => k.strike($("#s17-u" + i), w("every") - 0.1 + i * 0.09, 0.4, 0));
    [0, 1].forEach((i) => tl.fromTo($("#s17-s" + i), { scale: 1, transformOrigin: "50% 50%" }, { scale: 1.035, duration: 0.25, ease: "power2.out", immediateRender: false, yoyo: true, repeat: 1 }, w("password") - 0.05));
    k.rise($("#s17-w0"), w("value", 1) - 0.1, { y: 8, dur: 0.4 }); k.rise($("#s17-w1"), w("value", 1) + 0.1, { y: 8, dur: 0.4 });
    // so there it is: dot by dot, letter by letter
    const turn = (i, at, step) => {
      tl.fromTo(dots[i], { opacity: 1 }, { opacity: 0, duration: 0.1, ease: "none", stagger: step, immediateRender: false }, at);
      tl.fromTo(lets[i], { opacity: 0, y: 9 }, { opacity: 1, y: 0, duration: 0.2, ease: "power3.out", stagger: step }, at + 0.05);
    };
    const a = w("there") - 0.05;
    turn(0, a, (w("text") - a) / 15.5);
    k.fade($("#s17-t0"), a, 0.3);
    G("r0", w("Sixteen") - 0.15, 0.6, 0.6);
    k.rise($("#s17-c0"), w("Sixteen") + 0.05, { y: 8, dur: 0.4 });
    const b = w("Twice") - 0.1;
    turn(1, b, 0.018);
    G("two", b + 0.02, 0.35, 0);
    k.pop($("#s17-c1"), b + 0.12, { from: 0.7, dur: 0.4 });
    k.fade($("#s17-t1"), b, 0.25);
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("every"), vol: 0.18 },
      { name: "keys", at: ctx.word("there"), vol: 0.22 },
      { name: "keys", at: ctx.word("file"), vol: 0.2 },
      { name: "tick", at: ctx.word("Sixteen"), vol: 0.2 },
      { name: "seal", at: ctx.word("Twice"), vol: 0.32 },
    ];
  },
};
