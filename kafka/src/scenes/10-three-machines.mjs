// 10 · Three machines, one list. The machine from chapter I, three times over. Only the first has
// the stamp: it takes the new messages and gives them their numbers. The other two have the same
// paper and an empty place where our message belongs, so the counter still says one.

import { worldCss, ov } from "./_world.mjs";
import { threeCss, names, does, small, c3, cranks, stamp3, STEP, LANE, ringAt } from "./_three.mjs";

const [ax] = ringAt(0, 0), [bx, by] = ringAt(1, 0), [cx] = ringAt(2, 0), top = by - 46;
const head = (x) => `M${x - 11} ${top - 16}L${x} ${top}L${x + 11} ${top - 16}`;

export default {
  id: "10",
  css: `${worldCss("#s10")}${threeCss("#s10")}
#s10 .go { stroke: var(--link); stroke-width: 3; }
#s10 .ghost .q { fill: color-mix(in oklab, var(--link) 7%, transparent); stroke: var(--link); stroke-width: 2; stroke-dasharray: 6 7; }
`,
  html(ctx) {
    return `${ctx.fig(6, "THE SAME MACHINE, THREE TIMES · EXAMPLE")}
<div class="ttl t1" id="s10-t">One list, on several machines.</div>
<div class="pw" id="s10-pw" data-step="${STEP.toFixed(2)}">${ctx.plate("three")}
${ov(`${cranks("s10")}<g id="s10-gh">${c3(1, 0, { n: "", me: false, cls: "ghost" })}${c3(2, 0, { n: "", me: false, cls: "ghost" })}</g>${c3(0, 0, { id: "s10-c0" })}${stamp3("s10-st", 0, [0, 1])}
<path class="dr go" pathLength="100" id="s10-g" d="M${ax + 92} ${LANE}H${cx - 20}Q${cx} ${LANE} ${cx} ${LANE + 20}V${top}"/><path class="dr go" pathLength="100" id="s10-g2" d="M${bx - 20} ${LANE}Q${bx} ${LANE} ${bx} ${LANE + 20}V${top}"/>
<path class="dr go" pathLength="100" id="s10-h1" d="${head(bx)}"/><path class="dr go" pathLength="100" id="s10-h2" d="${head(cx)}"/>`)}</div>
${names("s10")}${does("s10-d0", 0, "takes new ones")}${does("s10-d1", 1, "copies them")}${does("s10-d2", 2, "copies them")}
${small("s10-s0", 0, "LEADER")}${small("s10-s1", 1, "FOLLOWER")}${small("s10-s2", 2, "FOLLOWER")}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    k.drawPlate($(".plate-svg"), S, T, { mainSpread: 0.2, detSpread: 0.22 });
    k.counter(S, "COPIES", 0, 0.1); // three empty lists
    [0, 1, 2].forEach((i) => {
      tl.fromTo($(".K-light" + i), { opacity: 0 }, { opacity: 1, duration: 0.6, ease: "none" }, S + 1.1 + i * 0.6);
      k.fade($("#s10-k" + i), S + 1.0 + i * 0.6, 0.3);
      k.rise($("#s10-mn" + i), S + 1.3 + i * 0.6, { y: 8, dur: 0.4 });
    });
    k.rise($("#s10-t"), w("same") - 0.1, { y: 16, dur: 0.5 });
    // one takes the new ones
    k.fade($("#s10-st"), w("Here") - 0.2, 0.3);
    const hit = w("takes") + 0.05;
    tl.fromTo($("#s10-st"), { y: -32, x: 0 }, { y: 0, x: 0, duration: 0.2, ease: "power3.in" }, hit - 0.2);
    tl.fromTo($("#s10-c0"), { opacity: 0 }, { opacity: 1, duration: 0.06, ease: "none" }, hit);
    k.counter(hit, "COPIES", 1, 0.15);
    tl.fromTo($("#s10-st"), { y: 0, x: 0 }, { y: 0, x: +$("#s10-pw").dataset.step, duration: 0.45, ease: "power2.inOut", immediateRender: false }, hit + 0.16);
    tl.fromTo($("#s10-st-n0"), { opacity: 1 }, { opacity: 0, duration: 0.05, ease: "none", immediateRender: false }, hit + 0.34);
    tl.fromTo($("#s10-st-n1"), { opacity: 0 }, { opacity: 1, duration: 0.05, ease: "none" }, hit + 0.34);
    k.rise($("#s10-d0"), w("takes") - 0.05, { y: 10, dur: 0.4 });
    k.rise($("#s10-s0"), w("new"), { y: 8, dur: 0.4 });
    // and two more copy them
    k.fade($("#s10-gh"), w("two") - 0.1, 0.3);
    k.draw([$("#s10-g")], w("two") - 0.1, 0.7, 0);
    k.draw([$("#s10-g2")], w("more") - 0.05, 0.3, 0);
    k.draw([$("#s10-h1")], w("more") + 0.15, 0.2, 0);
    k.draw([$("#s10-h2")], w("copy") + 0.1, 0.2, 0);
    [1, 2].forEach((i) => {
      k.rise($("#s10-d" + i), w("copy") - 0.1 + (i - 1) * 0.12, { y: 10, dur: 0.4 });
      k.rise($("#s10-s" + i), w("them") - 0.1 + (i - 1) * 0.12, { y: 8, dur: 0.35 });
    });
  },
  sfx(ctx) {
    return [
      { name: "seal", at: ctx.word("takes") + 0.05, vol: 0.28 },
      { name: "tick", at: ctx.word("copy"), vol: 0.2 },
    ];
  },
};
