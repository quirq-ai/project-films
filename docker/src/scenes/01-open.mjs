// 01 · What is a container, really? A real terminal, and the command typed into it. A moment
// later there is a new prompt, and round it a computer draws itself: all in dashes, because it
// is only what this seems to be. Docker's word for it goes on the other side, and the question.

import { mount, box, keyedCss, tagCss } from "./_mount.mjs";
import { termCss, bar } from "./_term.mjs";
import { SCREEN } from "../../assets/plates/src/computer.mjs";

const PL = mount(0.9, 208, 114); // a little left of the usual place, clear of the badge
const X = PL.x + SCREEN.x * PL.s, Y = PL.y + SCREEN.y * PL.s;

export default {
  id: "01",
  css: `${keyedCss("#s01")}${tagCss("#s01")}${termCss("#s01", { font: 40, lh: 68, pad: 30, padX: 40 })}
#s01 .term { left: ${X}px; top: ${Y}px; width: ${SCREEN.w * PL.s}px; height: ${SCREEN.h * PL.s}px; border-radius: 18px; }
#s01 .card { position: absolute; inset: 0; transform-origin: ${X + (SCREEN.w * PL.s) / 2}px ${Y + (SCREEN.h * PL.s) / 2}px; }
#s01 .pw { position: absolute; ${box(PL)}; }
#s01 .plate-computer .L-main { color: var(--ink); }
#s01 .cur { display: inline-block; width: 22px; height: 44px; margin-left: 4px; background: var(--link); vertical-align: -8px; }
#s01 .sh { color: var(--link); }
#s01 .note { position: absolute; left: ${X + 500}px; top: ${Y + 186}px; width: 380px; font: italic var(--serif-w) 33px/1.2 var(--serif); color: var(--link); }
#s01 .side { position: absolute; top: 396px; width: 290px; }
#s01 .side.l { left: 112px; }
#s01 .side.r { left: 1538px; width: 290px; }
#s01 .side i { display: block; font: italic var(--serif-w) 30px/1.2 var(--serif); color: var(--ink2); white-space: nowrap; }
#s01 .side b { display: block; margin-top: 12px; font: var(--display-w) 62px/1.02 var(--display); color: var(--ink); white-space: nowrap; }
#s01 .q { position: absolute; left: 1600px; top: 556px; font: var(--display-w) 300px/1 var(--display); color: var(--link); }`,
  html(ctx) {
    return `<div class="pw" id="s01-pw">${ctx.plate("computer")}</div>
<div class="card" id="s01-card"><div class="term" id="s01-term">${bar("TERMINAL")}<div class="body">
<div class="ln"><span class="ps">$ </span><span id="s01-c1" data-text="docker run ">docker run </span><span id="s01-c2" data-text="-it alpine ">-it alpine </span><span class="sh" id="s01-c3" data-text="sh">sh</span></div>
<div class="ln" id="s01-p2"><span class="ps">/ # </span><span class="cur" id="s01-cur"></span></div>
</div></div>
<svg class="callouts" viewBox="0 0 1920 1080"><path id="s01-ln" pathLength="100" d="M${X + 42 + 576},${Y + 152}h48M${X + 42 + 600},${Y + 152}v22"/></svg>
<div class="note" id="s01-note">a shell: the program that reads what you type</div></div>
<div class="side l" id="s01-l"><i>it seems to be</i><b>a new<br>computer</b></div>
<div class="side r" id="s01-r"><i>Docker calls it</i><b>a container</b></div>
<div class="q" id="s01-q">?</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    tl.fromTo($("#s01-term"), { opacity: 0, y: 34, scale: 0.975 }, { opacity: 1, y: 0, scale: 1, duration: 0.7, ease: "expo.out" }, S + 0.03);
    // it starts large, in the middle of the sheet, and settles as the computer draws itself round it
    tl.fromTo($("#s01-card"), { x: 32, y: 78, scale: 1.24 }, { x: 0, y: 0, scale: 1, duration: 1.2, ease: "power3.inOut" }, w("seem") - 0.55);
    k.typeOn($("#s01-c1"), w("docker") - 0.2, 0.85);
    k.typeOn($("#s01-c2"), w("run") + 0.35, 0.55);
    k.typeOn($("#s01-c3"), w("shell") - 0.1, 0.2);
    k.draw([$("#s01-ln")], w("shell") + 0.1, 0.5, 0);
    k.rise($("#s01-note"), w("shell") + 0.2, { y: 10, dur: 0.5 });
    // Enter, and 98 ms later a prompt
    k.counter(w("moment") - 0.1, "MS SINCE ENTER", 98, 0.6);
    k.fade($("#s01-p2"), w("later") - 0.02, 0.06);
    for (let i = 0; i < 7; i++) {
      const t = w("later") + 0.5 + i * 1.1;
      if (t + 0.55 < S + T) { tl.fromTo($("#s01-cur"), { opacity: 1 }, { opacity: 0, duration: 0.05, ease: "none", immediateRender: false }, t); tl.fromTo($("#s01-cur"), { opacity: 0 }, { opacity: 1, duration: 0.05, ease: "none", immediateRender: false }, t + 0.45); }
    }
    // what it seems to be
    k.drawPlate($("#s01-pw"), w("seem") + 0.1, 4, { mainSpread: 0.28, detSpread: 0.2 });
    k.rise($("#s01-l"), w("new") - 0.1, { y: 16, dur: 0.6 });
    // what Docker calls it, and the question
    k.rise($("#s01-r"), w("calls") - 0.1, { y: 16, dur: 0.6 });
    k.pop($("#s01-q"), w("really") - 0.08, { from: 0.5, dur: 0.7 });
    tl.fromTo($("#s01-in") ?? el.querySelector(".scene-in"), { scale: 1 }, { scale: 1.018, duration: T, ease: "none", transformOrigin: "50% 46%" }, S);
  },
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.word("docker") - 0.2, vol: 0.3 }, { name: "keys", at: ctx.word("run") + 0.35, vol: 0.26 },
      { name: "tick", at: ctx.word("later") - 0.02, vol: 0.3 }, { name: "pencil", at: ctx.word("seem") - 0.1, vol: 0.2 }, { name: "seal", at: ctx.word("really") - 0.08, vol: 0.26 },
    ];
  },
};
