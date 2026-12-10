// 04 · Generated. Two real files. Top: the head of xo-space's required check at 1d90251,
// .github/workflows/qq-xo-space-presubmit.yml lines 1 to 4 (the digest cut with "…").
// Bottom: the one builder entry it is rendered from, infra-config config/pipelines.toml
// lines 40 to 50 (line 50's comment cut with "…"). An arrow (qqcfg generate) joins them; the
// gate's required check stamps on "requires", and the counter moves to 13 minutes, when
// that check passed on PR #304 (07:19 UTC, FACTS.md).

import { acts, actsCss, cardCss } from "./_kit.mjs";

const WF = [
  ["1", `# <span class="tg" id="s04-g1">GENERATED<u id="s04-u1"></u></span> by qqcfg (tools/qqcfg.py generate) from quirq-ai/infra-config. <span class="tg">Do not edit by hand.<u id="s04-u2"></u></span>`],
  ["2", `# Source: config/pipelines.toml builder "xo-space-presubmit". The job name is the required check.`],
  ["3", `# qq-digest: sha256:c5669804721b…`],
  ["4", `name: "qq xo-space-presubmit"`],
];
const BL = [
  ["40", `[[builder]]`],
  ["41", `name = "xo-space-presubmit"`],
  ["42", `repo = "xo-space"`],
  ["43", `pipeline = "presubmit"`],
  ["44", `triggers = ["change", "queue"]`],
  ["45", `kinds = ["python-service", "pytest"]`],
  ["46", `capabilities = ["fetch", "build", "test"]`],
  ["47", `pool = "untrusted"`],
  ["48", `<span class="tg">blocking = true          # a required check in the landing gate<u id="s04-u3"></u></span>`],
  ["49", `timeout_minutes = 20`],
  ["50", `generate = true          # rendered by tools/qqcfg.py generate and delivered …`],
];

export default {
  id: "04",
  css: `
${actsCss("#s04")}
${cardCss("#s04", { size: 19, lh: 1.5 })}
#s04 #s04-wf { left: 130px; top: 262px; width: 1660px; }
#s04 #s04-bl { left: 130px; top: 494px; width: 980px; }
#s04 #s04-bl .bd { font-size: 18px; line-height: 1.45; }
#s04 .ln .n { display: inline-block; width: 3.2ch; color: var(--muted); }
#s04 .tg { position: relative; }
#s04 .tg u { position: absolute; left: 0; right: 0; bottom: -3px; height: 3px; background: var(--link); transform-origin: 0 50%; }
#s04 .arrow-l { position: absolute; left: 1192px; top: 478px; font: 500 18px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--link); }
#s04 .stamp { position: absolute; left: 1226px; top: 560px; width: 564px; padding: 22px 28px 24px; border: 3px solid var(--link); border-radius: 14px; background: var(--surface); }
#s04 .stamp .h { font: 500 16px/1 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--link); }
#s04 .stamp .c { margin-top: 16px; font: 600 34px/1 "JetBrains Mono", monospace; color: var(--ink); }
#s04 .stamp .q { margin-top: 16px; font: italic var(--serif-w) 22px/1.25 var(--serif); color: var(--ink2); white-space: nowrap; }
#s04 .pass { position: absolute; left: 1226px; top: 788px; display: flex; align-items: center; gap: 12px; font: 500 18px/1 "JetBrains Mono", monospace; color: var(--ink2); white-space: nowrap; }
#s04 .pass svg { width: 22px; height: 22px; stroke: var(--link); stroke-width: 2.4; fill: none; }
`,
  html(ctx) {
    const row = ([n, h]) => `<div class="ln"><span class="n">${n}</span>${h}</div>`;
    return `${ctx.fig(3, "THE CHECK · GENERATED FROM ONE ENTRY")}
${acts("s04", ["infra-config", "gate"])}
<div class="card" id="s04-wf"><div class="hd"><b>xo-space</b> · .github/workflows/qq-xo-space-presubmit.yml · at 1d90251</div><div class="bd">${WF.map(row).join("")}</div></div>
<div class="card" id="s04-bl"><div class="hd"><b>infra-config</b> · config/pipelines.toml</div><div class="bd">${BL.map(row).join("")}</div></div>
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <path pathLength="100" id="s04-arw" d="M1118 830L1170 830L1170 470M1160 484L1170 470L1180 484"/>
  <path pathLength="100" id="s04-br" d="M146 560L136 560L136 842L146 842"/>
</svg>
<div class="arrow-l" id="s04-gl">qqcfg generate</div>
<div class="stamp" id="s04-st"><div class="h">REQUIRED CHECK</div><div class="c">xo-space-presubmit</div><div class="q">gate: "Today: xo-space requires xo-space-presubmit"</div></div>
<div class="pass" id="s04-ps"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>on PR #304: success, 07:06 to 07:19 UTC</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s04-wf"), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S + 0.05);
    k.strike($("#s04-u1"), k.word(seg, "generated") - 0.1, 0.45, 0);
    k.strike($("#s04-u2"), k.word(seg, "hand-written") - 0.05, 0.55, 0);
    const ic = k.word(seg, "infra-config");
    k.pop($("#s04-a0"), ic - 0.1);
    k.fade($("#s04-al"), ic - 0.2, 0.3);
    tl.fromTo($("#s04-bl"), { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, ic - 0.1);
    const r = k.word(seg, "renders");
    k.draw([$("#s04-arw")], r - 0.1, 0.7, 0.2, "power2.inOut");
    k.fade($("#s04-gl"), r + 0.3, 0.4);
    k.draw([$("#s04-br")], k.word(seg, "builder") - 0.1, 0.45, 0, "power2.out");
    const g = k.word(seg, "gate");
    k.pop($("#s04-a1"), g - 0.1);
    k.strike($("#s04-u3"), g - 0.05, 0.6, 0);
    const rq = k.word(seg, "requires");
    tl.fromTo($("#s04-st"), { opacity: 0, scale: 1.18, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.45, ease: "power4.out" }, rq - 0.1);
    k.counter(rq + 0.35, "MIN SINCE PR #304", 13, 0.8);
    k.rise($("#s04-ps"), rq + 0.45, { y: 10, dur: 0.5 });
  },
  sfx(ctx) {
    return [
      { name: "seal", at: ctx.word("requires") - 0.05, vol: 0.28 },
      { name: "tick", at: ctx.word("requires") + 0.4, vol: 0.18 },
    ];
  },
};
