// 09 · A space. The space plate (server.py:199, 2060; workspace.py:214-233; gitops.py:3-5): the
// record's frame, ./dev/ and github.com engrave first; the name on "name"; the ten slots and the
// three repos on "ten" (the HUD turns to REPOS · PER SPACE 10); the refs on "branch", "tag" and
// "commit", one each; the install on "install"; the clones from GitHub, in the accent, on
// "clones".

import { PL } from "./_mount.mjs";

export default {
  id: "09",
  css: `
#s09 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s09 .plate-svg .K { color: var(--ink); }
#s09 .plate-svg .K text { fill: var(--ink2); }
#s09 .plate-svg .K-1 text { fill: var(--ink); }
#s09 .plate-svg .K-5 { color: var(--link); }
#s09 .plate-svg .K-5 text { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(4, "A SPACE · xo install")}
<div class="pw" id="s09-pw">${ctx.plate("space")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.5, mainSpread: 0.08, detSpread: 0.1 });
    tl.fromTo(el.querySelector("#s09-pw"), { scale: 1.02, transformOrigin: "50% 50%" }, { scale: 1, duration: T, ease: "none" }, S);
    const G = (n) => svg.querySelector(".K-" + n);
    const texts = (n) => Array.from(G(n).querySelectorAll("text"));
    const strokes = (n) => Array.from(G(n).querySelectorAll("path,circle,rect"));
    const fadeIn = (els, at, stagger = 0.06) => tl.fromTo(els, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger }, at);
    // the name
    const name = k.word(seg, "name");
    fadeIn(texts(1), name - 0.1);
    tl.fromTo(texts(1), { y: 10 }, { y: 0, duration: 0.6, ease: "power3.out" }, name - 0.1);
    // the ten slots, then the three repos in them
    const ten = k.word(seg, "ten");
    k.draw(strokes(2), ten - 0.15, 0.35, 0.5, "power2.out");
    fadeIn(texts(2), ten + 0.15, 0.1);
    k.counter(ten, "REPOS · PER SPACE", 10, 0.8);
    // the refs: texts(3) is [main, v2.1, 4f9c2e1, a branch, a tag, a commit]
    const r = texts(3);
    ["branch", "tag", "commit"].forEach((w, i) => fadeIn([r[i], r[i + 3]], k.word(seg, w) - 0.1, 0.1));
    // the install, then the clones
    const inst = k.word(seg, "install");
    k.draw(strokes(4), inst - 0.2, 0.5, 0.6, "power2.inOut");
    fadeIn(texts(4), inst, 0.05);
    k.draw(strokes(5), k.word(seg, "clones") - 0.1, 0.6, 0, "power2.inOut");
    fadeIn(texts(5), k.word(seg, "clones") + 0.2, 0.1);
  },
};
