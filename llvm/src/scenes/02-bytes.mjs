// 02 · Four bytes it can read. The same chip: the line of code leaves the rail, the four bytes of
// `add w8, w10, w8` (lab/out.txt, step 9, offset 0x90) take its place, and the window does what
// they say. Then the camera draws back to the whole film in one drawing: the chain of forms from
// the six lines to the bytes (chain.mjs). The close comes back to it.

import { PL, box, keyedCss, run } from "./_mount.mjs";
import { CHAIN, mid } from "../../assets/plates/src/chain-geo.mjs";

const TILES = ["48", "01", "08", "0b"];
const CY0 = 252; // the chain plate's top on screen: its line lies at y 681
const tx = (i) => 621 - 8 - (4 - i) * 118 + 8; // in the plate's frame: the last tile touches the mouth

export default {
  id: "02",
  css: `${keyedCss("#s02")}
#s02 .pw { position: absolute; ${box(PL)}; transform-origin: 1026px 414px; }
#s02 .plate-chip .K-feed { color: var(--link); }
#s02 .plate-chip .K-sum { color: var(--link); }
#s02 .plate-chip .K-sum text { fill: var(--link); }
#s02 .bt { position: absolute; top: ${414 - 42}px; width: 110px; height: 84px; border: 2.5px solid var(--link); border-radius: 8px; background: var(--surface); display: grid; place-items: center; font: 600 44px/1 "JetBrains Mono", monospace; color: var(--link); }
#s02 .go { position: absolute; left: 212px; top: ${414 - 30}px; height: 60px; display: flex; align-items: center; font: 500 38px/1 "JetBrains Mono", monospace; color: var(--ink); white-space: pre; }
#s02 .nm { position: absolute; left: 149px; top: 498px; font: 500 30px/1 "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; }
#s02 .nm i { display: block; margin-top: 14px; font: italic var(--serif-w) 29px/1 var(--serif); color: var(--ink2); }
#s02 .only { position: absolute; left: 120px; top: 262px; font: var(--display-w) 88px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s02 .ch { position: absolute; left: 160px; top: ${CY0}px; width: 1600px; height: 1000px; }
#s02 .plate-chain .K { color: var(--ink); }
#s02 .plate-chain .K-k0, #s02 .plate-chain .K-k1, #s02 .plate-chain .K-k2, #s02 .plate-chain .K-k3, #s02 .plate-chain .K-k4, #s02 .plate-chain .K-k5, #s02 .plate-chain .K-k6 { color: var(--ink2); }
#s02 .plate-chain .K-s7, #s02 .plate-chain .K-k7 { color: var(--link); }
#s02 .plate-chain .K-base { display: none; }
#s02 .comp { position: absolute; left: 120px; top: 226px; font: var(--display-w) 92px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s02 .cmd { position: absolute; left: 124px; top: 336px; font: 500 30px/1 "JetBrains Mono", monospace; color: var(--ink); white-space: pre; }
#s02 .cmd b { font-weight: 500; color: var(--link); }
#s02 .lb { position: absolute; top: ${CY0 + CHAIN.base + 34}px; width: 220px; text-align: center; font: 500 20px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--ink); white-space: nowrap; }
`,
  html(ctx) {
    const lb = (i, s, id) => `<div class="lb" id="s02-${id}" style="left:${(160 + mid(i) - 110).toFixed(1)}px">${s}</div>`;
    return `${ctx.fig(1, run("-O2"))}
<div class="pw" id="s02-pw">${ctx.plate("chip")}
  <div class="go" id="s02-go">s += a[i];</div>
  ${TILES.map((t, i) => `<div class="bt" id="s02-b${i}" style="left:${tx(i)}px">${t}</div>`).join("")}
  <div class="nm" id="s02-nm">add w8, w10, w8<i>add two numbers</i></div></div>
<div class="only" id="s02-only">only bytes</div>
<div class="ch" id="s02-ch">${ctx.plate("chain")}</div>
<div class="comp" id="s02-comp">a compiler</div>
<div class="cmd" id="s02-cmd"><b>$</b> <span id="s02-ct" data-text="clang -O2 -c sum.c">clang -O2 -c sum.c</span></div>
${lb(0, "YOUR LINES", "l0")}${lb(7, "BYTES", "l7")}${lb(8, "THE CHIP", "l8")}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    const chip = $(".plate-chip"), chain = $(".plate-chain"), pw = $("#s02-pw");
    const shapes = (svg, key) => Array.from(svg.querySelectorAll(".K-" + key + " path,.K-" + key + " rect,.K-" + key + " circle,.K-" + key + " line"));
    const texts = (svg, key) => Array.from(svg.querySelectorAll(".K-" + key + " text"));
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    // the chip is where frame 01 left it, and comes closer
    tl.set(Array.from(chip.querySelectorAll(".L-con *,.L-main *,.L-det *")), { strokeDashoffset: 0 }, S);
    tl.fromTo(pw, { scale: 0.8222, x: 252.6, y: -27.6 }, { scale: 1, x: 0, y: 0, duration: 1.3, ease: "power3.inOut" }, S);
    tl.fromTo($("#s02-go"), { y: 0, opacity: 1 }, { y: -70, opacity: 0, duration: 0.5, ease: "power2.in" }, w("only") - 0.45);
    k.rise($("#s02-only"), w("only") - 0.1, { y: 20, dur: 0.55 });
    // the four bytes, and what they mean
    [0, 1, 2, 3].forEach((i) => tl.fromTo($("#s02-b" + i), { opacity: 0, y: -46 }, { opacity: 1, y: 0, duration: 0.4, ease: "back.out(1.6)" }, w("These") - 0.05 + i * 0.12));
    k.draw(shapes(chip, "feed"), w("mean") - 0.05, 0.45, 0);
    k.draw(shapes(chip, "plus"), w("add") + 0.1, 0.4, 0.2);
    k.draw(shapes(chip, "two"), w("add") - 0.1, 0.4, 0.15);
    tl.fromTo(texts(chip, "two"), { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none", stagger: 0.12 }, w("two") - 0.1);
    k.draw(shapes(chip, "sum"), w("numbers") - 0.15, 0.35, 0);
    tl.fromTo(texts(chip, "sum"), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, w("numbers") + 0.05);
    k.rise($("#s02-nm"), w("mean") - 0.1, { y: 12, dur: 0.45 });
    // the camera draws back: the chip is the end of a chain
    const c = w("So") + 0.15;
    tl.fromTo([$("#s02-only"), $("#s02-nm")], { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, c);
    tl.fromTo(pw, { scale: 1, x: 0, y: 0 }, { scale: 0.2, x: 423, y: 63, duration: 1.15, ease: "power3.inOut", immediateRender: false }, c);
    tl.fromTo(pw, { opacity: 1 }, { opacity: 0, duration: 0.35, ease: "none", immediateRender: false }, c + 0.85);
    k.drawPlate(chain, c + 0.2, 1.6, {});
    const sheet = (i, at, d = 0.4) => {
      k.draw(shapes(chain, "s" + i), at, d, 0.15);
      const g = chain.querySelector(".K-k" + i);
      tl.fromTo(g, { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none" }, at + 0.08);
      k.draw(shapes(chain, "k" + i), at + 0.08, d * 0.8, d);
    };
    sheet(8, c + 0.75);
    k.rise($("#s02-comp"), w("called") - 0.1, { y: 18, dur: 0.55 });
    tl.fromTo($("#s02-cmd"), { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none" }, w("compiler") - 0.05);
    k.typeOn($("#s02-ct"), w("compiler"), 0.7);
    sheet(0, c + 0.95);
    sheet(7, w("into") - 0.05, 0.5);
    k.fade($("#s02-l0"), w("lines") - 0.1, 0.3);
    k.fade($("#s02-l7"), w("bytes", 1) - 0.1, 0.3);
    k.fade($("#s02-l8"), w("bytes", 1) + 0.1, 0.3);
    // one rewrite at a time
    const r0 = w("one") - 0.1, step = 0.26;
    for (let i = 1; i <= 6; i++) sheet(i, r0 + (i - 1) * step, 0.34);
    for (let i = 0; i < 8; i++) k.draw(shapes(chain, "a" + i), r0 + (i - 0.45) * step, 0.22, 0);
  },
  sfx(ctx) {
    const one = ctx.word("one") - 0.1;
    return [
      ...[0, 1, 2, 3].map((i) => ({ name: "tick", at: ctx.word("These") + 0.1 + i * 0.12, vol: 0.18 })),
      { name: "seal", at: ctx.word("numbers") + 0.1, vol: 0.2 },
      { name: "page", at: ctx.word("So") - 0.05, vol: 0.16 },
      { name: "keys", at: ctx.word("compiler"), vol: 0.2 },
      ...[0, 1, 2, 3, 4, 5].map((i) => ({ name: "page", at: one + i * 0.26, vol: 0.1 })),
    ];
  },
};
