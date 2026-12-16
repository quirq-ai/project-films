// 11 · What you type is never a row. The house moves along the ground to stand between your laptop
// and the container. It checks, introduces the two ends, and steps aside onto a ground of its own.
// One straight wire is left, and the letters you type cross it. Under the ground, the three
// tables get nothing.

import { BX, HX0, HX1, HS, WY, GY, LAP, VT } from "../../assets/plates/src/wires-geo.mjs";
import { wiresCss } from "./10-calls-home.mjs";
import { codeCss, codeCard } from "./_code.mjs";
import { only } from "./_world.mjs";

const TYPED = "make test";
const OFF = "no1 no2 no3 door nodoor prompt".split(" ");

export default {
  id: "11",
  css: `
${codeCss("#s11", { font: 21, lh: 34, padY: 10, padX: 24 })}
${wiresCss("#s11")}
#s11 .code .cl > u { transform: none; }
#s11 .code .cut > u { display: none; }
#s11 .zero { position: absolute; left: 118px; top: 212px; display: flex; align-items: center; gap: 30px; white-space: nowrap; }
#s11 .zero b { font: var(--display-w) 196px/0.84 var(--display); color: var(--link); }
#s11 .zero i { display: block; font: italic var(--serif-w) 44px/1.15 var(--serif); color: var(--ink); }
#s11 .zero u { display: block; margin-top: 12px; text-decoration: none; font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--muted); }
#s11 .ok { position: absolute; left: 758px; top: 546px; height: 36px; padding: 0 17px; border-radius: 18px; background: var(--link); color: var(--surface); font: 500 19px/36px "JetBrains Mono", monospace; white-space: nowrap; }
#s11 .tx { position: absolute; font: 400 24px/36px "JetBrains Mono", monospace; color: var(--ink); white-space: pre; }
#s11 .tx i { font-style: normal; color: var(--link); }
#s11 .in { position: absolute; left: 1412px; top: 500px; font: 500 19px/1 "JetBrains Mono", monospace; color: var(--link); white-space: pre; }
#s11 .fly { position: absolute; left: 0; top: 0; font: 600 27px/1 "JetBrains Mono", monospace; color: var(--link); white-space: pre; }
#s11 .ask { position: absolute; left: 648px; top: 462px; white-space: nowrap; }
#s11 .ask i { display: block; font: italic var(--serif-w) 35px/1 var(--serif); color: var(--ink2); }
#s11 .yes { position: absolute; left: 648px; top: 462px; font: var(--display-w) 46px/0.9 var(--display); color: var(--link); white-space: nowrap; }
#s11 .never { position: absolute; left: 118px; top: 690px; font: var(--display-w) 74px/1 var(--display); color: var(--link); white-space: nowrap; }
#s11 .gr2 { position: absolute; left: 0; top: 0; height: 2px; background: var(--ink); transform-origin: 50% 50%; }
`,
  html(ctx) {
    const geo = { dx: HX1 - HX0, hx: HX1, hs: HS, gy: GY, wy: WY, le: LAP.x + LAP.w + 30, bx: BX, n: TYPED.length };
    const letters = TYPED.split("").map((c, i) => `<span class="fly" id="s11-f${i}">${c === " " ? "" : c}</span>`).join("");
    return `${ctx.fig(7, "FROM THE SOURCE AND THE DOCS · V2.40.2")}
<div class="pw" id="s11-pw" data-geo='${JSON.stringify(geo)}'>${only(ctx.plate("wires"), (key) => !OFF.includes(key))}</div>
<div class="gr2" id="s11-gr2" style="left:722px;top:346px;width:420px"></div>
<div class="zero was"><b data-layout-allow-overlap>0</b><span><i>doors to come in by</i><u>THIS TEMPLATE PUBLISHES NO PORT</u></span></div>
<div class="ok was">connected</div>
<div class="lbl was" style="left:760px;top:608px">THIS FIRST CALL GOES ON A ROW TOO</div>
<div class="lbl was" style="left:1582px;top:716px">A SMALLER COPY,<br>WITHOUT THE<br>SERVER PART.</div>
<div class="was" id="s11-code">${codeCard(ctx, "s11-q", { label: "bootstrap_linux.sh · v2.40.2", lines: ["BINARY_URL=${ACCESS_URL}bin/coder-linux-${ARCH}", "...", "exec ./${BINARY_NAME} agent"], style: "left:118px;top:686px;width:672px;height:178px" })}</div>
<div class="lbl" style="left:1292px;top:374px"><b>my-ws</b></div>
<div class="lbl" id="s11-l1" style="left:130px;top:314px;letter-spacing:2px">YOUR LAPTOP</div>
<div class="tx" style="left:162px;top:378px" id="s11-t1"><i>$ </i><span id="s11-cmd">coder ssh my-ws</span></div>
<div class="tx" style="left:162px;top:416px" id="s11-t2"><i>coder@my-ws:~$ </i><span id="s11-cmd2">${TYPED}</span></div>
<div class="in" id="s11-in"><span id="s11-in2">${TYPED}</span></div>
${letters}
<div class="ask" id="s11-ask"><i>allowed?</i></div><div class="yes" id="s11-yes">yes</div>
<div class="lbl" id="s11-l2" style="left:640px;top:512px">NO DIRECT PATH? THE SERVER PASSES IT ON, STILL ENCRYPTED.<br>A TERMINAL IN THE BROWSER GOES THROUGH THE SERVER.</div>
<div class="never" id="s11-never">never a row</div>
<div class="lbl" id="s11-l3" style="left:121px;top:778px">PREMIUM CAN LOG WHO CONNECTED,<br>AND PROMPTS SENT TO AN AI.</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const svg = $(".plate-svg");
    const g = (key) => svg.querySelector(".K-" + key);
    const shapes = (key) => Array.from(g(key).querySelectorAll("path,rect,circle,line,ellipse"));
    const on = (key, at, dur = 0.6, spread = 0.4, ease) => {
      tl.fromTo(g(key), { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none" }, at);
      k.draw(shapes(key), at, dur, spread, ease);
      const tx = Array.from(g(key).querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, at + dur * 0.5);
    };
    const G = JSON.parse($("#s11-pw").dataset.geo);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    // the house moves along the ground; your laptop takes its place
    const srv = ["srv", "srvd", "bell"].map(g);
    tl.fromTo($$(".was"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none" }, S);
    tl.fromTo(g("out"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none" }, S);
    tl.fromTo(srv, { x: 0 }, { x: G.dx, duration: 1.15, ease: "power3.inOut" }, S + 0.05);
    on("lap", S + 0.75, 0.6, 0.4); on("lapd", S + 1.1, 0.4, 0.2);
    on("vault", S + 1.1, 0.7, 0); on("vaultd", S + 1.4, 0.5, 0.1); on("tabs", S + 1.3, 0.6, 0.3); on("tabsd", S + 1.7, 0.4, 0.1);
    k.fade(g("rows"), S + 1.9, 0.4);
    k.fade($("#s11-l1"), S + 1.2, 0.4);
    // a terminal, with the same program
    tl.fromTo($("#s11-t1 i"), { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none" }, w("terminal") - 0.25);
    k.typeOn($("#s11-cmd"), w("terminal") - 0.1, 0.9);
    tl.fromTo(g("copy"), { scale: 1, transformOrigin: "50% 100%" }, { scale: 1.16, duration: 0.18, ease: "power2.out", yoyo: true, repeat: 1 }, w("same") + 0.02);
    on("copy2", w("same") - 0.1, 0.5, 0.1);
    tl.fromTo(g("copy2"), { scale: 1, transformOrigin: "50% 100%" }, { scale: 1.16, duration: 0.18, ease: "power2.out", yoyo: true, repeat: 1 }, w("program") + 0.1);
    // the server checks
    on("end1", w("server") - 0.35, 0.4, 0, "power1.inOut");
    k.rise($("#s11-ask"), w("checks") - 0.1, { y: 10, dur: 0.35 });
    tl.fromTo($("#s11-ask"), { opacity: 1 }, { opacity: 0, duration: 0.15, ease: "none", immediateRender: false }, w("allowed") - 0.05);
    k.pop($("#s11-yes"), w("allowed") + 0.02, { from: 0.6 });
    // introduces the two ends
    on("end2", w("introduces"), 0.5, 0, "power1.inOut");
    k.pop(shapes("dots"), w("two") - 0.1, { from: 0.2, stagger: 0.18 });
    // and steps aside: smaller, on a ground of its own, out of the way
    const a = w("steps") - 0.05, o = `${G.hx + 290 - 160} ${G.gy - 108}`;
    tl.fromTo($("#s11-yes"), { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, a);
    tl.fromTo([g("end1"), g("end2")], { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, a);
    tl.fromTo(srv, { x: G.dx, y: 0, scale: 1, svgOrigin: o }, { x: G.dx, y: 346 - G.gy, scale: 0.6, svgOrigin: o, duration: 0.85, ease: "power3.inOut", immediateRender: false }, a);
    tl.fromTo($("#s11-gr2"), { scaleX: 0, opacity: 0 }, { scaleX: 1, opacity: 1, duration: 0.4, ease: "power2.out" }, a + 0.55);
    on("straight", w("aside") - 0.1, 0.55, 0, "power2.inOut");
    // what you type: the letters cross, and nothing lands below
    const p0 = w("aside") + 0.3, t0 = w("type") - 0.25, N = G.n;
    tl.fromTo($("#s11-t2 i"), { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none" }, p0);
    tl.fromTo(g("copy"), { x: 0, y: 0, scale: 1, opacity: 1 }, { x: 34, y: 2, scale: 0.6, opacity: 1, duration: 0.45, ease: "power2.inOut", immediateRender: false }, p0);
    k.typeOn($("#s11-cmd2"), t0, N * 0.11);
    const land = [];
    for (let i = 0; i < N; i++) {
      const f = $("#s11-f" + i), t = t0 + 0.06 + i * 0.11, d = 0.75;
      tl.fromTo(f, { opacity: 0 }, { opacity: 1, duration: 0.06, ease: "none" }, t);
      tl.fromTo(f, { x: G.le + 8, y: G.wy - 36 }, { x: G.bx - 22, y: G.wy - 36, duration: d, ease: "power1.inOut" }, t);
      tl.fromTo(f, { opacity: 1 }, { opacity: 0, duration: 0.08, ease: "none", immediateRender: false }, t + d - 0.06);
      land.push(t + d);
    }
    k.typeOn($("#s11-in2"), land[0], land[N - 1] - land[0] + 0.11);
    k.rise($("#s11-l2"), w("when") - 0.1, { y: 10, dur: 0.5 });
    // never a row
    on("empty", w("never") - 0.15, 0.3, 0);
    tl.fromTo(g("empty"), { opacity: 1 }, { opacity: 0.25, duration: 0.2, ease: "sine.inOut", yoyo: true, repeat: 3, immediateRender: false }, w("never") + 0.25);
    k.rise($("#s11-never"), w("never") - 0.1, { y: 18, dur: 0.5 });
    k.rise($("#s11-l3"), w("never") + 0.35, { y: 8, dur: 0.4 });
  },
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.word("terminal") - 0.1, vol: 0.22 },
      { name: "tick", at: ctx.word("allowed"), vol: 0.2 },
      { name: "tick", at: ctx.word("two") - 0.1, vol: 0.14 },
      { name: "tick", at: ctx.word("two") + 0.08, vol: 0.14 },
      { name: "whoosh", at: ctx.word("steps"), vol: 0.13 },
      { name: "keys", at: ctx.word("type") - 0.25, vol: 0.22 },
    ];
  },
};
