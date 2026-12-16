// 13 · Nobody home. The next receipt runs into an empty place and comes back. What answers is the row: the words in
// the middle are SPACE's own (docs/first-sandbox.md at 3a05903a), in the place where the computer was.

import { WIDE, B, without } from "./_mount.mjs";
import { S, storeCss, row, filesText, cell, TO_FILE } from "./_store.mjs";
import { board, slip, arrow } from "./_parts.mjs";

const b = S.box, y = S.line;

export default {
  id: "13",
  css: `${storeCss("#s13")}
#s13 .no { stroke-width: 4; }
#s13 .ans { position: absolute; left: 596px; top: 352px; width: 500px; }
#s13 .ans .c { font: var(--display-w) 110px/0.9 var(--display); color: var(--ink); display: flex; align-items: baseline; gap: 24px; white-space: nowrap; }
#s13 .ans .c i { font: 500 25px/1 "JetBrains Mono", monospace; color: var(--ink2); }
#s13 .ans .m { margin-top: 30px; font: 500 24px/1 "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; }
#s13 .ans .m b { color: var(--link); font-weight: 600; }
#s13 .ans .k { margin-top: 44px; font: italic var(--serif-w) 32px/1 var(--serif); color: var(--ink2); }
#s13 .ans .p { margin-top: 16px; display: inline-block; padding: 14px 18px; border: 2.5px solid var(--link); border-radius: 8px; font: 600 22px/1 "JetBrains Mono", monospace; color: var(--link); white-space: nowrap; }
#s13 .day { position: absolute; left: 118px; top: 806px; width: 312px; text-align: center; font: italic var(--serif-w) 32px/1.2 var(--serif); color: var(--ink2); }
`,
  html(ctx) {
    return `${ctx.fig(11, "FROM THE SOURCE · WHAT SPACE ANSWERS")}
<div class="head" id="s13-h">Nobody home</div>
<div class="pw" id="s13-pw">${without(ctx.plate("store"), ["box", "hole1", "hole2"])}</div>
${board("s13", [["r1", "send 12", "total 12"], ["r2", "send 20", "total 32"], ["r3", "send  8", "total 40"]])}
${row("s13", [["sus", "suspended", 1]], ["ring"])}
<div class="pw"><svg class="ov" viewBox="0 0 1600 1000">
  <g id="s13-ar">${arrow("s13-arp", 312, b.x - 8, y)}</g>
  ${slip("s13-s", 2, 130, y)}
  <path class="dr" pathLength="100" id="s13-pl" d="M${b.x} ${b.y}h${B.W * b.s}v${B.H * b.s}h${-B.W * b.s}Z"/>
  ${filesText("s13")}
  <g transform="translate(${TO_FILE.join(" ")})">${cell("s13")}</g>
  <path class="dr" pathLength="100" id="s13-back" d="M1048 176H380Q356 176 356 200V228Q356 250 334 250H313M325 242.6L313 250L325 257.4"/>
</svg></div>
<div class="ans"><div class="c" id="s13-409">409<i>conflict</i></div>
<div class="m" id="s13-m">sandbox is <b>suspended</b>,<br/><span style="display:inline-block;margin-top:12px">not running</span></div>
<div class="k" id="s13-k">wake it first:</div><div class="p" id="s13-p">POST /v1/sandboxes/{id}:wake</div></div>
<div class="day" id="s13-day">the next day</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    const svg = $(".plate-svg"), G = (key) => svg.querySelector(".K-" + key);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.05);
    k.rise($("#s13-h"), S + 0.05, { y: 14, dur: 0.5 });
    // one more receipt
    k.rise($("#s13-day"), w("next") - 0.1, { y: 12, dur: 0.5 });
    k.pop($("#s13-s"), w("one") - 0.1, { from: 0.5 });
    k.draw([$("#s13-arp")], w("two") - 0.2, 0.5, 0);
    const r = w("refused") - 0.05;
    tl.fromTo($("#s13-s"), { x: 0 }, { x: 232, duration: 0.5, ease: "power2.in", immediateRender: false }, r - 0.5);
    tl.fromTo($("#s13-s"), { x: 232 }, { x: 0, duration: 0.8, ease: "power3.out", immediateRender: false }, r);
    tl.fromTo($("#s13-ar"), { opacity: 1 }, { opacity: 0, duration: 0.4, ease: "none", immediateRender: false }, r + 0.3);
    k.pop($("#s13-409"), r, { from: 0.8, dur: 0.45 });
    // the place is empty
    k.draw([$("#s13-pl")], w("no") - 0.15, 1.0, 0, "power1.inOut");
    tl.fromTo($("#s13-pl"), { opacity: 1 }, { opacity: 0, duration: 0.5, ease: "none", immediateRender: false }, w("row") - 0.1);
    // the row answers
    tl.fromTo($("#s13-ring"), { opacity: 0, scale: 1.05 }, { opacity: 1, scale: 1, duration: 0.4, ease: "power3.out" }, w("row") - 0.1);
    k.draw([$("#s13-back")], w("database") + 0.1, 0.9, 0, "power1.inOut");
    k.rise($("#s13-m"), w("answers") + 0.05, { y: 12, dur: 0.5 });
    k.rise($("#s13-k"), w("asleep") + 0.1, { y: 10, dur: 0.45 });
    k.rise($("#s13-p"), w("wake") - 0.35, { y: 10, dur: 0.45 });
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("refused") - 0.05, vol: 0.26 },
      { name: "page", at: ctx.word("row"), vol: 0.18 },
      { name: "seal", at: ctx.word("asleep"), vol: 0.2 },
    ];
  },
};
