// 14 · Begin (night). An engraved terminal, drawn: the README's one command types itself on
// "run", typed in the workspace folder, and the installer's start line comes back (its emoji
// left off), its address underlined on "open". On "Space" the terminal gives way to Setup
// (demo workspace, from the product's own screenshots): the Folders card on "folders", the
// two folders on their words, your projects and Space's data.

import { mount, CALLOUT_CSS } from "./_xo.mjs";

const CMD = "curl -fsSL https://quirq.ai/install | sh";
const CROP = { x: 400, y: 236, w: 1060, h: 696 };
const M = { x: 472, y: 216, w: 975 };

const two = (tag, attrs, id) => `<${tag} class="halo" pathLength="100" id="${id}h" ${attrs}/><${tag} pathLength="100" id="${id}" ${attrs}/>`;

export default {
  id: "14",
  css:
    CALLOUT_CSS("#s14") +
    `
#s14 .rig { position: absolute; inset: 0; }
#s14 .term { position: absolute; left: 380px; top: 372px; width: 1160px; height: 262px; border: 2px solid var(--ink); border-radius: 14px; background: var(--surface); box-shadow: 0 2px 6px rgba(28,27,24,.06), 0 40px 80px -30px rgba(28,27,24,.35); overflow: hidden; }
#s14 .bar { height: 52px; display: flex; align-items: center; gap: 12px; padding: 0 22px; border-bottom: 1.5px solid var(--line); }
#s14 .bar i { width: 13px; height: 13px; border-radius: 50%; border: 1.6px solid var(--ink2); }
#s14 .bar span { margin-left: 18px; font: 500 16px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); }
#s14 .body { padding: 34px 40px; font: 400 27px/1.6 "JetBrains Mono", monospace; color: var(--ink); }
#s14 .ln { height: 46px; white-space: pre; display: flex; }
#s14 .ps { color: var(--link); }
#s14 .o { color: var(--ink2); }
#s14 .url { position: relative; color: var(--ink); }
#s14 .url u { position: absolute; left: 0; right: 0; bottom: 2px; height: 3px; background: var(--link); transform-origin: 0 50%; }
#s14 .caret { display: inline-block; width: 14px; height: 30px; margin-top: 6px; background: var(--link); }
#s14 .callout-label.l { right: 1488px; }
#s14 .callout-label.r { left: 1484px; }
`,
  html(ctx) {
    const m = mount(ctx, "setup.jpg", CROP, M, { id: "s14-m" });
    const { X, Y } = m;
    const box = (x0, y0, x1, y1, r) => `x="${X(x0)}" y="${Y(y0)}" width="${X(x1) - X(x0)}" height="${Y(y1) - Y(y0)}" rx="${r}"`;
    const fy = Y(788);
    const e = ctx.esc;
    return `${ctx.fig(9, "BEGIN · ONE COMMAND, THEN SETUP")}
<div class="term" id="s14-term">
  <div class="bar"><i></i><i></i><i></i><span>~/workspace</span></div>
  <div class="body">
    <div class="ln"><span class="ps">~/workspace $&nbsp;</span><span id="s14-cmd" data-text="${e(CMD)}" data-layout-allow-occlusion>${e(CMD)}</span><span class="caret" id="s14-caret"></span></div>
    <div class="ln o" id="s14-out"><span>Starting Quirq:&nbsp;</span><span class="url">http://localhost:5002/space/<u id="s14-u"></u></span></div>
  </div>
</div>
<div class="rig" id="s14-rig">
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  ${two("rect", box(416, 659, 1447, 924, 16), "s14-c1")}
  ${two("rect", box(437, 763, 924, 814, 10), "s14-c2")}
  ${two("path", `d="M${X(437) - 4} ${fy}L442 ${fy}"`, "s14-l2")}
  ${two("rect", box(939, 763, 1425, 814, 10), "s14-c3")}
  ${two("path", `d="M${X(1425) + 4} ${fy}L1470 ${fy}"`, "s14-l3")}
</svg>
<div class="callout-label l" id="s14-t2" style="top:${fy - 20}px">your projects</div>
<div class="callout-label r" id="s14-t3" style="top:${fy - 20}px">Space's data</div>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const W = (w, n) => k.word(seg, w, n);
    const pair = (id) => [$(`#${id}h`), $(`#${id}`)];

    // the terminal, then one command typed in the workspace folder
    tl.fromTo($("#s14-term"), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.05);
    const run = W("run");
    k.typeOn($("#s14-cmd"), run - 0.1, 1.3);
    // the caret blinks while waiting, then rides the end of the line
    tl.fromTo($("#s14-caret"), { opacity: 1 }, { opacity: 0, duration: 0.5, ease: "steps(1)", repeat: 1, yoyo: true }, S + 0.1);
    k.rise($("#s14-out"), W("workspace") + 0.2, { y: 8, dur: 0.45 });
    k.strike($("#s14-u"), W("open") - 0.1, 0.5);

    // open Space: Setup takes over
    const sp = W("space");
    tl.fromTo($("#s14-term"), { opacity: 1, y: 0 }, { opacity: 0, y: -24, duration: 0.45, ease: "power2.in", immediateRender: false }, sp - 0.2);
    tl.fromTo($("#s14-m"), { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, sp + 0.1);
    tl.fromTo($("#s14-rig"), { scale: 1, transformOrigin: "50% 50%" }, { scale: 1.012, duration: S + T - sp, ease: "none" }, sp);

    // two folders: your projects, and Space's data
    k.draw(pair("s14-c1"), W("folders") - 0.2, 0.7, 0, "power2.inOut");
    [["projects", 2], ["space's", 3]].forEach(([w, i]) => {
      const t = W(w) - 0.15;
      k.draw(pair(`s14-c${i}`), t, 0.5, 0, "power2.inOut");
      k.draw(pair(`s14-l${i}`), t + 0.3, 0.3, 0, "power2.out");
      k.rise($(`#s14-t${i}`), t + 0.4, { y: 10, dur: 0.45 });
    });
  },
  sfx(ctx) {
    return [{ name: "keys", at: ctx.word("run") - 0.1, vol: 0.3 }];
  },
};
