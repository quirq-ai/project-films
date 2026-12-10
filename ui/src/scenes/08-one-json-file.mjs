// 08 · One JSON file (night). A terminal card with a real command run on this Mac on
// 11 Dec 2026, no account: curl -s https://ui.quirq.dev/r/button.json. The output lines are
// the real ones, pretty-printed as served; "…" marks what is left out (the rest of the
// description and of the inlined source, which carries a dash in a comment). BYTES counts up
// to the 1,170 bytes it returned. On "source code" the content line lights; on "link" the
// registryDependencies URL does.

const CMD = "curl -s https://ui.quirq.dev/r/button.json";
const OUT = [
  "{",
  '  "$schema": "https://ui.shadcn.com/schema/registry-item.json",',
  '  "name": "button",',
  '  "title": "Button",',
  '  "description": "Triggers an action on click. …",',
  '  "registryDependencies": [',
  '    "https://ui.quirq.dev/r/astryx-base.json"',
  "  ],",
  '  "files": [',
  "    {",
  '      "path": "registry/astryx/button/button.tsx",',
  '      "content": "import { Button as AstryxButton, … } from \\"@astryxdesign/core/Button\\";\\n…",',
  '      "type": "registry:ui"',
  "    }",
  "  ],",
  '  "type": "registry:ui"',
  "}",
];
const HL = { 6: "link", 11: "content" };

export default {
  id: "08",
  css: `
#s08 .term { position: absolute; left: 230px; top: 206px; width: 1460px; border: 2px solid var(--ink); border-radius: 14px; background: var(--surface); box-shadow: 0 2px 6px rgba(28,27,24,.06), 0 40px 80px -30px rgba(28,27,24,.35); overflow: hidden; }
#s08 .bar { height: 50px; display: flex; align-items: center; gap: 12px; padding: 0 22px; border-bottom: 1.5px solid var(--line); }
#s08 .bar i { width: 13px; height: 13px; border-radius: 50%; border: 1.6px solid var(--ink2); }
#s08 .bar span { margin-left: 18px; font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); }
#s08 .bar b { margin-left: auto; font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); }
#s08 .body { padding: 20px 34px 22px; font: 400 20px/31px "JetBrains Mono", monospace; color: var(--ink); }
#s08 .ln { position: relative; height: 31px; white-space: pre; }
#s08 .ps { color: var(--link); }
#s08 .o { color: var(--ink2); }
#s08 .hl { position: absolute; left: -12px; right: -12px; top: 1px; bottom: 1px; border-radius: 5px; background: color-mix(in oklab, var(--link) 18%, transparent); transform-origin: 0 50%; }
#s08 .ln .tx { position: relative; }
#s08 .tagr { position: absolute; right: 0; top: 50%; transform: translateY(-50%); font: italic var(--serif-w) 25px/1 var(--serif); color: var(--link); }
`,
  html(ctx) {
    const e = ctx.esc;
    const q = (t) => e(t).replace(/"/g, "&quot;");
    const out = OUT.map((s, i) => {
      const hl = HL[i] ? `<i class="hl" id="s08-h-${HL[i]}"></i>` : "";
      const tag = HL[i] === "content" ? `<span class="tagr" id="s08-t-content">the source, inline</span>` : HL[i] === "link" ? `<span class="tagr" id="s08-t-link">the link to astryx-base</span>` : "";
      return `<div class="ln o" id="s08-o${i}">${hl}<span class="tx">${e(s)}</span>${tag}</div>`;
    }).join("");
    return `${ctx.fig(4, "ONE ITEM · RUN ON THIS MAC, 11 DEC 2026")}
<div class="term" id="s08-term">
  <div class="bar"><i></i><i></i><i></i><span>NO ACCOUNT · NO TOKEN</span><b id="s08-bytes">1,170 BYTES</b></div>
  <div class="body">
    <div class="ln"><span class="ps">$ </span><span id="s08-c" data-text="${q(CMD)}">${e(CMD)}</span></div>
    ${out}
  </div>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s08-term"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S + 0.05);
    const b = k.word(seg, "Behind");
    k.typeOn($("#s08-c"), b - 0.1, 1.3);
    const outs = Array.from(el.querySelectorAll(".ln.o"));
    const j = k.word(seg, "JSON");
    tl.fromTo(outs, { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none", stagger: 0.05 }, j - 0.3);
    tl.fromTo($("#s08-bytes"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, j + 0.3);
    k.counter(S, "BYTES", 0, 0.01);
    k.counter(k.word(seg, "small") - 0.05, "BYTES", 1170, 1.4);
    const src = k.word(seg, "source");
    k.strike($("#s08-h-content"), src - 0.1, 0.55, 0);
    tl.fromTo($("#s08-t-content"), { opacity: 0, x: 12 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, src + 0.3);
    const link = k.word(seg, "link");
    k.strike($("#s08-h-link"), link - 0.1, 0.55, 0);
    tl.fromTo($("#s08-t-link"), { opacity: 0, x: 12 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, link + 0.3);
  },
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.word("Behind") - 0.1, vol: 0.3 },
      { name: "tick", at: ctx.word("small") + 0.3, vol: 0.16 },
      { name: "tick", at: ctx.word("small") + 1.2, vol: 0.18 },
    ];
  },
};
