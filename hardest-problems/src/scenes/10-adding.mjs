// 10 · Adding meets multiplying. The busiest bridge, then one sum under it: 1 + 48 = 49, taken
// apart into primes. Each prime once makes 42, which is less than 49 (lab step 1). Eighty-four
// results land on the bridge.
import { mapCss, mapHtml, view, withMap } from "./_map.mjs";
import { typeCss } from "./_type.mjs";

const brick = (n, x, i) => `<i class="bk p${n}" data-n="${n}" style="left:${x + i * 54}px;top:728px">${n}</i>`;
const big = (t, x, c = "") => `<span class="e ${c}" style="left:${x - 150}px">${t}</span>`;
export default {
  id: "10",
  css: `${mapCss("#s10", { left: [170, 300], right: [1395, 1470] })}${typeCss("#s10")}
#s10 .mapbox { mask-image: linear-gradient(180deg, transparent 200px, #000 250px, #000 842px, transparent 888px), linear-gradient(90deg, transparent 250px, #000 300px, #000 1395px, transparent 1470px); }
/* the far right of the sheet, a second copy that goes when the sum needs the room */
#s10 .far { position: absolute; inset: 0; }
#s10 .far .mapbox { mask-image: linear-gradient(180deg, transparent 200px, #000 250px, #000 842px, transparent 888px), linear-gradient(90deg, transparent 1320px, #000 1395px, #000 1770px, transparent 1856px); }
#s10 .e { position: absolute; top: 560px; width: 300px; text-align: center; font: var(--display-w) 150px/1 var(--display); color: var(--ink); }
#s10 .e.op { color: var(--ink2); font-size: 110px; top: 582px; }
#s10 .e.op.tm { font-size: 66px; top: 602px; }
#s10 .bk { position: absolute; width: 48px; height: 48px; border: 2.5px solid var(--ink); background: var(--bg); text-align: center; font: normal var(--display-w) 36px/43px var(--display); color: var(--ink); }
#s10 .bb { position: absolute; z-index: 1; top: 574px; width: 122px; height: 122px; border: 4px solid var(--link); background: var(--bg); text-align: center; font: normal var(--display-w) 104px/112px var(--display); color: var(--link); }
#s10 .bb.slot { border: 3px dashed color-mix(in oklab, var(--ink2) 50%, var(--bg)); background: none; }
#s10 .once { left: 1070px; width: 420px; text-align: center; top: 728px; font-size: 32px; }
#s10 .none { left: 120px; width: 140px; text-align: center; top: 738px; font-size: 25px; }
#s10 .less { left: 0; right: 0; top: 808px; text-align: center; font-size: 56px; }
#s10 .rare { left: 1230px; top: 828px; }
#s10 .cnt { left: 1500px; top: 206px; font-size: 200px; }
#s10 .cw { left: 1506px; top: 412px; font-size: 32px; }
#s10 .nm { left: 1505px; top: 456px; font-size: 41px; }
#s10 .mg { left: 122px; top: 806px; font-size: 28px; }
`,
  html(ctx) {
    const views = { near: view(548, 752, 950, 520, 2.1), push: view(548, 752, 950, 520, 2.2), up: view(548, 754, 868, 372, 1.9) };
    return `${mapHtml(ctx, "10", { views, dots: ["collatz", "twin", "ns", "ym", "hodge", "bsd", "langlands", "abc"] })}
<div class="far">${mapHtml(ctx, "10b", { views, dots: ["ns"], marks: ["ns"] })}</div>
${ctx.fig(8, "ONE SUM, TAKEN APART INTO PRIMES")}
<div class="dis nm" id="s10-nm">the abc conjecture</div>
<div class="it mg" id="s10-mg">the guess: past any fixed margin,<br>only finitely many sums do this</div>
<div id="s10-sum">${big("1", 190)}${big("+", 296, "op")}${big("48", 432)}${big("=", 576, "op")}${big("49", 716)}</div>
<div id="s10-bricks">${[2, 2, 2, 2, 3].map((n, i) => brick(n, 300, i)).join("")}${[7, 7].map((n, i) => brick(n, 665, i)).join("")}</div>
<div id="s10-slots">${[1059, 1219, 1379].map((x) => `<i class="bb slot" style="left:${x}px"></i>`).join("")}</div>
<div id="s10-prod">${[[2, 1059], [3, 1219], [7, 1379]].map(([n, x]) => `<i class="bb" id="s10-b${n}" style="left:${x}px">${n}</i>`).join("")}${big("×", 1200, "op tm")}${big("×", 1360, "op tm")}${big("=", 1570, "op")}${big("42", 1710, "ac")}</div>
<div class="it none" id="s10-none">no primes</div>
<div class="it once" id="s10-once">each prime once, multiplied</div>
<div class="dis less" id="s10-less"><span class="ac">42</span> is less than 49</div>
<div class="lab sm rare" id="s10-rare">ONLY 6 OF THE 1,501 SUCH SUMS<br>BELOW 100 DO THIS · LOCAL RUN</div>
<div class="dis cnt" id="s10-cnt" data-layout-allow-overlap>0</div>
<div class="it cw" id="s10-cw" data-layout-allow-overlap>results wait on</div>`;
  },
  motion: withMap(function (tl, S, T, k, seg, el, M) {
    const { $, $$, v } = M, w = (x, n) => k.word(seg, x, n);
    const pop = (els, at, dur = 0.35) => tl.fromTo(els, { opacity: 0 }, { opacity: 1, duration: dur, ease: "none" }, at);
    const name = $$(".plate-map .K-names text"), beatText = (t, at) => { tl.fromTo(t, { scale: 1, transformOrigin: "50% 50%" }, { scale: 1.28, duration: 0.25, ease: "power2.out" }, at); tl.fromTo(t, { scale: 1.28 }, { scale: 1, duration: 0.4, ease: "power2.inOut", immediateRender: false }, at + 0.3); };
    const far = $(".far .mapw"), farName = $$(".far .K-names text");
    M.show(S, 0.3);
    tl.fromTo(far, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, S);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.05);
    M.beat("abc", w("busiest"), 1.9);
    beatText(name[5], w("adding") - 0.1);
    beatText([name[6], farName[6]], w("multiplying.") - 0.05);
    const one = w("One");
    M.view(v.near, v.push, S + 0.02, one - 0.95 - S, "none");
    M.view(v.push, v.up, one - 0.93, 0.93, "power2.inOut");
    tl.fromTo(far, { ...v.near }, { ...v.push, duration: one - 0.95 - S, ease: "none" }, S + 0.02);
    tl.fromTo(far, { ...v.push }, { ...v.up, duration: 0.93, ease: "power2.inOut", immediateRender: false }, one - 0.93);
    tl.fromTo($(".far"), { opacity: 1 }, { opacity: 0, duration: 0.5, ease: "none" }, one - 0.93);
    // the sum, word by word
    const e = $$("#s10-sum .e");
    [["One"], ["plus"], ["forty-eight"], ["is"], ["forty-nine,"]].forEach(([x], i) => k.rise(e[i], w(x) - 0.08, { y: 22, dur: 0.4 }));
    pop($$(".slot"), w("plus"), 0.4);
    const b = $$("#s10-bricks .bk");
    tl.fromTo(b, { opacity: 0, y: -22 }, { opacity: 1, y: 0, duration: 0.3, ease: "power2.out", stagger: 0.07 }, w("forty-nine,") + 0.35);
    pop($("#s10-none"), w("forty-nine,") + 0.5);
    // each prime once
    const p = $$("#s10-prod .e");
    [["two,", 2, 0], ["three", 3, 4], ["seven.", 7, 5]].forEach(([x, n, i]) => {
      const at = w(x) - 0.12, t = $(`#s10-b${n}`), from = b[i], dx = from.offsetLeft - t.offsetLeft + 24 - 61, dy = 728 + 24 - 574 - 61;
      tl.fromTo(t, { x: dx, y: dy, scale: 0.39, opacity: 0 }, { x: dx, y: dy, scale: 0.39, opacity: 1, duration: 0.08, ease: "none" }, at - 0.1);
      tl.fromTo(t, { x: dx, y: dy, scale: 0.39 }, { x: 0, y: 0, scale: 1, duration: 0.5, ease: "power3.inOut", immediateRender: false }, at);
    });
    pop(p[0], w("three") + 0.32, 0.2);
    pop(p[1], w("seven.") + 0.32, 0.2);
    pop($("#s10-once"), w("two,"), 0.3);
    k.rise([p[2], p[3]], w("seven.") + 0.4, { y: 18, dur: 0.4, stagger: 0.08 });
    k.rise($("#s10-less"), w("tidy") - 0.1, { y: 14, dur: 0.45 });
    pop($("#s10-rare"), w("rare,") - 0.1);
    // what waits
    const c = w("eighty-four") - 0.25, z = w("on") + 0.1;
    M.land("abc", c, z - c);
    pop($("#s10-cnt"), c, 0.2);
    k.countUp("#s10-cnt", c, z - c, 1, 84);
    k.rise($("#s10-cw"), w("results"), { y: 12, dur: 0.4 });
    k.counter(c, "IFS COUNTED", 191, z - c);
    k.rise($("#s10-nm"), w("results") + 0.2, { y: 12, dur: 0.4 });
    pop($("#s10-mg"), w("should") - 0.05);
  }),
  sfx(ctx) {
    const c = ctx.word("eighty-four") - 0.25;
    return [{ name: "whoosh", at: ctx.word("One") - 0.9, vol: 0.1 }, ...["two,", "three", "seven."].map((x) => ({ name: "tick", at: ctx.word(x) + 0.35, vol: 0.16 })), ...Array.from({ length: 7 }, (_, i) => ({ name: "tick", at: c + 1.6 * (1 - Math.cbrt(1 - i / 7)), vol: 0.05 }))];
  },
};
