// 13 · Setup. Left: setup's one command (README lines 7 to 9) and qq's own commands (qq
// README lines 137 to 138 and 213 to 215; long comments cut with "…"). Right: the form that
// command opens, captured from a LOCAL RUN of setup ef23f28 on this Mac (10 Dec 2026, no gh
// on its PATH, so the form offers this machine only; nothing was installed). The form is
// ringed on "form", qq's Install choice on "installs", and qq's verbs lift on their words.

import { mount, acts, actsCss, card, cardCss } from "./_kit.mjs";

const CROP = { x: 470, y: 80, w: 660, h: 648 };
const M = { x: 1150, y: 240, w: 630 };

export default {
  id: "13",
  css: `
${actsCss("#s13")}
${cardCss("#s13", { size: 18, lh: 1.55 })}
#s13 .card { left: 130px; width: 950px; }
#s13 .ln .q { color: var(--link); }
#s13 .ln.hl { color: var(--ink); }
`,
  html(ctx) {
    const m = mount(ctx, "setup-form@2x.png", CROP, M, { id: "s13-m" });
    const { X, Y } = m;
    const head = [X(486), Y(84), X(1112), Y(250)];
    const inst = { cx: X(553), cy: Y(711), rx: Math.round(46 * m.s), ry: Math.round(18 * m.s) };
    const one = card(ctx, "s13-one", `<b>setup</b> · README.md`, [
      { h: `npx --allow-remote=root https://codeload.github.com/quirq-ai/setup/tar.gz/&lt;commit&gt;` },
    ], { style: "top:262px" });
    const qq = card(ctx, "s13-qq", `<b>qq</b> · README.md`, [
      { h: `<span class="q">qq build</span> [TARGET ...]     # fetch and build the targets (default all)` },
      { h: `<span class="q">qq test</span> [TARGET ...]      # fetch, build and test them` },
      { t: "…", c: "m" },
      { h: `<span class="q">qq upload</span> [--title T] [--draft]   # push this branch, open or update its change` },
      { h: `<span class="q">qq try</span> [CHANGE] [--notify CMD]    # upload, print a run ID and exit; …` },
      { h: `<span class="q">qq land</span> [CHANGE] [--notify CMD]   # land once the gate passes (merge queue); …` },
    ], { style: "top:452px" });
    return `${ctx.fig(10, "SETUP · LOCAL RUN, 10 DEC 2026")}
${acts("s13", ["setup", "qq"])}
${one}
${qq}
<div class="rig" id="s13-rig" style="position:absolute;inset:0">
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <rect pathLength="100" id="s13-r1" x="${head[0]}" y="${head[1]}" width="${head[2] - head[0]}" height="${head[3] - head[1]}" rx="10"/>
  <ellipse pathLength="100" id="s13-r2" cx="${inst.cx}" cy="${inst.cy}" rx="${inst.rx + 8}" ry="${inst.ry + 6}"/>
</svg>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s13-one"), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.05);
    k.pop($("#s13-a0"), S + 0.15);
    k.fade($("#s13-al"), (S + 0.15) - 0.1, 0.3);
    tl.fromTo($("#s13-rig"), { scale: 1, transformOrigin: "80% 50%" }, { scale: 1.015, duration: T, ease: "none" }, S);
    const lf = k.word(seg, "local");
    tl.fromTo($("#s13-m"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, k.word(seg, "machine") - 0.1);
    k.draw([$("#s13-r1")], lf - 0.05, 0.7, 0, "power2.inOut");
    k.draw([$("#s13-r2")], k.word(seg, "installs") - 0.05, 0.6, 0, "power2.inOut");
    const q = k.word(seg, "qq");
    k.pop($("#s13-a1"), q - 0.05);
    tl.fromTo($("#s13-qq"), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, q + 0.2);
    const lines = (ids) => ids.map((i) => $("#s13-qq-l" + i));
    const lift = (els, at) => tl.fromTo(els, { x: 0 }, { x: 10, duration: 0.35, ease: "power2.out" }, at);
    lift(lines([0]), k.word(seg, "builds") - 0.05);
    lift(lines([1]), k.word(seg, "tests") - 0.05);
    lift(lines([3, 4, 5]), k.word(seg, "sends") - 0.05);
  },
  sfx(ctx) {
    return [{ name: "page", at: ctx.word("machine") - 0.1, vol: 0.18 }];
  },
};
