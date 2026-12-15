// 08 · One list for everyone. The ordering service is a numbering machine: two signed bills go in,
// the last wheel rolls from 7 to 8, and one bound block comes out, three times over. It signs no
// sale, so the line at the foot says what it cannot do.

import { box, PL, plateCss } from "./_mount.mjs";

export default {
  id: "08",
  css: `${plateCss("#s08", { hl: "send kg kr ki n8", halo: "kg kr ki" })}
#s08 .pw { position: absolute; ${box(PL)}; }
#s08 .c { position: absolute; font: italic var(--serif-w) 36px/1.12 var(--serif); color: var(--ink); white-space: nowrap; text-align: center; }
#s08 .foot { position: absolute; left: 0; right: 0; top: 848px; text-align: center; font: italic var(--serif-w) 31px/1 var(--serif); color: var(--ink2); white-space: nowrap; }
#s08 .foot b, #s08 .foot span { display: inline-block; font-weight: var(--serif-w); }
#s08 .foot b { color: var(--link); margin-right: 6px; }
`,
  html(ctx) {
    return `${ctx.fig(7, "EXAMPLE · WHAT THE ORDERING SERVICE DOES")}
<div class="pw" id="s08-pw">${ctx.plate("order")}</div>
<div class="c" id="s08-c0" style="left:150px;width:290px;top:696px">two signed sales</div>
<div class="c" id="s08-c1" style="left:548px;width:320px;top:696px">puts them in order</div>
<div class="c" id="s08-c2" style="left:980px;width:340px;top:696px">packs them in a block</div>
<div class="c" id="s08-c3" style="left:1390px;width:420px;top:770px">the same block for each</div>
<div class="foot"><b id="s08-f0">It can't approve a sale.</b> <span id="s08-f">It can hold one up, but not fake one. One company can run it, or several together.</span></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const svg = $(".plate-svg");
    const w = (x, n) => k.word(seg, x, n);
    const K = (key) => svg.querySelector(".K-" + key);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    k.group(svg, "pad pa ca pbd pb cb", S, { dur: 0.5, spread: 0.2 });
    k.group(svg, "machd mach", S + 0.1, { dur: 0.6, spread: 0.4 });
    k.group(svg, "num0 n7", S + 0.45, { txt: 0, each: 0.06 });
    k.group(svg, "bgd bg brd br bid bi eg er ei", S + 0.35, { dur: 0.5, spread: 0.25 });
    // an empty box waits between the machine and the books
    k.group(svg, "block", S + 0.5, { dur: 0.6, spread: 0.25 });
    k.rise($("#s08-c0"), S + 0.5, { y: 14, dur: 0.5 });
    k.group(svg, "plate", w("service") - 0.35, { dur: 0.35, txt: 0.1 });
    // what it does not do
    k.rise($("#s08-f0"), w("can't") - 0.1, { y: 14, dur: 0.5 });
    k.rise($("#s08-f"), w("sale") + 0.15, { y: 10, dur: 0.5 });
    // order
    k.group(svg, "in", w("puts") - 0.15, { dur: 0.4, spread: 0.2 });
    k.rise($("#s08-c1"), w("puts"), { y: 14, dur: 0.5 });
    const r = w("order") - 0.15;
    tl.fromTo(K("n7"), { y: 0, opacity: 1 }, { y: -34, opacity: 0, duration: 0.3, ease: "power2.in" }, r);
    tl.fromTo(K("n8"), { y: 34, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35, ease: "power2.out" }, r + 0.22);
    // pack
    k.group(svg, "out", w("packs") - 0.2, { dur: 0.35 });
    k.group(svg, "blockd", w("packs") - 0.05, { dur: 0.4, spread: 0.1 });
    k.group(svg, "bname", w("packs") + 0.1, { txt: 0 });
    k.rise($("#s08-c2"), w("packs"), { y: 14, dur: 0.5 });
    k.group(svg, "line1", w("them") + 0.05, { txt: 0 });
    k.group(svg, "line2", w("blocks") - 0.1, { txt: 0 });
    // send
    k.group(svg, "send", w("sends") - 0.1, { dur: 0.5, spread: 0.25 });
    k.rise($("#s08-c3"), w("sends") + 0.05, { y: 14, dur: 0.5 });
    ["kg", "kr", "ki"].forEach((g, i) => k.group(svg, g, w("everyone") + 0.1 + i * 0.2, { txt: 0 }));
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.seg.start + 0.1, vol: 0.14 },
      { name: "tick", at: ctx.word("order") + 0.1, vol: 0.3 },
      { name: "seal", at: ctx.word("blocks") - 0.1, vol: 0.2 },
      { name: "page", at: ctx.word("everyone"), vol: 0.22 },
    ];
  },
};
