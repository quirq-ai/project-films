// 04 · One process, two numbers. One figure on a plinth with two faces: inside it is number 1,
// outside 92942. On the number, the register comes up beside the clock: from here to the end of
// the film that is where this process's number and its program are kept.

import { PL, box, keyedCss, tagCss } from "./_mount.mjs";
import { termCss } from "./_term.mjs";

// the two faces of the plinth, as skewed boxes on the plate
const face = (id, side, txt) => `<div class="face ${side}" id="${id}"><span>${txt}</span></div>`;

export default {
  id: "04",
  css: `${keyedCss("#s04")}${tagCss("#s04")}${termCss("#s04", { font: 20, lh: 31, pad: 16, padX: 20 })}
#s04 .pw { position: absolute; ${box(PL)}; }
#s04 .plate-plinth [class*="K-row"] { color: var(--ink2); }
#s04 .plate-plinth .K-fig .solid { fill: color-mix(in oklab, var(--link) 9%, var(--bg)); }
#s04 .plate-plinth .K-fig { color: var(--link); }
#s04 .face { position: absolute; width: 250px; height: 134px; display: grid; place-items: center; font: var(--display-w) 84px/1 var(--display); color: var(--ink); transform-origin: 0 0; }
#s04 .face.l { left: 550px; top: 626px; transform: skewY(11.31deg); }
#s04 .face.r { left: 800px; top: 676px; transform: skewY(-11.31deg); color: var(--link); }
#s04 .faces { position: absolute; left: 0; top: 0; width: 1600px; height: 1000px; transform: scale(0.9); transform-origin: 0 0; }
#s04 .col { position: absolute; top: 236px; width: 372px; }
#s04 .col.l { left: 120px; }
#s04 .col.r { left: 1440px; }
#s04 .col b { display: block; font: var(--display-w) 64px/1 var(--display); color: var(--ink); }
#s04 .col i { display: block; margin-top: 12px; font: italic var(--serif-w) 28px/1.24 var(--serif); color: var(--ink2); }
#s04 .term { position: relative; margin-top: 30px; width: 100%; box-shadow: none; border-width: 1.6px; }
#s04 .hl2 { color: var(--link); }
#s04 .same { position: absolute; left: 1440px; top: 694px; font: italic var(--serif-w) 34px/1.2 var(--serif); color: var(--link); white-space: nowrap; }
#reg { position: absolute; inset: 0; }
#reg .reg-in { position: absolute; right: 432px; top: 66px; text-align: right; }
#reg .reg-lab { font: 400 16px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); margin-right: -4px; }
#reg .reg-val { position: relative; margin-top: 12px; height: 52px; width: 190px; margin-left: auto; font: var(--display-w) 52px/1 var(--display); color: var(--ink); font-variant-numeric: tabular-nums; }
#reg .reg-val span { position: absolute; right: 0; top: 0; white-space: nowrap; }
#reg .reg-val .none { font: italic var(--serif-w) 30px/52px var(--serif); color: var(--muted); }
#reg .pills { position: relative; margin-top: 10px; height: 31px; }
#reg .pill { position: absolute; right: 0; top: 0; height: 31px; box-sizing: border-box; padding: 7px 12px; border: 1.5px solid var(--line); border-radius: 999px; font: 600 14px/14px "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--ink); white-space: nowrap; }
#reg .pill.hot { border-color: var(--link); color: var(--link); }`,
  html(ctx) {
    return `<div class="pw" id="s04-pw">${ctx.plate("plinth")}<div class="faces" data-layout-allow-overlap>${face("s04-f1", "l", "1")}${face("s04-f2", "r", "92942")}</div></div>
${ctx.fig(2, "ONE PROCESS, TWO NUMBERS")}
<div class="col l" id="s04-in"><b>Inside</b><i>the shell asks for a list<br>of everything running</i><div class="term" id="s04-t1"><div class="body"><div class="ln"><span class="ps">/ # </span>ps</div><div class="ln" id="s04-h">PID   USER     TIME  COMMAND</div><div class="ln hl2" id="s04-1">    1 root      0:00 sh</div><div class="ln" id="s04-2">    8 root      0:00 ps</div></div></div></div>
<div class="col r" id="s04-out"><b>Outside</b><i>the machine is asked<br>for the same shell</i><div class="term" id="s04-t2"><div class="body"><div class="ln"><span class="ps">$ </span>docker inspect ...</div><div class="ln" id="s04-o">status running, <span class="hl2">pid 92942</span></div></div></div></div>
<div class="same" id="s04-same">the same process</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    k.drawPlate($(".plate-svg"), S, 4, { mainSpread: 0.2, detSpread: 0.35 });
    const ink = (key, at, d = 0.7, sp = 0.4) => { k.fade($(".K-" + key), at, 0.35); k.draw($$(".K-" + key + " path, .K-" + key + " line").filter((e) => !e.classList.contains("solid")), at, d, sp); };
    ink("plinth", S + 0.05, 0.6, 0.35);
    ink("fig", S + 0.15, 0.8, 0.5);
    k.rise($("#s04-in"), S + 0.2, { y: 18, dur: 0.6 });
    k.fade([$("#s04-h"), $("#s04-1"), $("#s04-2")], w("process"), 0.15);
    k.pop($("#s04-f1 span"), w("one") - 0.1, { from: 0.6, dur: 0.5 });
    for (let i = 0; i < 5; i++) ink("row" + i, w("outside") - 0.1 + i * 0.12, 0.5, 0.2);
    k.rise($("#s04-t2"), S + 0.35, { y: 18, dur: 0.6 }); // the outside waits as an empty card
    k.rise([$("#s04-out b"), $("#s04-out i")], w("outside") - 0.05, { y: 18, dur: 0.6 });
    k.fade($("#s04-t2 .ln"), w("outside") + 0.05, 0.25);
    k.rise($("#s04-same"), w("same") - 0.1, { y: 10, dur: 0.5 });
    const n = w("ninety-two");
    k.pop($("#s04-f2 span"), n - 0.05, { from: 0.6, dur: 0.5 });
    k.fade($("#s04-o"), n - 0.1, 0.15);
    // the register comes up, for the rest of the film
    const g = (id) => document.getElementById(id);
    if (g("reg-in")) {
      tl.fromTo(g("reg-in"), { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, n + 0.15);
      tl.fromTo(g("reg-none"), { opacity: 0 }, { opacity: 0, duration: 0.01 }, S);
      tl.fromTo(g("reg-num"), { opacity: 1 }, { opacity: 1, duration: 0.01 }, S);
      tl.fromTo(g("reg-sh"), { opacity: 1 }, { opacity: 1, duration: 0.01 }, S);
      tl.fromTo(g("reg-runc"), { opacity: 0 }, { opacity: 0, duration: 0.01 }, S);
      tl.fromTo(g("reg-end"), { opacity: 0 }, { opacity: 0, duration: 0.01 }, S);
    }
  },
  extra(ctx) {
    const { start, dur } = ctx.seg, end = ctx.total;
    return `<div id="reg" class="clip" data-start="${start}" data-duration="${+(end - start).toFixed(3)}" data-track-index="2"><div class="reg-in" id="reg-in"><div class="reg-lab">PROCESS</div><div class="reg-val"><span class="none" id="reg-none" data-layout-allow-overlap>none yet</span><span id="reg-num" data-layout-allow-overlap>92942</span></div><div class="pills"><span class="pill" id="reg-runc" data-layout-allow-overlap>runc:[2:INIT]</span><span class="pill" id="reg-sh" data-layout-allow-overlap>sh</span><span class="pill hot" id="reg-end" data-layout-allow-overlap>ended, exit 7</span></div></div></div>`;
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("one") - 0.05, vol: 0.3 }, { name: "tick", at: ctx.word("ninety-two") - 0.05, vol: 0.3 }, { name: "lock", at: ctx.word("ninety-two") + 0.35, vol: 0.2 }];
  },
};
