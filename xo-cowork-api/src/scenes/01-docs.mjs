// 01 · The docs page. The hook: the service's own interactive docs (FastAPI's /docs, a local
// run of a scratch copy on 10 Dec 2026) rise at once. On "XO Space" a small engraved label for
// XO Space appears at the left, and on "runs" an arrow goes from it to the docs; on "service"
// the page's own title is underlined. On "list" a bracket marks the routes and the caption
// block counts the paths in the docs up to 155 (175 operations), landing on "routes".

import { mount } from "./_cw.mjs";

const CROP = { x: 70, y: 28, w: 1000, h: 628 };
const M = { x: 790, y: 200, w: 1020 };

export default {
  id: "01",
  css: `
#s01 .scam { transform-origin: 0% 0%; }
#s01 .xs { position: absolute; left: 150px; top: 236px; display: flex; flex-direction: column; gap: 10px; padding: 18px 28px 20px; border: 2px solid var(--ink); border-radius: 12px; background: var(--surface); box-shadow: 0 18px 40px -26px rgba(28,27,24,.45); }
#s01 .xs b { font: 500 22px/1 "JetBrains Mono", monospace; letter-spacing: 6px; color: var(--ink); }
#s01 .xs i { font: italic var(--serif-w) 27px/1 var(--serif); color: var(--muted); }
#s01 .callouts .ink { stroke: var(--ink); stroke-width: 2; }
`,
  html(ctx) {
    // in the screenshot's own pixels: the title's underline and a bracket on the auth routes
    const inner = `<path pathLength="100" id="s01-ul" d="M88 99L354 99"/>
<path pathLength="100" id="s01-br" d="M88 261L79 261L79 572L88 572"/>`;
    const m = mount(ctx, "docs@2x.png", CROP, M, { id: "s01m", srcW: 1600, srcH: 1000, inner });
    const ty = m.Y(78);
    return `${m.html}
<div class="xs" id="s01-xs"><b>XO SPACE</b><i>its front end</i></div>
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <path pathLength="100" class="ink" id="s01-ar" d="M372 300C540 300 600 ${ty} 754 ${ty}"/>
  <path pathLength="100" class="ink" id="s01-ah" d="M742 ${ty - 8}L755 ${ty}L742 ${ty + 8}"/>
</svg>
${ctx.cap("s01c", { big: "155", unit: "PATHS", title: "in its own docs page", line: "175 operations, from a local run on 10 Dec 2026" })}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const W = (w, n) => k.word(seg, w, n);

    // the real docs page, at once
    tl.fromTo($("#s01m"), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S + 0.05);
    k.camera($("#s01m-cam"), S, T, { from: { scale: 1.035, x: 0, y: 6 }, mid: { scale: 1, x: 0, y: 0 }, to: { scale: 1.018, x: 0, y: -4 }, settle: 1.3 });

    // behind XO Space
    tl.fromTo($("#s01-xs"), { opacity: 0, x: -16 }, { opacity: 1, x: 0, duration: 0.6, ease: "power3.out" }, W("XO") - 0.1);
    // runs one local service
    k.draw([$("#s01-ar"), $("#s01-ah")], W("runs") - 0.1, 0.7, 0.45, "power2.inOut");
    k.draw([$("#s01-ul")], W("service") - 0.1, 0.55, 0, "power2.out");

    // and its docs list over a hundred and fifty routes
    const ls = W("list");
    k.draw([$("#s01-br")], ls - 0.1, 0.6, 0, "power2.inOut");
    k.capBlock("s01c", ls - 0.35);
    k.countUp("#s01c-big", ls - 0.2, 1.5, 0, 155);
  },
  sfx(ctx) {
    return [
      { name: "page", at: ctx.seg.start + 0.05, vol: 0.16 },
      { name: "pencil", at: ctx.word("runs") - 0.1, vol: 0.1 },
      { name: "tick", at: ctx.word("routes") - 0.05, vol: 0.14 },
    ];
  },
};
