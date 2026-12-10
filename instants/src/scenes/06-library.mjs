// 06 · The library. The live Library page (10 Dec 2026), all 539 posts. At left, what its search
// reads, from the code (components/library/library-browser.tsx:44-49: title, hook, summary,
// write-up, tags and source file paths), each part arriving on its word. On "physics" the
// page cross-fades to the same page with "physics" typed (a second live capture): 5 of 539
// posts. On "five" a ring draws round that count and the HUD drops to 5.

import { mount } from "./_mount.mjs";

const CROP = { x: 318, y: 130, w: 1194, h: 750 };
const M = { x: 720, y: 212, w: 1040 };

export default {
  id: "06",
  css: `
#s06 .reads { position: absolute; left: 130px; top: 250px; width: 500px; }
#s06 .reads .h { font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); margin-bottom: 26px; }
#s06 .reads .r { height: 52px; display: flex; align-items: center; gap: 16px; font: 400 25px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--ink); }
#s06 .reads .r i { display: block; width: 18px; height: 2px; background: var(--link); }
#s06 .reads .code { margin-top: 26px; font: 400 14px/1.5 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--muted); }
#s06 .mount .im1 { opacity: 0; }
#s06 .glyph { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
#s06 .glyph path { stroke: var(--link); stroke-width: 2.4; fill: none; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 100 110; }
`,
  html(ctx) {
    const s = M.w / CROP.w;
    const lx = (x) => Math.round((x - CROP.x) * s), ly = (y) => Math.round((y - CROP.y) * s);
    const h = Math.round(CROP.h * s);
    const extra = `<svg class="callouts" viewBox="0 0 ${M.w} ${h}" width="${M.w}" height="${h}"><rect pathLength="100" id="s06-r" x="${lx(328) - 10}" y="${ly(398) - 8}" width="${lx(416) - lx(328) + 20}" height="${ly(413) - ly(398) + 16}" rx="12"/></svg>`;
    const m = mount(ctx, ["library@2x.png", "library-physics@2x.png"], CROP, M, { id: "s06-m", extra });
    // a bracket from the list into the search box (screen pixels)
    const bx = M.x + lx(328), by = M.y + ly(166);
    const glyph = `<svg class="glyph" viewBox="0 0 1920 1080"><path id="s06-arw" pathLength="100" d="M630 300C668 300 676 ${by} ${bx - 14} ${by}M${bx - 28} ${by - 11}L${bx - 13} ${by}L${bx - 28} ${by + 11}"/></svg>`;
    const row = (id, t) => `<div class="r" id="${id}"><i></i>${t}</div>`;
    return `${ctx.fig(3, "THE LIBRARY · LIVE 10 DEC 2026")}
<div class="reads"><div class="h" id="s06-h">THE SEARCH READS</div>${row("s06-a", "TITLE")}${row("s06-b", "HOOK")}${row("s06-c", "SUMMARY")}${row("s06-d", "WRITE-UP")}${row("s06-e", "TAGS")}${row("s06-f", "SOURCE FILE PATHS")}<div class="code" id="s06-code">components/library/<br>library-browser.tsx:44</div></div>
${glyph}
${m.html}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s06-m"), { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s06-m-cam"), { scale: 1.03, transformOrigin: "0% 0%" }, { scale: 1, duration: T, ease: "none" }, S);
    k.fade($("#s06-h"), S + 0.3, 0.5);
    const ti = k.word(seg, "titles");
    k.rise([$("#s06-a"), $("#s06-b"), $("#s06-c")], ti - 0.15, { y: 10, dur: 0.5, stagger: 0.12 });
    k.rise($("#s06-d"), k.word(seg, "write-ups") - 0.1, { y: 10, dur: 0.5 });
    k.rise($("#s06-e"), k.word(seg, "tags") - 0.1, { y: 10, dur: 0.5 });
    const fp = k.word(seg, "file");
    k.rise($("#s06-f"), fp - 0.1, { y: 10, dur: 0.5 });
    k.draw([$("#s06-arw")], fp + 0.25, 0.6, 0, "power2.inOut");
    k.fade($("#s06-code"), fp + 0.5, 0.5);
    // "physics" typed: the second capture comes up over the first
    const ph = k.word(seg, "physics");
    tl.fromTo($("#s06-m .im1"), { opacity: 0 }, { opacity: 1, duration: 0.45, ease: "power1.inOut" }, ph - 0.1);
    const five = k.word(seg, "five");
    k.draw([$("#s06-r")], five - 0.2, 0.55, 0, "power2.inOut");
    k.counter(five, "POSTS · PHYSICS", 5, 0.5);
  },
  sfx(ctx) {
    return [{ name: "keys", at: ctx.word("physics") - 0.3, vol: 0.12 }, { name: "tick", at: ctx.word("five"), vol: 0.16 }];
  },
};
