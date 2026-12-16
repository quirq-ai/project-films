// 03 · Seen from outside. The terminal shrinks into its place and the machine draws round it: one
// hall, with everything running there standing on the floor. 233 of them, none named, because
// they are somebody's other work. One is your shell.

import { HALL, box, on, me, hallCss, tagCss } from "./_mount.mjs";
import { termCss, bar } from "./_term.mjs";

const M = me(), AT = on(HALL, [M.x, M.y - M.h / 2]);

export default {
  id: "03",
  css: `${hallCss("#s03")}${tagCss("#s03")}${termCss("#s03", { font: 30, lh: 46, pad: 18, padX: 26 })}
#s03 .pw { position: absolute; ${box(HALL)}; }
#s03 .term { left: 660px; top: 380px; width: 600px; height: 300px; transform-origin: 50% 50%; }
#s03 .num { position: absolute; left: 116px; top: 196px; font: var(--display-w) 168px/1 var(--display); color: var(--ink); font-variant-numeric: tabular-nums; }
#s03 .unit { position: absolute; left: 330px; top: 226px; font: 400 20px/1.5 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--ink2); white-space: nowrap; }
#s03 .thr { position: absolute; left: 122px; top: 366px; font: italic var(--serif-w) 24px/1.26 var(--serif); color: var(--ink2); white-space: nowrap; }
#s03 .where { position: absolute; right: 108px; top: 212px; font: italic var(--serif-w) 25px/1.26 var(--serif); color: var(--ink2); text-align: right; white-space: nowrap; }
#s03 .where b { display: block; font: var(--display-w) 46px/1 var(--display); color: var(--ink); margin-bottom: 10px; }
#s03 .mine { position: absolute; left: ${AT[0] + 96}px; top: ${AT[1] - 152}px; padding: 8px 20px 10px; border-radius: 12px; background: var(--bg); border: 2px solid var(--link); font: var(--display-w) 46px/1 var(--display); color: var(--link); white-space: nowrap; }`,
  html(ctx) {
    return `<div class="pw" id="s03-pw">${ctx.plate("hall")}</div>
${ctx.fig(1, "THE MACHINE, AND EVERYTHING RUNNING ON IT")}
<div class="term" id="s03-term" data-x="${AT[0] - 960}" data-y="${AT[1] - 530}" data-layout-allow-overlap>${bar("YOUR SHELL")}<div class="body"><div class="ln"><span class="ps">/ # </span></div></div></div>
<div class="num" id="s03-num" data-layout-allow-overlap>233</div>
<div class="unit" id="s03-unit">PROCESSES<br>RUNNING</div>
<div class="thr" id="s03-thr">184 are Linux's<br>own threads,<br>drawn plain</div>
<div class="where" id="s03-where"><b>The machine</b>On Linux, your own computer.<br>On a Mac, as here, one<br>small virtual Linux.</div>
<svg class="callouts" viewBox="0 0 1920 1080"><path id="s03-ln" pathLength="100" d="M${AT[0] + 16},${AT[1] - 30}L${AT[0] + 66},${AT[1] - 120}H${AT[0] + 94}"/></svg>
<div class="mine" id="s03-mine" data-layout-allow-overlap>your shell</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const pw = $("#s03-pw"), svg = $(".plate-svg");
    // the terminal goes into its place on the floor
    const t = $("#s03-term"), A = { x: Number(t.dataset.x), y: Number(t.dataset.y) };
    tl.fromTo(t, { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 0.35, ease: "power2.out" }, S);
    tl.fromTo(t, { x: 0, y: 0, scale: 1 }, { x: A.x, y: A.y, scale: 0.06, duration: 1.25, ease: "power3.inOut", immediateRender: false }, w("look") - 0.05);
    tl.fromTo(t, { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, w("look") + 1.1);
    k.drawPlate(svg, w("look") - 0.1, 6.5, { mainSpread: 0.26, detSpread: 0.3, lbl: 3.0 });
    k.camera(pw, S, T, { from: { scale: 1.22, x: 0, y: -30 }, mid: { scale: 1, x: 0, y: 0 }, to: { scale: 1.012, x: 0, y: -3 }, settle: 3.6, ease: "power2.out" });
    k.fade($$(".K-cab-a, .K-cab-b, .K-cab-c"), S, 0.01, 0, 0);
    k.fade($$(".K-tile, .K-me"), w("look") + 1.0, 0.25);
    k.rise($("#s03-where"), w("machine") - 0.1, { y: 14, dur: 0.6 });
    // Linux's list: the rows fill from the far end
    for (let r = 0; r < 9; r++) {
      const at = w("lists") + r * 0.24;
      k.fade($(".K-row" + r), at, 0.4);
    }
    k.countUp($("#s03-num"), w("lists"), w("hundred") - w("lists") + 0.1, 1, 233);
    k.fade($("#s03-num"), w("lists") - 0.1, 0.3);
    k.rise($("#s03-unit"), w("running") - 0.1, { y: 10, dur: 0.5 });
    k.rise($("#s03-thr"), w("processes") + 0.1, { y: 10, dur: 0.5 });
    // and one of them is yours
    tl.fromTo($$(".plate-svg [class*='K-row']"), { opacity: 1 }, { opacity: 0.55, duration: 0.6, ease: "none", immediateRender: false }, w("one") - 0.1);
    k.draw([$("#s03-ln")], w("one") + 0.1, 0.5, 0);
    k.pop($("#s03-mine"), w("your") - 0.1, { from: 0.7, dur: 0.5 });
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("lists"), vol: 0.22 }, { name: "tick", at: ctx.word("everything"), vol: 0.22 }, { name: "tick", at: ctx.word("running"), vol: 0.22 }, { name: "tick", at: ctx.word("over"), vol: 0.22 }, { name: "seal", at: ctx.word("your") - 0.05, vol: 0.28 }];
  },
};
