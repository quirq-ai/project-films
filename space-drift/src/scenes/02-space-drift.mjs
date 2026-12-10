// 02 · Space Drift. The name draws its outline on "Space" and fills; the app's own headline
// from its welcome screen sits under it; the welcome screen's showcase (a planet, the ship, a
// second planet and a molecule; live, 10 Dec 2026) is mounted on the right. The two levels
// of the universe arrive as tabs on "planets" and "molecules" (they are chapters I and II).

import { mount } from "./_mount.mjs";

const CROP = { x: 870, y: 226, w: 660, h: 652 };
const M = { x: 1130, y: 214, w: 650 };

export default {
  id: "02",
  css: `
#s02 .wm { position: absolute; left: 0; top: 230px; width: 1920px; height: 240px; }
#s02 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s02 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 196px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.4; stroke-dasharray: 2600; paint-order: stroke; }
#s02 .dek { position: absolute; left: 124px; top: 488px; font: italic var(--serif-w) 44px/1.2 var(--serif); color: var(--ink2); }
#s02 .src { position: absolute; left: 126px; top: 552px; font: 400 15px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); }
#s02 .tabs { position: absolute; left: 120px; top: 622px; display: flex; flex-direction: column; gap: 20px; }
#s02 .tab { height: 82px; width: 660px; box-sizing: border-box; display: flex; align-items: center; gap: 18px; padding: 0 30px 0 24px; background: var(--surface); border: 2px solid var(--line); border-radius: 41px; box-shadow: 0 1px 2px rgba(28,27,24,.05), 0 18px 40px -22px rgba(28,27,24,.35); }
#s02 .tab svg { width: 38px; height: 38px; stroke: var(--ink2); stroke-width: 1.8; fill: none; stroke-linecap: round; stroke-linejoin: round; flex: none; }
#s02 .tab .t { font: 400 29px/1 Inter, sans-serif; color: var(--ink); flex: 1; }
#s02 .tab .n { font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); }
`,
  html(ctx) {
    const m = mount(ctx, "welcome@2x.png", CROP, M, { id: "s02-m" });
    const planet = `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="6.5"/><ellipse cx="12" cy="12" rx="10.5" ry="3.6" transform="rotate(-18 12 12)"/></svg>`;
    const mol = `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="2.6"/><circle cx="5" cy="6.5" r="2"/><circle cx="19" cy="6.5" r="2"/><circle cx="12" cy="20.5" r="2"/><path d="M7 7.6l3 2.6M17 7.6l-3 2.6M12 14.6v3.9"/></svg>`;
    return `<div class="wm" id="s02-wm"><svg viewBox="0 0 1920 240"><text x="118" y="196">Space Drift</text></svg></div>
<div class="dek" id="s02-dek">Your files. In orbit.</div>
<div class="src" id="s02-src">THE APP'S OWN HEADLINE</div>
<div class="tabs"><div class="tab" id="s02-t1">${planet}<span class="t">Repositories become planets</span><span class="n">I</span></div><div class="tab" id="s02-t2">${mol}<span class="t">Folders are molecules, files atoms</span><span class="n">II</span></div></div>
${m.html}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s02-m"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s02-m-cam"), { scale: 1.06, transformOrigin: "50% 40%" }, { scale: 1, duration: T, ease: "none" }, S);
    const text = $("#s02-wm text");
    const w0 = k.word(seg, "Space");
    tl.fromTo(text, { strokeDashoffset: 2600, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }, w0 - 0.35);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.7, ease: "power1.inOut", immediateRender: false }, w0 + 0.6);
    tl.fromTo($("#s02-wm"), { x: -10, y: 8 }, { x: 0, y: 0, duration: 2.0, ease: "expo.out" }, w0 - 0.35);
    const dk = k.word(seg, "turns") - 0.1;
    k.rise($("#s02-dek"), dk, { y: 14, dur: 0.8 });
    k.fade($("#s02-src"), dk + 0.4, 0.6);
    k.rise($("#s02-t1"), k.word(seg, "planets") - 0.15, { y: 22, dur: 0.7, ease: "back.out(1.6)" });
    k.rise($("#s02-t2"), k.word(seg, "molecules") - 0.15, { y: 22, dur: 0.7, ease: "back.out(1.6)" });
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("Space") - 0.3, vol: 0.14 }];
  },
};
