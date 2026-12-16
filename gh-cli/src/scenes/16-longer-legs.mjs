// 16 · Longer legs, by Git alone. The legs grow on your easel, a second wagon goes out by rail, and
// the wire stays still. On the notice only the drawing changes: the offer says "heron into main",
// which is the name of a line, and the line has a new wagon on it (lab/out.txt, part 7).

import { worldCss, world, heronArt, wagon, notice, remark, small, card, EASEL, NOTICE } from "./_world.mjs";

export default {
  id: "16",
  css: `${worldCss("#s16", { show: ["ghsign", "gitsign", "branch", "branchacc", "bufferr", "dark"] })}
#s16 .card { font-size: 20px; line-height: 31px; padding: 14px 26px 16px; }
#s16 .card div { height: 31px; }
#s16 .offer { position: absolute; left: 120px; top: 234px; width: 384px; height: 131px; box-sizing: border-box; border: 2px solid var(--ink); border-radius: 12px; background: var(--surface); box-shadow: 0 34px 60px -30px rgba(28,27,24,.42); }
#s16 .offer p { position: absolute; left: 26px; top: 19px; font: italic var(--serif-w) 29px/1 var(--serif); color: var(--ink2); white-space: nowrap; }
#s16 .offer b { position: absolute; left: 25px; top: 59px; font: var(--display-w) 58px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s16 .offer u { text-decoration: none; color: var(--link); background: linear-gradient(var(--link), var(--link)) 0 100% / 100% 3px no-repeat; }
`,
  html(ctx) {
    const p = `pathLength="100"`;
    // the ring lies on the Git sign, so the wagon rolls past in front of it
    const over = `<rect class="a pen" ${p} id="s16-git" x="757" y="741" width="102" height="62" rx="9" stroke-width="4"/>
${heronArt({ ...EASEL, id: "s16-art", bold: 1.45 })}<g id="s16-m1" transform="translate(1045 815)">${wagon("s16-w1")}</g><g id="s16-m2" transform="translate(545 815)">${wagon("s16-w2", { leg: 238 })}</g>
${notice("s16-no", { leg: 238 })}${heronArt({ x: NOTICE.x + 18, y: NOTICE.y + 80, w: 128, leg: 84, id: "s16-old", bold: 1.5 })}${remark("s16-re")}
<rect class="a pen" ${p} id="s16-ring" x="${NOTICE.x + 9}" y="${NOTICE.y + 71}" width="146" height="189" rx="8" stroke-width="4.500"/>
<path class="a pen" ${p} id="s16-go" stroke-width="3.2" d="M522 296C830 250 1040 270 1000 612M987 589L1000 614L1017 593"/>`;
    return `${ctx.fig(12, "A NEW DRAWING ON THE SAME LINE")}
${small("s16-n", "GIT MAY BORROW ITS LOGIN FROM GH. GH SENDS NOTHING.")}
${world(ctx, "s16", over)}
${card(ctx, "s16-k", [["c", "git push"], ["q", "..."], ["l", "   b12151c..8f6d1e6  heron -> heron"]])}
<div class="offer" id="s16-o"><p>What the offer says</p><b><u id="s16-u">heron</u> into main</b></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    const off = (e, at, d = 0.25, to = 0) => tl.fromTo(e, { opacity: 1 }, { opacity: to, duration: d, ease: "none", immediateRender: false }, at);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.05);
    // the light is on again, and the legs grow
    off($(".K-dark"), S + 0.05, 0.3);
    tl.fromTo([$(".K-light"), $("#s16-art")], { opacity: 0.2 }, { opacity: 1, duration: 0.3, ease: "none" }, S + 0.05);
    const bird = $("#s16-art-bird"), o = { l: 84 };
    const legs = () => {
      const c = bird.children, kn = (452 + o.l * 0.48).toFixed(1), f = (452 + o.l).toFixed(1);
      [[322, 13, 0], [362, 15, 3]].forEach(([x, d, i]) => { c[i].setAttribute("d", `M${x} 452L${x + d} ${kn}L${x - 2} ${f}`); c[i + 1].setAttribute("cy", kn); c[i + 2].setAttribute("d", `M${x - 2} ${f}l-34 7M${x - 2} ${f}l-22 15M${x - 2} ${f}l22 8`); });
      bird.setAttribute("transform", `translate(0 ${(238 - o.l).toFixed(1)})`);
    };
    tl.fromTo(o, { l: 84 }, { l: 238, duration: 0.95, ease: "power2.inOut", onUpdate: legs }, w("longer") - 0.15);
    // Git takes them, alone
    const m2 = $("#s16-m2");
    k.rise($("#s16-w2"), w("and") - 0.1, { y: 12, dur: 0.4 });
    k.rise($("#s16-k"), w("send") - 0.2, { y: 12, dur: 0.35 });
    k.typeOn($("#s16-k-c0"), w("send") - 0.1, 0.4);
    k.draw([$("#s16-git")], w("Git") - 0.1, 0.6, 0);
    off($(".K-ghsign"), w("alone") - 0.1, 0.35, 0.25);
    const go = w("Git") + 0.1, sm = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
    const y = (x) => 815 + 34 * (sm(644, 748, x) - sm(776, 880, x));
    const roll = (e, id, x, x0) => {
      const tilt = (Math.atan2(y(x + 38) - y(x - 38), 76) * 180) / Math.PI;
      e.setAttribute("transform", `translate(${x.toFixed(2)} ${((y(x + 38) + y(x - 38)) / 2).toFixed(2)}) rotate(${tilt.toFixed(2)})`);
      [0, 1].forEach((i) => $(`#${id}-w${i}`).setAttribute("transform", `translate(${i ? 38 : -38} -14) rotate(${((((x - x0) / 14) * 180) / Math.PI) % 360})`));
    };
    const a = { x: 545 }, b = { x: 1045 };
    tl.fromTo(a, { x: 545 }, { x: 928, duration: 1.9, ease: "power2.inOut", onUpdate: () => roll(m2, "s16-w2", a.x, 545) }, go);
    tl.fromTo(b, { x: 1045 }, { x: 1066, duration: 0.5, ease: "power2.out", onUpdate: () => roll($("#s16-m1"), "s16-w1", b.x, 1045) }, go + 1.55);
    tl.fromTo([$("#s16-k-l1"), $("#s16-k-l2")], { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none", stagger: 0.06 }, go + 1.2);
    off($("#s16-git"), w("page") - 0.1, 0.3);
    k.fade($("#s16-n"), w("alone"), 0.25); off($("#s16-n"), w("alone") + 4.25);
    // the page: only the drawing changes
    off($("#s16-old"), w("new") - 0.1, 0.35);
    k.draw([$("#s16-ring")], w("new") - 0.1, 0.7, 0);
    off($("#s16-ring"), w("branch") - 0.3, 0.3);
    // because the offer is a name
    off($("#s16-k"), w("because") - 0.1, 0.15);
    k.rise($("#s16-o"), w("because") + 0.02, { y: 12, dur: 0.4 });
    tl.fromTo($("#s16-u"), { backgroundSize: "0% 3px" }, { backgroundSize: "100% 3px", duration: 0.45, ease: "power2.inOut" }, w("named") - 0.05);
    k.draw([$("#s16-go")], w("branch") - 0.15, 0.6, 0);
    k.draw(Array.from(el.querySelectorAll(".K-branchacc path, .K-branchacc line")), w("branch"), 0.6, 0.2);
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("longer") - 0.1, vol: 0.2 },
      { name: "keys", at: ctx.word("send") - 0.1, vol: 0.14 },
      { name: "whoosh", at: ctx.word("Git") + 0.2, vol: 0.12 },
      { name: "page", at: ctx.word("new") - 0.05, vol: 0.2 },
      { name: "pencil", at: ctx.word("branch") - 0.1, vol: 0.14 },
    ];
  },
};
