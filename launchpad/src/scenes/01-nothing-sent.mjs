// 01 · Nothing sent. The hook: `xo-launchpad app create my-app --port 3000 --dry-run` from the
// LOCAL RUN (FACTS.md, F01), typed at once, then its real JSON preview. "app create my-app" is
// underlined on "creates", "--dry-run" on "dry"; the method and url light with a bracket on
// "request"; the body and the authorization on "send" (params and the key print as
// "[hidden]", cli.py:256-278); on "nothing" the bar's NOTHING SENT is underlined with its
// label (no network request, no key needed: docs/guide.md:280).

import { hookCard, hookCss } from "./_term.mjs";

export default {
  id: "01",
  css: hookCss("#s01"),
  html(ctx) {
    return hookCard(ctx, "s01");
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const L = (i) => $("#s01-l" + i);
    tl.fromTo($("#s01-term"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, S + 0.02);
    // the command, typed in its four parts
    k.typeOn($("#s01-ca"), S + 0.12, 0.3);
    k.typeOn($("#s01-cb"), S + 0.42, 0.4);
    k.typeOn($("#s01-cc"), S + 0.82, 0.3);
    k.typeOn($("#s01-cd"), S + 1.12, 0.25);
    const out = [];
    for (let i = 2; i <= 12; i++) out.push(L(i));
    tl.fromTo(out, { opacity: 0 }, { opacity: 0.3, duration: 0.25, ease: "none", stagger: 0.03 }, S + 1.45);
    const lit = (idx, at, stagger = 0.06) => tl.fromTo(idx.map(L), { opacity: 0.3 }, { opacity: 1, duration: 0.3, ease: "none", stagger, immediateRender: false }, at);
    const note = (n, at) => {
      k.draw([$("#s01-b" + n), $("#s01-k" + n)], at, 0.4, 0.2, "power2.inOut");
      k.rise($("#s01-n" + n), at + 0.25, { y: 8, dur: 0.5 });
    };
    k.strike($("#s01-ub"), Math.max(S + 0.9, k.word(seg, "creates") - 0.05), 0.45, 0);
    k.strike($("#s01-ud"), k.word(seg, "dry") - 0.05, 0.4, 0);
    const req = k.word(seg, "request");
    lit([2, 3, 4, 12], req - 0.15, 0.05);
    note("A", req);
    const send = k.word(seg, "send");
    lit([5, 6, 7, 8, 9, 10, 11], send - 0.15, 0.04);
    note("B", send + 0.05);
    const no = k.word(seg, "nothing");
    k.strike($("#s01-un"), no - 0.05, 0.45, 0);
    k.draw([$("#s01-kC")], no + 0.05, 0.3, 0, "power2.out");
    k.rise($("#s01-nC"), no + 0.2, { y: 8, dur: 0.5 });
  },
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.seg.start + 0.1, vol: 0.3 },
      { name: "tick", at: ctx.word("nothing") - 0.05, vol: 0.2 },
    ];
  },
};
