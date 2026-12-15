// 11 · Asking for one means having zero. No cut: the same three desks. Each copy sends a slip with
// a number on it, and that number is all it ever says. It gets message 0 and then asks for 1,
// which it could only do with 0 on its own list.

import { worldCss, ov } from "./_world.mjs";
import { threeCss, names, does, small, c3, cranks, stamp3, STEP, ask, ring, ringAt, ringSlip, START, PILE } from "./_three.mjs";

const from = (n) => `${(START[n][0] - PILE[n][0]).toFixed(1)} ${(START[n][1] - PILE[n][1]).toFixed(1)}`;
const mv = (g, n) => g.replace('<g class="slip', `<g data-from="${from(n)}" class="slip`);
const hop = (ringAt(1, 0)[0] - ringAt(0, 0)[0]).toFixed(1);
// the growing end of each list, on the copies
const grow = (i) => { const [x, y] = ringAt(i, 1); return `<path class="dr go" pathLength="100" id="s11-g${i}" d="M${(x - 26).toFixed(1)} ${y.toFixed(1)}h76M${(x + 36).toFixed(1)} ${(y - 12).toFixed(1)}l14 12l-14 12"/>`; };

export default {
  id: "11",
  css: `${worldCss("#s11")}${threeCss("#s11")}
#s11 .go { stroke: var(--link); stroke-width: 3.4; }
#s11 .ttl b, #s11 .ttl span { display: inline-block; }
#s11 .ttl b { font-weight: inherit; color: var(--link); }
#s11 .n1 { left: 124px; top: 584px; font-size: 16px; letter-spacing: 1.6px; }
`,
  html(ctx) {
    return `${ctx.fig(7, "A COPY SAYS ONE THING, A NUMBER · EXAMPLE")}
<div class="ttl t1" id="s11-t0">One list, on several machines.</div><div class="ttl t1" id="s11-ta">Each copy asks, by number.</div><div class="ttl t1" id="s11-tb"><b id="s11-b1">“1, please”</b> <span id="s11-b2">means</span> <b id="s11-b3">“I have 0”.</b></div>
<div class="pw" id="s11-pw" data-hop="${hop}" data-step="${STEP.toFixed(2)}">${ctx.plate("three")}
${ov(`${cranks("s11")}${c3(2, 0, { id: "s11-c2" })}${c3(1, 0, { id: "s11-c1" })}${c3(0, 0)}${stamp3("s11-st", 0, [1])}${grow(1)}${grow(2)}
${mv(ask("s11-a0", 0, "0, please"), 0)}${mv(ask("s11-a1", 1, "0, please"), 1)}${ring("s11-r0", ringSlip(0), 17)}${ring("s11-r1", ringSlip(1), 17)}
${mv(ask("s11-b0", 0, "1, please"), 0)}${mv(ask("s11-bb1", 1, "1, please"), 1)}${ring("s11-z1", ringAt(1, 0), 40)}${ring("s11-z2", ringAt(2, 0), 40)}`)}</div>
${names("s11")}${does("s11-d0", 0, "takes new ones")}${does("s11-n1", 1, "has nothing yet")}${does("s11-n2", 2, "has nothing yet")}${does("s11-h1", 1, "has 0", "k")}${does("s11-h2", 2, "has 0", "k")}
${small("s11-s0", 0, "LEADER")}${small("s11-s1", 1, "FOLLOWER")}${small("s11-s2", 2, "FOLLOWER")}
<div class="lab n1" id="s11-fo">IN KAFKA: FETCH OFFSET</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    const gone = (e, at) => tl.fromTo(e, { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, at);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    tl.fromTo($("#s11-st"), { x: +$("#s11-pw").dataset.step }, { x: +$("#s11-pw").dataset.step, duration: 0.01 }, S);
    k.counter(S, "COPIES", 1, 0.1);
    gone($("#s11-t0"), S + 0.12);
    k.rise($("#s11-ta"), w("Each") - 0.1, { y: 14, dur: 0.45 });
    k.fade([$("#s11-n1"), $("#s11-n2")], S + 0.15, 0.35);
    // asking: a slip from each copy to the first machine
    const send = (id, at) => {
      const e = $(id), [x, y] = e.dataset.from.split(" ").map(Number);
      tl.fromTo(e, { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none" }, at);
      tl.fromTo(e, { x }, { x: 0, duration: 0.95, ease: "power2.inOut" }, at);
      tl.fromTo(e, { y }, { y: 0, duration: 0.35, ease: "power1.inOut" }, at + 0.62);
    };
    send("#s11-a0", w("asking") - 0.2);
    send("#s11-a1", w("asking") + 0.1);
    k.draw([$("#s11-r0"), $("#s11-r1")], w("by") - 0.05, 0.4, 0.2);
    k.rise($("#s11-fo"), w("number") - 0.1, { y: 8, dur: 0.4 });
    // and each gets it: message 0 goes over to their lists
    const hop = +$("#s11-pw").dataset.hop;
    [1, 2].forEach((i) => {
      const at = w("number") + 0.1 + (i - 1) * 0.32, d = 0.5 + i * 0.1, c = $("#s11-c" + i);
      tl.fromTo(c, { opacity: 0 }, { opacity: 1, duration: 0.02, ease: "none" }, at);
      tl.fromTo(c, { x: -hop * i }, { x: 0, duration: d, ease: "power1.inOut" }, at);
      tl.fromTo(c, { y: 0 }, { y: -74, duration: d / 2, ease: "power2.out" }, at);
      tl.fromTo(c, { y: -74 }, { y: 0, duration: d / 2, ease: "power2.in", immediateRender: false }, at + d / 2);
      k.counter(at + d, "COPIES", i + 1, 0.2);
      gone($("#s11-n" + i), at + d - 0.15);
      k.rise($("#s11-h" + i), at + d, { y: 10, dur: 0.35 });
    });
    // because it only grows at the end
    k.draw([$("#s11-g1"), $("#s11-g2")], w("grows") - 0.05, 0.6, 0.3);
    // so the next slip says it all
    gone($("#s11-ta"), w("asking", 1) - 0.2);
    // (the slips it has answered leave the pile as the new ones land on it)
    const b = w("asking", 1);
    send("#s11-b0", b - 0.05);
    send("#s11-bb1", b + 0.2);
    gone([$("#s11-a0"), $("#s11-r0")], b + 0.72);
    gone([$("#s11-a1"), $("#s11-r1")], b + 0.97);
    k.rise($("#s11-b1"), w("number", 1) - 0.1, { y: 14, dur: 0.45 });
    k.rise($("#s11-b2"), w("means") - 0.1, { y: 14, dur: 0.4 });
    k.rise($("#s11-b3"), w("already") - 0.05, { y: 14, dur: 0.45 });
    k.draw([$("#s11-z1"), $("#s11-z2")], w("zero") - 0.15, 0.45, 0.2);
  },
  sfx(ctx) {
    return [
      { name: "page", at: ctx.word("asking") - 0.1, vol: 0.2 },
      { name: "tick", at: ctx.word("number") + 0.75, vol: 0.2 },
      { name: "page", at: ctx.word("asking", 1), vol: 0.2 },
      { name: "tick", at: ctx.word("zero"), vol: 0.22 },
    ];
  },
};
