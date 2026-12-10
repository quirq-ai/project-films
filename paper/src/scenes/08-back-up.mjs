// 08 · Back up. First the real Export menu from the session (e1-menu: "Save note as image PNG"
// and "Back up all notes JSON", index.html:57), the button ringed on "export" and the backup
// item on "backup", then the toast the click raised (e2-toast: "Notebook backup downloaded.
// Keep it somewhere safe.", app.js:370). On "one" the two screens step aside and the plate
// "backup" (assets/plates/src/backup.mjs) draws the file the session downloaded: the notebook,
// then the note on "note", its 50 strokes on "stroke", and all 612 points on "point".

import { mount, plateCss } from "./_kit.mjs";

const C1 = { x: 1250, y: 22, w: 320, h: 154 }, M1 = { x: 560, y: 290, w: 640 };
const C2 = { x: 745, y: 886, w: 385, h: 62 }, M2 = { x: 600, y: 650, w: 560 };
const s1 = M1.w / C1.w;
const X1 = (x) => +(M1.x + (x - C1.x) * s1).toFixed(1), Y1 = (y) => +(M1.y + (y - C1.y) * s1).toFixed(1);

export default {
  id: "08",
  css: plateCss("08") + `
#s08 .ins { position: absolute; inset: 0; transform-origin: ${M1.x}px ${M1.y}px; }
#s08 .ins .callouts { position: absolute; left: 0; top: 0; }
#s08 .plate-svg .K-point { color: var(--link); }
#s08 .plate-svg .K-point text { fill: var(--link); }
`,
  html(ctx) {
    const menu = mount(ctx, "e1-menu@2x.png", C1, M1, { id: "s08-m1" });
    const toast = mount(ctx, "e2-toast@2x.png", C2, M2, { id: "s08-m2" });
    const rr = (id, x0, y0, x1, y1, r) => `<rect pathLength="100" class="cp" id="${id}" x="${X1(x0)}" y="${Y1(y0)}" width="${(X1(x1) - X1(x0)).toFixed(1)}" height="${(Y1(y1) - Y1(y0)).toFixed(1)}" rx="${r}"/>`;
    return `${ctx.fig(5, "BACK UP · LIVE, 10 DEC 2026")}
<div class="pw" id="s08-pw">${ctx.plate("backup")}</div>
<div class="ins" id="s08-ins">${menu.html}
${toast.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  ${rr("s08-c1", 1401, 28.5, 1518, 70.5, 22)}
  ${rr("s08-c2", 1285, 117, 1511, 163, 14)}
</svg></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    tl.fromTo($("s08-m1"), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.02);
    k.draw([$("s08-c1")], k.word(seg, "export") - 0.1, 0.45, 0, "power2.out");
    k.draw([$("s08-c2")], k.word(seg, "backup") - 0.1, 0.45, 0, "power2.out");
    tl.fromTo($("s08-m2"), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }, k.word(seg, "backup") + 0.35);
    // step aside for the file
    const t2 = k.word(seg, "one") - 0.4;
    tl.fromTo([$("s08-c1"), $("s08-c2")], { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, t2 - 0.1);
    tl.fromTo($("s08-ins"), { x: 0, y: 0, scale: 1, transformOrigin: "560px 290px" }, { x: -420, y: -70, scale: 0.78, transformOrigin: "560px 290px", duration: 0.8, ease: "power3.inOut" }, t2);
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, t2 + 0.15, S + T - t2 - 0.15, { acc: false, lbl: 0.35, lblSpan: 0.8, mainSpread: 0.08, detSpread: 0.1 });
    const g = (n) => svg.querySelector(".K-" + n);
    const reveal = (n, at) => {
      const els = Array.from(g(n).children);
      const boxes = els.filter((e) => e.tagName === "rect");
      k.draw(boxes, at, 0.5, 0, "power2.inOut");
      tl.fromTo(els.filter((e) => e.tagName === "text"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: 0.08 }, at + 0.15);
      return els.filter((e) => e.tagName === "path");
    };
    reveal("note", k.word(seg, "note") - 0.15);
    reveal("stroke", k.word(seg, "stroke") - 0.15);
    const dots = reveal("point", k.word(seg, "point") - 0.2);
    tl.fromTo(dots, { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none", stagger: 0.016 }, k.word(seg, "point") - 0.05);
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("export") - 0.05, vol: 0.18 },
      { name: "pencil", at: ctx.word("one") - 0.2, vol: 0.14 },
    ];
  },
};
