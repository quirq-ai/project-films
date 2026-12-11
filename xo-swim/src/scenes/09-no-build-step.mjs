// 09 · No build step. The plate "serve" (assets/plates/src/serve.mjs). On "build" the note
// "no build step, no npm, no CDN" (README.md:15); on "plain" the app's files list on: one
// index.html, 3 CSS files, 25 ES modules, serve.py. On "Python" serve.py, 286 lines of the
// standard library (serve.py:24, wc -l), with the browser above it: pages down, /api/* up.
// On "guarding" the guard in the accent: only pages it served, and never the routes that
// expose secrets, raw files or file writes (serve.py:16-22, 75-88). On "API" XO Space's API
// at XO_API, default 127.0.0.1:5002, live events relayed unbuffered (serve.py:8-9, 37-40).

import { plateCss } from "./_kit.mjs";

export default {
  id: "09",
  css: plateCss("09") + `
#s09 .plate-svg .K-guard { color: var(--link); }
#s09 .plate-svg .K-guard text { fill: var(--link); }
#s09 .plate-svg .K-files text.serif-i { fill: var(--ink); }
`,
  html(ctx) {
    return `${ctx.fig(8, "NO BUILD STEP")}
<div class="pw" id="s09-pw">${ctx.plate("serve")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const g = (n) => svg.querySelector(".K-" + n);
    const shapes = (n) => Array.from(g(n).querySelectorAll("path,circle,rect,polyline,line,ellipse"));
    const texts = (n) => Array.from(g(n).querySelectorAll("text"));
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.3, lblSpan: 0.4, mainSpread: 0.05, detSpread: 0.05 });
    tl.fromTo(el.querySelector("#s09-pw"), { scale: 1.015, transformOrigin: "50% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    // no build step
    const ft = texts("files");
    const note = ft[ft.length - 1];
    const b = k.word(seg, "build") - 0.2;
    k.draw(shapes("nob"), b, 0.5, 0, "power2.out");
    tl.fromTo(note, { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" }, b + 0.15);
    // plain files: HTML and modules
    const p = k.word(seg, "plain") - 0.2;
    k.draw(shapes("files"), p, 0.4, 1.4, "power2.out");
    tl.fromTo(ft.slice(0, -1), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: 0.28 }, p + 0.1);
    // one small Python server
    const py = k.word(seg, "Python") - 0.3;
    k.draw(shapes("srv"), py, 0.45, 0.9, "power2.out");
    tl.fromTo(texts("srv"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: 0.07 }, py + 0.2);
    // guarding
    const gd = k.word(seg, "guarding") - 0.15;
    k.draw(shapes("guard"), gd, 0.4, 0.3, "power2.out");
    tl.fromTo(texts("guard"), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.2 }, gd + 0.25);
    // the API
    const api = k.word(seg, "API") - 0.25;
    k.draw(shapes("api"), api, 0.4, 0.5, "power2.out");
    tl.fromTo(texts("api"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: 0.08 }, api + 0.2);
  },
};
