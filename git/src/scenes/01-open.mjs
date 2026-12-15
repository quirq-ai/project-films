// 01 · What did Git just write? The lab's first commit (lab/out.txt, step 1) typed in a
// terminal, beside the store: 256 closed drawers. The question lands on "write", as a stamp on
// the cabinet with an arrow from the command. The drawers stay shut until chapter I.

import { termCss, termCard } from "./_term.mjs";
import { CAB, box } from "./_mount.mjs";

const C = { x: 116, y: 318, w: 760 };
const LINES = [
  ["c", "git add README src/main.c"],
  ["c", 'git commit -m "First commit"'],
  ["o", "[main (root-commit) 91c3c7a] First commit"],
  ["o2", " 2 files changed, 5 insertions(+)"],
  ["o2", " create mode 100644 README"],
  ["o2", " create mode 100644 src/main.c"],
];

export default {
  id: "01",
  css: `${termCss("#s01", { font: 23, lh: 40, pad: 26, padX: 32 })}
#s01 .a-term { left: ${C.x}px; top: ${C.y}px; width: ${C.w}px; }
#s01 .pw { position: absolute; ${box(CAB)}; }
#s01 .ask { position: absolute; left: 1266px; top: 372px; width: 260px; height: 260px; border-radius: 50%; border: 4px solid var(--link); background: var(--bg); box-shadow: 0 30px 60px -24px rgba(28,27,24,.45); display: grid; place-items: center; font: var(--display-w) 220px/1 var(--display); color: var(--link); }
#s01 .ask span { transform: translateY(4px); }
`,
  html(ctx) {
    return `<div class="pw" id="s01-pw">${ctx.plate("cabinet")}</div>
<div class="term a-term" id="s01-t">${termCard(ctx, "s01", { label: "LOCAL RUN · A NEW REPOSITORY", lines: LINES })}</div>
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080"><path pathLength="100" id="s01-a" d="M${C.x + C.w + 14} 502H1246M1226 490L1246 502L1226 514"/></svg>
<div class="ask" id="s01-q" data-layout-allow-overlap><span data-layout-allow-overlap>?</span></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const svg = $(".plate-svg");
    svg.querySelectorAll(".K").forEach((g) => (g.style.display = "none"));
    k.drawPlate(svg, S, T, { lbl: 1.2, mainSpread: 0.16, detSpread: 0.2 });
    tl.fromTo($("#s01-pw"), { scale: 1.03, transformOrigin: "50% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    tl.fromTo($("#s01-t"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }, S + 0.03);
    k.typeOn($("#s01-c0"), S + 0.12, 0.4);
    const c = k.word(seg, "commit") - 0.55;
    tl.fromTo($("#s01-l1"), { opacity: 0 }, { opacity: 1, duration: 0.05, ease: "none" }, c);
    k.typeOn($("#s01-c1"), c + 0.03, 0.75);
    const out = [2, 3, 4, 5].map((i) => $("#s01-l" + i));
    tl.fromTo(out, { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none", stagger: 0.1 }, k.word(seg, "saved") - 0.15);
    k.draw([$("#s01-a")], k.word(seg, "did") - 0.1, 0.6, 0);
    k.pop($("#s01-q"), k.word(seg, "just") - 0.05, { from: 0.5, dur: 0.6 });
  },
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.seg.start + 0.15, vol: 0.2 },
      { name: "keys", at: ctx.word("commit") - 0.5, vol: 0.24 },
      { name: "seal", at: ctx.word("just"), vol: 0.24 },
    ];
  },
};
