// 04 · On the end, with a number. The real bytes of our message (_bytes.mjs) over the desk from
// close by. All 139 arrive, the 78 that Kafka keeps light up and land on the paper, and the stamp
// gives them their number on "zero". The paper has a clean start at the left: the list is empty.

import { NEAR } from "../../assets/plates/src/world.mjs";
import { worldCss, ov, cell, stamp, midOf, on } from "./_world.mjs";
import { HEX, KEPT, TEXT } from "./_bytes.mjs";

const at = midOf(NEAR, 0), PER = 22;
const [ox, oy] = on([NEAR.ox + 2 * (14 + 23), 762]);

export default {
  id: "04",
  css: `${worldCss("#s04")}
#s04 .hex { position: absolute; left: 872px; top: 212px; font: 400 20px/29px "JetBrains Mono", monospace; color: var(--muted); white-space: pre; font-variant-ligatures: none; }
#s04 .hex .r { height: 29px; }
#s04 .hex span { position: relative; display: inline-block; isolation: isolate; }
#s04 .hex .b { color: var(--ink); }
#s04 .hex .t { color: var(--link); font-weight: 700; }
#s04 .hex .b u, #s04 .hex .t u { position: absolute; left: -5px; right: -5px; top: 1px; bottom: 1px; background: color-mix(in oklab, var(--link) 13%, transparent); z-index: -1; }
#s04 .sum { position: absolute; left: 124px; width: 500px; height: 48px; }
#s04 .sum b { position: absolute; left: 0; width: 92px; top: 0; text-align: right; font: var(--display-w) 56px/48px var(--display); color: var(--ink2); }
#s04 .sum span { position: absolute; left: 112px; top: 18px; font: 500 19px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); white-space: nowrap; }
#s04 .s1 { top: 208px; } #s04 .s2 { top: 286px; } #s04 .s3 { top: 364px; }
#s04 .s2 b, #s04 .s2 span { color: var(--ink); }
#s04 .s3 b, #s04 .s3 span { color: var(--link); }
#s04 .off { left: ${ox}px; top: ${oy}px; font-size: 24px; letter-spacing: 4px; }
#s04 .empty { left: 884px; top: 632px; font-size: 44px; }
`,
  html(ctx) {
    const kind = (i) => (i >= TEXT[0] && i < TEXT[1] ? "t" : i >= KEPT[0] && i < KEPT[1] ? "b" : "e");
    const rows = [];
    for (let r = 0; r * PER < HEX.length; r++) {
      let out = "", i = r * PER;
      const end = Math.min(HEX.length, i + PER);
      while (i < end) {
        let j = i;
        while (j < end && kind(j) === kind(i)) j++;
        const c = kind(i);
        out += `<span class="${c}">${c === "e" ? "" : `<u class="${c}u"></u>`}${HEX.slice(i, j).join(" ")}</span>${j < end ? " " : ""}`;
        i = j;
      }
      rows.push(`<div class="r" id="s04-r${r}">${out}</div>`);
    }
    return `${ctx.fig(1, "OUR MESSAGE, AS CAPTURED · CHECKED HERE BYTE BY BYTE")}
<div class="pw" id="s04-pw">${ctx.plate("near")}
${ov(`${cell(NEAR, 0, { id: "s04-c0", me: true, text: "hello-wire" })}${stamp({ id: "s04-st", x: at[0], y: at[1] + 14, s: 2, ns: [0] })}`)}</div>
<div class="hex">${rows.join("")}</div>
<div class="sum s1" id="s04-h1"><b>139</b><span>BYTES ARRIVE</span></div><div class="sum s2" id="s04-h2"><b>78</b><span>GO ON THE LIST</span></div><div class="sum s3" id="s04-h3"><b>10</b><span>ARE YOUR WORDS</span></div>
<div class="it empty" id="s04-e">nothing here yet</div>
<div class="lab k off" id="s04-o">OFFSET 0</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    k.drawPlate($(".plate-svg"), S, T, { mainSpread: 0.05, detSpread: 0.07 });
    tl.fromTo($(".K-light"), { opacity: 0 }, { opacity: 1, duration: 0.8, ease: "none" }, S + 0.5);
    k.counter(S, "COPIES", 0, 0.2);
    // in: the bytes, a row at a time, left to right
    [0, 1, 2, 3, 4, 5, 6].forEach((r) => tl.fromTo($("#s04-r" + r), { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 0.32, ease: "none" }, S + 0.3 + r * 0.26));
    k.rise($("#s04-h1"), w("message") - 0.1, { y: 10, dur: 0.4 });
    // on the end: the part that is kept lights up, then it is a cell of the paper
    tl.fromTo($$(".bu, .tu"), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none" }, w("goes") - 0.1);
    k.rise($("#s04-h2"), w("goes") - 0.05, { y: 10, dur: 0.4 });
    const land = w("end") - 0.1;
    tl.fromTo($("#s04-c0"), { opacity: 0, y: -150 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.in" }, land - 0.45);
    tl.fromTo($("#s04-c0-n"), { opacity: 0 }, { opacity: 0, duration: 0.01 }, S);
    k.counter(land + 0.05, "COPIES", 1, 0.3);
    k.rise($("#s04-h3"), w("list") - 0.1, { y: 10, dur: 0.4 });
    // the stamp comes to it, with the next number on its drum
    tl.fromTo($("#s04-st"), { opacity: 0, x: 60, y: -66 }, { opacity: 1, x: 0, y: -22, duration: 0.55, ease: "power3.out" }, w("gets") - 0.15);
    k.rise($("#s04-e"), w("empty") - 0.15, { y: 12, dur: 0.45 });
    // zero
    const hit = w("zero") - 0.05;
    tl.fromTo($("#s04-st"), { y: -22 }, { y: 0, duration: 0.16, ease: "power3.in", immediateRender: false }, hit - 0.16);
    tl.fromTo($("#s04-c0-n"), { opacity: 0 }, { opacity: 1, duration: 0.06, ease: "none", immediateRender: false }, hit);
    tl.fromTo($("#s04-st"), { x: 0, y: 0 }, { x: 112, y: -22, duration: 0.45, ease: "power2.inOut", immediateRender: false }, hit + 0.1);
    k.rise($("#s04-o"), hit + 0.22, { y: 10, dur: 0.35 });
  },
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.seg.start + 0.5, vol: 0.16 },
      { name: "page", at: ctx.word("end") - 0.1, vol: 0.2 },
      { name: "seal", at: ctx.word("zero"), vol: 0.3 },
    ];
  },
};
