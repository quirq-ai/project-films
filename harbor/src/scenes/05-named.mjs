// 05 · Each file is named by its own bytes. The seal of layer 1, close up: its 64 digits go round
// the rim and each four of them become one petal. Then the same bytes come ashore again, wearing
// the same seal, and are sent back: that file is here already.
import { FILES, MODEL, quay, stageCss } from "./_stage.mjs";
import { crateArt } from "../../assets/plates/src/stage-geo.mjs";

const TWIN = 1392;
export default {
  id: "05",
  css: `${stageCss("#s05")}
#s05 .ov { position: absolute; left: 0; top: 0; width: 1600px; height: 1000px; overflow: visible; }
#s05 .crate { fill: none; stroke: currentColor; stroke-linecap: round; stroke-linejoin: round; }
#s05 .crate text { stroke: none; }
#s05 .dg { position: absolute; left: 1508px; top: 330px; font: var(--display-w) 68px/1 var(--display); color: var(--ink); }
#s05 .dn { position: absolute; left: 1510px; top: 408px; font: italic var(--serif-w) 26px/1.28 var(--serif); color: var(--ink2); white-space: nowrap; }
#s05 .pa { position: absolute; left: 1090px; top: 706px; width: 400px; text-align: center; font: 400 17px/1.5 "JetBrains Mono", monospace; letter-spacing: -.2px; color: var(--ink2); white-space: nowrap; }
#s05 .tw { position: absolute; left: 1510px; top: 500px; font: italic var(--serif-w) 26px/1.1 var(--serif); color: var(--ink); white-space: nowrap; }
#s05 .ring { position: absolute; top: 735px; width: 152px; height: 33px; border: 3px solid var(--ink); border-radius: 7px; }`,
  html(ctx) {
    const f = FILES[0], a = crateArt(f, { dx: TWIN });
    return `${ctx.fig(4, MODEL)}
<div class="ttl">Named by its own bytes</div>
${quay(ctx, "s05")}
<div class="st" id="s05-seal">${ctx.plate("seal")}</div>
<div class="pa" id="s05-pa">its folder on the disk<br>.../sha256/01/${f.short}...</div>
<div class="dg" id="s05-dg">a digest</div>
<div class="dn" id="s05-dn">64 digits, worked out<br>from the bytes alone</div>
<svg class="ov" viewBox="0 0 1600 1000"><g class="crate" id="s05-twin">${a.body}${a.seal}${a.tag}</g></svg>
<div class="tw" id="s05-t1">the same bytes, sent again</div>
<div class="tw" id="s05-t2">already here: not kept again</div>
<i class="ring" id="s05-r0" style="left:${f.cx - 76}px"></i><i class="ring" id="s05-r1" style="left:${f.cx + TWIN - 76}px"></i>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    k.rise($(".ttl"), S + 0.05, { y: 16, dur: 0.5 });
    k.drawPlate($("#s05-seal"), S, 1.6, { mainSpread: 0.3, detSpread: 0.3 });
    tl.fromTo($("#s05-seal .wax"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, S + 0.1);
    k.draw($$(".K-to path"), S + 0.25, 1.0, 0);
    // the digits go round, and every four of them make a petal
    const t0 = w("fingerprint") - 0.2, span = 2.0;
    tl.fromTo($$(".K-digits text"), { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none", stagger: span / 64 }, t0);
    tl.fromTo($$(".K-petals path"), { scale: 0, opacity: 0, svgOrigin: "1290 500" }, { scale: 1, opacity: 1, svgOrigin: "1290 500", duration: 0.4, ease: "back.out(1.5)", stagger: span / 16 }, t0 + span / 16);
    k.rise($("#s05-pa"), w("named") - 0.1, { y: 8, dur: 0.4 });
    k.rise($("#s05-dg"), w("digest") - 0.15, { y: 10, dur: 0.45 });
    k.rise($("#s05-dn"), w("digest") + 0.15, { y: 10, dur: 0.45 });
    // the same bytes again
    const tw = $("#s05-twin"), a = w("same") - 0.25, b = w("kept") - 0.05;
    tl.fromTo(tw, { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none" }, a);
    tl.fromTo(tw, { x: 330 }, { x: 0, duration: 0.95, ease: "power3.out" }, a);
    k.rise($("#s05-t1"), a + 0.3, { y: 8, dur: 0.4 });
    tl.fromTo([$("#s05-r0"), $("#s05-r1")], { opacity: 0, scale: 1.14 }, { opacity: 1, scale: 1, duration: 0.3, ease: "power2.out", stagger: 0.12 }, w("same", 1) - 0.1);
    tl.fromTo($("#s05-r1"), { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, b);
    tl.fromTo($("#s05-t1"), { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, w("so") - 0.15);
    k.rise($("#s05-t2"), w("so") + 0.05, { y: 8, dur: 0.35 });
    tl.fromTo(tw, { x: 0 }, { x: 330, duration: 0.9, ease: "power2.in", immediateRender: false }, b);
    tl.fromTo(tw, { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, b + 0.65);
  },
  sfx(ctx) {
    return [{ name: "keys", at: ctx.word("fingerprint") - 0.2, vol: 0.2 }, { name: "seal", at: ctx.word("digest") - 0.1, vol: 0.26 }, { name: "tick", at: ctx.word("same", 1) - 0.1, vol: 0.2 }, { name: "whoosh", at: ctx.word("kept") - 0.05, vol: 0.14 }];
  },
};
