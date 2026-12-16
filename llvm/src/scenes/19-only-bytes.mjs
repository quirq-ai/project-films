// 19 · Only bytes are left. Dawn, and the question again: the line of code tries the chip's door as
// in frame 01 and is turned away. "It doesn't": the gap between your lines and the chip fills with
// every form the film has shown (chain.mjs, first drawn in frame 02), each with the count the HUD
// gave it. The line they all stand on is the answer. Then only the bytes are left lit.

import { keyedCss } from "./_mount.mjs";
import { closeCss, closeHtml } from "./_close.mjs";
import { BYTES, CODE, FILE, FIRST, LAST, TWELVE, WORDS } from "./_lab.mjs";
import { NODES } from "../../assets/plates/src/tree-geo.mjs";
import { CHAIN, CHIP_AT, left, mid } from "../../assets/plates/src/chain-geo.mjs";

const CY = 111; // the plate's top on screen: the line lies at y 540
const X = (x) => 160 + x;
const FORMS = [
  [FILE.length, "YOUR LINES"], [WORDS.length, "WORDS"], [NODES.length, "TREE PARTS"], [FIRST.steps.length, "STEPS"], [TWELVE.steps.length, "STEPS"],
  [LAST.steps.length, "STEPS"], [CODE.length, "INSTRUCTIONS"], [BYTES.length, "BYTES"],
];
if (FORMS.map((f) => f[0]).join(" ") !== "6 41 29 33 12 46 41 164") throw new Error("19: the counts");
const RY = CY + CHAIN.base - 71; // the chip's middle
const DOOR = X(left(CHIP_AT)); // the chip's legs begin here

