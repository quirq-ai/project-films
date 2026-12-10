// 06 · Saved. The plate "saved" (assets/plates/src/saved.mjs): lift the pen, and the calls run
// in order to IndexedDB, which draws on in the accent on "IndexedDB"; the browser's edge
// takes the accent on "browser"; on "Nothing" the way out is drawn shut beside the zero list
// (no fetch, XMLHttpRequest, WebSocket or sendBeacon in app.js or storage.js; 12 requests in
// the session, all GET, none with a body). The HUD's LOCAL · 0 · UPLOADS glows and locks.

import { plateCss } from "./_kit.mjs";

export default {
  id: "06",
  css: plateCss("06") + `
#s06 .plate-svg .K-wall { color: var(--link); }
#s06 .plate-svg .K-none { color: var(--link); }
#s06 .plate-svg .K-none text { fill: var(--ink); }
`,
  html(ctx) {
    return `${ctx.fig(3, "WHERE IT GOES")}
<div class="pw" id="s06-pw">${ctx.plate("saved")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const g = (n) => svg.querySelector(".K-" + n);
    const shapes = (n) => Array.from(g(n).querySelectorAll("path,circle,rect,polyline,line,ellipse"));
    k.drawPlate(svg, S, T, { acc: k.word(seg, "IndexedDB") - 0.15, lbl: 0.8, lblSpan: 1.6, mainSpread: 0.12, detSpread: 0.22, accSpread: 0.35 });
    tl.fromTo(el.querySelector("#s06-pw"), { scale: 1.015, transformOrigin: "50% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    k.draw(shapes("wall"), k.word(seg, "browser") - 0.2, 0.9, 0, "power2.inOut");
    const no = k.word(seg, "Nothing");
    k.draw(shapes("none"), no - 0.1, 0.45, 0, "power2.out");
    tl.fromTo(Array.from(g("none").querySelectorAll("text")), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: 0.09 }, no);
    k.pulseMeter(no, 1.8);
    k.lockHud(k.word(seg, "away"));
  },
  sfx(ctx) {
    return [{ name: "lock", at: ctx.word("away") + 0.02, vol: 0.3 }];
  },
};
