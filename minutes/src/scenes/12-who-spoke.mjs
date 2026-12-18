// 12 · Who spoke. The call's transcript from the LOCAL RUN, all six lines as the page shows
// them. The two names wait at the right from the start; on "You" rings draw round the three
// You labels and "her microphone" lands; on "Other side" the same for the call.

import { mount } from "./_mount.mjs";

// The Transcript section of the tall capture: heading and all six lines, 1x capture pixels.
const CROP = { x: 380, y: 646, w: 650, h: 376 };
const M = { x: 220, y: 226, w: 1000 };

export default {
  id: "12",
  css: `
#s12 .key { position: absolute; left: 1330px; width: 460px; }
#s12 .key .k { font: 500 21px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); }
#s12 .key .v { margin-top: 16px; font: italic var(--serif-w) 44px/1.1 var(--serif); color: var(--ink); white-space: nowrap; }
#s12 .key .r { margin-top: 18px; width: 420px; height: 2px; background: var(--ink); transform-origin: 0 50%; }
`,
  html(ctx) {
    const m = mount(ctx, "transcript-tall@2x.png", CROP, M, { id: "s12-m" });
    const { X, Y } = m;
    const ring = (id, x0, y0, x1, y1) => `<rect pathLength="100" id="${id}" x="${X(x0) - 7}" y="${Y(y0) - 6}" width="${X(x1) - X(x0) + 14}" height="${Y(y1) - Y(y0) + 12}" rx="8"/>`;
    const you = [697, 809, 921], them = [753, 865, 977];
    return `${ctx.fig(8, "THE TRANSCRIPT · LOCAL RUN")}
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  ${you.map((y, i) => ring(`s12-y${i}`, 458, y, 481, y + 13)).join("\n  ")}
  ${them.map((y, i) => ring(`s12-o${i}`, 458, y, 524, y + 13)).join("\n  ")}
</svg>
<div class="key" id="s12-k1" style="top:330px"><div class="k">YOU</div><div class="v" id="s12-v1">her microphone</div><div class="r" id="s12-r1"></div></div>
<div class="key" id="s12-k2" style="top:560px"><div class="k">OTHER SIDE</div><div class="v" id="s12-v2">the call</div><div class="r" id="s12-r2"></div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s12-m"), { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s12-m-cam"), { scale: 1.03, transformOrigin: "20% 30%" }, { scale: 1, duration: T, ease: "power1.out" }, S + 0.05);
    k.fade([$("#s12-k1 .k"), $("#s12-k2 .k")], S + 0.3, 0.5);
    tl.fromTo([$("#s12-r1"), $("#s12-r2")], { scaleX: 0 }, { scaleX: 1, duration: 0.8, ease: "expo.inOut", stagger: 0.15 }, S + 0.35);
    const you = k.word(seg, "You") - 0.15;
    k.draw([$("#s12-y0"), $("#s12-y1"), $("#s12-y2")], you, 0.45, 0.4, "power2.out");
    k.rise($("#s12-v1"), you + 0.2, { y: 12, dur: 0.5 });
    const oth = k.word(seg, "Other") - 0.15;
    k.draw([$("#s12-o0"), $("#s12-o1"), $("#s12-o2")], oth, 0.45, 0.4, "power2.out");
    k.rise($("#s12-v2"), oth + 0.2, { y: 12, dur: 0.5 });
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("You") - 0.15, vol: 0.13 },
      { name: "pencil", at: ctx.word("Other") - 0.15, vol: 0.13 },
    ];
  },
};
