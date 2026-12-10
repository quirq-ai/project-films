// 01 · Nothing saved. The hook: `xo status` from the LOCAL RUN (an empty HOME, so nothing is
// saved), typed on at once, then its three real rows. "not logged in; run xo login" is
// underlined on "saved"; each row lights, with a leader and a label, on its own word: the xo
// server on "server", XO's cloud API on "XO's", GitHub on "GitHub".

import { statusCard, statusCss } from "./_term.mjs";

export default {
  id: "01",
  css: statusCss("#s01"),
  html(ctx) {
    return statusCard(ctx, "s01");
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s01-term"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, S + 0.02);
    k.typeOn($("#s01-cmd"), S + 0.12, 0.6);
    const rows = [0, 1, 2].map((i) => $("#s01-r" + i));
    tl.fromTo(rows, { opacity: 0 }, { opacity: 0.3, duration: 0.25, ease: "none", stagger: 0.07 }, S + 0.85);
    const lit = (els, at) => tl.fromTo(els, { opacity: 0.3 }, { opacity: 1, duration: 0.3, ease: "none", immediateRender: false }, at);
    const saved = k.word(seg, "saved");
    lit([rows[0]], saved - 0.15);
    k.strike($("#s01-u"), saved - 0.05, 0.55, 0);
    const at = [k.word(seg, "server"), k.word(seg, "XO's"), k.word(seg, "GitHub")];
    at.forEach((t, i) => {
      if (i > 0) lit([rows[i]], t - 0.15);
      k.draw([$("#s01-k" + i)], t - 0.1, 0.3, 0, "power2.out");
      k.rise($("#s01-l" + i), t, { y: 8, dur: 0.5 });
    });
  },
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.seg.start + 0.1, vol: 0.3 },
      { name: "tick", at: ctx.word("saved") - 0.05, vol: 0.2 },
    ];
  },
};
