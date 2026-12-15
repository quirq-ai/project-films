// 18 · One crash, the work done twice. The same room, without a cut. Our message goes over and is
// written in the book, which is the work. The lantern goes out before the ribbon has moved, so the
// same slip comes again and the same line is written again (the default way; FACTS.md 18).

import { worldCss, ov, cell } from "./_world.mjs";
import { ASKED, readerCss, defs, roll, lamp, asking, mark, pointer, SLIP, FROM, lineAt, cellTo } from "./_reader.mjs";

const line = (i) => { const [[x, y]] = lineAt(i); return `<text class="write" id="s18-w${i}" x="${(x + 4).toFixed(1)}" y="${(y - 8).toFixed(1)}">hello-wire</text>`; };

export default {
  id: "18",
  css: `${worldCss("#s18")}${readerCss("#s18")}
#s18 .x2 { position: absolute; left: 1112px; top: 652px; font: var(--display-w) 150px/1 var(--display); color: var(--link); white-space: nowrap; }
#s18 .still { color: var(--ink); }
`,
  html(ctx) {
    return `${ctx.fig(13, "THE SAME MESSAGE, TWO TIMES")}
<div class="pw" id="s18-pw" data-from="${FROM[0] - SLIP[0]} ${FROM[1] - SLIP[1]}" data-to="${cellTo.join(" ")}">${ctx.plate("reader")}
${ov(`${defs("s18-l")}${roll("s18")}${mark("s18-gh", 1, true)}${mark("s18-rb", 0)}${asking("s18-a")}${cell(ASKED, 0, { id: "s18-f1", me: true })}${cell(ASKED, 0, { id: "s18-f2", me: true })}${line(0)}${line(1)}${lamp("s18-l")}`)}</div>
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">${pointer("s18-pt")}</svg>
<div class="ttl t1" id="s18-a1">It asks by number,</div><div class="ttl t2" id="s18-a2">and keeps its own place.</div>
<div class="ttl t1" id="s18-b1">The work is done,</div><div class="ttl t2" id="s18-b2">its place is not saved.</div>
<div class="ttl t1" id="s18-c1">The same place,</div><div class="ttl t2" id="s18-c2">so the same work.</div>
<div class="it k place" id="s18-p">its place</div><div class="lab co" id="s18-co0">NEXT TO READ: <b>0</b></div><div class="lab co" id="s18-co">COMMITTED OFFSET: <b>0</b></div>
<div class="foot" id="s18-f">THE PLACE IS SAVED EVERY<br>5 SECONDS, BY DEFAULT.<br>SAVE IT BEFORE THE WORK,<br>AND A CRASH SKIPS THE WORK.</div>
<div class="x2" id="s18-x">×2</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    const gone = (e, at, d = 0.2) => tl.fromTo(e, { opacity: 1 }, { opacity: 0, duration: d, ease: "none", immediateRender: false }, at);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    const [tx, ty] = $("#s18-pw").dataset.to.split(" ").map(Number), [fx, fy] = $("#s18-pw").dataset.from.split(" ").map(Number);
    // the message goes over
    const fly = (id, at) => {
      tl.fromTo($(id), { opacity: 0 }, { opacity: 1, duration: 0.05, ease: "none" }, at);
      tl.fromTo($(id), { x: 0 }, { x: tx, duration: 0.85, ease: "power2.inOut" }, at);
      tl.fromTo($(id), { y: 0 }, { y: -150, duration: 0.42, ease: "power2.out" }, at);
      tl.fromTo($(id), { y: -150 }, { y: ty, duration: 0.43, ease: "power2.in", immediateRender: false }, at + 0.42);
      tl.fromTo($(id), { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, at + 0.85);
    };
    const write = (i, at, d) => tl.fromTo($("#s18-w" + i), { clipPath: "inset(-12px 100% -14px -6px)" }, { clipPath: "inset(-12px -10% -14px -6px)", duration: d, ease: "power1.inOut" }, at);
    gone([$("#s18-a1"), $("#s18-a2")], w("Suppose"));
    fly("#s18-f1", w("reads") - 0.1);
    gone($("#s18-a"), w("message"));
    write(0, w("work") - 0.35, 0.55);
    k.rise($("#s18-b1"), w("work") - 0.1, { y: 16, dur: 0.45 });
    // it crashes
    const c = w("crashes") - 0.05, L = [$("#s18-l-f"), $("#s18-l-g")];
    tl.fromTo(L, { opacity: 1 }, { opacity: 0.2, duration: 0.06, ease: "none" }, c);
    tl.fromTo(L, { opacity: 0.2 }, { opacity: 0.8, duration: 0.07, ease: "none", immediateRender: false }, c + 0.08);
    tl.fromTo(L, { opacity: 0.8 }, { opacity: 0, duration: 0.14, ease: "none", immediateRender: false }, c + 0.18);
    tl.fromTo($("#s18-l"), { rotation: 0, svgOrigin: "0 0" }, { rotation: 16, duration: 0.9, ease: "elastic.out(1, 0.4)" }, c);
    tl.fromTo([$(".K-stand"), $("#s18-w0")], { opacity: 1 }, { opacity: 0.42, duration: 0.3, ease: "none" }, c + 0.15);
    // before it saved its place
    k.fade($("#s18-gh"), w("before") - 0.05, 0.3);
    k.rise($("#s18-b2"), w("saves") - 0.1, { y: 16, dur: 0.45 });
    gone($("#s18-co0"), w("saves") + 0.1);
    k.fade($("#s18-co"), w("saves") + 0.3, 0.3);
    // it starts again, from there
    const r = w("starts") - 0.1;
    gone([$("#s18-b1"), $("#s18-b2"), $("#s18-gh")], r);
    tl.fromTo(L, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power2.out", immediateRender: false }, r);
    tl.fromTo($("#s18-l"), { rotation: 16 }, { rotation: 0, duration: 1.2, ease: "elastic.out(1, 0.4)", immediateRender: false }, r);
    tl.fromTo([$(".K-stand"), $("#s18-w0")], { opacity: 0.42 }, { opacity: 1, duration: 0.3, ease: "none", immediateRender: false }, r);
    const a = $("#s18-a"), g = w("again") - 0.05;
    tl.fromTo(a, { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none", immediateRender: false }, g);
    tl.fromTo(a, { x: fx }, { x: 0, duration: 0.7, ease: "power2.inOut", immediateRender: false }, g);
    tl.fromTo(a, { y: fy }, { y: 0, duration: 0.7, ease: "power1.inOut", immediateRender: false }, g);
    k.rise($("#s18-c1"), w("old") - 0.1, { y: 16, dur: 0.45 });
    // and does the work twice
    fly("#s18-f2", w("place", 1) - 0.12);
    write(1, w("work", 1) - 0.1, 0.5);
    k.rise($("#s18-c2"), w("work", 1) - 0.15, { y: 16, dur: 0.45 });
    k.pop($("#s18-x"), w("twice") - 0.05, { from: 0.6, dur: 0.5 });
    k.rise($("#s18-f"), w("again") - 0.1, { y: 8, dur: 0.4 });
  },
  sfx(ctx) {
    return [
      { name: "page", at: ctx.word("reads"), vol: 0.18 },
      { name: "pencil", at: ctx.word("work") - 0.3, vol: 0.2 },
      { name: "lock", at: ctx.word("crashes"), vol: 0.3 },
      { name: "pencil", at: ctx.word("work", 1) - 0.05, vol: 0.2 },
      { name: "tick", at: ctx.word("twice"), vol: 0.24 },
    ];
  },
};
