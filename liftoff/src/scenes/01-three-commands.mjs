// 01 · Three commands. The hook: the three docker commands Launchpad shows for an app (the
// README's own example, README:17-21) type onto an engraved terminal inside two seconds. On
// "push password" a masked slip for that app's push account stamps under the card (the
// account is the README's; the dots stand for a password and spell nothing). On "own", two
// more cards slide in behind: every app has its own push account on the same registry host
// (README:154).

import { hookCSS, hookHTML, TERM } from "./_hook.mjs";

export default {
  id: "01",
  css:
    hookCSS("01") +
    `
#s01 .kick { position: absolute; left: 120px; top: 168px; display: flex; align-items: center; gap: 14px; font: 400 17px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); }
#s01 .kick b { font-weight: 500; color: var(--link); }
#s01 .kick i { display: block; width: 40px; height: 1.5px; background: var(--line); }
#s01 .stack { position: absolute; left: ${TERM.x}px; top: ${TERM.y}px; width: ${TERM.w}px; height: ${TERM.h}px; }
#s01 .ghost { position: absolute; inset: 0; border: 2px solid var(--line); border-radius: 14px; background: var(--surface); }
#s01 .slip { position: absolute; left: ${TERM.x}px; top: 664px; display: flex; align-items: center; gap: 22px; height: 84px; padding: 0 36px 0 28px; border: 2px solid var(--ink); border-radius: 42px; background: var(--surface); box-shadow: 0 18px 40px -22px rgba(28,27,24,.4); white-space: nowrap; }
#s01 .slip svg { width: 40px; height: 40px; stroke: var(--link); stroke-width: 2.2; fill: none; stroke-linecap: round; stroke-linejoin: round; flex: none; }
#s01 .slip .lab { font: 500 18px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); }
#s01 .slip .dots { font: 700 30px/1 "JetBrains Mono", monospace; letter-spacing: 6px; color: var(--ink); }
#s01 .slip .who { font: 400 19px/1 "JetBrains Mono", monospace; color: var(--ink2); }
`,
  html(ctx) {
    const key = `<svg viewBox="0 0 40 40"><circle cx="12" cy="20" r="8"/><circle cx="12" cy="20" r="2.5"/><path d="M20 20h17M31 20v6M36 20v4"/></svg>`;
    return `<div class="kick" id="s01-kick"><b>README</b><i></i><span>THE EXAMPLE IN quirq-ai/liftoff</span></div>
<div class="stack" data-layout-ignore><div class="ghost" id="s01-g2" style="transform:translate(48px,-48px)"></div><div class="ghost" id="s01-g1" style="transform:translate(24px,-24px)"></div></div>
${hookHTML(ctx, "01")}
<div class="slip" id="s01-slip">${key}<span class="lab">PUSH PASSWORD</span><span class="dots">••••••••••••</span><span class="who">for xo-my-app-xo-abc123+push</span></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s01-term"), { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, S + 0.02);
    tl.fromTo($("#s01-kick"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    // the three commands type on, fast, one after another
    const at = [S + 0.15, S + 1.2, S + 2.35];
    const dur = [0.95, 1.05, 0.8];
    [0, 1, 2].forEach((i) => {
      tl.fromTo($("#s01-p" + i), { opacity: 0 }, { opacity: 1, duration: 0.05, ease: "none" }, at[i] - 0.05);
      k.typeOn($("#s01-c" + i), at[i], dur[i]);
    });
    // "push password": the slip stamps in under the card
    tl.fromTo($("#s01-slip"), { opacity: 0, scale: 1.18, transformOrigin: "20% 50%" }, { opacity: 1, scale: 1, duration: 0.45, ease: "power4.out" }, k.word(seg, "push") - 0.05);
    tl.fromTo($("#s01-slip .dots"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, k.word(seg, "password") - 0.05);
    // "of its own": more apps, each with its own, slide out from behind
    const own = k.word(seg, "own");
    tl.fromTo($("#s01-g1"), { opacity: 0, x: 0, y: 0 }, { opacity: 1, x: 24, y: -24, duration: 0.55, ease: "power3.out" }, own - 0.45);
    tl.fromTo($("#s01-g2"), { opacity: 0, x: 0, y: 0 }, { opacity: 1, x: 48, y: -48, duration: 0.6, ease: "power3.out" }, own - 0.3);
  },
  sfx(ctx) {
    const S = ctx.seg.start;
    return [
      { name: "keys", at: S + 0.15, vol: 0.34 },
      { name: "keys", at: S + 1.2, vol: 0.3 },
      { name: "keys", at: S + 2.35, vol: 0.28 },
      { name: "seal", at: ctx.word("push") + 0.05, vol: 0.22 },
    ];
  },
};
