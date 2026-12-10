// 02 · The name. 01's plate arrives as 01 left it, then sinks to a ghost. The README's title,
// typeset (README.md:1; the repo ships no logo): the outline drawn on "XO", then filled. Its
// first line, word for word (README.md:3), on "marketplace", the marketplace's name `xo` marked
// on "xo" (the words match without case, so it is the second hit for "xo"). The two plugins as the README's table lists them (README.md:5-8) on "two"; XO's
// address underlined on the second "XO", the dev environment's on "dev".

import { PL } from "./_mount.mjs";

export default {
  id: "02",
  css: `
#s02 .ghost { position: absolute; inset: 0; }
#s02 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s02 .plate-svg .K { color: var(--ink); }
#s02 .plate-svg .K text { fill: var(--ink2); }
#s02 .plate-svg .K-5 { color: var(--link); }
#s02 .plate-svg .K-5 text { fill: var(--link); }
#s02 .wm { position: absolute; left: 0; right: 0; top: 236px; height: 160px; }
#s02 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s02 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 122px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.4; stroke-dasharray: 2800; paint-order: stroke; }
#s02 .dek { position: absolute; left: 0; right: 0; top: 432px; text-align: center; font: italic var(--serif-w) 42px/1.25 var(--serif); color: var(--ink2); white-space: nowrap; }
#s02 .dek code { position: relative; font: 500 34px/1 "JetBrains Mono", monospace; font-style: normal; color: var(--ink); padding: 2px 12px; border-radius: 8px; background: var(--surface); border: 1.5px solid var(--line); }
#s02 .dek code u { position: absolute; left: 6px; right: 6px; bottom: -9px; height: 3px; background: var(--link); transform-origin: 0 50%; }
#s02 .rows { position: absolute; left: 0; right: 0; top: 566px; display: flex; flex-direction: column; align-items: center; gap: 22px; }
#s02 .row { display: grid; grid-template-columns: 200px 620px; align-items: center; gap: 28px; }
#s02 .row .pl { justify-self: end; height: 64px; display: flex; align-items: center; padding: 0 28px; border: 2px solid var(--ink); border-radius: 32px; background: var(--surface); font: 500 28px/1 "JetBrains Mono", monospace; color: var(--ink); box-shadow: 0 18px 40px -24px rgba(28,27,24,.35); }
#s02 .row .for { font: 400 30px/1.2 Inter, sans-serif; color: var(--ink); white-space: nowrap; }
#s02 .row .for span { position: relative; font: 400 24px/1 "JetBrains Mono", monospace; color: var(--ink2); margin-left: 14px; }
#s02 .row .for span u { position: absolute; left: 0; right: 0; bottom: -10px; height: 3px; background: var(--link); transform-origin: 0 50%; }
`,
  html(ctx) {
    return `<div class="ghost" id="s02-ghost"><div class="pw">${ctx.plate("reach")}</div></div>
<div class="wm" id="s02-wm"><svg viewBox="0 0 1920 160"><text x="960" y="122" text-anchor="middle">XO plugins for Claude Code</text></svg></div>
<div class="dek" id="s02-dek">A Claude Code marketplace, <code>xo<u id="s02-u0"></u></code>, with XO's plugins</div>
<div class="rows">
  <div class="row" id="s02-r1"><span class="pl">xo</span><span class="for">XO<span>app.xo.builders<u id="s02-u1"></u></span></span></div>
  <div class="row" id="s02-r2"><span class="pl">xo-dev</span><span class="for">XO on the dev environment<span>dev.xo.builders<u id="s02-u2"></u></span></span></div>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    // 01's plate arrives whole (undrawn strokes show in full), then sinks to a ghost
    tl.fromTo($("#s02-ghost"), { opacity: 1 }, { opacity: 0.08, duration: 0.6, ease: "power2.out" }, S);
    tl.fromTo($("#s02-ghost"), { scale: 1, transformOrigin: "50% 50%" }, { scale: 1.05, duration: T, ease: "power1.out" }, S);
    const w0 = k.word(seg, "XO");
    const text = $("#s02-wm text");
    tl.fromTo($("#s02-wm"), { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none" }, w0 - 0.3);
    tl.fromTo(text, { strokeDashoffset: 2800, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }, w0 - 0.3);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.7, ease: "power1.inOut", immediateRender: false }, w0 + 0.6);
    tl.fromTo($("#s02-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.0, ease: "expo.out" }, w0 - 0.3);
    k.rise($("#s02-dek"), k.word(seg, "marketplace") - 0.2, { y: 14, dur: 0.8 });
    k.strike($("#s02-u0"), k.word(seg, "xo", 1) - 0.05, 0.4, 0); // "xo," (the first hit is "XO")
    k.rise([$("#s02-r1"), $("#s02-r2")], k.word(seg, "two") - 0.12, { y: 18, dur: 0.6, stagger: 0.16, ease: "back.out(1.5)" });
    k.strike($("#s02-u1"), k.word(seg, "XO", 2) - 0.05, 0.45, 0); // the second "XO"
    k.strike($("#s02-u2"), k.word(seg, "dev") - 0.05, 0.45, 0);
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("XO") - 0.3, vol: 0.14 }];
  },
};
