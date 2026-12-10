// 11 · An invite. The share plate (cli.py:1242-1251, server.py:2215-2338): the four heads
// engrave first; the request on "share"; the lookup at Clerk on "user"; the invite into bob's
// list only, in the accent, on "invite" (the HUD turns to INVITES · AT MOST 20,
// server.py:205); its card fills on "name" and "repos"; what is not in it is struck on
// "nothing"; the answer, never sooner than 1.5 s, closes the sequence on "else".

import { PL } from "./_mount.mjs";

export default {
  id: "11",
  css: `
#s11 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s11 .plate-svg .K { color: var(--ink); }
#s11 .plate-svg .K text { fill: var(--ink2); }
#s11 .plate-svg .K-3 { color: var(--link); }
#s11 .plate-svg .K-3 text { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(6, "SHARING · xo share")}
<div class="pw" id="s11-pw">${ctx.plate("share")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.5, mainSpread: 0.08, detSpread: 0.1 });
    tl.fromTo(el.querySelector("#s11-pw"), { scale: 1.02, transformOrigin: "50% 50%" }, { scale: 1, duration: T, ease: "none" }, S);
    const G = (n) => svg.querySelector(".K-" + n);
    const texts = (n) => Array.from(G(n).querySelectorAll("text"));
    const strokes = (n) => Array.from(G(n).querySelectorAll("path,circle,rect,line"));
    const fadeIn = (els, at, stagger = 0.06) => tl.fromTo(els, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger }, at);
    const step = (n, at) => {
      k.draw(strokes(n), at, 0.6, 0.15, "power2.inOut");
      fadeIn(texts(n), at + 0.2, 0.08);
    };
    step(1, k.word(seg, "share") - 0.1);
    step(2, k.word(seg, "user") - 0.1);
    // the invite: circle and arrow on "invite", then the card; texts(3) is
    // [3, label, from, item, projects, "", "", ada, space:dev, ada/app main, ada/api v2.1, ada/docs 4f9c2e1, id note]
    const inv = k.word(seg, "invite") - 0.1;
    const s3 = strokes(3), t3 = texts(3);
    k.draw(s3.slice(0, 2), inv, 0.6, 0.15, "power2.inOut");
    fadeIn(t3.slice(0, 2), inv + 0.2, 0.08);
    k.draw(s3.slice(2), inv + 0.5, 0.6, 0, "power2.inOut");
    fadeIn([t3[2], t3[7], t3[3]], inv + 0.8, 0.1);
    fadeIn([t3[8]], k.word(seg, "name") - 0.1);
    fadeIn([t3[4], t3[9], t3[10], t3[11]], k.word(seg, "repos") - 0.1, 0.1);
    fadeIn([t3[12]], k.word(seg, "refs") - 0.05);
    k.counter(k.word(seg, "invite"), "INVITES · AT MOST", 20, 0.8);
    // not in it: the words, then their strikes
    const no = k.word(seg, "nothing");
    fadeIn(texts(4), no - 0.15, 0.08);
    k.draw(strokes(4), no + 0.25, 0.35, 0.15, "power2.out");
    // the answer
    step(5, k.word(seg, "else") - 0.1);
  },
  sfx(ctx) {
    return [{ name: "seal", at: ctx.word("invite") - 0.05, vol: 0.22 }];
  },
};
