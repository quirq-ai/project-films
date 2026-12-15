// 18 · A push: add, then point. The lab's push (lab/out.txt, step 7), its output as printed
// ("..." marks the progress lines left out). Under it the two icons of frame 02 again, because a
// push is the same two steps: the sheet goes in on "send", the tag steps on "move", and each one's
// line in the output is underlined as it happens.

import { termCss, termCard } from "./_term.mjs";
import { iconCss, STORE, POINTER } from "./_icons.mjs";

const C = { x: 160, y: 222, w: 1600 };
const LINES = [
  ["c", "git push --progress shared main"],
  ["m", "..."],
  ["o", "Writing objects: 100% (9/9), 825 bytes | 825.00 KiB/s, done."],
  ["o2", "Total 9 (delta 0), reused 0 (delta 0), pack-reused 0"],
  ["o2", "To ../shared.git"],
  ["o", "   7d77d73..1ccbd0c  main -> main"],
];

export default {
  id: "18",
  css: `${termCss("#s18", { font: 28, lh: 45, pad: 26, padX: 40 })}
${iconCss("#s18")}
#s18 .a-term { left: ${C.x}px; top: ${C.y}px; width: ${C.w}px; }
#s18 .st { position: absolute; top: 640px; width: 780px; height: 220px; }
#s18 .st svg { position: absolute; left: 0; top: 6px; width: 238px; height: 200px; }
#s18 .st .k { position: absolute; left: 290px; top: 22px; font: 500 21px/1 "JetBrains Mono", monospace; letter-spacing: 6px; color: var(--link); white-space: nowrap; }
#s18 .st .t { position: absolute; left: 287px; top: 58px; font: var(--display-w) 64px/1.06 var(--display); color: var(--ink); white-space: nowrap; }
#s18 .st .l { position: absolute; left: 290px; top: 142px; font: italic var(--serif-w) 35px/1.1 var(--serif); color: var(--ink2); white-space: nowrap; }
`,
  html(ctx) {
    const card = termCard(ctx, "s18", { label: "LOCAL RUN · PUSH TO A SHARED COPY", lines: LINES, under: { 2: "(9/9)", 5: "7d77d73..1ccbd0c" } });
    return `${ctx.fig(13, "THE SAME TWO STEPS, SOMEWHERE ELSE")}
<div class="term a-term" id="s18-t">${card}</div>
<div class="st" style="left:${C.x}px"><svg class="ic" id="s18-i1" viewBox="0 0 250 210">${STORE}</svg><div class="k" id="s18-k1">1 · ADD</div><div class="t" id="s18-t1">nine objects</div><div class="l" id="s18-p1">it had eight, now it has seventeen</div></div>
<div class="st" style="left:1010px"><svg class="ic" id="s18-i2" viewBox="0 0 250 210">${POINTER("s18-ptr")}</svg><div class="k" id="s18-k2">2 · POINT</div><div class="t" id="s18-t2">one move</div><div class="l" id="s18-p2">from 7d77d73 to 1ccbd0c</div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    tl.fromTo($("#s18-t"), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, S + 0.03);
    k.typeOn($("#s18-c0"), S + 0.3, 0.8);
    // the same two steps: both icons draw, both headings land
    const shapes = (id) => Array.from($(id).querySelectorAll("path, rect, circle"));
    const a = w("two") - 0.2, b = w("steps") - 0.1;
    k.draw(shapes("#s18-i1"), a, 0.5, 0.4);
    k.rise($("#s18-k1"), a + 0.15, { y: 8, dur: 0.4 });
    k.draw(shapes("#s18-i2"), b, 0.5, 0.4);
    k.rise($("#s18-k2"), b + 0.15, { y: 8, dur: 0.4 });
    // 1: send
    const s1 = w("send") - 0.15;
    tl.fromTo([$("#s18-l1"), $("#s18-l2"), $("#s18-l3")], { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none", stagger: 0.12 }, s1);
    k.strike($("#s18-u2"), w("objects") - 0.1, 0.45, 0);
    k.rise($("#s18-t1"), w("objects") - 0.15, { y: 16, dur: 0.5 });
    // 2: move
    const s2 = w("ask") - 0.15;
    tl.fromTo([$("#s18-l4"), $("#s18-l5")], { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none", stagger: 0.12 }, s2);
    k.strike($("#s18-u5"), w("move") - 0.1, 0.5, 0);
    tl.fromTo($("#s18-ptr"), { x: 0 }, { x: 144, duration: 0.7, ease: "power3.inOut" }, w("move") - 0.1);
    k.rise($("#s18-t2"), w("move") - 0.05, { y: 16, dur: 0.5 });
    k.rise($("#s18-p1"), w("have") - 0.1, { y: 12, dur: 0.45 });
    k.rise($("#s18-p2"), w("pointer") - 0.1, { y: 12, dur: 0.45 });
  },
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.seg.start + 0.35, vol: 0.2 },
      { name: "page", at: ctx.word("send"), vol: 0.18 },
      { name: "tick", at: ctx.word("move") + 0.45, vol: 0.2 },
    ];
  },
};
