// 02 · agent-skills. The promise. The prompt and its run stay behind as a ghost; the name rises
// letter by letter on its word; the README's first line (README.md:3) rises on "skills"; the
// address arrives on "agent"; the two chapters to come settle after "prompt".

import { promptCss, promptCard } from "./_term.mjs";

const NAME = "agent-skills";

export default {
  id: "02",
  css: `${promptCss("#s02")}
#s02 .ghost { position: absolute; inset: 0; }
#s02 .name { position: absolute; left: 0; right: 0; top: 214px; text-align: center; font: var(--display-w) 210px/1 var(--display); color: var(--ink); letter-spacing: -0.01em; white-space: nowrap; }
#s02 .name span { display: inline-block; }
#s02 .tag { position: absolute; left: 0; right: 0; top: 500px; text-align: center; font: italic var(--serif-w) 46px/1.2 var(--serif); color: var(--ink2); }
#s02 .url { position: absolute; left: 50%; top: 610px; transform: translateX(-50%); display: flex; align-items: center; gap: 14px; padding: 13px 28px 13px 24px; border: 2px solid var(--link); border-radius: 999px; font: 500 27px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--link); background: var(--surface); white-space: nowrap; }
#s02 .url svg { width: 26px; height: 26px; stroke: var(--link); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; }
#s02 .chs { position: absolute; left: 0; right: 0; top: 742px; display: flex; justify-content: center; gap: 28px; }
#s02 .ch { padding: 12px 22px; border: 1.5px solid var(--line); border-radius: 10px; font: 500 19px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); background: var(--surface); white-space: nowrap; }
#s02 .ch b { color: var(--ink); font-weight: 500; margin-right: 10px; }
`,
  html(ctx) {
    const glyphs = [...NAME].map((c) => `<span>${ctx.esc(c)}</span>`).join("");
    const dir = `<svg viewBox="0 0 24 24"><path d="M3.5 7.5v10.5a1.5 1.5 0 0 0 1.5 1.5h14a1.5 1.5 0 0 0 1.5-1.5V9.5A1.5 1.5 0 0 0 19 8h-7l-2-2.5H5A1.5 1.5 0 0 0 3.5 7z"/></svg>`;
    return `<div class="ghost" id="s02-ghost" data-layout-ignore>${promptCard(ctx, "s02g")}</div>
<div class="name" id="s02-name">${glyphs}</div>
<div class="tag" id="s02-tag">Skills that let an agent do a whole job from one prompt.</div>
<div class="url" id="s02-url">${dir}github.com/quirq-ai/agent-skills</div>
<div class="chs" id="s02-chs"><div class="ch"><b>I</b>WHAT A SKILL IS</div><div class="ch"><b>II</b>START TO FINISH</div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    // the prompt and its run fall back to a ghost
    tl.fromTo($("#s02-ghost"), { opacity: 1, scale: 1, transformOrigin: "50% 55%" }, { opacity: 0.06, scale: 1.03, duration: 1.1, ease: "power2.out" }, S + 0.02);
    tl.fromTo($("#s02-ghost"), { scale: 1.03 }, { scale: 1.06, duration: T - 1.2, ease: "none", immediateRender: false }, S + 1.12);
    const n = k.word(seg, "agent-skills") - 0.12;
    tl.fromTo(Array.from(el.querySelectorAll("#s02-name span")), { opacity: 0, y: 46 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out", stagger: 0.045 }, n);
    k.rise($("#s02-tag"), k.word(seg, "skills") - 0.1, { y: 16, dur: 0.7 });
    tl.fromTo($("#s02-url"), { opacity: 0, y: 16, xPercent: -50, x: 0 }, { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.6, ease: "power3.out" }, k.word(seg, "agent") - 0.1);
    k.rise(Array.from(el.querySelectorAll("#s02 .ch")), k.word(seg, "prompt") + 0.1, { y: 12, dur: 0.55, stagger: 0.15 });
  },
};
