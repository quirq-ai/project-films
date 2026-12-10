// 02 · This is Quirq Wiki. The Main Page from 01 sinks to a ghost; the wiki's own globe draws
// itself on; the name draws its outline on "Quirq" and fills; the home page's own line sits
// under it; the two halves of the film arrive as tabs: the articles on "knowledge" (chapter I)
// and the bot that writes them on "bot" (chapter II).

import { mount } from "./_mount.mjs";
import { HOME_CROP, HOME_M, globe, GLOBE_CSS } from "./_wiki.mjs";

export default {
  id: "02",
  css: `
#s02 .ghost { position: absolute; inset: 0; }
#s02 .ghost .mount { box-shadow: none; outline-color: transparent; }
#s02 .ghost .mount::before, #s02 .ghost .mount::after { display: none; }
${GLOBE_CSS("#s02")}
#s02 .globe { left: 880px; top: 170px; width: 160px; height: 160px; }
#s02 .wm { position: absolute; left: 0; right: 0; top: 318px; height: 240px; }
#s02 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s02 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 200px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.4; stroke-dasharray: 2600; paint-order: stroke; }
#s02 .dek { position: absolute; left: 0; right: 0; top: 586px; text-align: center; font: italic var(--serif-w) 38px/1.25 var(--serif); color: var(--ink2); }
#s02 .tabs { position: absolute; left: 0; right: 0; top: 688px; display: flex; justify-content: center; gap: 30px; }
#s02 .tab { height: 82px; display: flex; align-items: center; gap: 18px; padding: 0 34px 0 26px; background: var(--surface); border: 2px solid var(--line); border-radius: 41px; box-shadow: 0 1px 2px rgba(28,27,24,.05), 0 18px 40px -22px rgba(28,27,24,.35); }
#s02 .tab svg { width: 34px; height: 34px; stroke: var(--ink2); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; flex: none; }
#s02 .tab .t { font: 400 30px/1 Inter, sans-serif; color: var(--ink); }
#s02 .tab .n { font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); }
`,
  html(ctx) {
    const m = mount(ctx, "home@2x.png", HOME_CROP, HOME_M, { id: "s02-g" });
    const book = `<svg viewBox="0 0 24 24"><path d="M4 5.5C4 4.7 4.7 4 5.5 4H11v16H5.5C4.7 20 4 19.3 4 18.5z"/><path d="M20 5.5c0-.8-.7-1.5-1.5-1.5H13v16h5.5c.8 0 1.5-.7 1.5-1.5z"/></svg>`;
    const clock = `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.5 2"/></svg>`;
    return `<div class="ghost" id="s02-ghost">${m.html}</div>
${globe("s02-globe")}
<div class="wm" id="s02-wm"><svg viewBox="0 0 1920 240"><text x="960" y="196" text-anchor="middle">Quirq Wiki</text></svg></div>
<div class="dek" id="s02-dek">The self evolving knowledge base for the Quirq ecosystem.</div>
<div class="tabs"><div class="tab" id="s02-wiki">${book}<span class="t">An article for every source folder</span><span class="n">I</span></div><div class="tab" id="s02-bot">${clock}<span class="t">A bot that writes them daily</span><span class="n">II</span></div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (q) => el.querySelector(q);
    // the page arrives as 01 left it, then sinks to a ghost
    tl.fromTo($("#s02-ghost"), { opacity: 1, scale: 1.012, transformOrigin: "50% 50%" }, { opacity: 0.06, scale: 1.07, duration: 1.4, ease: "power2.inOut" }, S);
    tl.fromTo($("#s02-ghost"), { scale: 1.07 }, { scale: 1.1, duration: Math.max(0.2, T - 1.4), ease: "none", immediateRender: false }, S + 1.4);
    // the globe draws itself on: the ring, the seams, the five glyphs
    const g = $("#s02-globe");
    k.draw(Array.from(g.querySelectorAll(".g-ring")), S + 0.15, 1.1, 0, "power2.inOut");
    k.draw(Array.from(g.querySelectorAll(".g-seam")), S + 0.5, 0.7, 0.6, "power1.inOut");
    tl.fromTo(g.querySelectorAll(".g-gl text"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none", stagger: 0.1 }, S + 0.95);
    tl.fromTo(g, { scale: 0.92, transformOrigin: "50% 50%" }, { scale: 1, duration: 2.2, ease: "expo.out" }, S + 0.1);
    // the name
    const q = k.word(seg, "Quirq");
    const text = $("#s02-wm text");
    tl.fromTo(text, { strokeDashoffset: 2600, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }, q - 0.3);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.7, ease: "power1.inOut", immediateRender: false }, q + 0.6);
    tl.fromTo($("#s02-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.0, ease: "expo.out" }, q - 0.3);
    k.rise($("#s02-dek"), k.word(seg, "self-evolving") - 0.1, { y: 14, dur: 0.8 });
    k.rise($("#s02-wiki"), k.word(seg, "knowledge") - 0.1, { y: 22, dur: 0.7, ease: "back.out(1.6)" });
    k.rise($("#s02-bot"), k.word(seg, "bot") - 0.15, { y: 22, dur: 0.7, ease: "back.out(1.6)" });
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.seg.start + 0.15, vol: 0.14 }];
  },
};
