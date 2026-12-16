// 18 · Guard the file. The screen still shows sixteen dots. The file, standing open in a strongbox,
// shows sixteen letters, twice. The door swings to over it and the wheel turns. Then the newer way:
// the password goes along to the database, and the place where a copy would lie stays empty.

import { LEAF } from "../../assets/plates/src/safe-geo.mjs";
import { arrowHead } from "../../assets/plates/src/lib.mjs";
import { drum, pth } from "../../assets/plates/src/shapes.mjs";
import { STRIP, art, artCss, g, strip, stripCss } from "./_art.mjs";

const RX = 930, CW = 24, LX = LEAF[0] + 46, PW = 18, PY = 654;
export default {
  id: "18",
  css: `${artCss("#s18")}${stripCss("#s18")}
#s18 .h { position: absolute; left: ${RX}px; font: var(--display-w) 52px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s18 .lf { position: absolute; left: ${LX}px; font: var(--display-w) 46px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s18 .k { position: absolute; left: ${LX}px; font: 400 23px/1 "JetBrains Mono", monospace; color: var(--ink2); white-space: nowrap; }
#s18 .mo { position: absolute; left: ${RX}px; font: 400 27px/1 "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink); white-space: pre; }
#s18 .mo em { font-style: normal; color: var(--link); }
#s18 .nt { position: absolute; left: ${RX}px; font: italic var(--serif-w) 30px/1.2 var(--serif); color: var(--ink2); white-space: nowrap; }
#s18 .nt b { font: 500 24px/1 "JetBrains Mono", monospace; font-style: normal; color: var(--ink); }
#s18 .ru { position: absolute; left: ${RX}px; width: 866px; height: 1.6px; background: var(--con); opacity: .6; transform-origin: 0 50%; }
#s18 .nk { position: absolute; left: ${RX + STRIP(PW).w + 22}px; top: ${PY + 50}px; font: italic var(--serif-w) 32px/1 var(--serif); color: var(--link); white-space: nowrap; }
`,
  html(ctx) {
    return `<div class="pw" id="s18-pw">${ctx.plate("safe")}</div>
${ctx.fig(13, "EXAMPLE, FROM THE SOURCE · THE ARTICLE'S LAB VALUE")}
<div id="s18-safe"><div class="lf" id="s18-lf" style="top:${LEAF[1] + 10}px">the file</div>
<div class="k" style="top:${LEAF[1] + 104}px">"password":</div><div class="k" style="top:${LEAF[1] + 298}px">"result":</div>
${strip("s18-s0", LX, LEAF[1] + 148, CW, { state: "made", letters: true })}
${strip("s18-s1", LX, LEAF[1] + 342, CW, { state: "made", letters: true })}</div>
<div class="pw" id="s18-dw" style="pointer-events:none"></div>
<div class="h" id="s18-h0" style="top:222px">the screen hides it</div>
${strip("s18-dots", RX, 290, 30, { state: "made", dots: true })}
<div class="ru" id="s18-r0" style="top:364px"></div>
<div class="h" id="s18-h1" style="top:386px">guard it like the password itself</div>
<div class="nt" id="s18-n1" style="top:448px">OpenTofu, the open-source fork, can encrypt this file.</div>
<div class="ru" id="s18-r1" style="top:510px"></div>
<div class="h" id="s18-h2" style="top:532px">or keep no copy at all</div>
<div class="mo" id="s18-mo" style="top:600px">+ password_wo = <em>(write-only attribute)</em></div>
${art("s18-art", [g("to", [pth(`M${RX + STRIP(PW).w + 20} ${PY + 13}H1556${arrowHead(1556, PY + 13, 0, 20)}`, "a", 5)]), g("drum", drum(1640, 776, 112, 142))])}
${strip("s18-rec", RX, PY + 54, PW, { state: "plan" })}
<div id="s18-go" style="position:absolute;left:0;top:0">${strip("s18-gs", RX, PY, PW, { state: "made", dots: true })}</div>
<div class="nk" id="s18-nk">no copy kept</div>
<div class="nt" id="s18-n2" style="top:786px">From Terraform 1.11, where the provider offers it.</div>
<div class="nt" id="s18-n3" style="top:828px">You count its changes yourself: <b>password_wo_version</b></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), w = (x, n) => k.word(seg, x, n);
    const K = (key) => el.querySelector(".K-" + key);
    const G = (key, at, dur = 0.7, spread = 0.5) => {
      const g = K(key);
      k.draw(Array.from(g.querySelectorAll("path,rect,circle,line,ellipse")), at, dur, spread);
      tl.fromTo(g, { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none" }, at);
      const pf = g.querySelectorAll(".pf");
      if (pf.length) tl.fromTo(pf, { fillOpacity: 0 }, { fillOpacity: 1, duration: dur * 0.6, ease: "none" }, at + dur * 0.5);
    };
    // the door goes in front of what stands in the box: its groups move to a sheet of their own
    const svg = K("door").ownerSVGElement, front = svg.cloneNode(false), leaf = document.createElementNS("http://www.w3.org/2000/svg", "g");
    front.appendChild(leaf);
    leaf.appendChild(K("door")); leaf.appendChild(K("wheel")); front.appendChild(svg.querySelector(".K-hinge"));
    $("#s18-dw").appendChild(front);
    const hinge = "80 474", open = -0.2; // the hinge line, in the plate's own units
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    G("body", S + 0.02, 0.7, 0.6); G("inside", S + 0.2, 0.5, 0.4); G("leaf", S + 0.3, 0.5, 0.4);
    tl.fromTo(leaf, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, S + 0.35);
    tl.fromTo(leaf, { scaleX: open, svgOrigin: hinge }, { scaleX: open, duration: 0.01 }, S);
    tl.fromTo(K("hinge"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, S + 0.35);
    k.fade($("#s18-safe"), S + 0.45, 0.35);
    k.rise($("#s18-h0"), S + 0.15, { y: 10, dur: 0.45 });
    tl.fromTo($("#s18-dots"), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }, S + 0.25);
    for (const [i, r] of ["r0", "r1"].entries()) tl.fromTo($("#s18-" + r), { scaleX: 0 }, { scaleX: 1, duration: 0.7, ease: "power2.inOut" }, S + 0.4 + i * 0.15);
    // the file does not: the letters come forward
    tl.fromTo([$("#s18-s0"), $("#s18-s1")], { scale: 1, transformOrigin: "50% 50%" }, { scale: 1.05, duration: 0.25, ease: "power2.out", immediateRender: false, yoyo: true, repeat: 1, stagger: 0.12 }, w("doesn't") - 0.1);
    // guard it: the door swings to, and the wheel turns
    const g = w("guard") - 0.15;
    tl.fromTo(leaf, { scaleX: open, svgOrigin: hinge }, { scaleX: 1, duration: 1.15, ease: "power2.inOut", immediateRender: false }, g);
    tl.fromTo(K("wheel"), { rotation: 0, svgOrigin: "354 474" }, { rotation: 216, duration: 0.95, ease: "power3.inOut" }, g + 1.15);
    const lit = (id, at) => { // the three lines wait, faint, and light up in turn
      tl.fromTo($(id), { opacity: 0 }, { opacity: 0.2, duration: 0.5, ease: "none" }, S + 0.6);
      tl.fromTo($(id), { opacity: 0.2 }, { opacity: 1, duration: 0.35, ease: "none", immediateRender: false }, at);
    };
    lit("#s18-h1", g);
    k.fade($("#s18-n1"), g + 0.25, 0.4);
    // or no copy
    const n = w("Newer") - 0.1;
    lit("#s18-h2", n);
    k.fade($("#s18-mo"), n + 0.15, 0.35);
    k.fade($("#s18-n2"), n + 0.2, 0.35); k.fade($("#s18-n3"), n + 0.35, 0.35);
    k.fade($("#s18-rec"), n + 0.3, 0.35);
    tl.fromTo($("#s18-go"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, n + 0.3);
    G("drum", n + 0.3, 0.6, 0.6); G("to", n + 0.6, 0.5, 0);
    const p = w("pass") - 0.05;
    tl.fromTo($("#s18-go"), { x: 0 }, { x: 560, duration: 1.15, ease: "power2.inOut" }, p);
    tl.fromTo($("#s18-go"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, p + 0.95);
    tl.fromTo(K("drum"), { scale: 1, transformOrigin: "50% 100%" }, { scale: 1.06, duration: 0.16, ease: "power2.out", immediateRender: false, yoyo: true, repeat: 1 }, p + 1.1);
    k.rise($("#s18-nk"), w("keep") - 0.05, { y: 8, dur: 0.4 });
  },
  sfx(ctx) {
    return [
      { name: "whoosh", at: ctx.word("guard"), vol: 0.2 },
      { name: "lock", at: ctx.word("guard") + 1.0, vol: 0.34 },
      { name: "lock", at: ctx.word("guard") + 1.8, vol: 0.2 },
      { name: "whoosh", at: ctx.word("pass") + 0.1, vol: 0.16 },
      { name: "tick", at: ctx.word("no"), vol: 0.18 },
    ];
  },
};
