// 10 · Close. The callback: the open's plate "attention" draws on again, faint, on "Many
// agents, one person", and sinks to a ghost; the name draws its outline on "xo-swim" and
// fills; the tagline, the screen's own promise ("what is worth your time", README.md:5 and
// js/app.js:344), lands on "only"; then the repo's address and the credit. No MADE BY QuirqAI:
// the repo is not under quirq-ai. "BY Ankit Dwivedi": the README and LICENSE name no maker,
// and all eight commits are his (FACTS.md, Credit). Then stillness while the music resolves.

import { PL } from "./_kit.mjs";

export default {
  id: "10",
  css: `
#s10 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s10 .plate-svg .K { color: var(--ink); }
#s10 .plate-svg .K text { fill: var(--ink2); stroke: none; }
#s10 .plate-svg .K-att, #s10 .plate-svg .K-att text { color: var(--link); fill: var(--link); }
#s10 .wm { position: absolute; left: 0; right: 0; top: 236px; height: 300px; }
#s10 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s10 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 230px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.4; stroke-dasharray: 2600; paint-order: stroke; }
#s10 .tag { position: absolute; left: 0; right: 0; top: 548px; text-align: center; font: italic var(--serif-w) 48px/1.2 var(--serif); color: var(--ink2); }
#s10 .url { position: absolute; left: 50%; top: 668px; transform: translateX(-50%); display: flex; align-items: center; gap: 14px; padding: 13px 28px 13px 24px; border: 2px solid var(--link); border-radius: 999px; font: 500 25px/1 "JetBrains Mono", monospace; letter-spacing: 0.5px; color: var(--link); background: var(--surface); white-space: nowrap; box-shadow: 0 18px 40px -24px rgba(28,27,24,.4); }
#s10 .url svg { width: 24px; height: 24px; stroke: var(--link); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; }
#s10 .by { position: absolute; left: 0; right: 0; top: 772px; text-align: center; white-space: nowrap; }
#s10 .by .k { font: 400 18px/1 "JetBrains Mono", monospace; letter-spacing: 6px; color: var(--muted); margin-right: 14px; }
#s10 .by .n { font: italic var(--serif-w) 32px/1 var(--serif); color: var(--ink2); }
`,
  html(ctx) {
    const branch = `<svg viewBox="0 0 24 24"><circle cx="6" cy="5" r="2.2"/><circle cx="6" cy="19" r="2.2"/><circle cx="18" cy="8" r="2.2"/><path d="M6 7.2v9.6"/><path d="M18 10.2c0 4-4.5 4.4-10.4 6.6"/></svg>`;
    return `<div class="pw" id="s10-pw">${ctx.plate("attention")}</div>
<div class="wm" id="s10-wm"><svg viewBox="0 0 1920 300"><text x="960" y="236" text-anchor="middle">xo-swim</text></svg></div>
<div class="tag" id="s10-tag">only what is worth your time</div>
<div class="url" id="s10-url">${branch}github.com/dwivedi-ai/xo-swim</div>
<div class="by" id="s10-by"><span class="k">BY</span><span class="n">Ankit Dwivedi</span></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const svg = $(".plate-svg");
    const all = (sel) => Array.from(svg.querySelectorAll(sel));
    // the open's plate, drawn on again quickly and faint
    const pw = $("#s10-pw");
    tl.fromTo(pw, { opacity: 0.55 }, { opacity: 0.55, duration: 0.1, ease: "none" }, S);
    k.drawPlate(svg, S, 1.6, { acc: false, lbl: 0.3, lblSpan: 0.5, mainSpread: 0.3, detSpread: 0.3 });
    k.draw(all(".K-ag path, .K-ag circle"), S + 0.5, 0.4, 0.6, "power2.out");
    k.draw(all(".K-quiet path"), k.word(seg, "one") - 0.3, 0.7, 0.3, "power2.inOut");
    const person = k.word(seg, "person");
    k.draw(all(".K-you path, .K-you circle"), person - 0.25, 0.5, 0.15, "power2.out");
    tl.fromTo(all(".K-ag text, .K-quiet text, .K-you text"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, S + 0.8);
    // the few that need the person, as at the open
    k.draw(all(".L-acc path, .L-acc circle"), person + 0.1, 0.6, 0.3, "expo.out");
    tl.fromTo(all(".K-att text"), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none" }, person + 0.3);
    tl.fromTo(pw, { scale: 1.02, transformOrigin: "60% 48%" }, { scale: 1, duration: T, ease: "none" }, S);
    // sinks to a ghost as the name arrives
    const name = k.word(seg, "xo-swim");
    tl.fromTo(pw, { opacity: 0.55 }, { opacity: 0.07, duration: 1.1, ease: "power2.inOut", immediateRender: false }, name - 0.6);
    const text = $("#s10-wm text");
    tl.fromTo(text, { strokeDashoffset: 2600, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }, name - 0.35);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.8, ease: "power1.inOut", immediateRender: false }, name + 0.6);
    tl.fromTo($("#s10-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.2, ease: "expo.out" }, name - 0.35);
    k.rise($("#s10-tag"), k.word(seg, "only") - 0.12, { y: 14, dur: 0.8 });
    const end = seg.voStart + seg.vo.duration;
    tl.fromTo($("#s10-url"), { opacity: 0, y: 16, xPercent: -50, x: 0 }, { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.8, ease: "power3.out" }, end + 0.15);
    k.rise($("#s10-by"), end + 0.6, { y: 10, dur: 0.7 });
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("xo-swim") - 0.3, vol: 0.14 }];
  },
};
