// 02 · This is Instants. The card from 01 (on its takeaway slide) sinks to a ghost; the name
// draws its outline on "Instants" and fills; the app's own description sits under it
// (app/layout.tsx:16); three live counts arrive on "posts", "videos" and "library": 539 posts,
// 167 videos and 10 topics, read on the live site on 10 Dec 2026 (FACTS.md).

import { mount } from "./_mount.mjs";

const CARD = { x: 568, y: 327, w: 696, h: 941 };
const M = { x: 790, y: 196, w: 490 };

export default {
  id: "02",
  css: `
#s02 .ghost { position: absolute; inset: 0; }
#s02 #s02-ghostb { filter: blur(3px); }
#s02 .ghost .mount { box-shadow: none; outline-color: transparent; }
#s02 .ghost .mount::before, #s02 .ghost .mount::after { display: none; }
#s02 .wm { position: absolute; left: 0; right: 0; top: 176px; height: 300px; }
#s02 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s02 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 230px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.4; stroke-dasharray: 2600; paint-order: stroke; }
#s02 .dek { position: absolute; left: 0; right: 0; top: 500px; text-align: center; font: italic var(--serif-w) 38px/1.25 var(--serif); color: var(--ink2); }
#s02 .chips { position: absolute; left: 0; right: 0; top: 610px; display: flex; justify-content: center; gap: 24px; }
#s02 .chip { height: 78px; display: flex; align-items: center; gap: 16px; padding: 0 32px; background: var(--surface); border: 2px solid var(--line); border-radius: 39px; box-shadow: 0 1px 2px rgba(28,27,24,.05), 0 18px 40px -22px rgba(28,27,24,.35); }
#s02 .chip .n { font: var(--display-w) 46px/1 var(--display); color: var(--ink); }
#s02 .chip .t { font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); }
#s02 .asof { position: absolute; left: 0; right: 0; top: 724px; text-align: center; font: 400 15px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); }
`,
  html(ctx) {
    const m = mount(ctx, "feed-sci-3@2x.png", CARD, M, { id: "s02-g" });
    const mb = mount(ctx, "feed-sci-3.png", CARD, M, { id: "s02-gb" }); // blurred: the 1x copy is plenty
    return `<div class="ghost" id="s02-ghostb">${mb.html}</div>
<div class="ghost" id="s02-ghost">${m.html}</div>
<div class="wm" id="s02-wm"><svg viewBox="0 0 1920 300"><text x="960" y="236" text-anchor="middle">Instants</text></svg></div>
<div class="dek" id="s02-dek">Everything you have researched, kept in the Curie library as posts you can browse.</div>
<div class="chips"><div class="chip" id="s02-c1"><span class="n">539</span><span class="t">POSTS</span></div><div class="chip" id="s02-c2"><span class="n">167</span><span class="t">VIDEOS</span></div><div class="chip" id="s02-c3"><span class="n">10</span><span class="t">TOPICS</span></div></div>
<div class="asof" id="s02-asof">LIVE ON INSTANTS.QUIRQ.DEV · 10 DEC 2026</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    // the sharp card leaves; a soft copy stays behind as the ghost
    tl.fromTo($("#s02-ghost"), { opacity: 1, scale: 1, transformOrigin: "54% 50%" }, { opacity: 0, scale: 1.12, duration: 1.4, ease: "power2.inOut" }, S);
    tl.fromTo($("#s02-ghostb"), { opacity: 0, scale: 1, transformOrigin: "54% 50%" }, { opacity: 0.05, scale: 1.12, duration: 1.4, ease: "power2.inOut" }, S);
    tl.fromTo($("#s02-ghostb"), { scale: 1.12 }, { scale: 1.16, duration: Math.max(0.2, T - 1.4), ease: "none", immediateRender: false }, S + 1.4);
    const text = $("#s02-wm text");
    const w0 = k.word(seg, "instants");
    tl.fromTo(text, { strokeDashoffset: 2600, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }, w0 - 0.35);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.7, ease: "power1.inOut", immediateRender: false }, w0 + 0.6);
    tl.fromTo($("#s02-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.0, ease: "expo.out" }, w0 - 0.35);
    k.rise($("#s02-dek"), w0 + 0.75, { y: 14, dur: 0.8 });
    k.rise($("#s02-c1"), k.word(seg, "posts") - 0.15, { y: 22, dur: 0.7, ease: "back.out(1.6)" });
    k.rise($("#s02-c2"), k.word(seg, "videos") - 0.15, { y: 22, dur: 0.7, ease: "back.out(1.6)" });
    k.rise($("#s02-c3"), k.word(seg, "library") - 0.15, { y: 22, dur: 0.7, ease: "back.out(1.6)" });
    k.fade($("#s02-asof"), k.word(seg, "library") + 0.4, 0.6);
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("instants") - 0.3, vol: 0.14 }];
  },
};
