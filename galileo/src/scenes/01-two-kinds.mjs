// 01 · Two kinds. The hook: galileo's real Sources page from the LOCAL RUN (10 Dec 2026),
// empty, filling with the two kinds of source as the narrator names them. Five captures of
// the same page cut into one another: the empty page, acme and its port typed, the acme row
// (on "apps"), ~/notes typed, the notes row (on "files"). SOURCES ticks 0, 1, 2 with them;
// each new row is ringed and named in the margin.

import { mount, ring, SOURCES } from "./_mount.mjs";

const FILES = ["a0-empty@2x.png", "a1-typed-acme@2x.png", "a2-acme@2x.png", "a3-typed-notes@2x.png", "a4-notes@2x.png"];

export default {
  id: "01",
  css: `
#s01 .mount .im1, #s01 .mount .im2, #s01 .mount .im3, #s01 .mount .im4 { opacity: 0; }
#s01 .callout-label { font-size: 32px; }
`,
  html(ctx) {
    const m = mount(ctx, FILES, SOURCES.CROP, SOURCES.M, { id: "s01-m" });
    const ra = ring(m, "s01-ra", [280, 386, 1160, 438], 6, 12);
    const rn = ring(m, "s01-rn", [280, 491, 1160, 545], 6, 12);
    const lx = ra.x1 + 64;
    const lead = (r, id) => `<path pathLength="100" id="${id}" d="M${r.x1} ${r.cy}L${lx - 14} ${r.cy}"/>`;
    return `${ctx.fig(1, "THE SOURCES PAGE · LOCAL RUN · 10 DEC 2026")}
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  ${ra.svg}${lead(ra, "s01-la")}
  ${rn.svg}${lead(rn, "s01-ln")}
</svg>
<div class="callout-label" id="s01-ta" style="left:${lx}px;top:${ra.cy - 20}px">an app, on a port</div>
<div class="callout-label" id="s01-tn" style="left:${lx}px;top:${rn.cy - 20}px">files, in a folder</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s01-m"), { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.02);
    // settle in, then hold still so the rings stay on their rows
    tl.fromTo($("#s01-m-cam"), { scale: 1.05, transformOrigin: "50% 70%" }, { scale: 1, duration: 2.6, ease: "power2.inOut" }, S);
    const cut = (i, at) => tl.fromTo($(`#s01-m .im${i}`), { opacity: 0 }, { opacity: 1, duration: 0.18, ease: "none" }, at);
    const apps = k.word(seg, "apps");
    const files = k.word(seg, "files");
    cut(1, S + 1.0);
    cut(2, apps - 0.15);
    cut(3, apps + 0.95);
    cut(4, files - 0.15);
    k.counter(apps - 0.1, "SOURCES", 1, 0.4);
    k.counter(files - 0.1, "SOURCES", 2, 0.4);
    k.draw([$("#s01-ra")], apps + 0.05, 0.55, 0, "power2.inOut");
    k.draw([$("#s01-la")], apps + 0.4, 0.3, 0, "power1.out");
    k.rise($("#s01-ta"), apps + 0.5, { y: 10, dur: 0.5 });
    k.draw([$("#s01-rn")], files + 0.05, 0.55, 0, "power2.inOut");
    k.draw([$("#s01-ln")], files + 0.4, 0.3, 0, "power1.out");
    k.rise($("#s01-tn"), files + 0.5, { y: 10, dur: 0.5 });
  },
  sfx(ctx) {
    const S = ctx.seg.start;
    const apps = ctx.word("apps");
    const files = ctx.word("files");
    return [
      { name: "keys", at: S + 0.45, vol: 0.22 },
      { name: "tick", at: apps - 0.15, vol: 0.22 },
      { name: "keys", at: apps + 0.45, vol: 0.2 },
      { name: "tick", at: files - 0.15, vol: 0.22 },
    ];
  },
};
