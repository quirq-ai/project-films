// 04 · Two cats, one much smaller. The first cat is up from the first moment and never changes.
// Beside it the eye plate says what such a compression drops. Then the eye makes room for the
// second cat. From "smaller" on nothing moves and nothing covers them: the viewer is looking.
// (The cat that was there all along is the small file. Frame 05 says so.)

import { folderCss, folderHtml, withFolder } from "./_folder.mjs";
import { CAT, CREDIT, catCss, cats } from "./_cats.mjs";

export default {
  id: "04",
  css: `${folderCss("#s04")}${catCss("#s04")}
#s04 .pw { position: absolute; left: 160px; top: 40px; width: 1600px; height: 1000px; }
#s04 .plate-svg .K { color: var(--ink); }
#s04 .plate-svg .K .f { fill: currentColor; stroke: none; }
#s04 .plate-svg .K-drop { color: var(--link); }
#s04 .way { position: absolute; font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 2.5px; color: var(--ink2); white-space: nowrap; }
#s04 .sz { justify-content: center; }
#s04 .sz span { font: 500 20px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--ink2); }
#s04 .sz em { display: inline-block; width: 190px; height: 34px; border: 1.6px dashed color-mix(in oklab, var(--ink) 55%, var(--bg)); border-radius: 5px; font: var(--display-w) 30px/31px var(--display); text-align: center; color: var(--link); font-style: normal; }
`,
  html(ctx) {
    const size = (s) => `<div class="sz" id="s04-z-${s}" style="left:${CAT[s]}px"><em>?</em><span>BYTES</span></div>`;
    return `${ctx.fig(2, `ONE PHOTOGRAPH · ${CREDIT}`)}${folderHtml("04", { on: ["cat"] })}
<div class="pw" id="s04-eye">${ctx.plate("eye")}</div>
<div class="callout-label" id="s04-see" style="left:1010px;top:372px">what you see</div>
<div class="callout-label" id="s04-miss" style="left:1010px;top:768px">what you won't notice</div>
<div class="way" id="s04-w1" style="left:1470px;top:796px">H.264, FOR FILMS</div>
<div class="way" id="s04-w2" style="left:1470px;top:826px">JPEG, FOR PHOTOS</div>
${cats(ctx, "04")}
${size("left")}${size("right")}`;
  },
  motion: withFolder("04", function (tl, S, T, k, seg, el, F) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const out = (e, at, dur = 0.35) => tl.fromTo(e, { opacity: 1 }, { opacity: 0, duration: dur, ease: "none", immediateRender: false }, at);
    F.dots(S + 6);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    // the first cat: up from the start, and it does not change again
    tl.fromTo($("#s04-m-left"), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, S + 0.05);
    // what is dropped
    const svg = $(".plate-svg");
    k.drawPlate(svg, S + 0.15, 4.6, { mainSpread: 0.2, detSpread: 0.4 });
    const keep = $$(".K-keep .f"), drop = $$(".K-drop .f");
    tl.fromTo(keep, { opacity: 0, scale: 0.4, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.35, ease: "back.out(1.6)", stagger: 0.022 }, w("film's") - 0.1);
    tl.fromTo(drop, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: 0.02 }, w("film's") + 0.15);
    drop.forEach((d, i) => {
      const y = Number(d.getAttribute("cy")), land = 717 - ((i * i * 5 + i * 3) % 4) * 8;
      tl.fromTo(d, { y: 0, x: 0 }, { y: land - y, x: ((i * i * 13 + i * 7) % 47) - 23, duration: 0.75 + ((i * 5) % 7) * 0.05, ease: "power2.in", immediateRender: false }, w("drops") - 0.05 + ((i * 11) % 24) * 0.032);
    });
    k.rise($("#s04-see"), w("eye") - 0.3, { y: 10, dur: 0.45 });
    k.rise($("#s04-miss"), w("notice") - 0.25, { y: 10, dur: 0.45 });
    k.rise($("#s04-w1"), w("compression") - 0.1, { y: 8, dur: 0.4 });
    k.rise($("#s04-w2"), w("and") - 0.35, { y: 8, dur: 0.4 });
    // the same place, empty, then the cat again
    const c = w("Here's") - 0.15;
    out([$("#s04-eye"), $("#s04-see"), $("#s04-miss"), $("#s04-w1"), $("#s04-w2")], c, 0.4);
    tl.fromTo($("#s04-m-right"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, c + 0.3);
    tl.fromTo($("#s04-right"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, w("twice") - 0.15);
    [$("#s04-z-left"), $("#s04-z-right")].forEach((e) => k.rise(e, w("One") - 0.1, { y: 8, dur: 0.45 }));
  }),
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.seg.start + 0.25, vol: 0.14 },
      { name: "page", at: ctx.word("twice") - 0.1, vol: 0.2 },
    ];
  },
};
