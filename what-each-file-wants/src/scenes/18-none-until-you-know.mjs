// 18 · None, until you know. Dawn. The folder is closed (the plate of frame 02) with all five
// labels written. The answer lands on it in two halves, one for each chapter: "what the file is"
// lights the words and the cat, "how it will be read" lights the film and the log. Then the string
// goes round the two buttons, and the shared last row comes up.

import { folderCss, folderHtml, withFolder } from "./_folder.mjs";
import { closeCss, closeHtml } from "./_close.mjs";

export default {
  id: "18",
  css: `${folderCss("#s18")}
#s18 { --face: color-mix(in oklab, var(--surface) 78%, var(--bg)); } #s18 .credit { --bg: var(--face); }
#s18 .body { position: absolute; left: 102px; top: 321px; width: 1716px; height: 545px; border-radius: 0 0 16px 16px; background: var(--face); }
#s18 .pw { position: absolute; left: 160px; top: 40px; width: 1600px; height: 1000px; }
#s18 .plate-svg .L-det { color: color-mix(in oklab, var(--ink2) 62%, var(--bg)); }
#s18 .plate-svg .K-buttons { color: var(--ink); } #s18 .plate-svg .K-tie { color: var(--link); }
#s18 .q { position: absolute; left: 0; right: 0; top: 366px; text-align: center; font: italic var(--serif-w) 40px/1 var(--serif); color: var(--ink2); white-space: nowrap; }
#s18 .a1 { position: absolute; left: 0; right: 0; top: 424px; text-align: center; font: var(--display-w) 124px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s18 .a2 { position: absolute; left: 0; right: 0; top: 558px; text-align: center; font: var(--display-w) 84px/1 var(--display); color: var(--link); white-space: nowrap; }
#s18 .a1 span, #s18 .a2 span { display: inline-block; }
${closeCss("#s18")}`,
  html(ctx) {
    return `<div class="body" id="s18-body"></div>
<div class="pw" id="s18-pw">${ctx.plate("folder")}</div>
${folderHtml("18", { on: [] })}
<div class="q" id="s18-q">So which compression is best?</div>
<div class="a1"><span id="s18-n">None,</span> <span id="s18-u">until you know</span></div>
<div class="a2"><span id="s18-a">what the file is,</span> <span id="s18-b">and how it will be read.</span></div>
${closeHtml("s18")}`;
  },
  motion: withFolder("18", function (tl, S, T, k, seg, el, F) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    // the counter's last step is the whole film: the number of frame 01, all of it drawn by now
    F.dots(seg.start + 5.5);
    k.counter(seg.start + seg.dur - 2.5, "MB OF DOTS SO FAR", Math.round((Math.ceil((seg.start + seg.dur) * 30 - 0.01) * 1920 * 1080 * 3) / 1e6), 2.1);
    const svg = $(".plate-svg");
    tl.fromTo($("#s18-body"), { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "none" }, S + 0.05);
    k.draw(Array.from(svg.querySelectorAll(".L-main path")), S + 0.05, 1.0, 0.2, "power2.inOut");
    k.draw(Array.from(svg.querySelectorAll(".L-det path")), S + 0.5, 0.4, 0.9);
    k.draw(Array.from(svg.querySelectorAll(".K-buttons circle, .K-buttons path")), S + 0.7, 0.4, 0.4);
    k.rise($("#s18-q"), w("which") - 0.15, { y: 12, dur: 0.5 });
    k.rise($("#s18-n"), w("None") - 0.1, { y: 26, dur: 0.6 });
    k.rise($("#s18-u"), w("until") - 0.1, { y: 26, dur: 0.6 });
    k.rise($("#s18-a"), w("what") - 0.1, { y: 20, dur: 0.6 });
    F.on(["words", "cat"], w("file") - 0.1);
    k.rise($("#s18-b"), w("and") - 0.1, { y: 20, dur: 0.6 });
    F.on(["film", "log"], w("how"));
    const end = seg.voStart + seg.vo.duration;
    k.draw(Array.from(svg.querySelectorAll(".K-tie path")), w("read") + 0.25, 0.9, 0.5, "power1.inOut");
    k.rise($("#s18-more"), end + 0.1, { y: 16, dur: 0.7 });
    k.rise($("#s18-url"), end + 0.35, { y: 16, dur: 0.7 });
    k.rise($("#s18-credit"), end + 0.8, { y: 12, dur: 0.8 });
  }),
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.seg.start + 0.1, vol: 0.14 },
      { name: "tick", at: ctx.word("file"), vol: 0.14 },
      { name: "tick", at: ctx.word("how"), vol: 0.14 },
      { name: "lock", at: ctx.word("read") + 0.9, vol: 0.2 },
    ];
  },
};
