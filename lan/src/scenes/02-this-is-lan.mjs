// 02 · This is lan. The title sheet: alice's and bob's machines engrave, the name is typeset
// under the arch (outline, then ink) on "lan", the arch itself (the private link, the accent)
// draws on "networks", the dek on "private", the seven commands of `lan help` (real output,
// cli/main.go:12-25) come up one by one as the HUD counts them, and the two things it shares
// land on "port" and "folder".

import { PL } from "./_mount.mjs";
import { out } from "./_run.mjs";

// the seven commands, in `lan help`'s order (localrun/no-account-help.txt)
const CMDS = out("no-account-help").filter((l) => /^  lan [a-z]/.test(l)).map((l) => l.trim().split(/\s+/)[1]);

export default {
  id: "02",
  css: `
#s02 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s02 .wm { position: absolute; left: 0; right: 0; top: 296px; height: 260px; }
#s02 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s02 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 250px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.4; stroke-dasharray: 2600; paint-order: stroke; }
#s02 .dek { position: absolute; left: 0; right: 0; top: 566px; text-align: center; font: italic var(--serif-w) 44px/1.2 var(--serif); color: var(--ink2); }
#s02 .chips { position: absolute; left: 0; right: 0; top: 712px; display: flex; justify-content: center; gap: 22px; }
#s02 .chip { background: var(--surface); }
#s02 .chip b { font-weight: 500; color: var(--link); margin-left: 10px; }
#s02 .cmds { position: absolute; left: 0; right: 0; top: 806px; display: flex; justify-content: center; gap: 16px; font: 400 21px/1 "JetBrains Mono", monospace; color: var(--ink2); letter-spacing: 1px; }
#s02 .cmds .d { color: var(--muted); }
#s02 .cmds .p { color: var(--muted); margin-right: 10px; }
`,
  html(ctx) {
    const cmds = CMDS.map((c, i) => `${i ? `<span class="d" id="s02-d${i}">·</span>` : ""}<span id="s02-c${i}">${ctx.esc(c)}</span>`).join("");
    return `<div class="pw" id="s02-pw">${ctx.plate("link")}</div>
<div class="wm" id="s02-wm"><svg viewBox="0 0 1920 260"><text x="960" y="214" text-anchor="middle">lan</text></svg></div>
<div class="dek" id="s02-dek">Private networks for developers.</div>
<div class="chips"><span class="chip" id="s02-p1">share a port</span><span class="chip" id="s02-p2">share a folder<b>read-only</b></span></div>
<div class="cmds" id="s02-cmds"><span class="p" id="s02-lh">$ lan help</span>${cmds}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: k.word(seg, "networks") - 0.25, lbl: 0.9, mainSpread: 0.1, detSpread: 0.12 });
    tl.fromTo($("#s02-pw"), { scale: 1.02, transformOrigin: "50% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    // the name: outline, then ink
    const lan = k.word(seg, "lan");
    const text = $("#s02-wm text");
    tl.fromTo(text, { strokeDashoffset: 2600, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }, lan - 0.3);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.8, ease: "power1.inOut", immediateRender: false }, lan + 0.6);
    tl.fromTo($("#s02-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.2, ease: "expo.out" }, lan - 0.3);
    k.rise($("#s02-dek"), k.word(seg, "private") - 0.1, { y: 14, dur: 0.8 });
    // lan help's seven commands, counted by the HUD
    const c0 = k.word(seg, "developers") + 0.35;
    const items = [$("#s02-lh")];
    for (let i = 0; i < 7; i++) {
      if (i) items.push($("#s02-d" + i));
      items.push($("#s02-c" + i));
    }
    k.rise(items, c0, { y: 10, dur: 0.45, stagger: 0.06 });
    k.counter(c0, "COMMANDS", 0, 0.01);
    k.counter(c0 + 0.05, "COMMANDS", 7, 0.9);
    k.rise($("#s02-p1"), k.word(seg, "port") - 0.12, { y: 12, dur: 0.6 });
    k.rise($("#s02-p2"), k.word(seg, "folder") - 0.12, { y: 12, dur: 0.6 });
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("lan") - 0.3, vol: 0.14 },
      { name: "tick", at: ctx.word("developers") + 0.4, vol: 0.16 },
    ];
  },
};
