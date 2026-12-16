// 08 · The wrong tag still closes the heading. Mistake 1, line 4. The rule drawn: six lids of one
// width, and whichever comes next shuts the heading's box (source, line 150722: an end tag h1 to h6
// closes the open heading, and is a mistake if it isn't the same one). Number 1 is dealt with.

import { box, keyedCss } from "./_mount.mjs";
import { code, mini, miniCss, strip, stripCss } from "./_page.mjs";

const M = { s: 0.9, x: 396, y: 120 };

export default {
  id: "08",
  css: `
${miniCss("#s08")}${stripCss("#s08")}
#s08 .pw { position: absolute; ${box(M)}; }
${keyedCss("#s08", ["lid", "six"])}
#s08 .plate-svg .K-gap { color: var(--con); }
#s08 .plate-svg .K-lid path, #s08 .plate-svg .K-lid rect { fill: color-mix(in oklab, var(--link) 10%, var(--bg)); }
#s08 .any { position: absolute; left: ${M.x + 728 * M.s}px; top: ${M.y + 484 * M.s}px; font: italic var(--serif-w) 40px/1.06 var(--serif); color: var(--link); white-space: nowrap; }
`,
  html(ctx) {
    return `${ctx.fig(ctx.seg.fig, "THE RULE FOR A HEADING'S CLOSING TAG")}
<div class="pw" id="s08-pw">${ctx.plate("lids")}</div>
${mini("s08-m", { now: 1 })}
${strip("s08-s", 1, code(4, [["</h2>", "bad", "s08-u"]]))}
<div class="any" id="s08-any">any of<br>the six</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.05);
    k.rise([$("#s08-m"), $("#s08-m-nm"), ...[1, 2, 3, 4, 5].map((i) => $("#s08-m-d" + i))], S + 0.02, { y: 18, dur: 0.45 });
    k.draw([$("#s08-m-ld")], S + 0.35, 0.4, 0);
    k.rise([$("#s08-s"), $("#s08-s-d")], S + 0.3, { y: 18, dur: 0.5 });
    k.drawPlate($("#s08-pw"), S + 0.1, 4, { mainSpread: 0.3, detSpread: 0.3, lbl: 0.9, lblSpan: 0.5 });
    const svg = $("#s08-pw .plate-svg"), K = (n, t) => Array.from(svg.querySelectorAll(".K-" + n + " " + t));
    tl.fromTo(K("heading", "text"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none", stagger: 0.1 }, w("heading") + 0.1);
    // the wrong one
    const g = w("wrong") - 0.1, lid = svg.querySelector(".K-lid");
    tl.fromTo($("#s08-u"), { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none" }, g);
    tl.fromTo(lid, { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none" }, g);
    k.draw(K("lid", "path,.K-lid rect"), g, 0.5, 0.1);
    k.draw(K("gap", "path"), g, 0.5, 0);
    // any of the six
    const a = w("any") - 0.1;
    k.draw(K("six", "path"), a, 0.7, 0);
    k.rise($("#s08-any"), a + 0.25, { y: 12, dur: 0.45 });
    // will do: up, across, down
    const c = w("closing") - 0.1, d = w("do") - 0.12;
    tl.fromTo(lid, { x: 0 }, { x: 858, duration: 0.85, ease: "power2.inOut" }, c);
    tl.fromTo(lid, { y: 0 }, { y: 20, duration: 0.85, ease: "power2.inOut" }, c);
    tl.fromTo(lid, { y: 20 }, { y: 150, duration: 0.3, ease: "power3.in", immediateRender: false }, d - 0.1);
    k.counter(d + 0.2, seg.counter[0], 1, 0.5);
    tl.fromTo([$("#s08-s-d-f"), $("#s08-m-d1-f")], { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, d + 0.2);
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("wrong"), vol: 0.16 },
      { name: "pencil", at: ctx.word("any"), vol: 0.12 },
      { name: "seal", at: ctx.word("do") + 0.02, vol: 0.26 },
    ];
  },
};
