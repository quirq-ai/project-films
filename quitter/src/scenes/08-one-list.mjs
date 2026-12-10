// 08 · One list. The plate "reads" (assets/plates/src/reads.mjs): snapshot.posts as the engine
// holds it after the local run, 11 records. On "points" and "parent" each reply's replyTo arrow
// draws to its parent (fixtures.ts:24-27, and the demo reply to p1). Then the three reads, each
// on its word, with the records it returns marked on the list: the feed, getFeed for-you, no
// replyTo (createDemoQuitterEngine.ts:34); a topic, getFeed search (:43-46); a thread,
// getReplies (:49). On "one list" the list itself is framed: no thread store
// (docs/ARCHITECTURE.md:26).

import { plateCss } from "./_kit.mjs";

export default {
  id: "08",
  css:
    plateCss("08") +
    `
#s08 .plate-svg .K-reply, #s08 .plate-svg .K-hfeed, #s08 .plate-svg .K-htopic, #s08 .plate-svg .K-hthread, #s08 .plate-svg .K-list { color: var(--link); }
#s08 .plate-svg .K-reply text, #s08 .plate-svg .K-list text { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(5, "ONE LIST, THREE READS")}
<div class="pw" id="s08-pw">${ctx.plate("reads")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const g = (n) => svg.querySelector(".K-" + n);
    const shapes = (n) => Array.from(g(n).querySelectorAll("path,circle,rect,polyline,line,ellipse"));
    const texts = (n) => Array.from(g(n).querySelectorAll("text"));
    const fade = (n, at, st = 0.12) => tl.fromTo(texts(n), { opacity: 0, x: -8 }, { opacity: 1, x: 0, duration: 0.4, ease: "power2.out", stagger: st }, at);
    const off = (n, at) => tl.fromTo(g(n), { opacity: 1 }, { opacity: 0, duration: 0.35, ease: "none", immediateRender: false }, at);
    k.drawPlate(svg, S + 0.05, T, { acc: false, lbl: 0.45, lblSpan: 1.0, mainSpread: 0.1, detSpread: 0.1 });
    tl.fromTo(el.querySelector("#s08-pw"), { scale: 1.012, transformOrigin: "40% 50%" }, { scale: 1, duration: T, ease: "none" }, S);
    // a reply points at its parent
    const pt = k.word(seg, "points") - 0.25;
    k.draw(shapes("reply"), pt, 0.75, 0.6, "power2.inOut");
    fade("reply", pt + 0.5);
    // three reads, each marking what it returns
    const read = (n, at) => {
      k.draw(shapes(n), at - 0.2, 0.35, 0, "power2.out");
      fade(n, at - 0.1, 0.1);
      k.draw(shapes("h" + n), at, 0.45, 0.25, "power2.out");
    };
    const fd = k.word(seg, "Feed") - 0.1;
    read("feed", fd);
    const tp = k.word(seg, "topic") - 0.1;
    off("hfeed", tp - 0.15);
    read("topic", tp);
    const th = k.word(seg, "thread") - 0.1;
    off("htopic", th - 0.15);
    read("thread", th);
    // one list
    const ls = k.word(seg, "one") - 0.15;
    off("hthread", ls - 0.1);
    k.draw(shapes("list"), ls, 0.8, 0, "power2.inOut");
    fade("list", ls + 0.35, 0.3);
  },
};
