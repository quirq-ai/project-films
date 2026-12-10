// 07 · Every answer kept. The live "Browse answers" page (captured 10 Dec 2026): real
// MMLU-Pro questions, each with its right answer and every model's pick, green right and red
// wrong. The caption block on the right counts the questions; callouts land on "model" (each
// model's pick) and "kept" (a question every model missed).

import { mount } from "./_mount.mjs";

const CROP = { x: 140, y: 550, w: 1160, h: 662 };
const M = { x: 130, y: 236, w: 1079 };

export default {
  id: "07",
  css: `
#s07 .rig { position: absolute; inset: 0; transform-origin: 670px 540px; }
#s07 .callout-label { left: 1244px; }
#s07 .cap { left: 1244px; width: 560px; }
#s07 .cap-line { font-size: 28px; max-width: 556px; }
`,
  html(ctx) {
    const m = mount(ctx, "answers@2x.png", CROP, M, { id: "s07-m" });
    const { X, Y } = m;
    const r1 = [X(966), Y(564), X(1284), Y(598)];
    const r3 = [X(926), Y(712), X(1284), Y(746)];
    const mid = (r) => Math.round((r[1] + r[3]) / 2);
    const box = (id, r) => `<rect pathLength="100" id="${id}" x="${r[0]}" y="${r[1]}" width="${r[2] - r[0]}" height="${r[3] - r[1]}" rx="10"/>`;
    const lead = (id, r) => `<path pathLength="100" id="${id}" d="M${r[2] + 4} ${mid(r)}L1232 ${mid(r)}"/>`;
    return `${ctx.fig(6, "EVERY ANSWER · LIVE, 10 DEC 2026")}
<div class="rig" id="s07-rig">
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  ${box("s07-c1", r1)}${lead("s07-l1", r1)}
  ${box("s07-c2", r3)}${lead("s07-l2", r3)}
</svg>
<div class="callout-label" id="s07-t1" style="top:${mid(r1) - 18}px">each model's pick,<br>green right, red wrong</div>
<div class="callout-label" id="s07-t2" style="top:${mid(r3) - 18}px">here every pick is C;<br>the answer is G</div>
</div>
${ctx.cap("s07c", { big: "2,000", unit: "QUESTIONS", title: "Every answer kept", line: "MMLU-Pro, the same for every model: 18,000 answers graded, 10 Dec 2026." })}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s07-m"), { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s07-rig"), { scale: 1 }, { scale: 1.014, duration: T, ease: "none" }, S);
    k.capBlock("s07c", k.word(seg, "two") - 0.45);
    const beats = [["model", 1], ["kept", 2]];
    for (const [w, i] of beats) {
      const t = k.word(seg, w) - (i === 2 ? 0.45 : 0.15);
      k.draw([$(`#s07-c${i}`)], t, 0.6, 0, "power2.inOut");
      k.draw([$(`#s07-l${i}`)], t + 0.35, 0.3, 0, "power2.out");
      k.rise($(`#s07-t${i}`), t + 0.45, { y: 10, dur: 0.5 });
    }
  },
};
