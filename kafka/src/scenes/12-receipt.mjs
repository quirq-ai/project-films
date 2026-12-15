// 12 · Every copy has it, so Kafka answers. Still the same table: the slips that asked for 1 are
// receipts for 0. When every copy that keeps up has sent one, the answer from the first frame
// goes out, and now the viewer knows what it waited for (acks=all; FACTS.md 12).

import { worldCss, ov } from "./_world.mjs";
import { threeCss, names, does, small, c3, cranks, stamp3, STEP, ask, PILE, MID } from "./_three.mjs";

// a round postmark with a tick, on the end of a slip
const mark = (n) => `<g transform="translate(${PILE[n][0] + 92} ${PILE[n][1] + 4})"><g class="pm" id="s12-p${n}"><circle r="27"/><path d="M-11 1L-3 10L13 -9"/></g></g>`;
const tick = (i) => `<path pathLength="100" class="ok" id="s12-ok${i}" d="M${MID[i] + 48} 770l10 11l20 -25"/>`;

export default {
  id: "12",
  css: `${worldCss("#s12")}${threeCss("#s12")}
#s12 .ttl b, #s12 .ttl span { display: inline-block; }
#s12 .ttl b { font-weight: inherit; color: var(--link); }
#s12 .pm circle { fill: var(--link); stroke: var(--bg); stroke-width: 3; }
#s12 .pm path { stroke: var(--bg); stroke-width: 5; }
#s12 .ok { stroke: var(--link); stroke-width: 5; stroke-dasharray: 100 110; }
#s12 .n1 { left: 124px; top: 584px; font-size: 16px; letter-spacing: 1.6px; }
#s12 .yes { position: absolute; left: 118px; top: 196px; font: var(--display-w) 124px/1 var(--display); color: var(--link); white-space: nowrap; }
#s12 .a1 { left: 820px; top: 214px; }
#s12 .a2 { left: 1270px; top: 214px; }
#s12 .note b { font-weight: 700; color: var(--ink); }
#s12 .out { stroke: var(--link); stroke-width: 3.4; stroke-dasharray: 100 110; }
`,
  html(ctx) {
    return `${ctx.fig(8, "WHAT THE ANSWER WAITED FOR · EXAMPLE")}
<div class="ttl t1" id="s12-t0"><b>“1, please”</b> <span>means</span> <b>“I have 0”.</b></div><div class="ttl t1" id="s12-ta">So asking is a receipt.</div><div class="ttl t1" id="s12-tb">Every copy that keeps up has it.</div>
<div class="pw" id="s12-pw" data-step="${STEP.toFixed(2)}">${ctx.plate("three")}
${ov(`${cranks("s12")}${c3(2, 0)}${c3(1, 0)}${c3(0, 0)}${stamp3("s12-st", 0, [1])}${ask("s12-b0", 0, "1, please")}${ask("s12-b1", 1, "1, please")}${mark(0)}${mark(1)}`)}</div>
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">${[0, 1, 2].map(tick).join("")}<path pathLength="100" class="out" id="s12-o" d="M540 500C520 430 436 372 336 344M356 334L336 344L352 360"/></svg>
${names("s12")}${[0, 1, 2].map((i) => does("s12-h" + i, i, "has 0", "k")).join("")}
${small("s12-s0", 0, "LEADER")}${small("s12-s1", 1, "FOLLOWER")}${small("s12-s2", 2, "FOLLOWER")}${[0, 1, 2].map((i) => small("s12-i" + i, i, "IN SYNC")).join("")}
<div class="lab n1" id="s12-fo">IN KAFKA: FETCH OFFSET</div><div class="lab k n1" id="s12-re">TWO RECEIPTS FOR 0</div>
<div class="yes" id="s12-y" data-layout-allow-overlap>“I have it”</div>
<div class="note a1" id="s12-a1"><b>acks=all</b>, THE DEFAULT: WAIT FOR<br>EVERY COPY THAT IS IN SYNC.<br><b>acks=1</b>: ONE COPY IS ENOUGH.</div>
<div class="note a2" id="s12-a2">IN THE ARTICLE'S RUN, AFTER 2,005 OF THESE,<br>NONE OF THE THREE COPIES HAD BEEN<br>TOLD TO SAVE ITS LIST TO DISK.</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    const gone = (e, at) => tl.fromTo(e, { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, at);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    tl.fromTo($("#s12-st"), { x: +$("#s12-pw").dataset.step }, { x: +$("#s12-pw").dataset.step, duration: 0.01 }, S);
    tl.fromTo($("#s12-h0"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, S + 0.1);
    // a receipt
    gone($("#s12-t0"), w("asking") - 0.25);
    k.rise($("#s12-ta"), w("asking") - 0.05, { y: 14, dur: 0.45 });
    const r = w("receipt") - 0.05;
    [0, 1].forEach((n) => tl.fromTo($("#s12-p" + n), { opacity: 0, scale: 2.1, rotation: -24, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, rotation: -9, duration: 0.22, ease: "power3.in" }, r - 0.2 + n * 0.22));
    gone($("#s12-fo"), r - 0.15);
    k.rise($("#s12-re"), r + 0.1, { y: 8, dur: 0.35 });
    // every copy that is keeping up
    gone($("#s12-ta"), w("Once") - 0.1);
    k.rise($("#s12-tb"), w("Once") + 0.1, { y: 14, dur: 0.45 });
    k.draw([$("#s12-ok0"), $("#s12-ok1"), $("#s12-ok2")], w("every") - 0.05, 0.28, 0.75);
    [0, 1, 2].forEach((i) => {
      gone($("#s12-s" + i), w("keeping") - 0.1 + i * 0.1);
      k.fade($("#s12-i" + i), w("keeping") + 0.1 + i * 0.1, 0.25);
    });
    // so it answers
    gone($("#s12-tb"), w("says") - 0.25);
    k.draw([$("#s12-o")], w("says") - 0.1, 0.5, 0);
    k.rise($("#s12-y"), w("I") - 0.1, { y: 24, dur: 0.5 });
    k.rise($("#s12-a1"), w("keeping") + 0.1, { y: 10, dur: 0.4 });
    k.rise($("#s12-a2"), w("it") + 0.15, { y: 10, dur: 0.4 });
    k.pulseMeter(w("it") + 0.8, 1.6);
  },
  sfx(ctx) {
    return [
      { name: "seal", at: ctx.word("receipt") - 0.05, vol: 0.3 },
      { name: "seal", at: ctx.word("receipt") + 0.17, vol: 0.24 },
      { name: "tick", at: ctx.word("every"), vol: 0.2 },
      { name: "bell", at: ctx.word("I") + 0.05, vol: 0.3 },
    ];
  },
};
