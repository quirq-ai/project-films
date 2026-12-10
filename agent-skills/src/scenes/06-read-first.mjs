// 06 · What the agent reads first. The README's two commands (README.md:17-18) type on a card;
// ~/.claude/skills/ underlines on "Code". Below, the live SKILL.md page on GitHub (signed out,
// 11 Dec 2026) with its frontmatter shown as a table: the name row ringed on "skill" (named
// like its folder, README.md:25), the description ringed on "description" (in context from
// the start), and the body bracketed on "request" (loaded when a request calls for it). The
// source is Claude Code's public skills page (code.claude.com/docs/en/skills, read 11 Dec 2026).

import { mount } from "./_mount.mjs";
import { termCss, termCard } from "./_term.mjs";

const CROP = { x: 337, y: 296, w: 1247, h: 369 };
const M = { x: 110, y: 442, w: 1240 };
const CARD = { x: 110, y: 206, w: 1240, padX: 30, font: 21 };
const CMD2 = 'ln -s "$PWD/agent-skills/skills/explainer-film" ~/.claude/skills/explainer-film';
const UNDER = "~/.claude/skills/";

export default {
  id: "06",
  css: `${termCss("#s06", { font: CARD.font, lh: 34, pad: 24, padX: CARD.padX })}
#s06 .cmds { left: ${CARD.x}px; top: ${CARD.y}px; width: ${CARD.w}px; }
#s06 .u2 { position: absolute; height: 3px; background: var(--link); transform-origin: 0 50%; }
#s06 .callout-label.r { left: 1386px; }
#s06 .src { position: absolute; left: 1386px; top: 812px; font: 400 15px/1.5 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--muted); white-space: nowrap; }
`,
  html(ctx) {
    const m = mount(ctx, "gh-skill-md@2x.png", CROP, M, { id: "s06-m" });
    const { X, Y } = m;
    const nameRow = [X(455), Y(373), X(1466), Y(410)];
    const descRow = [X(455), Y(410), X(1466), Y(494)];
    const body = [Y(518), Y(662)];
    const mid = (r) => Math.round((r[1] + r[3]) / 2);
    const bx = X(1478);
    const bodyMid = Math.round((body[0] + body[1]) / 2);
    // the underline under ~/.claude/skills/ in the second command ("$ " plus the command, 0.6 em a character)
    const cw = CARD.font * 0.6;
    const ux = CARD.x + 2 + CARD.padX + (2 + CMD2.indexOf(UNDER)) * cw;
    const uy = CARD.y + 2 + 56 + 24 + 34 * 2 - 5;
    return `${ctx.fig(3, "SKILL.md · LIVE, 11 DEC 2026")}
<div class="term cmds" id="s06-card">${termCard(ctx, "s06", { label: "README.md · USE A SKILL", lines: [["c", "git clone https://github.com/quirq-ai/agent-skills"], ["c", CMD2]] })}</div>
<div class="u2" id="s06-u" style="left:${Math.round(ux)}px;top:${uy}px;width:${Math.round(UNDER.length * cw)}px"></div>
<div class="rig" id="s06-rig" style="position:absolute;inset:0">
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <rect pathLength="100" id="s06-r1" x="${nameRow[0] - 6}" y="${nameRow[1] - 3}" width="${nameRow[2] - nameRow[0] + 12}" height="${nameRow[3] - nameRow[1] + 4}" rx="6"/>
  <path pathLength="100" id="s06-l1" d="M${nameRow[2] + 8} ${mid(nameRow)}L1374 ${mid(nameRow)}"/>
  <rect pathLength="100" id="s06-r2" x="${descRow[0] - 6}" y="${descRow[1] + 2}" width="${descRow[2] - descRow[0] + 12}" height="${descRow[3] - descRow[1] + 2}" rx="6"/>
  <path pathLength="100" id="s06-l2" d="M${descRow[2] + 8} ${mid(descRow) + 4}L1374 ${mid(descRow) + 4}"/>
  <path pathLength="100" id="s06-r3" d="M${bx - 10} ${body[0]}L${bx} ${body[0]}L${bx} ${body[1]}L${bx - 10} ${body[1]}"/>
  <path pathLength="100" id="s06-l3" d="M${bx} ${bodyMid}L1374 ${bodyMid}"/>
</svg>
<div class="callout-label r" id="s06-t1" style="top:${mid(nameRow) - 19}px">named like its folder</div>
<div class="callout-label r" id="s06-t2" style="top:${mid(descRow) - 34}px">the description: in<br>context from the start</div>
<div class="callout-label r" id="s06-t3" style="top:${bodyMid - 34}px">the rest, when a<br>request calls for it</div>
</div>
<div class="src" id="s06-src">CLAUDE CODE DOCS · SKILLS<br>code.claude.com/docs/en/skills<br>read 11 Dec 2026</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s06-card"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, S + 0.05);
    k.typeOn($("#s06-c0"), S + 0.15, 0.6);
    k.typeOn($("#s06-c1"), S + 0.62, 1.15);
    k.strike($("#s06-u"), k.word(seg, "Code") + 0.05, 0.45, 0);
    tl.fromTo($("#s06-m"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.3);
    tl.fromTo($("#s06-rig"), { scale: 1, transformOrigin: "40% 70%" }, { scale: 1.012, duration: T, ease: "none" }, S);
    const beats = [[k.word(seg, "skill") - 0.15, 1], [k.word(seg, "description") - 0.15, 2], [k.word(seg, "request") - 0.15, 3]];
    for (const [t, i] of beats) {
      k.draw([$(`#s06-r${i}`)], t, 0.6, 0, "power2.inOut");
      k.draw([$(`#s06-l${i}`)], t + 0.35, 0.3, 0, "power2.out");
      k.rise($(`#s06-t${i}`), t + 0.45, { y: 10, dur: 0.5 });
    }
    k.fade($("#s06-src"), k.word(seg, "agent"), 0.6);
  },
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.seg.start + 0.15, vol: 0.26 },
      { name: "keys", at: ctx.seg.start + 0.9, vol: 0.2 },
    ];
  },
};
