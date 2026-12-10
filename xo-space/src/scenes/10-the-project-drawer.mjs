// 10 · The project drawer. Files, the list of projects (demo workspace, from the product's
// own screenshots). "open one" points at launch-deck's row; on "Open" the opened state of
// the same screen wipes in from that row down; then its parts are outlined on their words:
// files, todos, sessions, events. The header's "12 FILES" is underlined with the HUD.

import { mount, CALLOUT_CSS } from "./_xo.mjs";

const CROP = { x: 160, y: 148, w: 1280, h: 640 };
const M = { x: 320, y: 216, w: 1280 };

const two = (tag, attrs, id) => `<${tag} class="halo" pathLength="100" id="${id}h" ${attrs}/><${tag} pathLength="100" id="${id}" ${attrs}/>`;

export default {
  id: "10",
  css:
    CALLOUT_CSS("#s10") +
    `
#s10 .rig { position: absolute; inset: 0; }
#s10 .callout-label.l { right: 1638px; }
`,
  html(ctx) {
    const m = mount(ctx, ["files-list.jpg", "files-drawer.jpg"], CROP, M, { id: "s10-m" });
    const { X, Y } = m;
    const box = (x0, y0, x1, y1) => `x="${X(x0)}" y="${Y(y0)}" width="${X(x1) - X(x0)}" height="${Y(y1) - Y(y0)}" rx="12"`;
    const caret = { cx: X(196), cy: Y(262) };
    const ul = [X(266), X(328), Y(171)];
    return `${ctx.fig(6, "THE PROJECT DRAWER · DEMO DATA")}
<div class="rig" id="s10-rig">
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  ${two("path", `d="M${ul[0]} ${ul[2]}L${ul[1]} ${ul[2]}"`, "s10-u")}
  ${two("circle", `cx="${caret.cx}" cy="${caret.cy}" r="15"`, "s10-c0")}
  ${two("path", `d="M${caret.cx - 19} ${caret.cy}L292 ${caret.cy}"`, "s10-l0")}
  ${two("rect", box(189, 314, 1411, 459), "s10-c1")}
  ${two("rect", box(191, 466, 592, 581), "s10-c2")}
  ${two("rect", box(599, 466, 1001, 581), "s10-c3")}
  ${two("rect", box(1009, 466, 1411, 581), "s10-c4")}
</svg>
<div class="callout-label l" id="s10-t0" style="top:${caret.cy - 20}px">open one</div>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const W = (w, n) => k.word(seg, w, n);
    const pair = (id) => [$(`#${id}h`), $(`#${id}`)];
    tl.fromTo($("#s10-m"), { opacity: 0.4, y: 16 }, { opacity: 1, y: 0, duration: 0.55, ease: "power2.out" }, S);
    tl.fromTo($("#s10-rig"), { scale: 1, transformOrigin: "50% 50%" }, { scale: 1.015, duration: T, ease: "none" }, S);

    // the workspace's file count, as the HUD reads it
    k.draw(pair("s10-u"), S + 0.3, 0.45, 0, "power2.out");

    // open one: the opened screen wipes in from launch-deck's row (y 222 of 955) down; above
    // the row the two screens are the same
    k.draw(pair("s10-c0"), S + 0.2, 0.45, 0, "power2.inOut");
    k.draw(pair("s10-l0"), S + 0.4, 0.3, 0, "power2.out");
    k.rise($("#s10-t0"), S + 0.45, { y: 10, dur: 0.45 });
    const op = W("open");
    tl.fromTo($("#s10-m .im1"), { clipPath: "inset(0px 0px 733px 0px)" }, { clipPath: "inset(0px 0px 0px 0px)", duration: 0.8, ease: "power2.inOut" }, op + 0.05);

    // its files beside its todos, its open sessions and its latest events
    [["files", 1], ["todos", 2], ["sessions", 3], ["events", 4]].forEach(([w, i]) => k.draw(pair(`s10-c${i}`), W(w) - 0.15, 0.6, 0, "power2.inOut"));
  },
  sfx(ctx) {
    return [{ name: "page", at: ctx.word("open"), vol: 0.18 }];
  },
};
