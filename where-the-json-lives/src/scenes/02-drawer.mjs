// 02 A file, if you know its name. The record goes into a drawer of its own, and the drawer takes
// its name from the tag on the umbrella. Asked for by that name, it comes straight back.
import { card, cardCss } from "./_card.mjs";
import { FW, FX, FY, hanging, homeFront, slip, slipCss } from "./_close-wall.mjs";
import { at, base, own } from "./_mount.mjs";

const F = { font: 28, lh: 41, pad: [20, 26] };
export default {
  id: "02",
  css: `${base("#s02")}${cardCss("#s02")}${slipCss("#s02")}
#s02-a { transform-origin: 0 0; }`,
  html(ctx) {
    return `<div class="pw">${own(ctx.plate("drawers"), "02")}</div>
<svg class="over" viewBox="0 0 1920 1080">${hanging("s02")}<path id="s02-ln" class="a dr" pathLength="100" stroke-width="2.6" d="M262 424C340 400 400 470 ${FX + 24} ${FY + 34}"/></svg>
${card("s02-a", { x: 1290, y: 450, w: 462, ...F })}
<svg class="over" viewBox="0 0 1920 1080">${homeFront("s02", false)}<path id="s02-ask" class="a dr" pathLength="100" stroke-width="2.6" d="M1318 296C1120 300 900 330 ${FX + FW + 4} ${FY + 24}"/></svg>
${slip("s02-s", 1318, 214, 406, "WHAT DO YOU KNOW?", [["tag", "1042"]])}
<div class="rec" id="s02-done" style="left:900px;top:560px;width:350px;padding:20px 26px 20px"><div class="display" style="font-size:54px;line-height:1;white-space:nowrap">10.4 millionths</div><div class="mono" style="margin-top:10px;font-size:18px;line-height:1.5;color:var(--ink2)">of a second, to open the drawer and read it</div></div>
<div class="lab" id="s02-made" ${at(120, 158)}>MADE-UP RECORDS, REALLY TIMED</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => k.$(s, el), w = (x, n) => k.word(seg, x, n), off = { immediateRender: false };
    const file = w("file"), tagw = w("tag", 0), ten = w("ten"), iff = w("if"), ask = w("ask"), by = w("by"), done = w("done");
    k.drawPlate($(".pw"), S - 0.35, 1.5, { lbl: 0.35, lblSpan: 0.3, mainSpread: 0.5, detSpread: 0.4 });
    k.fade($(".K-names"), S + 0.1, 0.5);
    k.fade($(".K-hook"), S + 0.1, 0.4);
    k.fade([$("#s02-umb"), $("#s02-tag"), $("#s02-fr")], S + 0.05, 0.4);
    // the record, where the first frame left it, goes into a drawer
    const A = { x: -244, y: -224, scale: 1 }, B = { x: 553 - 1290, y: 452 - 450, scale: 0.34 };
    tl.fromTo($("#s02-a"), { ...A }, { ...A, duration: 0.1 }, S);
    tl.fromTo($("#s02-a"), { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none" }, S);
    tl.fromTo($(".K-in"), { opacity: 0 }, { opacity: 0, duration: 0.05 }, S);
    const fr = $("#s02-fr"), fo = { svgOrigin: fr.dataset.o };
    const pull = (t, d = 0.42) => {
      tl.fromTo($(".K-in"), { opacity: 0 }, { opacity: 1, duration: 0.05, ease: "none", ...off }, t);
      tl.fromTo(fr, { y: 0, scale: 1, ...fo }, { y: 76, scale: 1.05, ...fo, duration: d, ease: "power3.out", ...off }, t);
    };
    const push = (t, d = 0.34) => {
      tl.fromTo(fr, { y: 76, scale: 1.05, ...fo }, { y: 0, scale: 1, ...fo, duration: d, ease: "power3.in", ...off }, t);
      tl.fromTo($(".K-in"), { opacity: 1 }, { opacity: 0, duration: 0.05, ease: "none", ...off }, t + d);
    };
    pull(w("simplest") + 0.1);
    tl.fromTo($("#s02-a"), { ...A }, { ...B, duration: 0.85, ease: "power3.inOut", ...off }, w("home") - 0.15);
    tl.fromTo($("#s02-a"), { ...B }, { ...B, y: 80, duration: 0.28, ease: "power2.in", ...off }, file - 0.04);
    tl.fromTo($("#s02-a"), { opacity: 1 }, { opacity: 0, duration: 0.08, ease: "none", ...off }, file + 0.22);
    push(file + 0.26);
    // its name
    tl.fromTo($("#s02-tag"), { scale: 1 }, { scale: 1.14, duration: 0.3, ease: "power2.out", transformOrigin: "50% 0%", yoyo: true, repeat: 1, ...off }, w("umbrella's"));
    k.draw([$("#s02-ln")], tagw - 0.1, 0.75, 0, "power2.inOut");
    tl.fromTo($("#s02-nm"), { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 1.05, ease: "steps(9)" }, ten - 0.05);
    tl.fromTo($("#s02-ln"), { opacity: 1 }, { opacity: 0, duration: 0.4, ease: "none", ...off }, iff + 0.2);
    // asked for by its name
    k.rise($("#s02-s"), iff, { y: 26, dur: 0.5 });
    tl.fromTo($("#s02-s-v0"), { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 0.5, ease: "steps(8)" }, w("ever") + 0.1);
    k.fade($("#s02-made"), iff + 0.1, 0.5);
    k.draw([$("#s02-ask")], ask - 0.05, 0.55, 0, "power2.inOut");
    pull(by + 0.05, 0.3);
    tl.fromTo($("#s02-a"), { opacity: 0 }, { opacity: 1, duration: 0.06, ease: "none", ...off }, by + 0.2);
    tl.fromTo($("#s02-a"), { ...B, y: 40 }, { ...B, y: -40, duration: 0.22, ease: "power2.out", ...off }, by + 0.2);
    tl.fromTo($("#s02-a"), { ...B, y: -40 }, { x: 0, y: 0, scale: 1, duration: 0.7, ease: "power3.inOut", ...off }, by + 0.42);
    k.rise($("#s02-done"), by + 0.78, { y: 14, dur: 0.4 });
    k.counter(done, "RECORDS READ", 1, 0.3);
  },
  sfx: (ctx) => [{ name: "page", at: ctx.word("home") - 0.1, vol: 0.18 }, { name: "seal", at: ctx.word("file") + 0.5, vol: 0.22 }, { name: "keys", at: ctx.word("ten"), vol: 0.26 }, { name: "page", at: ctx.word("by") + 0.2, vol: 0.2 }, { name: "tick", at: ctx.word("done"), vol: 0.25 }],
};
