// 01 · Six lines a chip can't read. The lab's file (lab/out.txt, step 1), the thousand numbers it
// adds up and the answer it gives, beside the chip that does the adding. One line of it tries the
// chip's mouth on "read" and is turned away; the question lands on the chip on "how".

import { box, mount } from "./_mount.mjs";
import { codeCss, codeHtml } from "./_code.mjs";

const M = mount(0.74, 676, 160); // the chip, right; its rail runs out from under the file
const RY = 160 + 460 * 0.74; // the rail's middle on screen

export default {
  id: "01",
  css: `${codeCss("#s01")}
#s01 .pw { position: absolute; ${box(M)}; }
#s01 .plate-svg .K { display: none; }
#s01 .file { left: 120px; top: 232px; width: 690px; }
#s01 .go { position: absolute; left: 850px; top: ${RY - 30}px; height: 60px; display: flex; align-items: center; font: 500 32px/1 "JetBrains Mono", monospace; color: var(--ink); white-space: pre; }
#s01 .no { position: absolute; left: 1120px; top: ${RY - 34}px; width: 68px; height: 68px; overflow: visible; fill: none; stroke: var(--link); stroke-width: 7; stroke-linecap: round; }
#s01 .no path { stroke-dasharray: 100 110; }
#s01 .sum { position: absolute; left: 120px; top: 716px; display: flex; align-items: baseline; gap: 22px; font: var(--display-w) 72px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s01 .sum .r { color: var(--link); }
#s01 .sum .e { color: var(--ink2); }
#s01 .ask { position: absolute; left: 1391px; top: ${RY - 130}px; width: 260px; height: 260px; border-radius: 50%; border: 4px solid var(--link); background: var(--bg); box-shadow: 0 30px 60px -24px rgba(28,27,24,.45); display: grid; place-items: center; font: var(--display-w) 220px/1 var(--display); color: var(--link); }
#s01 .ask span { transform: translateY(4px); }
`,
  html(ctx) {
    return `<div class="pw" id="s01-pw">${ctx.plate("chip")}</div>
<div class="file" id="s01-file">${codeHtml(ctx, "s01")}</div>
<div class="go" id="s01-go" data-layout-allow-overlap>s += a[i];</div>
<svg class="no" id="s01-no" viewBox="0 0 68 68"><path pathLength="100" d="M10 10L58 58"/><path pathLength="100" d="M58 10L10 58"/></svg>
<div class="sum"><span id="s01-n0">1 + 2 + 3</span><span id="s01-n1">+ … + 1,000</span><span class="e" id="s01-n2">=</span><span class="r" id="s01-n3">500,500</span></div>
<div class="ask" id="s01-q" data-layout-allow-overlap><span data-layout-allow-overlap>?</span></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    k.drawPlate($(".plate-svg"), S, T, { lbl: 1.2, mainSpread: 0.17, detSpread: 0.2 });
    tl.fromTo($("#s01-pw"), { scale: 1.03, transformOrigin: "62% 46%" }, { scale: 1, duration: T, ease: "none" }, S);
    tl.fromTo($("#s01-file"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }, S + 0.02);
    tl.fromTo([0, 1, 2, 3, 4, 5].map((i) => $("#s01-f" + i)), { opacity: 0, x: -10 }, { opacity: 1, x: 0, duration: 0.3, ease: "power2.out", stagger: 0.09 }, S + 0.15);
    // the thousand numbers, and the answer
    k.rise($("#s01-n0"), w("add") - 0.1, { y: 16, dur: 0.45 });
    k.rise($("#s01-n1"), w("thousand") - 0.1, { y: 16, dur: 0.45 });
    k.rise($("#s01-n2"), w("numbers") + 0.25, { y: 16, dur: 0.35 });
    k.rise($("#s01-n3"), w("numbers") + 0.4, { y: 16, dur: 0.5 });
    // the line that does the adding goes to the chip, and is turned away
    const a = w("adding") - 0.1, hit = w("read") + 0.05;
    tl.fromTo($("#s01-go"), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, a);
    tl.fromTo($("#s01-go"), { x: -420 }, { x: 60, duration: hit - a, ease: "power2.in" }, a);
    tl.fromTo($("#s01-go"), { x: 60 }, { x: 0, duration: 0.5, ease: "back.out(2.2)", immediateRender: false }, hit);
    tl.fromTo($("#s01-t3"), { opacity: 1 }, { opacity: 0.28, duration: 0.25, ease: "none" }, a);
    k.draw(Array.from(el.querySelectorAll("#s01-no path")), hit + 0.02, 0.28, 0.3, "power3.out");
    k.pop($("#s01-q"), w("how") - 0.06, { from: 0.5, dur: 0.6 });
  },
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.seg.start + 0.18, vol: 0.2 },
      { name: "seal", at: ctx.word("numbers") + 0.4, vol: 0.2 },
      { name: "tick", at: ctx.word("read") + 0.05, vol: 0.26 },
      { name: "seal", at: ctx.word("how"), vol: 0.24 },
    ];
  },
};
