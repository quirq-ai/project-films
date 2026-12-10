// 11 · Installed. The real LOCAL RUN of 10 Dec 2026, 20:31 UTC (FACTS.md, LOCAL RUNs 2):
// the installer checks out the canary's commit and verifies it (exit 0, exit 0), then is
// pointed at the older manifest of generation 14 (release-state commit cbb7eb2) and refuses
// (exit 2). Lines longer than the terminal are soft-wrapped at their spaces. Under it, the
// checkout's git config afterwards: the generation it now holds.

import { acts, actsCss, card, cardCss, termCss } from "./_kit.mjs";

const C1 = "qqinstall checkout --repo xo-space --channel canary --remote $R --dest xo-space";
const C2 = "qqinstall verify --repo xo-space --channel canary --checkout xo-space";
const C3a = "qqinstall checkout --repo xo-space --channel canary --remote $R --dest xo-space";
const C3b = "  --at cbb7eb2ea35f4800b5ef30d486f16ce73e7f4a8a";

export default {
  id: "11",
  css: `
${actsCss("#s11")}
${termCss("#s11", { size: 21, lh: 40 })}
${cardCss("#s11", { size: 20, lh: 1.5 })}
#s11 .term { left: 130px; top: 258px; width: 1300px; }
#s11 .term .gap { height: 14px; }
#s11 .tg { position: relative; }
#s11 .tg u { position: absolute; left: 0; right: 0; bottom: -4px; height: 3px; background: var(--link); transform-origin: 0 50%; }
#s11 .card { left: 130px; top: 742px; width: 760px; }
`,
  html(ctx) {
    const e = ctx.esc;
    const ok = `ok: xo-space is xo-space canary at <span class="tg">1d902511201b<u id="s11-u1"></u></span> (generation 15)`;
    const cfg = card(ctx, "s11-cfg", `<b>xo-space</b> checkout · git config, afterwards`, [{ t: "qqinstall.xo-space/canary.generation 15" }]);
    return `${ctx.fig(8, "INSTALLED · LOCAL RUN, 10 DEC 2026")}
${acts("s11", ["installer"])}
<div class="term" id="s11-term">
  <div class="bar"><i></i><i></i><i></i><span>R=https://github.com/quirq-ai/xo-space.git · NO ACCOUNT · 20:31 UTC</span></div>
  <div class="body">
    <div class="ln"><span class="ps">$ </span><span id="s11-c1" data-text="${e(C1)}">${e(C1)}</span><span class="ex" id="s11-x1">EXIT 0</span></div>
    <div class="ln o" id="s11-o1">${ok}</div>
    <div class="gap"></div>
    <div class="ln"><span class="ps" id="s11-p2">$ </span><span id="s11-c2" data-text="${e(C2)}">${e(C2)}</span><span class="ex" id="s11-x2">EXIT 0</span></div>
    <div class="ln o" id="s11-o2">ok: xo-space is xo-space canary at 1d902511201b (generation 15)</div>
    <div class="gap"></div>
    <div class="ln"><span class="ps" id="s11-p3">$ </span><span id="s11-c3a" data-text="${e(C3a)}">${e(C3a)}</span><span class="ex bad" id="s11-x3">EXIT 2</span></div>
    <div class="ln"><span id="s11-c3b" data-text="${e(C3b)}">${e(C3b)}</span></div>
    <div class="ln o" id="s11-e1">error: xo-space canary manifest is generation 14, older than generation 15</div>
    <div class="ln o" id="s11-e2">already installed in xo-space; <span class="tg">refusing to go back<u id="s11-u2"></u></span></div>
  </div>
</div>
${cfg}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s11-term"), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S + 0.05);
    k.typeOn($("#s11-c1"), S + 0.3, 1.5);
    k.pop($("#s11-a0"), k.word(seg, "installer") - 0.1);
    k.fade($("#s11-al"), (k.word(seg, "installer") - 0.1) - 0.1, 0.3);
    const ch = k.word(seg, "checked");
    tl.fromTo($("#s11-o1"), { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none" }, ch - 0.05);
    tl.fromTo($("#s11-x1"), { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none" }, ch + 0.1);
    k.strike($("#s11-u1"), k.word(seg, "commit") - 0.05, 0.45, 0);
    tl.fromTo($("#s11-p2"), { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none" }, ch + 0.5);
    k.typeOn($("#s11-c2"), ch + 0.55, 0.9);
    const vf = k.word(seg, "verified");
    tl.fromTo($("#s11-o2"), { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none" }, vf + 0.1);
    tl.fromTo($("#s11-x2"), { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none" }, vf + 0.25);
    tl.fromTo($("#s11-p3"), { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none" }, vf + 0.6);
    k.typeOn($("#s11-c3a"), vf + 0.65, 0.55);
    k.typeOn($("#s11-c3b"), vf + 1.2, 0.3);
    const rf = k.word(seg, "refused");
    tl.fromTo([$("#s11-e1"), $("#s11-e2")], { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none", stagger: 0.08 }, rf);
    tl.fromTo($("#s11-x3"), { opacity: 0, scale: 1.3 }, { opacity: 1, scale: 1, duration: 0.35, ease: "power4.out" }, rf + 0.15);
    k.strike($("#s11-u2"), k.word(seg, "back") - 0.1, 0.55, 0);
    tl.fromTo($("#s11-cfg"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, k.word(seg, "generation") - 0.05);
  },
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.seg.start + 0.3, vol: 0.28 },
      { name: "keys", at: ctx.word("checked") + 0.55, vol: 0.24 },
      { name: "seal", at: ctx.word("refused") + 0.1, vol: 0.22 },
    ];
  },
};
