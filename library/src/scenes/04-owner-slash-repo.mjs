// 04 · Owner slash repo (FIG. 1). The slug plate: a project on GitHub (the README's own
// example, google-research/timesfm, README.md:9) and the library's branches, main, attic and
// one per project. The accent tag and its arrow ("the same name") land on "name"; the owner
// and repo halves of the tag are marked on "owner" and "repo". Then the README's command to
// get one project (README.md:22, copied exactly) rises on "Clone"; --single-branch and
// -b <owner>/<repo> are underlined on "one branch", and the README's warning (README.md:25)
// follows as a callout.

import { plateAt, plateCss, termCss, bar } from "./_term.mjs";

const PL = plateAt(110);
const X = (x) => Math.round(PL.x + x * PL.s);
const Y = (y) => Math.round(PL.y + y * PL.s);
// the accent tag's text: x 994, baseline 364, JetBrains Mono 25 px (advance 15 px), 0.9 on screen
const CH = 15;
const OW = { x0: X(994), x1: X(994 + 15 * CH) }; // google-research
const RP = { x0: X(994 + 16 * CH), x1: X(994 + 23 * CH) }; // timesfm
const UY = Y(374);
const CMD = "git clone --single-branch --depth 1 -b <owner>/<repo> https://github.com/quirq-ai/library.git <repo>";
const CW = Math.round(CMD.length * 12 + 64); // 20 px mono: 12 px a character
const CX = Math.round((1920 - CW) / 2), CY = 676;

export default {
  id: "04",
  css: `${plateCss("#s04", PL)}
${termCss("#s04", { font: 20, lh: 34, pad: 18, padX: 32 })}
#s04 .plate-svg .K-same text { fill: var(--link); }
#s04 .term { left: ${CX}px; top: ${CY}px; width: ${CW}px; }
#s04 .mk { position: absolute; height: 3px; background: var(--link); transform-origin: 0 50%; }
#s04 .mkl { position: absolute; font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--link); }
#s04 .warn { left: ${CX + 4}px; top: ${CY + 152}px; }
`,
  html(ctx) {
    const e = ctx.esc;
    const parts = CMD.split(/(--single-branch|-b <owner>\/<repo>)/);
    let n = 0;
    const body = parts.map((s) => (s === "--single-branch" || s === "-b <owner>/<repo>" ? `<span class="hl">${e(s)}<u id="s04-u${n++}"></u></span>` : e(s))).join("");
    return `${ctx.fig(1, "BRANCH NAME = GITHUB SLUG")}
<div class="pw" id="s04-pw">${ctx.plate("slug")}</div>
<div class="mk" id="s04-mo" style="left:${OW.x0}px;top:${UY}px;width:${OW.x1 - OW.x0}px"></div>
<div class="mkl" id="s04-lo" style="left:${OW.x0}px;top:${UY + 10}px">OWNER</div>
<div class="mk" id="s04-mr" style="left:${RP.x0}px;top:${UY}px;width:${RP.x1 - RP.x0}px"></div>
<div class="mkl" id="s04-lr" style="left:${RP.x0}px;top:${UY + 10}px">REPO</div>
<div class="term" id="s04-term">${bar("README.md · GET A PROJECT")}<div class="body"><div class="ln">${body}</div></div></div>
<div class="callout-label warn" id="s04-warn">just that one branch: never clone the whole library</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const svg = el.querySelector(".plate-svg");
    const nm = k.word(seg, "name");
    k.drawPlate(svg, S, T, { acc: nm - 0.15, lbl: 0.7, mainSpread: 0.2, detSpread: 0.25, lblSpan: 1.0 });
    tl.fromTo(Array.from(svg.querySelectorAll(".K-same text")), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, nm + 0.25);
    k.strike($("#s04-mo"), k.word(seg, "owner") - 0.05, 0.45, 0);
    k.fade($("#s04-lo"), k.word(seg, "owner") + 0.1, 0.35);
    k.strike($("#s04-mr"), k.word(seg, "repo") - 0.1, 0.4, 0);
    k.fade($("#s04-lr"), k.word(seg, "repo") + 0.05, 0.35);
    // the README's command, then its two flags, then the warning
    k.rise($("#s04-term"), k.word(seg, "Clone") - 0.2, { y: 18, dur: 0.6 });
    k.strike($("#s04-u0"), k.word(seg, "one") - 0.05, 0.4, 0);
    k.strike($("#s04-u1"), k.word(seg, "branch", 1) - 0.05, 0.4, 0);
    k.rise($("#s04-warn"), k.word(seg, "project") - 0.1, { y: 8, dur: 0.5 });
  },
};
