// 11 · Asks first. The README's "How it works" list as GitHub renders it (README.md:43-57),
// captured live and signed out on 10 Dec 2026 at 21:21 UTC; nothing covered or retouched.
// "(the macOS keychain)" is underlined on "keychain" and "change your own Docker logins" on
// "logins", with the reason beside them (docker login is not used, so neither is touched). Then
// the five actions of the last bullet, each underlined on its word, and the HUD counts
// ASKS FIRST 1 to 5.

import { mount } from "./_mount.mjs";

const CROP = { x: 440, y: 1355, w: 1040, h: 372 };
const M = { x: 130, y: 236, w: 1270 };
// underlines: [x0, x1, y] in the capture's 1x pixels (y just under the baseline)
const KEYCHAIN = [786, 941, 1556];
const LOGINS = [983, 1205, 1556];
const ACTS = [
  { w: "stop", u: [[1218, 1250, 1689]] },
  { w: "rollback", u: [[1264, 1317, 1689]] },
  { w: "delete", u: [[1328, 1371, 1689]] },
  { w: "env", u: [[1384, 1410, 1689], [487, 577, 1713]] },
  { w: "credential", u: [[612, 745, 1713]] },
];

export default {
  id: "11",
  css: `
#s11 .lab { left: 1452px; }
#s11 .ul { position: absolute; height: 3px; background: var(--link); transform-origin: 0 50%; }
`,
  html(ctx) {
    const m = mount(ctx, "gh-readme@2x.png", CROP, M, { id: "s11-m", capW: 1600 });
    const { X, Y } = m;
    const ul = (id, [x0, x1, y]) => `<div class="ul" id="${id}" style="left:${X(x0)}px;top:${Y(y)}px;width:${X(x1) - X(x0)}px"></div>`;
    const acts = ACTS.map((a, i) => a.u.map((u, j) => ul(`s11-a${i}-${j}`, u)).join("")).join("");
    const ky = Y(1548), ay = Y(1681);
    return `${ctx.fig(7, "README.md ON GITHUB · LIVE, 10 DEC 2026, 21:21 UTC")}
<div class="pg" id="s11-pg">
${m.html}
${ul("s11-u0", KEYCHAIN)}
${ul("s11-u1", LOGINS)}
${acts}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <path pathLength="100" id="s11-k0" d="M${X(1216)} ${ky}H1440"/>
  <path pathLength="100" id="s11-k1" d="M${X(1416)} ${ay}H1440"/>
</svg>
</div>
<div class="callout-label lab" id="s11-l0" style="top:${ky - 36}px">docker login is not used,<br>so both stay untouched</div>
<div class="callout-label lab" id="s11-l1" style="top:${ay - 36}px">Claude is told<br>to ask first</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s11-pg"), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s11-m-cam"), { scale: 1.03, transformOrigin: "50% 60%" }, { scale: 1, duration: 1.4, ease: "power2.out" }, S + 0.05);
    k.strike($("#s11-u0"), k.word(seg, "keychain") - 0.05, 0.45, 0);
    const lg = k.word(seg, "logins") - 0.1;
    k.strike($("#s11-u1"), lg, 0.5, 0);
    k.draw([$("#s11-k0")], lg + 0.4, 0.35, 0, "power2.out");
    k.rise($("#s11-l0"), lg + 0.6, { y: 8, dur: 0.5 });
    // the five actions (motion runs in the page: no module constants here)
    const marks = Array.from(el.querySelectorAll('.ul[id^="s11-a"]'));
    ["stop", "rollback", "delete", "env", "credential"].forEach((w, i) => {
      const t = k.word(seg, w) - 0.1;
      const els = marks.filter((u) => u.id.startsWith("s11-a" + i + "-"));
      k.strike(els, t, 0.35, 0.3);
      k.counter(t + 0.1, "ASKS FIRST", i + 1, 0.3);
    });
    const st = k.word(seg, "stop") - 0.1;
    k.draw([$("#s11-k1")], st + 0.3, 0.35, 0, "power2.out");
    k.rise($("#s11-l1"), st + 0.5, { y: 8, dur: 0.5 });
  },
  sfx(ctx) {
    return ["stop", "rollback", "delete", "env", "credential"].map((w) => ({ name: "tick", at: ctx.word(w), vol: 0.12 }));
  },
};
