// 01 · Three files. The hook: the template's own README, live on GitHub (signed out, 11 Dec
// 2026), eases back from tight while FILES counts up to 3 (README.md:3). The table of three
// files is bracketed on "Three"; "three files, and Docker." is underlined on "Docker"; the
// "Nothing secret" paragraph (README.md:15) is ringed on "secret".

import { hook } from "./_hook.mjs";

export default {
  id: "01",
  css: `
#s01 .src { position: absolute; left: 120px; top: 168px; display: flex; align-items: center; gap: 14px; font: 400 17px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); }
#s01 .src b { font-weight: 500; color: var(--ink2); }
#s01 .src i { display: block; width: 40px; height: 1.5px; background: var(--line); }
#s01 .src .u { letter-spacing: 1px; }
#s01 .rig { position: absolute; inset: 0; }
#s01 .callouts .ul { stroke-width: 3; }
`,
  html(ctx) {
    return `<div class="src" id="s01-src"><b>LIVE</b><i></i><span class="u">github.com/quirq-ai/fabric-chat-node</span><i></i><span>11 DEC 2026</span></div>
${hook(ctx, "s01")}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s01-m"), { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" }, S + 0.05);
    const rig = $("#s01-rig");
    tl.fromTo(rig, { scale: 1.05, transformOrigin: "32% 52%" }, { scale: 1, duration: 1.5, ease: "power3.inOut" }, S);
    tl.fromTo(rig, { scale: 1 }, { scale: 1.012, duration: Math.max(0.2, T - 1.5), ease: "none", immediateRender: false }, S + 1.5);
    tl.fromTo($("#s01-src"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.15);
    k.counter(S + 0.3, "FILES", 3, 1.4);
    const three = k.word(seg, "Three");
    k.draw([$("#s01-br")], three - 0.05, 0.5, 0, "power2.inOut");
    k.draw([$("#s01-bl")], three + 0.3, 0.4, 0, "power2.out");
    k.rise($("#s01-nb"), three + 0.5, { y: 8, dur: 0.5 });
    k.draw([$("#s01-ud")], k.word(seg, "Docker") - 0.1, 0.55, 0, "power2.inOut");
    const sec = k.word(seg, "secret");
    k.draw([$("#s01-rs")], sec - 0.45, 0.7, 0, "power2.inOut");
    k.draw([$("#s01-rl")], sec + 0.15, 0.4, 0, "power2.out");
    k.rise($("#s01-ns"), sec + 0.35, { y: 8, dur: 0.5 });
  },
  sfx(ctx) {
    const S = ctx.seg.start;
    return [
      { name: "tick", at: S + 0.55, vol: 0.16 },
      { name: "tick", at: S + 0.95, vol: 0.16 },
      { name: "tick", at: S + 1.4, vol: 0.18 },
    ];
  },
};
