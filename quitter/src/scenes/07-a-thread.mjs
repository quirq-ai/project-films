// 07 · A thread. Builder's post p1 opened at /#/post/p1, live (live-thread-tall, 10 Dec 2026):
// the post, the reply box, and "Replies · 2 in this conversation" (Screens.tsx:57-58). The live
// site was never posted to: the reply is added in a LOCAL RUN of the same commit on this
// machine (FACTS.md, "Live and local"), labelled as such on screen. On "Add a reply" the box
// holds the typed demo reply (local-reply-typed; the counter shows 248 of 280 left); on "joins"
// the reply has landed (local-reply-posted): third in the thread, "3 in this conversation".
// The HUD ticks POSTS 10 to 11 as createPost puts the reply in the one list (:69).

import { mount, halo, CALLOUT_CSS } from "./_kit.mjs";

// the centre column at 1.06x, on the right; the labels sit on the paper to its left
const CROP = { x: 432, y: 100, w: 640, h: 620 };
const M = { x: 930, y: 210, w: 680 };

export default {
  id: "07",
  css:
    CALLOUT_CSS("s07") +
    `
#s07 .im1, #s07 .im2 { opacity: 0; }
#s07 .mcap.local { color: var(--link); }
#s07 .lab { position: absolute; }
#s07 .lab .callout-label { position: static; display: block; }
#s07 .call { margin: 6px 0; font: 500 18px/1.35 "JetBrains Mono", monospace; color: var(--link); white-space: nowrap; }
`,
  html(ctx) {
    const files = ["live-thread-tall@2x.png", "local-reply-typed@2x.png", "local-reply-posted@2x.png"];
    const { cx, cy, s, h, Y } = mount(ctx, files, CROP, M, { id: "s07-m" });
    const rr = (x0, y0, x1, y1, rx) => `x="${cx(x0)}" y="${cy(y0)}" width="${cx(x1) - cx(x0)}" height="${cy(y1) - cy(y0)}" rx="${rx}"`;
    const ul = (x0, x1, y) => `d="M${cx(x0)} ${cy(y)}L${cx(x1)} ${cy(y)}"`;
    const svg = `<svg class="co" width="${M.w}" height="${h}" viewBox="0 0 ${M.w} ${h}">
  ${halo("s07-c1", "path", ul(927, 1050, 646))}
  ${halo("s07-c2", "rect", rr(504, 450, 1054, 534, 12))}
  ${halo("s07-c3", "path", ul(927, 1050, 646))}
  ${halo("s07-c4", "rect", rr(440, 1030, 1064, 1160, 14))}
</svg>`;
    const m = mount(ctx, files, CROP, M, { id: "s07-m", extra: svg });
    const LX = M.x - 380;
    return `${ctx.fig(4, "A THREAD · LIVE, THEN A LOCAL RUN")}
${m.html}
<div class="mcap" id="s07-cap1" data-layout-allow-overlap style="left:${M.x}px;top:168px">QUITTER · LIVE · /#/post/p1</div>
<div class="mcap local" id="s07-cap2" data-layout-allow-overlap style="left:${M.x}px;top:168px">LOCAL RUN · SAME COMMIT · A DEMO REPLY</div>
<div class="lab" id="s07-l0" style="left:${LX}px;top:${Y(633) - 46}px"><div class="call">getReplies('p1')</div><div class="callout-label">its replies, oldest first</div></div>
<div class="lab" id="s07-l1" style="left:${LX}px;top:${M.y + h - 214}px"><div class="callout-label">third in the thread</div><div class="call">createPost({ text,</div><div class="call">&nbsp;&nbsp;replyTo: 'p1' })</div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    const pair = (n) => [$(`s07-c${n}-h`), $(`s07-c${n}`)];
    const im = (n) => el.querySelector(".im" + n);
    const s = 680 / 640;
    tl.fromTo($("s07-m"), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, S + 0.02);
    tl.fromTo($("s07-cap1"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, S + 0.2);
    // the thread: its replies, counted under the post
    k.draw(pair(1), k.word(seg, "thread") - 0.15, 0.45, 0, "power2.out");
    tl.fromTo($("s07-l0"), { opacity: 0, x: -10 }, { opacity: 1, x: 0, duration: 0.45, ease: "power2.out" }, k.word(seg, "thread") + 0.05);
    // add a reply: the local run, the box filled
    const add = k.word(seg, "Add") - 0.2;
    tl.fromTo($("s07-cap1"), { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, add);
    tl.fromTo($("s07-cap2"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, add + 0.1);
    tl.fromTo(im(1), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, add);
    tl.fromTo(pair(1), { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, add);
    k.draw(pair(2), k.word(seg, "reply") - 0.12, 0.45, 0, "power2.out");
    // joins: posted; the column scrolls to the new reply
    const jn = k.word(seg, "joins") - 0.4;
    tl.fromTo(im(2), { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none" }, jn);
    tl.fromTo(pair(2), { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, jn);
    tl.fromTo($("s07-l0"), { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, jn);
    tl.fromTo($("s07-m-cam"), { y: 0 }, { y: -(500 * s), duration: 0.75, ease: "power2.inOut" }, jn + 0.1);
    k.counter(k.word(seg, "joins"), "POSTS", 11, 0.5);
    k.draw(pair(3), k.word(seg, "joins") + 0.4, 0.4, 0, "power2.out");
    k.draw(pair(4), k.word(seg, "once") - 0.05, 0.55, 0, "power2.inOut");
    tl.fromTo($("s07-l1"), { opacity: 0, x: -10 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, k.word(seg, "once") + 0.2);
  },
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.word("Add") - 0.25, vol: 0.16 },
      { name: "tick", at: ctx.word("joins"), vol: 0.3 },
    ];
  },
};
