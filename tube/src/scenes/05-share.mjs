// 05 · Share. The live Share dialog on Galaxy's watch page (10 Dec 2026, share@2x.png: opened
// at 1:02 with ?t=62, then "Start at 1:02" ticked). It gives three things (FACTS.md): the link
// (with ?t= when Start at is ticked), the embed code (an iframe of /embed/<id>, with ?start=),
// and the video file (/media/<id>.mp4). Each is boxed on its word; the side column repeats the
// values the dialog shows, large enough to read. The HUD counts the three ways to share.

import { still, LIVE, CALLOUT_CSS, SIDE_CSS } from "./_kit.mjs";

// boxes on the 1600 x 1000 capture (page px), measured on the live dialog: the dialog, then each
// field with its Copy button, and the Start at tick
const DLG = { x: 510, y: 293, w: 580, h: 414 };
const LINK = { x: 527, y: 369, w: 546, h: 46 };
const START = { x: 527, y: 416, w: 123, h: 29 };
const EMBED = { x: 527, y: 470, w: 546, h: 101 };
const FILE = { x: 527, y: 593, w: 546, h: 46 };
// what the dialog shows (read from the live page; the embed code is cut after its address)
const VAL = {
  link: "https://tube.quirq.dev/watch/galaxy?t=62",
  embed: '<iframe src="…/embed/galaxy?start=62" …>',
  file: "https://tube.quirq.dev/media/galaxy.mp4",
};

const PAD = 28;
const crop = () => {
  // the dialog with a margin of backdrop, at the mount's 16:10
  const h = DLG.h + 2 * PAD;
  const w = Math.round(h * 1.6);
  return { x: Math.round(DLG.x + DLG.w / 2 - w / 2), y: DLG.y - PAD, w, h };
};
const M = { x: 110, y: 224, w: 1024 };

export default {
  id: "05",
  css: CALLOUT_CSS("s05") + SIDE_CSS("s05") + `
#s05 .val { position: absolute; left: 1190px; width: 640px; font: 500 23px/1.25 "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; }
#s05 #s05-h1 { top: 250px; }
#s05 #s05-v1 { top: 284px; }
#s05 #s05-n1 { top: 320px; }
#s05 #s05-h2 { top: 432px; }
#s05 #s05-v2 { top: 466px; }
#s05 #s05-n2 { top: 502px; }
#s05 #s05-h3 { top: 614px; }
#s05 #s05-v3 { top: 648px; }
#s05 #s05-n3 { top: 684px; }
`,
  html(ctx) {
    const C = crop();
    const m = still(ctx, "share@2x.png", C, M, { id: "s05-m" });
    const box = (id, b) => `<g id="${id}"><rect pathLength="100" class="halo" x="${m.X(b.x)}" y="${m.Y(b.y)}" width="${Math.round(b.w * m.s)}" height="${Math.round(b.h * m.s)}" rx="8"/><rect pathLength="100" class="thick" x="${m.X(b.x)}" y="${m.Y(b.y)}" width="${Math.round(b.w * m.s)}" height="${Math.round(b.h * m.s)}" rx="8"/></g>`;
    return `${LIVE("QTUBE · SHARE")}
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080" style="position:absolute;left:0;top:0">
  ${box("s05-b1", LINK)}${box("s05-b2", START)}${box("s05-b3", EMBED)}${box("s05-b4", FILE)}
</svg>
<div class="sd ml" id="s05-h1">LINK</div>
<div class="val" id="s05-v1">${ctx.esc(VAL.link)}</div>
<div class="sd ln" id="s05-n1">from 1:02, with Start at ticked</div>
<div class="sd ml" id="s05-h2">EMBED CODE</div>
<div class="val" id="s05-v2">${ctx.esc(VAL.embed)}</div>
<div class="sd ln" id="s05-n2">the player, for any page</div>
<div class="sd ml" id="s05-h3">FILE</div>
<div class="val" id="s05-v3">${ctx.esc(VAL.file)}</div>
<div class="sd ln" id="s05-n3">the video itself</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    const W = (w) => k.word(seg, w);
    tl.fromTo($("s05-m"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, S + 0.02);
    const draw = (id, at) => k.draw(Array.from($(id).querySelectorAll("rect")), at, 0.45, 0, "power2.out");
    const dim = (id, at) => tl.fromTo($(id), { opacity: 1 }, { opacity: 0.35, duration: 0.3, ease: "none", immediateRender: false }, at);
    k.counter(S + 0.05, "WAYS TO SHARE", 0, 0.01);
    // the link, and its start time
    draw("s05-b1", W("link") - 0.15);
    k.fade($("s05-h1"), W("link") - 0.2, 0.35);
    k.rise($("s05-v1"), W("link") - 0.1, { y: 10 });
    k.counter(W("link"), "WAYS TO SHARE", 1, 0.3);
    draw("s05-b2", W("moment") - 0.2);
    k.rise($("s05-n1"), W("moment") - 0.1, { y: 10 });
    // the embed code
    dim("s05-b1", W("embed") - 0.3);
    dim("s05-b2", W("embed") - 0.3);
    draw("s05-b3", W("embed") - 0.15);
    k.fade($("s05-h2"), W("embed") - 0.2, 0.35);
    k.rise($("s05-v2"), W("embed") - 0.1, { y: 10 });
    k.rise($("s05-n2"), W("code") - 0.05, { y: 10 });
    k.counter(W("embed"), "WAYS TO SHARE", 2, 0.3);
    // the file
    dim("s05-b3", W("file") - 0.3);
    draw("s05-b4", W("file") - 0.15);
    k.fade($("s05-h3"), W("file") - 0.2, 0.35);
    k.rise($("s05-v3"), W("file") - 0.1, { y: 10 });
    k.rise($("s05-n3"), W("file") + 0.15, { y: 10 });
    k.counter(W("file"), "WAYS TO SHARE", 3, 0.3);
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("link") - 0.05, vol: 0.14 },
      { name: "tick", at: ctx.word("embed") - 0.05, vol: 0.14 },
      { name: "tick", at: ctx.word("file") - 0.05, vol: 0.14 },
    ];
  },
};
