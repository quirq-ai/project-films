// 04 · One skill so far. The live repository page (github.com/quirq-ai/agent-skills, signed
// out, 11 Dec 2026): branch main, the file list, the README and its table of skills. The
// count lands on "one" with the table's single row ringed; the skill's folder is ringed on
// "folder", and the skills/ in its path underlined on "skills" (README.md:3-9).

import { mount } from "./_mount.mjs";

const CROP = { x: 192, y: 262, w: 904, h: 604 };
const M = { x: 470, y: 212, w: 984 };

export default {
  id: "04",
  css: `
#s04 .cap { left: 112px; top: 452px; bottom: auto; width: 320px; }
#s04 .cap-title { font-size: 46px; }
#s04 .cap-line { font-size: 25px; max-width: 320px; }
#s04 .callout-label.l { right: ${1920 - 446}px; text-align: right; }
#s04 .callout-label.r { left: 1494px; }
`,
  html(ctx) {
    const m = mount(ctx, "gh-repo@2x.png", CROP, M, { id: "s04-m" });
    const { X, Y, s } = m;
    // capture pixels (1x) of what the narrator names
    const row = [X(226), Y(791), X(1062), Y(852)]; // the table's one row
    const dir = [X(203), Y(371), X(364), Y(395)]; // skills/explainer-film in the file list
    const sk = [X(235), X(283), Y(392)]; // "skills/" in that row
    const rowMid = Math.round((row[1] + row[3]) / 2), dirMid = Math.round((dir[1] + dir[3]) / 2);
    return `${ctx.fig(1, "THE REPOSITORY · LIVE, 11 DEC 2026")}
<div class="rig" id="s04-rig" style="position:absolute;inset:0">
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <rect pathLength="100" id="s04-c1" x="${row[0] - 6}" y="${row[1] - 4}" width="${row[2] - row[0] + 12}" height="${row[3] - row[1] + 8}" rx="8"/>
  <path pathLength="100" id="s04-l1" d="M${row[2] + 8} ${rowMid}L1482 ${rowMid}"/>
  <rect pathLength="100" id="s04-c2" x="${dir[0] - 8}" y="${dir[1] - 6}" width="${dir[2] - dir[0] + 16}" height="${dir[3] - dir[1] + 12}" rx="8"/>
  <path pathLength="100" id="s04-l2" d="M${dir[0] - 10} ${dirMid}L458 ${dirMid}"/>
  <path pathLength="100" id="s04-c3" d="M${sk[0]} ${sk[2]}L${sk[1]} ${sk[2]}"/>
</svg>
<div class="callout-label r" id="s04-t1" style="top:${rowMid - 19}px">one skill, so far</div>
<div class="callout-label l" id="s04-t2" style="top:${dirMid - 19}px">a folder of its own</div>
<div class="callout-label l" id="s04-t3" style="top:${dirMid + 23}px">under skills/</div>
</div>
${ctx.cap("s04c", { big: "1", unit: "SKILL", title: "explainer-film", line: "counted on main, 11 Dec 2026" })}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s04-m"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s04-rig"), { scale: 1, transformOrigin: "60% 50%" }, { scale: 1.015, duration: T, ease: "none" }, S);
    const one = k.word(seg, "one") - 0.15;
    k.capBlock("s04c", one - 0.1);
    const beats = [[one, 1], [k.word(seg, "folder") - 0.15, 2], [k.word(seg, "skills") - 0.15, 3]];
    for (const [t, i] of beats) {
      k.draw([$(`#s04-c${i}`)], t, i === 3 ? 0.4 : 0.6, 0, "power2.inOut");
      if (i < 3) k.draw([$(`#s04-l${i}`)], t + 0.35, 0.35, 0, "power2.out");
      k.rise($(`#s04-t${i}`), t + (i === 3 ? 0.25 : 0.5), { y: 10, dur: 0.5 });
    }
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("one") - 0.1, vol: 0.18 }];
  },
};
