// 09 · Three questions. Terraform's three questions wait as three slips. Each in turn rings the
// bell of the one workshop: its shutter goes up for the answer and comes down again. Each time it
// went up is a start, and at the end the starts are counted.

import { arrowHead, P } from "../../assets/plates/src/lib.mjs";
import { pth, smallHatch } from "../../assets/plates/src/shapes.mjs";
import { art, artCss, g } from "./_art.mjs";

const H = smallHatch(1356, 360, 384, 236, 0.74);
const ROWS = [[222, "What can you make?", "GetProviderSchema", "databases, buckets, and every setting they take"], [438, "Is this written right?", "ValidateResourceConfig", "yes, this block makes sense"], [654, "What would you do?", "PlanResourceChange", "here is what I would make"]];
const RX = 1094, B = [H.BELL[0] - 42, H.BELL[1] - 22];
const call = (y, i) => { const a = [RX, y + 94], b = [B[0], B[1] + (i - 1) * 13]; const c2 = [b[0] - 60, b[1] + (i - 1) * 46]; return `M${P(...a)}C${P(a[0] + 66, a[1])} ${P(...c2)} ${P(...b)}${arrowHead(...b, Math.atan2(b[1] - c2[1], b[0] - c2[0]), 18)}`; };

export default {
  id: "09",
  css: `${artCss("#s09")}
#s09 .rw { position: absolute; left: 120px; width: 962px; height: 188px; border: 2px solid var(--ink); border-radius: 14px; background: var(--surface); box-shadow: 0 26px 54px -30px rgba(28,27,24,.4); }
#s09 .rw > i { position: absolute; left: 28px; top: 42px; width: 60px; height: 60px; border-radius: 50%; border: 2.4px solid var(--ink); display: grid; place-items: center; font: var(--display-w) 42px/1 var(--display); font-style: normal; color: var(--ink); }
#s09 .rw b { position: absolute; left: 116px; top: 28px; font: var(--display-w) 72px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s09 .rw em { position: absolute; right: 32px; top: 52px; font: 500 22px/1 "JetBrains Mono", monospace; font-style: normal; color: var(--ink2); white-space: nowrap; }
#s09 .rw span { position: absolute; left: 118px; top: 124px; font: italic var(--serif-w) 34px/1 var(--serif); color: var(--link); white-space: nowrap; }
#s09 .sg { position: absolute; left: ${H.SIGN[0]}px; top: ${H.SIGN[1]}px; width: ${H.SIGN[2]}px; height: ${H.SIGN[3]}px; display: grid; place-items: center; font: var(--display-w) 40px/1 var(--display); letter-spacing: .6px; color: var(--link); white-space: nowrap; }
#s09 .n { position: absolute; left: 1290px; top: 668px; width: 500px; display: flex; justify-content: center; align-items: center; gap: 24px; }
#s09 .n b { font: var(--display-w) 168px/0.82 var(--display); color: var(--link); }
#s09 .n div { font: var(--display-w) 52px/1.02 var(--display); color: var(--ink); white-space: nowrap; }
#s09 .n div small { display: block; margin-top: 10px; font: italic var(--serif-w) 30px/1 var(--serif); color: var(--ink2); }
#s09 .ph { position: absolute; left: 1418px; top: 672px; width: 76px; height: 124px; box-sizing: border-box; border-radius: 10px; border: 2.4px dashed color-mix(in oklab, var(--link) 60%, transparent); }
#s09 .ms { position: absolute; left: 1250px; top: 818px; width: 580px; text-align: center; font: 500 15px/24px "JetBrains Mono", monospace; letter-spacing: 2.2px; color: var(--muted); white-space: nowrap; }
`,
  html(ctx) {
    return `${ctx.fig(5, "EXAMPLE, FROM THE SOURCE")}
${art("s09-art", [g("room", H.room), g("shutter", H.shutter), g("wall", H.wall), g("sign", H.sign), g("bell", H.bell), ...ROWS.map(([y], i) => g(`c${i}`, [pth(call(y, i), "a", 4.5)]))])}
${ROWS.map(([y, q, name, a], i) => `<div class="rw" id="s09-r${i}" style="top:${y}px"><i>${i + 1}</i><b id="s09-q${i}">${q}</b><em>${name}</em><span id="s09-a${i}">${a}</span></div>`).join("")}
<div class="sg" id="s09-sg">the provider</div>
<div class="ph" id="s09-ph"></div>
<div class="n" id="s09-n"><b id="s09-big">3</b><div>starts<small id="s09-for">for one plan</small></div></div>
<div class="ms" id="s09-ms">MEASURED FOR THE ARTICLE, OCT 2026<br>A TRACED PLAN OF ONE RANDOM RESOURCE</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), w = (x, n) => k.word(seg, x, n);
    const G = (key, at, dur = 0.7, spread = 0.5) => {
      const g = el.querySelector(".K-" + key);
      k.draw(Array.from(g.querySelectorAll("path,rect,circle,line,ellipse")), at, dur, spread);
      tl.fromTo(g, { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none" }, at);
      const pf = g.querySelectorAll(".pf");
      if (pf.length) tl.fromTo(pf, { fillOpacity: 0 }, { fillOpacity: 1, duration: dur * 0.6, ease: "none" }, at + dur * 0.5);
      return g;
    };
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    G("shutter", S + 0.05, 0.5, 0.5); G("wall", S + 0.1, 0.6, 0.6); G("sign", S + 0.2, 0.4, 0.3); G("bell", S + 0.35, 0.4, 0.3);
    k.fade($("#s09-sg"), S + 0.5, 0.3);
    const room = el.querySelector(".K-room"), slats = el.querySelector(".K-shutter .slats"), bell = el.querySelector(".K-bell");
    const asks = [w("What"), w("Is"), w("What", 1)], open = -(slats.ownerSVGElement.height.baseVal.value - 22);
    tl.fromTo(room, { opacity: 0 }, { opacity: 1, duration: 0.05, ease: "none" }, asks[0] - 0.1);
    asks.forEach((a, i) => {
      const r = $("#s09-r" + i), t = a - 0.1;
      // the slips lie there from the start, faint; each comes forward as it is asked
      tl.fromTo(r, { opacity: 0, y: 14 }, { opacity: 0.34, y: 0, duration: 0.4, ease: "power3.out" }, S + 0.1 + i * 0.1);
      tl.fromTo(r, { opacity: 0.34, x: 0 }, { opacity: 1, x: 10, duration: 0.25, ease: "power3.out", immediateRender: false }, t);
      tl.fromTo(r, { x: 10 }, { x: 0, duration: 0.3, ease: "power2.inOut", immediateRender: false }, t + 0.3);
      G("c" + i, t, 0.35, 0);
      [0, 1, 2].forEach((j) => tl.fromTo(bell, { rotation: j % 2 ? 7 : -7, svgOrigin: "1293.8 598" }, { rotation: j === 2 ? 0 : j % 2 ? -7 : 7, duration: 0.07, ease: "sine.inOut", immediateRender: false }, t + 0.3 + j * 0.07));
      tl.fromTo(slats, { y: 0 }, { y: open, duration: 0.3, ease: "power3.out", immediateRender: i === 0 }, t + 0.3);
      if (i < 2) tl.fromTo(slats, { y: open }, { y: 0, duration: 0.22, ease: "power2.in", immediateRender: false }, asks[i + 1] - 0.16);
      k.fade($("#s09-a" + i), t + 0.5, 0.35);
    });
    tl.fromTo(slats, { y: open }, { y: 0, duration: 0.35, ease: "power2.inOut", immediateRender: false }, w("one") + 0.1);
    // the starts, counted: one for each question, one program
    k.fade($("#s09-ms"), w("test") - 0.1, 0.4);
    k.fade($("#s09-ph"), w("test") - 0.1, 0.4); // its number is still to come
    tl.fromTo($("#s09-ph"), { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, w("three") - 0.1);
    k.fade($("#s09-n"), w("started") - 0.1, 0.2);
    tl.fromTo($("#s09-big"), { opacity: 0, scale: 0.6, transformOrigin: "60% 60%" }, { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(1.8)" }, w("three") - 0.08);
    [0, 1, 2].forEach((i) => {
      const t = w("three") + i * 0.42;
      tl.fromTo(el.querySelector(".K-c" + i), { opacity: 1 }, { opacity: 0.35, duration: 0.2, ease: "none", immediateRender: false }, w("In") + 0.2);
      tl.fromTo(el.querySelector(".K-c" + i), { opacity: 0.35 }, { opacity: 1, duration: 0.2, ease: "none", immediateRender: false }, t);
      tl.fromTo(slats, { y: 0 }, { y: open, duration: 0.18, ease: "power3.out", immediateRender: false }, t);
      if (i < 2) tl.fromTo(slats, { y: open }, { y: 0, duration: 0.16, ease: "power2.in", immediateRender: false }, t + 0.24);
    });
  },
  sfx(ctx) {
    return [
      { name: "bell", at: ctx.word("What") + 0.1, vol: 0.26 },
      { name: "bell", at: ctx.word("Is") + 0.1, vol: 0.24 },
      { name: "bell", at: ctx.word("What", 1) + 0.1, vol: 0.24 },
      { name: "tick", at: ctx.word("three"), vol: 0.2 },
      { name: "tick", at: ctx.word("three") + 0.42, vol: 0.18 },
      { name: "tick", at: ctx.word("three") + 0.84, vol: 0.18 },
    ];
  },
};
