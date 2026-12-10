// 06 · One group. Headscale's policy as lan-server wrote it (LOCAL RUN, `headscale policy get`
// after the join, printed whole), beside the groups plate. The rule lights on "policy"; group:68sd6m is underlined, and the wall drawn,
// on "group"; the two members on "Members"; accept and the link (the accent) on "each"; and
// carol, from the project's e2e test, refused on "else".

import { PL } from "./_mount.mjs";
import { termCss, termCard } from "./_term.mjs";
import { out } from "./_run.mjs";

// the policy exactly as `headscale policy get` printed it (localrun/hs-policy.txt)
const pol = out("hs-policy");
const T = { font: 19, lh: 27, pad: 20, padX: 28, gap: 10 };
const C = { x: 130, y: 206, w: 520, lines: [["c", "headscale policy get"], ["g", ""], ...pol.map((l) => ["o", l])] };
// card line i is the policy's line i - 2
const at = (s) => pol.findIndex((l) => l.includes(s)) + 2;
const iAccept = at('"action"'), iSrc = at('"src"') + 1, iKey = at('"group:68sd6m": ['), iAlice = iKey + 1, iBob = iKey + 2;
const under = { [iAccept]: '"accept"', [iSrc]: '"group:68sd6m"', [iKey]: '"group:68sd6m"', [iAlice]: '"alice-68sd6m@"', [iBob]: '"bob-68sd6m@"' };

export default {
  id: "06",
  css: `${termCss("#s06", T)}
#s06 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s06 .plate-svg .K { color: var(--ink); }
#s06 .plate-svg .K text { fill: var(--ink2); }
#s06 .plate-svg .K-link { color: var(--link); }
#s06 .plate-svg .K-link text { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(2, "ONE GROUP PER NETWORK · LOCAL RUN AND E2E")}
<div class="pw" id="s06-pw">${ctx.plate("groups")}</div>
${termCard(ctx, "s06-t", { ...C, label: "LOCAL RUN · HEADSCALE", under })}`;
  },
  motion(tl, S, T, k, seg, el) {
    // card lines: 0 the command, 2..20 the policy (its line i is card line i + 2)
    const $ = (s) => el.querySelector(s);
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.6, mainSpread: 0.1, detSpread: 0.12 });
    tl.fromTo($("#s06-pw"), { scale: 1.015, transformOrigin: "70% 50%" }, { scale: 1, duration: T, ease: "none" }, S);
    tl.fromTo($("#s06-t"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, S + 0.05);
    k.typeOn($("#s06-t-c0"), S + 0.25, 0.6);
    const L = (arr) => arr.map((i) => $("#s06-t-l" + i));
    const all = [];
    for (let i = 2; i <= 20; i++) all.push(i);
    tl.fromTo(L(all), { opacity: 0 }, { opacity: 0.3, duration: 0.3, ease: "none", stagger: 0.02 }, S + 0.8);
    const lit = (arr, at) => tl.fromTo(L(arr), { opacity: 0.3 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.03, immediateRender: false }, at);
    const G = (key) => svg.querySelector(".K-" + key);
    const show = (key, at, dur = 0.6, spread = 0.15) => {
      const g = G(key);
      const strokes = Array.from(g.querySelectorAll("path,circle,rect,line"));
      if (strokes.length) k.draw(strokes, at, dur, spread, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.06 }, at + 0.2);
    };
    // "group": the group, as the rule's source and as the group's own key
    const grp = k.word(seg, "group");
    lit([2, 7, 14, 15, 18, 19, 20], grp - 0.2);
    k.strike([$("#s06-t-u7"), $("#s06-t-u15")], grp, 0.4, 0.15);
    show("group", grp - 0.1, 0.8, 0);
    // "policy": the rule itself
    lit([3, 4, 5, 6, 8, 9, 10, 11, 12, 13], k.word(seg, "policy") - 0.15);
    // "Members": the two users
    const mem = k.word(seg, "Members");
    lit([16, 17], mem - 0.15);
    k.strike([$("#s06-t-u16"), $("#s06-t-u17")], mem, 0.4, 0.12);
    show("members", mem - 0.1, 0.5, 0.1);
    // "each other": accept
    const each = k.word(seg, "each", 1);
    k.strike($("#s06-t-u5"), each, 0.35, 0);
    show("link", each - 0.15, 0.6, 0.15);
    show("no", k.word(seg, "else") - 0.25, 0.5, 0.15);
  },
  sfx(ctx) {
    return [{ name: "lock", at: ctx.word("else") - 0.05, vol: 0.2 }];
  },
};