export default {
  id: "19",
  css: `${keyedCss("#s19")}
#s19 .ch { position: absolute; left: 160px; top: ${CY}px; width: 1600px; height: 1000px; }
#s19 .plate-chain .K-k0, #s19 .plate-chain .K-k1, #s19 .plate-chain .K-k2, #s19 .plate-chain .K-k3, #s19 .plate-chain .K-k4, #s19 .plate-chain .K-k5, #s19 .plate-chain .K-k6 { color: var(--ink2); }
#s19 .plate-chain .K-s7, #s19 .plate-chain .K-k7, #s19 .plate-chain .K-a7, #s19 .plate-chain .K-base { color: var(--link); }
#s19 .say { position: absolute; left: 120px; top: 134px; font: var(--display-w) 96px/1.06 var(--display); color: var(--ink); white-space: nowrap; }
#s19 .say b { font-weight: var(--display-w); color: var(--link); }
#s19 .say span { display: inline-block; white-space: pre; }
#s19 .go { position: absolute; left: 0; top: ${RY - 30}px; height: 60px; display: flex; align-items: center; font: 500 34px/1 "JetBrains Mono", monospace; color: var(--ink); white-space: pre; }
#s19 .ov { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke: var(--ink2); stroke-width: 1.8; stroke-linecap: round; }
#s19 .ov path { stroke-dasharray: 100 110; }
#s19 .ov .x { stroke: var(--link); stroke-width: 7; }
#s19 .nu { position: absolute; top: 560px; width: 220px; text-align: center; font: var(--display-w) 50px/50px var(--display); color: var(--ink); font-variant-numeric: lining-nums; white-space: nowrap; }
#s19 .un { position: absolute; top: 618px; width: 220px; text-align: center; font: 500 17px/22px "JetBrains Mono", monospace; letter-spacing: 1.6px; color: var(--ink2); white-space: nowrap; }
#s19 .me { color: var(--link); }
${closeCss("#s19")}`,
  html(ctx) {
    const p = `pathLength="100"`, col = (i) => (X(mid(i)) - 110).toFixed(1);
    const cx = DOOR - 34;
    return `<div class="ch" id="s19-ch">${ctx.plate("chain")}</div>
<div class="say" id="s19-no">It doesn't.</div>
<div class="say"><span id="s19-e0">Everything changed </span><span id="s19-e1">but <b>the answer.</b></span></div>
<svg class="ov" viewBox="0 0 1920 1080"><path ${p} id="s19-rail" d="M${X(CHAIN.w) + 14} ${RY + 34}H${DOOR - 8}"/><path ${p} class="x" id="s19-x0" d="M${cx - 22} ${RY - 22}l44 44"/><path ${p} class="x" id="s19-x1" d="M${cx + 22} ${RY - 22}l-44 44"/></svg>
<div class="go" id="s19-go">s += a[i];</div>
${FORMS.map(([n, u], i) => `<div class="nu${i === 7 ? " me" : ""}" id="s19-n${i}" style="left:${col(i)}px">${n}</div><div class="un${i === 7 ? " me" : ""}" id="s19-u${i}" style="left:${col(i)}px">${u}</div>`).join("")}
<div class="un" id="s19-u8" style="left:${col(8)}px">THE CHIP</div>
<div class="nu me" id="s19-n9" style="left:${col(8)}px">500,500</div><div class="un me" id="s19-u9" style="left:${col(8)}px">THE ANSWER</div>
${closeHtml("s19")}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    const chain = $(".plate-chain"), go = $("#s19-go");
    const shapes = (key) => Array.from(chain.querySelectorAll(".K-" + key + " path,.K-" + key + " rect,.K-" + key + " circle,.K-" + key + " line"));
    const sheet = (i, at, d) => {
      k.draw(shapes("s" + i), at, d, 0.15);
      tl.fromTo(chain.querySelector(".K-k" + i), { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none" }, at + 0.08);
      k.draw(shapes("k" + i), at + 0.08, d * 0.8, d);
    };
    // the two ends, and nothing between them
    k.drawPlate(chain, S, 1.6, {});
    sheet(0, S + 0.15, 0.6);
    sheet(8, S + 0.4, 0.7);
    k.fade($("#s19-u0"), S + 0.55, 0.3);
    k.fade($("#s19-u8"), S + 0.8, 0.3);
    // the line of code goes to the chip, and is turned away again
    const a = w("how") - 0.05, hit = w("can't") + 0.12, x0 = 330, x1 = 1362;
    k.draw([$("#s19-rail")], a - 0.1, 0.9, 0);
    tl.fromTo(go, { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, a);
    tl.fromTo(go, { x: x0 }, { x: x1 + 26, duration: hit - a, ease: "power2.in" }, a);
    tl.fromTo(go, { x: x1 + 26 }, { x: x1 - 24, duration: 0.45, ease: "back.out(2.2)", immediateRender: false }, hit);
    k.draw([$("#s19-x0"), $("#s19-x1")], hit + 0.02, 0.26, 0.28, "power3.out");
    // it doesn't
    const n = w("It", 1) - 0.12; // the first "it" is "code it can't read"
    k.rise($("#s19-no"), n, { y: 24, dur: 0.5 });
    tl.fromTo([$("#s19-x0"), $("#s19-x1"), $("#s19-rail")], { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, n + 0.35);
    tl.fromTo(go, { x: x1 - 24 }, { x: x0, duration: 0.75, ease: "power2.inOut", immediateRender: false }, n + 0.45);
    tl.fromTo(go, { opacity: 1 }, { opacity: 0, duration: 0.15, ease: "none", immediateRender: false }, n + 1.08);
    tl.fromTo(shapes("s0"), { strokeWidth: 2.4 }, { strokeWidth: 5, duration: 0.22, ease: "power2.out", yoyo: true, repeat: 1, immediateRender: false }, w("lines") - 0.08);
    k.rise($("#s19-n0"), w("lines") - 0.05, { y: 14, dur: 0.4 });
    // every form the film has shown
    const at = [0, w("rewritten"), w("rewritten") + 0.42, w("again"), w("again") + 0.36, w("again", 1), w("time") - 0.05, w("the") - 0.1];
    for (let i = 1; i <= 7; i++) {
      sheet(i, at[i] - 0.1, 0.42);
      k.draw(shapes("a" + (i - 1)), at[i] - 0.16, 0.22, 0);
      k.rise($("#s19-n" + i), at[i] + 0.05, { y: 14, dur: 0.35 });
      k.fade($("#s19-u" + i), at[i] + 0.12, 0.25);
    }
    k.draw(shapes("a7"), w("chip", 1) + 0.05, 0.25, 0);
    // the line they all stand on
    const c = w("never") - 0.1;
    tl.fromTo($("#s19-no"), { opacity: 1 }, { opacity: 0, duration: 0.22, ease: "none", immediateRender: false }, c - 0.1);
    k.rise($("#s19-e0"), w("changing") - 0.15, { y: 24, dur: 0.5 });
    k.rise($("#s19-e1"), w("answer") - 0.25, { y: 24, dur: 0.5 });
    k.draw(shapes("base"), c, w("answer") + 0.1 - c, 0, "power1.inOut");
    tl.fromTo($("#s19-u8"), { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, w("answer") - 0.2);
    k.rise($("#s19-n9"), w("answer") - 0.02, { y: 14, dur: 0.4 });
    k.fade($("#s19-u9"), w("answer") + 0.05, 0.3);
    k.pulseMeter(c, 1.8);
    // only the bytes
    const d = w("only") - 0.2;
    for (let i = 0; i <= 6; i++) {
      const els = [".K-s" + i, ".K-k" + i, ".K-a" + i].map((s) => chain.querySelector(s));
      const t = d + i * 0.07;
      tl.fromTo(els[0], { opacity: 1 }, { opacity: 0.3, duration: 0.35, ease: "none", immediateRender: false }, t);
      tl.fromTo(els[1], { opacity: 1 }, { opacity: 0.22, duration: 0.35, ease: "none", immediateRender: false }, t);
      tl.fromTo(els[2], { opacity: 1 }, { opacity: 0.22, duration: 0.35, ease: "none", immediateRender: false }, t);
      tl.fromTo([$("#s19-n" + i), $("#s19-u" + i)], { opacity: 1 }, { opacity: 0.42, duration: 0.35, ease: "none", immediateRender: false }, t);
    }
    tl.fromTo(shapes("s7"), { strokeWidth: 2.4 }, { strokeWidth: 6, duration: 0.25, ease: "power2.out", yoyo: true, repeat: 1, immediateRender: false }, w("bytes") - 0.05);
    const end = seg.voStart + seg.vo.duration;
    k.rise($("#s19-more"), end + 0.1, { y: 16, dur: 0.7 });
    k.rise($("#s19-url"), end + 0.35, { y: 16, dur: 0.7 });
    k.rise($("#s19-credit"), end + 0.8, { y: 12, dur: 0.8 });
  },
  sfx(ctx) {
    const w = ctx.word;
    return [
      { name: "pencil", at: ctx.seg.start + 0.15, vol: 0.14 },
      { name: "tick", at: w("can't") + 0.12, vol: 0.26 },
      ...[w("rewritten"), w("rewritten") + 0.42, w("again"), w("again") + 0.36, w("again", 1), w("time"), w("the")].map((at) => ({ name: "page", at: at - 0.05, vol: 0.12 })),
      { name: "seal", at: w("answer"), vol: 0.26 },
      { name: "keys", at: w("bytes"), vol: 0.16 },
    ];
  },
};
