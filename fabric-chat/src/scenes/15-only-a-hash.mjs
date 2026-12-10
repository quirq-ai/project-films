// 15 · Only a hash (night). Two crops of the same panel, from the project's screenshots: on the
// left Alice's private #pricing message as Aster Labs' peer holds it (docs/screens/private.png,
// "Who holds this message"); on the right Bianca's private #pricing message as Cedar Works' peer
// holds it (docs/screens/outsider.png, "What the block records"). The companies that keep the
// words are ringed on "companies", Cedar's row on "Cedar's", and on "hash" the two writes the
// block carries: a hash of the key and a hash of the value, no words.

import { mount } from "./_mount.mjs";

const CL = { x: 1540, y: 940, w: 620, h: 386 };
const CR = { x: 1540, y: 940, w: 620, h: 408 };
const ML = { x: 230, y: 300, w: 620 };
const MR = { x: 1070, y: 300, w: 620 };

export default {
  id: "15",
  css: `
#s15 .tag { position: absolute; top: 262px; font: 500 16px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); white-space: nowrap; }
#s15 .lab { width: 620px; text-align: center; }
`,
  html(ctx) {
    const a = mount(ctx, "repo-private.png", CL, ML, { id: "s15-a" });
    const b = mount(ctx, "repo-outsider.png", CR, MR, { id: "s15-b" });
    const ring = (m, id, x0, y0, x1, y1, pad = 6, rx = 10) => `<rect pathLength="100" id="${id}" x="${m.X(x0) - pad}" y="${m.Y(y0) - pad}" width="${m.X(x1) - m.X(x0) + 2 * pad}" height="${m.Y(y1) - m.Y(y0) + 2 * pad}" rx="${rx}"/>`;
    return `${ctx.fig(10, "A PRIVATE CHANNEL · #pricing")}
<div class="tag" id="s15-ta" style="left:${ML.x}px">ALICE'S MESSAGE · ON ASTER LABS' PEER</div>
<div class="tag" id="s15-tb" style="left:${MR.x}px">BIANCA'S MESSAGE · ON CEDAR WORKS' PEER</div>
${a.html}
${b.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  ${ring(a, "s15-r1", 1550, 998, 2140, 1182)}
  ${ring(a, "s15-r2", 1550, 1205, 2140, 1290)}
  ${ring(b, "s15-r3", 1558, 1236, 2140, 1346, 4, 12)}
</svg>
<div class="callout-label lab" id="s15-l1" style="left:${ML.x}px;top:${MR.y + b.h + 34}px">only its companies keep the words</div>
<div class="callout-label lab" id="s15-l2" style="left:${MR.x}px;top:${MR.y + b.h + 34}px">Cedar's peer: a hash, no words</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s15-a"), { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    k.fade($("#s15-ta"), S + 0.4, 0.5);
    k.draw([$("#s15-r1")], k.word(seg, "companies") - 0.15, 0.6, 0, "power2.inOut");
    k.rise($("#s15-l1"), k.word(seg, "words") - 0.2, { y: 8, dur: 0.5 });
    const ced = k.word(seg, "Cedar's");
    k.draw([$("#s15-r2")], ced - 0.15, 0.6, 0, "power2.inOut");
    tl.fromTo($("#s15-b"), { opacity: 0, x: 40 }, { opacity: 1, x: 0, duration: 0.7, ease: "power3.out" }, ced + 0.1);
    k.fade($("#s15-tb"), ced + 0.4, 0.5);
    const h = k.word(seg, "hash");
    k.draw([$("#s15-r3")], h - 0.2, 0.6, 0, "power2.inOut");
    k.rise($("#s15-l2"), h + 0.1, { y: 8, dur: 0.5 });
  },
  sfx(ctx) {
    return [{ name: "lock", at: ctx.word("hash") - 0.1, vol: 0.22 }];
  },
};
