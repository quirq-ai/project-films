// 02 · This is Euler. The screenshot from 01 sinks to a ghost; Euler's own avatar
// (docs/images/euler-avatar.svg) settles and the name draws its outline on "Euler" and fills;
// the repo's own description sits under it (package.json:5). On "server" a chip names the one
// server and its address (src/server.mjs:76, src/cli.mjs:7); on "home" a second chip, whose
// three app icons arrive on "all three apps".

import { mount } from "./_mount.mjs";

const CROP = { x: 110, y: 96, w: 1206, h: 904 };
const M = { x: 826, y: 200, w: 892 };

export default {
  id: "02",
  css: `
#s02 .ghost { position: absolute; inset: 0; }
#s02 #s02-ghostb { filter: blur(3px); }
#s02 .ghost .mount { box-shadow: none; outline-color: transparent; }
#s02 .ghost .mount::before, #s02 .ghost .mount::after { display: none; }
#s02 .av { position: absolute; left: 912px; top: 178px; width: 96px; height: 96px; border-radius: 24px; box-shadow: 0 18px 36px -20px rgba(28,27,24,.5); }
#s02 .wm { position: absolute; left: 0; right: 0; top: 262px; height: 250px; }
#s02 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s02 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 220px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.4; stroke-dasharray: 2600; paint-order: stroke; }
#s02 .dek { position: absolute; left: 300px; right: 300px; top: 528px; text-align: center; font: italic var(--serif-w) 38px/1.3 var(--serif); color: var(--ink2); }
#s02 .chips { position: absolute; left: 0; right: 0; top: 682px; display: flex; justify-content: center; gap: 24px; }
#s02 .chip { height: 80px; display: flex; align-items: center; gap: 18px; padding: 0 32px; background: var(--surface); border: 2px solid var(--line); border-radius: 40px; box-shadow: 0 1px 2px rgba(28,27,24,.05), 0 18px 40px -22px rgba(28,27,24,.35); }
#s02 .chip .t { font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); }
#s02 .chip .v { font: 500 25px/1 "JetBrains Mono", monospace; color: var(--ink); }
#s02 .chip img { width: 46px; height: 46px; border-radius: 13px; }
#s02 .chip .icons { display: flex; gap: 10px; }
`,
  html(ctx) {
    const m = mount(ctx, "repo-home.png", CROP, M, { id: "s02-g" });
    const mb = mount(ctx, "repo-home.png", CROP, M, { id: "s02-gb" });
    const icons = ["innernet", "quitter", "instants"].map((id) => `<img id="s02-i-${id}" src="assets/icons/${id}.svg" alt="">`).join("");
    return `<div class="ghost" id="s02-ghostb">${mb.html}</div>
<div class="ghost" id="s02-ghost">${m.html}</div>
<img class="av" id="s02-av" src="assets/icons/euler-avatar.svg" alt="">
<div class="wm" id="s02-wm"><svg viewBox="0 0 1920 250"><text x="960" y="200" text-anchor="middle">Euler</text></svg></div>
<div class="dek" id="s02-dek">A local app home with one server, a shared dock, and directly mounted applications.</div>
<div class="chips"><div class="chip" id="s02-c1"><span class="t">ONE SERVER</span><span class="v">127.0.0.1:2713</span></div><div class="chip" id="s02-c2"><span class="t">ONE HOME</span><span class="icons">${icons}</span></div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    // the sharp page leaves; a soft copy stays behind as the ghost
    tl.fromTo($("#s02-ghost"), { opacity: 1, scale: 1, transformOrigin: "62% 50%" }, { opacity: 0, scale: 1.1, duration: 1.3, ease: "power2.inOut" }, S);
    tl.fromTo($("#s02-ghostb"), { opacity: 0, scale: 1, transformOrigin: "62% 50%" }, { opacity: 0.06, scale: 1.1, duration: 1.3, ease: "power2.inOut" }, S);
    tl.fromTo($("#s02-ghostb"), { scale: 1.1 }, { scale: 1.14, duration: Math.max(0.2, T - 1.3), ease: "none", immediateRender: false }, S + 1.3);
    const w0 = k.word(seg, "euler");
    k.pop($("#s02-av"), w0 - 0.45, { from: 0.7, dur: 0.6 });
    const text = $("#s02-wm text");
    tl.fromTo(text, { strokeDashoffset: 2600, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.2, ease: "power2.inOut" }, w0 - 0.3);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.7, ease: "power1.inOut", immediateRender: false }, w0 + 0.55);
    tl.fromTo($("#s02-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.0, ease: "expo.out" }, w0 - 0.3);
    k.rise($("#s02-dek"), w0 + 0.6, { y: 14, dur: 0.8 });
    k.rise($("#s02-c1"), k.word(seg, "server") - 0.2, { y: 22, dur: 0.7, ease: "back.out(1.6)" });
    k.rise($("#s02-c2"), k.word(seg, "home") - 0.2, { y: 22, dur: 0.7, ease: "back.out(1.6)" });
    k.pop(["#s02-i-innernet", "#s02-i-quitter", "#s02-i-instants"].map((s) => $(s)), k.word(seg, "all") - 0.05, { from: 0.4, dur: 0.5, stagger: 0.14 });
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("euler") - 0.3, vol: 0.14 }];
  },
};
