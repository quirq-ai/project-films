// 11 · On GitHub today (FIG. 7). Real output of two anonymous reads of the public repository
// (no sign-in, a scratch HOME, no stored credentials; FACTS.md: card-today and its re-checks),
// dated in the bars (UTC). One read, one card: git ls-remote lists two branches, main and the
// branch pull request #1 came from; the README's index on main, in a second card that rises
// before "from", says 0 projects. The pair is bracketed on "two branches", main underlined on
// "main", the other on "pull request", and "0 projects" on "no projects".

import { termCss, termBody, bar, geometry } from "./_term.mjs";

const WHEN = "10 DEC 2026, 23:42 UTC"; // the last read before the render (FACTS.md)
const LA = [
  ["c", "git ls-remote --heads https://github.com/quirq-ai/library"],
  ["o", "4e0cce24fede4dc1b8936354b1f56ff3282e90bc\trefs/heads/claude/project-thread-152nwx"],
  ["o", "39b1c595371bdd3c58bbe0bc51b6eb6c34e0f606\trefs/heads/main"],
];
const LB = [
  ["c", "curl -s https://raw.githubusercontent.com/quirq-ai/library/main/README.md | sed -n '/index:start/,/index:end/p'"],
  ["o", "<!-- index:start -->"],
  ["o", "0 projects, 0 KB of files copied, most recently changed upstream first."],
  ["g", ""],
  ["o", "| Project | What it is | Kept as | License | Size | Upstream commit | Updated |"],
  ["o", "| --- | --- | --- | --- | --- | --- | --- |"],
  ["o", "<!-- index:end -->"],
];
const TA = { x: 118, y: 222, w: 1384, lh: 34, pad: 22, gap: 16 };
const GA = geometry(TA, LA);
const TB = { ...TA, y: TA.y + GA.H + 40 };
const GB = geometry(TB, LB);
const BX = TA.x + TA.w + 16;
const BAR = bar(`LIVE · GITHUB · NO SIGN-IN · <b>${WHEN}</b>`);

export default {
  id: "11",
  css: `${termCss("#s11", { font: 19, lh: TA.lh, pad: TA.pad, padX: 30, gap: TA.gap })}
#s11 .t1 { left: ${TA.x}px; top: ${TA.y}px; width: ${TA.w}px; height: ${GA.H}px; }
#s11 .t2 { left: ${TB.x}px; top: ${TB.y}px; width: ${TB.w}px; height: ${GB.H}px; }
#s11 .body { tab-size: 8; }
#s11 .lab { left: ${BX + 54}px; }
`,
  html(ctx) {
    const yA = Math.round((GA.mid(1) + GA.mid(2)) / 2), yB = GB.mid(2);
    return `${ctx.fig(7, "ON GITHUB TODAY")}
<div class="term t1" id="s11-term">${BAR}<div class="body">${termBody(ctx, "s11a", LA, { 1: "refs/heads/claude/project-thread-152nwx", 2: "refs/heads/main" })}</div></div>
<div class="term t2" id="s11-term2">${BAR}<div class="body">${termBody(ctx, "s11b", LB, { 2: "0 projects" })}</div></div>
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <path pathLength="100" id="s11-bA" d="M${BX - 8} ${GA.top(1) + 4}H${BX}V${GA.top(2) + TA.lh - 4}H${BX - 8}"/><path pathLength="100" id="s11-kA" d="M${BX + 4} ${yA}H${BX + 42}"/>
  <path pathLength="100" id="s11-kB" d="M${BX - 8} ${yB}H${BX + 42}"/>
</svg>
<div class="callout-label lab" id="s11-nA" style="top:${yA - 18}px">two branches</div>
<div class="callout-label lab" id="s11-nB" style="top:${yB - 18}px">no projects yet</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s11-term"), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.03);
    k.typeOn($("#s11a-c0"), S + 0.15, 0.6);
    tl.fromTo([$("#s11a-l1"), $("#s11a-l2")], { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: 0.1 }, S + 0.85);
    const two = k.word(seg, "two");
    k.draw([$("#s11-bA"), $("#s11-kA")], two - 0.05, 0.4, 0.2, "power2.inOut");
    k.rise($("#s11-nA"), two + 0.25, { y: 8, dur: 0.5 });
    k.strike($("#s11a-u2"), k.word(seg, "main") - 0.05, 0.45, 0);
    k.strike($("#s11a-u1"), k.word(seg, "pull") - 0.05, 0.6, 0);
    // the index on main, in its own card
    const c4 = k.word(seg, "from") - 0.55;
    tl.fromTo($("#s11-term2"), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, c4 - 0.2);
    k.typeOn($("#s11b-c0"), c4, 0.6);
    tl.fromTo([1, 2, 4, 5, 6].map((i) => $("#s11b-l" + i)), { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none", stagger: 0.05 }, c4 + 0.7);
    const no = k.word(seg, "no");
    k.strike($("#s11b-u2"), no - 0.05, 0.45, 0);
    k.draw([$("#s11-kB")], no + 0.15, 0.3, 0, "power2.out");
    k.rise($("#s11-nB"), no + 0.3, { y: 8, dur: 0.5 });
  },
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.seg.start + 0.14, vol: 0.26 },
      { name: "keys", at: ctx.word("from") - 0.55, vol: 0.22 },
    ];
  },
};
