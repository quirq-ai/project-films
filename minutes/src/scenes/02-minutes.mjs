// 02 · This is Minutes. The name draws its outline on "Minutes" and fills; the README's own
// promise sits under it; the start page of the LOCAL RUN (nothing recorded yet) is mounted on
// the right; the two chapters arrive as tabs on "records" and "writes"; on "own computer" the
// page's own sentence about where recordings go is underlined.

import { mount } from "./_mount.mjs";

// The start page's main column, 1x capture pixels: the heading and the two short paragraphs.
const CROP = { x: 372, y: 18, w: 600, h: 262 };
const M = { x: 1000, y: 236, w: 800 };

export default {
  id: "02",
  css: `
#s02 .kick { position: absolute; left: 120px; top: 168px; display: flex; align-items: center; gap: 14px; font: 400 17px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); }
#s02 .kick b { font-weight: 500; color: var(--link); }
#s02 .kick i { display: block; width: 40px; height: 1.5px; background: var(--line); }
#s02 .wm { position: absolute; left: 104px; top: 214px; width: 820px; height: 236px; }
#s02 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s02 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 210px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.4; stroke-dasharray: 2400; paint-order: stroke; }
#s02 .dek { position: absolute; left: 120px; top: 470px; width: 760px; font: italic var(--serif-w) 40px/1.28 var(--serif); color: var(--ink2); }
#s02 .tabs { position: absolute; left: 120px; top: 700px; display: flex; gap: 28px; }
#s02 .tab { height: 82px; display: flex; align-items: center; gap: 18px; padding: 0 34px 0 26px; background: var(--surface); border: 2px solid var(--line); border-radius: 41px; box-shadow: 0 1px 2px rgba(28,27,24,.05), 0 18px 40px -22px rgba(28,27,24,.35); }
#s02 .tab svg { width: 34px; height: 34px; stroke: var(--ink2); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; flex: none; }
#s02 .tab .t { font: 400 30px/1 Inter, sans-serif; color: var(--ink); white-space: nowrap; }
#s02 .tab .n { font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); }
`,
  html(ctx) {
    const m = mount(ctx, "idle@2x.png", CROP, M, { id: "s02-m" });
    const { X, Y } = m;
    const rec = `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3.5"/></svg>`;
    const txt = `<svg viewBox="0 0 24 24"><path d="M4 6h16M4 10.5h16M4 15h10M4 19.5h7"/></svg>`;
    return `<div class="kick" id="s02-kick"><b>LOCAL RUN</b><i></i><span>MINUTES ON THIS MAC · 18 DEC 2026</span></div>
<div class="wm" id="s02-wm"><svg viewBox="0 0 820 236"><text x="6" y="186">Minutes</text></svg></div>
<div class="dek" id="s02-dek">Records your calls, screens and voice notes, and writes down what was said.</div>
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <path pathLength="100" id="s02-u1" d="M${X(500)} ${Y(244)}L${X(912)} ${Y(244)}"/>
  <path pathLength="100" id="s02-u2" d="M${X(394)} ${Y(266)}L${X(486)} ${Y(266)}"/>
</svg>
<div class="tabs"><div class="tab" id="s02-t1">${rec}<span class="t">Records in the browser</span><span class="n">I</span></div><div class="tab" id="s02-t2">${txt}<span class="t">Writes down who said what</span><span class="n">II</span></div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s02-kick"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.05);
    tl.fromTo($("#s02-m"), { opacity: 0, x: 40 }, { opacity: 1, x: 0, duration: 0.8, ease: "power3.out" }, S + 0.1);
    tl.fromTo($("#s02-m-cam"), { scale: 1.03, transformOrigin: "30% 40%" }, { scale: 1, duration: T, ease: "power1.out" }, S + 0.1);
    const text = $("#s02-wm text");
    const w0 = k.word(seg, "Minutes");
    tl.fromTo(text, { strokeDashoffset: 2400, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.2, ease: "power2.inOut" }, Math.max(S + 0.05, w0 - 0.4));
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.7, ease: "power1.inOut", immediateRender: false }, w0 + 0.5);
    tl.fromTo($("#s02-wm"), { scale: 1.04, y: 10, transformOrigin: "0% 60%" }, { scale: 1, y: 0, duration: 2.0, ease: "expo.out" }, Math.max(S + 0.05, w0 - 0.4));
    k.rise($("#s02-dek"), k.word(seg, "records") - 0.3, { y: 14, dur: 0.8 });
    k.rise($("#s02-t1"), k.word(seg, "browser") - 0.2, { y: 22, dur: 0.7, ease: "back.out(1.6)" });
    k.rise($("#s02-t2"), k.word(seg, "writes") - 0.2, { y: 22, dur: 0.7, ease: "back.out(1.6)" });
    const own = k.word(seg, "own") - 0.15;
    k.draw([$("#s02-u1")], own, 0.6, 0, "power2.inOut");
    k.draw([$("#s02-u2")], own + 0.5, 0.3, 0, "power2.out");
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("Minutes") - 0.35, vol: 0.14 },
      { name: "page", at: ctx.word("browser") - 0.2, vol: 0.16 },
      { name: "pencil", at: ctx.word("own") - 0.1, vol: 0.14 },
    ];
  },
};
