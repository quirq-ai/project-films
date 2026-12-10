// 01 · Resolve. The end first: an engraved terminal with the real LOCAL RUN of 10 Dec 2026,
// 20:24 UTC (FACTS.md, LOCAL RUNs 1): the installer asked what xo-space's canary channel
// holds. The answer is one line in the run; here it is soft-wrapped at its spaces. The
// commit, the digest and the generation are underlined on their words, each with a note.

import { acts, actsCss, termCss } from "./_kit.mjs";

const CMD = "qqinstall resolve --repo xo-space --channel canary";
const HASH = "1d902511201b73f0a1dcd87587945c182107abe3";
const DIG = "sha256:5c27f946915a0bd5a5615e9e4e1f4466c78e18c353765b25b105d32e793cc787";

// geometry (JetBrains Mono advances 0.6 em): font 25 px, lines 50 px
const L = 140, T = 318, W = 1290, CW = 15, LH = 50;
const X0 = L + 2 + 34;
const Y1 = T + 2 + 52 + 26 + LH + 16; // first output line
const NX = 1462; // notes

export default {
  id: "01",
  css: `
${actsCss("#s01")}
${termCss("#s01", { size: 25, lh: LH })}
#s01 .term { left: ${L}px; top: ${T}px; width: ${W}px; }
#s01 .tg { position: relative; }
#s01 .tg u { position: absolute; left: 0; right: 0; bottom: -5px; height: 3px; background: var(--link); transform-origin: 0 50%; }
#s01 .callout-label { left: ${NX}px; }
`,
  html(ctx) {
    const e = ctx.esc;
    const hx2 = X0 + (24 + 40) * CW, dx2 = X0 + (7 + 71) * CW;
    const ym = (i) => Y1 + i * LH + LH / 2;
    return `${ctx.fig(1, "THE INSTALLER · LOCAL RUN, 10 DEC 2026")}
${acts("s01", ["installer", "release"])}
<div class="rig" id="s01-rig" style="position:absolute;inset:0">
<div class="term" id="s01-term">
  <div class="bar"><i></i><i></i><i></i><span>NO ACCOUNT · HOME IN A SCRATCH FOLDER · 20:24 UTC</span></div>
  <div class="body">
    <div class="ln"><span class="ps">$ </span><span id="s01-cmd" data-text="${e(CMD)}">${e(CMD)}</span><span class="ex" id="s01-ex">EXIT 0</span></div>
    <div class="gap"></div>
    <div class="ln o" id="s01-o1">xo-space canary: commit <span class="tg">${HASH}<u id="s01-u1"></u></span></div>
    <div class="ln o" id="s01-o2">digest <span class="tg">${DIG}<u id="s01-u2"></u></span></div>
    <div class="ln o" id="s01-o3"><span class="tg">(generation 15)<u id="s01-u3"></u></span></div>
  </div>
</div>
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <path pathLength="100" id="s01-l1" d="M${hx2 + 10} ${ym(0)}L${NX - 12} ${ym(0)}"/>
  <path pathLength="100" id="s01-l2" d="M${dx2 + 10} ${ym(1)}L${NX - 12} ${ym(1)}"/>
  <path pathLength="100" id="s01-l3" d="M${X0 + 110} ${ym(2) + 22}L${X0 + 110} ${T + 380}"/>
</svg>
<div class="callout-label" id="s01-t1" style="top:${ym(0) - 18}px">PR #304, merged 7 Dec</div>
<div class="callout-label" id="s01-t2" style="top:${ym(1) - 18}px">what the canary built</div>
<div class="callout-label" id="s01-t3" style="left:${X0 + 128}px;top:${T + 362}px">the channel's 15th move since 5 Oct</div>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s01-term"), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s01-rig"), { scale: 1, transformOrigin: "40% 45%" }, { scale: 1.018, duration: T, ease: "none" }, S);
    k.typeOn($("#s01-cmd"), S + 0.4, 1.9);
    k.pop($("#s01-a0"), k.word(seg, "installer") - 0.05);
    k.fade($("#s01-al"), (k.word(seg, "installer") - 0.05) - 0.1, 0.3);
    k.pop($("#s01-a1"), k.word(seg, "canary") - 0.05);
    const out = k.word(seg, "holds") + 0.1;
    tl.fromTo([$("#s01-o1"), $("#s01-o2"), $("#s01-o3")], { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none", stagger: 0.08 }, out);
    tl.fromTo($("#s01-ex"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, out + 0.3);
    const beats = [["commit", 1], ["digest", 2], ["fifteen", 3]];
    for (const [w, i] of beats) {
      const t = k.word(seg, w) - (i === 3 ? 0.35 : 0.1);
      k.strike($(`#s01-u${i}`), t, 0.5, 0);
      k.draw([$(`#s01-l${i}`)], t + 0.3, 0.4, 0, "power2.out");
      k.rise($(`#s01-t${i}`), t + 0.55, { y: 10, dur: 0.5 });
    }
    k.pulseMeter(k.word(seg, "xo-space's") - 0.1, 1.2);
  },
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.seg.start + 0.4, vol: 0.3 },
      { name: "tick", at: ctx.word("holds") + 0.1, vol: 0.22 },
    ];
  },
};
