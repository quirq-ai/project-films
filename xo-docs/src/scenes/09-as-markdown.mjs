// 09 · As markdown (night). FIG. 5: three real commands from the terminal run on 11 Dec 2026,
// 18:19 UTC, signed out and read only (FACTS.md, "For agents"). A guide page fetched with .mdx
// answers as markdown (its first five lines); llms-full.txt holds a "# Title (/docs...)"
// heading for each of the 136 guide pages, and is 11709 lines long. The commands type on as
// the line names them; each output appears on its word.

const C1 = "curl -s https://docs.xo.builders/docs/glossary.mdx | cat -s | head -n 5";
const C2 = 'curl -s https://docs.xo.builders/llms-full.txt | grep -c "^# .*(/docs"';
const C3 = "curl -s https://docs.xo.builders/llms-full.txt | wc -l";
const OUT1 = [
  "# Glossary (/docs/glossary)",
  "",
  "XO uses a small set of product words. Use this page as the single definition",
  "source. Onboarding paths link here instead of redefining terms.",
  "",
];

export default {
  id: "09",
  css: `
#s09 .term { position: absolute; left: 300px; top: 262px; width: 1320px; height: 470px; border: 2px solid var(--ink); border-radius: 14px; background: var(--surface); box-shadow: 0 2px 6px rgba(28,27,24,.06), 0 40px 80px -30px rgba(28,27,24,.35); overflow: hidden; }
#s09 .bar { height: 52px; display: flex; align-items: center; gap: 12px; padding: 0 22px; border-bottom: 1.5px solid var(--line); }
#s09 .bar i { width: 13px; height: 13px; border-radius: 50%; border: 1.6px solid var(--ink2); }
#s09 .bar span { margin-left: 18px; font: 500 16px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); }
#s09 .body { padding: 24px 36px; font: 400 22px/36px "JetBrains Mono", monospace; color: var(--ink); }
#s09 .ln { height: 36px; white-space: pre; }
#s09 .ps { color: var(--link); }
#s09 .o { color: var(--ink2); }
#s09 .hit { color: var(--link); font-weight: 600; }
#s09 .an { margin-left: 34px; font: italic var(--serif-w) 27px/1 var(--serif); color: var(--link); white-space: nowrap; }
`,
  html(ctx) {
    const e = ctx.esc;
    const q = (t) => e(t).replace(/"/g, "&quot;");
    const cmd = (n, c) => `<div class="ln"><span class="ps" id="s09-p${n}">$ </span><span id="s09-c${n}" data-text="${q(c)}">${e(c)}</span></div>`;
    const out1 = OUT1.map((s, i) => `<div class="ln o" id="s09-o${i}">${e(s)}</div>`).join("");
    return `${ctx.fig(5, "THE GUIDES AS MARKDOWN · NO ACCOUNT, READ ONLY")}
<div class="term" id="s09-term">
  <div class="bar"><i></i><i></i><i></i><span>11 DEC 2026 · 18:19 UTC</span></div>
  <div class="body">
    ${cmd(1, C1)}
    ${out1}
    ${cmd(2, C2)}
    <div class="ln o" id="s09-r2"><span class="hit">136</span><span class="an" id="s09-a2">a heading for every guide page</span></div>
    ${cmd(3, C3)}
    <div class="ln o" id="s09-r3"><span class="hit">   11709</span><span class="an" id="s09-a3">lines, in one file</span></div>
  </div>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s09-term"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S + 0.05);
    // a guide page as markdown
    const c1 = k.word(seg, "answers") - 0.35;
    k.typeOn($("#s09-c1"), c1, 1.2);
    const outs = [0, 1, 2, 3, 4].map((i) => $("#s09-o" + i));
    tl.fromTo(outs, { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none", stagger: 0.08 }, k.word(seg, "markdown") - 0.1);
    // llms-full.txt: a heading for each of the 136
    const c2 = k.word(seg, "llms-full.txt") - 0.2;
    tl.fromTo($("#s09-p2"), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, c2 - 0.2);
    k.typeOn($("#s09-c2"), c2, 1.3);
    const n = k.word(seg, "136") - 0.15;
    tl.fromTo($("#s09-r2"), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, n);
    k.rise($("#s09-a2"), n + 0.25, { y: 8, dur: 0.45 });
    // and all of it in one file
    const c3 = n + 0.3;
    tl.fromTo($("#s09-p3"), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, c3 - 0.15);
    k.typeOn($("#s09-c3"), c3, 0.9);
    const f = k.word(seg, "file") - 0.2;
    tl.fromTo($("#s09-r3"), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, f);
    k.rise($("#s09-a3"), f + 0.25, { y: 8, dur: 0.45 });
  },
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.word("answers") - 0.35, vol: 0.26 },
      { name: "keys", at: ctx.word("llms-full.txt") - 0.2, vol: 0.26 },
      { name: "tick", at: ctx.word("136") - 0.1, vol: 0.2 },
      { name: "keys", at: ctx.word("136") + 0.15, vol: 0.2 },
    ];
  },
};
