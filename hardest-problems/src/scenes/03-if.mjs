// 03 · A proof that starts with if. Hooley's result is a stone slab (FIG. 2) with his words cut
// into it. One column is his proof. Take the other away and the slab dips: that column is an IF,
// and it stands for a drawing of its own, the count of primes beside Riemann's curve.
import { COL, GRAPH, SLAB } from "../../assets/plates/src/prop-geo.mjs";
import { typeCss } from "./_type.mjs";
import { PL } from "./_map.mjs";

const sx = (x) => PL.x + x * PL.s, sy = (y) => PL.y + y * PL.s;
const cx = sx(COL.right.x + COL.right.w / 2);
// the primes like seven themselves: 1/p goes its full distance of p - 1 digits (as lab step 2)
const LIKE = []; for (let p = 7; LIKE.length < 70; p++) { let prime = true; for (let d = 2; d * d <= p; d++) if (p % d === 0) prime = false; if (!prime) continue; let r = 10 % p, n = 1; while (r !== 1) { r = (r * 10) % p; n++; } if (n === p - 1) LIKE.push(p); }
export default {
  id: "03",
  css: `${typeCss("#s03")}
#s03 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s03 .plate-svg .K { color: var(--ink); }
#s03 .plate-svg .K-slabd, #s03 .plate-svg .K-leftd, #s03 .plate-svg .K-groundd, #s03 .plate-svg .K-axes, #s03 .plate-svg .K-num, #s03 .plate-svg .K-stairsd { color: var(--ink2); }
#s03 .plate-svg .K-right, #s03 .plate-svg .K-curve { color: var(--link); }
#s03 .iff { position: absolute; left: ${cx - 100}px; width: 200px; top: 530px; text-align: center; font: var(--display-w) 118px/1 var(--display); color: var(--link); }
#s03 .pf { left: 520px; top: 548px; }
#s03 .not { left: ${cx - 150}px; width: 300px; text-align: center; top: 780px; color: var(--link); font-weight: 600; }
#s03 .gt { left: ${sx(GRAPH.x0)}px; top: 278px; }
#s03 .l1 { left: ${sx(GRAPH.x0) + 34}px; top: 336px; color: var(--link); }
#s03 .l2 { left: ${sx(GRAPH.x0) + 34}px; top: 384px; }
#s03 .rh { left: ${sx(GRAPH.x0) - 4}px; top: 812px; font-size: 62px; color: var(--link); }
#s03 .far { left: ${sx(GRAPH.x0)}px; top: 770px; font-size: 28px; }
#s03 .on { left: ${sx(GRAPH.x0)}px; top: 214px; }
#s03 .run { position: absolute; left: ${sx(GRAPH.x0)}px; top: 252px; width: 610px; display: grid; grid-template-columns: repeat(7, 1fr); row-gap: 11px; mask-image: linear-gradient(180deg, #000 0%, #000 52%, transparent 100%); }
#s03 .run b { font: normal var(--display-w) 44px/1.1 var(--display); color: var(--ink2); }
#s03 .run b.s { color: var(--link); }
#s03 .wide { left: ${cx - 300}px; width: 600px; top: 826px; font-size: 26px; text-align: center; }
`,
  html(ctx) {
    return `${ctx.fig(2, "A RESULT, A PROOF, AND ONE GUESS")}
<div class="pw">${ctx.plate("prop")}</div>
<svg class="ov" viewBox="0 0 1920 1080"><path class="acc" id="s03-lead" pathLength="100" d="M${cx + 70} 590H${sx(GRAPH.x0) - 22}M${sx(GRAPH.x0) - 34} 581L${sx(GRAPH.x0) - 20} 590L${sx(GRAPH.x0) - 34} 599"/></svg>
<div id="s03-list"><div class="lab sm on">PRIMES LIKE SEVEN</div><div class="run">${LIKE.map((p, i) => `<b class="${i ? "" : "s"}">${p}</b>`).join("")}</div></div>
<div class="it pf" id="s03-pf">his proof,<br>sound at every step</div>
<div class="iff" id="s03-iff">IF</div>
<div class="lab not" id="s03-not">NOT PROVED</div>
<div class="it wide" id="s03-wide">his if needs its wider form, for number fields</div>
<div class="lab sm gt" id="s03-gt">HOW MANY PRIMES, UP TO EACH NUMBER</div>
<div class="it l1" id="s03-l1">Riemann's curve, 1859</div>
<div class="it l2" id="s03-l2">the count, one step a prime</div>
<div class="dis rh" id="s03-rh">the Riemann hypothesis</div>
<div class="it far" id="s03-far">the count never strays far from the curve</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n), G = (n) => $$(`.K-${n} path, .K-${n} rect, .K-${n} line`);
    const pop = (sel, at, dur = 0.4) => tl.fromTo($(sel), { opacity: 0 }, { opacity: 1, duration: dur, ease: "none" }, at);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.05);
    k.draw(G("ground"), S, 0.5, 0.1);
    k.draw(G("groundd"), S + 0.25, 0.7, 0.4);
    k.draw(G("left"), S + 0.05, 0.7, 0.3);
    k.draw(G("leftd"), S + 0.5, 0.8, 0.6);
    k.draw(G("slab"), S + 0.3, 0.8, 0.2);
    k.draw(G("slabd"), S + 0.9, 0.8, 0.4);
    // they go on and on, and fade when the proof turns out to have an if
    const run = $$(".run b"), r0 = S + 0.25, r1 = w("do.") + 0.15;
    pop(".on", S + 0.1, 0.3);
    tl.fromTo(run, { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none", stagger: (r1 - r0 - 0.2) / (run.length - 1) }, r0);
    tl.fromTo($("#s03-list"), { opacity: 1 }, { opacity: 0.28, duration: 0.5, ease: "none", immediateRender: false }, w("But") - 0.05);
    tl.fromTo($("#s03-list"), { opacity: 0.28 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, w("if", 1) - 0.35);
    pop(".K-who", w("1967,") + 0.05);
    pop("#s03-pf", w("proved") - 0.1);
    tl.fromTo($(".K-ins"), { opacity: 0, clipPath: "inset(0 100% 0 0)" }, { opacity: 1, clipPath: "inset(0 0% 0 0)", duration: 0.9, ease: "power1.inOut" }, w("they") - 0.1);
    // without the second column the slab dips; the if holds it level
    const slab = [$(".K-slab"), $(".K-slabd"), $(".K-who"), $(".K-ins")], O = "214 328";
    tl.fromTo(slab, { rotation: 0, svgOrigin: O }, { rotation: 1.9, svgOrigin: O, duration: 0.7, ease: "power2.in" }, w("But") - 0.05);
    k.draw(G("right"), w("proof") - 0.1, 0.9, 0.5);
    tl.fromTo(slab, { rotation: 1.9, svgOrigin: O }, { rotation: 0, svgOrigin: O, duration: 0.42, ease: "back.out(2.2)", immediateRender: false }, w("if:") - 0.3);
    k.pop($("#s03-iff"), w("if:") - 0.1, { from: 0.5, dur: 0.5 });
    // what the if says
    k.draw([$("#s03-lead")], w("if", 1), 0.4, 0);
    // the empty graph takes the list's place at once; the voice fills it
    k.draw(G("axes"), w("if", 1) - 0.25, 0.5, 0.2);
    pop(".K-num", w("if", 1));
    pop("#s03-gt", w("if", 1) - 0.1, 0.3);
    k.draw(G("stairs"), w("primes") + 0.1, 1.5, 0, "none");
    k.draw(G("stairsd"), w("primes") + 0.5, 0.8, 0.8);
    pop("#s03-l2", w("spread"));
    k.draw(G("curve"), w("Riemann") - 0.05, 1.3, 0, "power1.inOut");
    pop("#s03-l1", w("guessed"));
    k.pop($("#s03-not"), w("Nobody") + 0.1, { from: 0.8, dur: 0.4 });
    tl.fromTo([$(".K-right"), $("#s03-iff")], { opacity: 1 }, { opacity: 0.3, duration: 0.45, ease: "power1.inOut", yoyo: true, repeat: 3, immediateRender: false }, w("Nobody"));
    k.rise($("#s03-rh"), w("the", 1) - 0.05, { y: 16, dur: 0.55 });
    pop("#s03-far", w("1859.") + 0.2);
    pop("#s03-wide", w("that", 1) - 0.05);
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.seg.start + 0.1, vol: 0.14 }, { name: "seal", at: ctx.word("if:"), vol: 0.16 }, { name: "pencil", at: ctx.word("Riemann"), vol: 0.12 }];
  },
};
