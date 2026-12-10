// 04 · A post. Three slides of one live post, Solar Claude Observatory
// (instants.quirq.dev/p/solar-claude, captured 10 Dec 2026): a table, a chart and the
// timeline. On "source" rings draw round the two doc sources the slides name
// (docs/fly-lab-implementation.md, docs/fly-space-failures.md); on "git" round the timeline's
// source, .git (FACTS.md: the record's src ids s2, s4 and git).

import { mount } from "./_mount.mjs";

// The slide on the post page, 1x capture pixels (solar-sN.png, 1600 x 1000).
const SLIDE = { x: 328, y: 64, w: 568, h: 709 };
// The "Source:" chip on each slide (page pixels): x0, x1, y0, y1.
const CHIPS = { "solar-s3": [572, 812], "solar-s5": [596, 812], "solar-s6": [726, 812] };
const MW = 440, GAP = 76, Y = 222;
const X0 = Math.round((1920 - 3 * MW - 2 * GAP) / 2);

export default {
  id: "04",
  css: `
#s04 .callouts { pointer-events: none; }
#s04 .lab { position: absolute; top: 808px; width: ${MW}px; text-align: center; font: italic var(--serif-w) 28px/1.2 var(--serif); color: var(--link); }
#s04 .lab b { display: block; margin-top: 8px; font: 400 15px/1 "JetBrains Mono", monospace; font-style: normal; letter-spacing: 3px; color: var(--muted); }
`,
  html(ctx) {
    const files = ["solar-s3", "solar-s5", "solar-s6"];
    let out = ctx.fig(1, "A POST · INSTANTS.QUIRQ.DEV/P/SOLAR-CLAUDE · LIVE 10 DEC 2026");
    let rings = "";
    files.forEach((f, i) => {
      const M = { x: X0 + i * (MW + GAP), y: Y, w: MW };
      const m = mount(ctx, `${f}@2x.png`, SLIDE, M, { id: `s04-m${i + 1}` });
      out += m.html;
      const [a, b] = CHIPS[f];
      rings += `<rect pathLength="100" class="s04-ring${i === 2 ? "g" : ""}" x="${m.X(a) - 7}" y="${m.Y(722) - 7}" width="${m.X(b) - m.X(a) + 14}" height="${m.Y(743) - m.Y(722) + 14}" rx="12"/>`;
    });
    const lx = (i) => X0 + i * (MW + GAP);
    return `${out}
<svg class="callouts" viewBox="0 0 1920 1080">${rings}</svg>
<div class="lab" id="s04-l1" style="left:${lx(0)}px">names its source<b>s2 · A DOC IN THE FOLDER</b></div>
<div class="lab" id="s04-l2" style="left:${lx(1)}px">names its source<b>s4 · ANOTHER DOC</b></div>
<div class="lab" id="s04-l3" style="left:${lx(2)}px">straight from git<b>16 COMMITS · 5 MILESTONES</b></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    [1, 2, 3].forEach((n, i) => {
      tl.fromTo($(`#s04-m${n}`), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05 + i * 0.16);
      tl.fromTo($(`#s04-m${n}-cam`), { scale: 1.05, transformOrigin: "50% 100%" }, { scale: 1, duration: T, ease: "none" }, S);
    });
    const src = k.word(seg, "source");
    k.draw(Array.from(el.querySelectorAll(".s04-ring")), src - 0.2, 0.6, 0.18, "power2.inOut");
    k.rise([$("#s04-l1"), $("#s04-l2")], src + 0.1, { y: 12, dur: 0.6, stagger: 0.15 });
    const git = k.word(seg, "git");
    k.draw(Array.from(el.querySelectorAll(".s04-ringg")), git - 0.3, 0.6, 0, "power2.inOut");
    k.rise($("#s04-l3"), git - 0.05, { y: 12, dur: 0.6 });
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("source") - 0.2, vol: 0.14 }, { name: "pencil", at: ctx.word("git") - 0.3, vol: 0.14 }];
  },
};
