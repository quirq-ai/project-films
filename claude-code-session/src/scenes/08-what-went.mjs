// 08 WHAT WENT WITH THE WINDOW. The window shuts and the lamp goes out; the wheels run down; the
// notebook stays as it is. Two sentences were on the screen, none of them in the file. Then the
// lab's other ending: Escape first, and the same two are written down in ink.
import { GLASS } from "../../assets/plates/src/desk-geo.mjs";
import { css, esc, lab, labPx, motion, pointer, X, Y } from "./_kit.mjs";
import { desk, deskCss, taskWindow } from "./_desk.mjs";
import { base, SLOT, slotCss, slots } from "./_slots.mjs";
import { SAID } from "./_lab.mjs";

const sc = "#s08", gx = X(GLASS.x), gy = Y(GLASS.y), mid = X(320);
export default {
  id: "08",
  css: `${css(sc)}${deskCss(sc)}${slotCss(sc)}
${sc} .fine { font-size: 17px; line-height: 25px; letter-spacing: 1.2px; color: var(--ink2); }
${sc} .esc { position: absolute; left: ${gx + 494}px; top: ${gy + 300}px; width: 136px; height: 56px; border-radius: 11px; border: 2.4px solid var(--glow); outline: 2.4px solid var(--glass); color: var(--glow); font: 500 24px/49px "JetBrains Mono", monospace; text-align: center; background: var(--glass); box-shadow: inset 0 -6px 0 0 color-mix(in oklab, var(--glow) 34%, var(--glass)); }
${sc} .ink2 { font-size: 27px; line-height: 36px; }
${sc} .num.sm { font-size: 72px; line-height: 64px; }
`,
  html: (ctx) => `
<div class="cam" id="s08-cam">
${desk(ctx, "s08")}
${slots("s08")}
${lab("s08-i0", SLOT.x + 4, base(12) - 34, esc(SAID[0]), { cls: "say ink2" })}
${lab("s08-i1", SLOT.x + 4, base(13) - 34, esc(SAID[1]), { cls: "say ink2" })}
${labPx("s08-x0", gx + 18, gy + 18, "SENT TO THE BACKGROUND<br>OR THE CLOUD,<br>IT KEEPS GOING", { cls: "fine" })}
${labPx("s08-x1", gx + 408, gy + 18, "ALSO GONE: WHAT YOU<br>ALLOWED IT TO RUN", { cls: "fine" })}
${labPx("s08-n0", mid, gy + 246, "2", { at: "c", cls: "num" })}
${labPx("s08-n1", mid, gy + 334, "ON THE SCREEN", { at: "c" })}
${lab("s08-f0", 1566, base(12) - 24, "0", { at: "r", cls: "num sm" })}
${lab("s08-f2", 1566, base(12) - 24, "2", { at: "r", cls: "num sm acc" })}
${lab("s08-f1", 1520, base(13) - 24, "IN THE FILE", { at: "r" })}
${labPx("s08-stop", mid, Y(520), "STOPPED", { at: "c" })}
${taskWindow("s08")}
<div class="esc" id="s08-esc">esc</div>
${labPx("s08-first", gx + 562, gy + 270, "FIRST", { at: "c", cls: "acc" })}
${pointer("s08-ptr")}
</div>
${ctx.fig(4, "LOCAL RUN · A STAND-IN MODEL")}`,
  motion: motion(function (tl, S, T, k, seg, el, H) {
    const w = H.w, C = { x: 226, y: 628, r: 47 }, G = [".K-g0", ".K-g1", ".K-g2"], win = "#s08-win", light = ["#s08-beam", ".K-rays"];
    // the window shuts, the lamp goes out, the wheels run down; nothing else moves
    const shut = w("lose") - 0.02, run = w("stops") - shut;
    H.point("#s08-ptr", "#s08-win .x", S + 0.12, shut - S - 0.3, [560, 470], [150, 226]);
    H.shut(win, shut);
    H.lampOff(light, shut + 0.12);
    H.wheels(G, C, S, shut + 0.1, run);
    H.draw("#s08-gap", shut + 0.45, 0.8, 0);
    k.counter(shut + 0.1, "SENTENCES LOST", 2, 0.9);
    H.show("#s08-stop", w("stops"), 0.3);
    H.show("#s08-x0", w("stops") + 0.25, 0.4);
    H.show("#s08-x1", w("and"), 0.4);
    // the two sentences: on the screen two, in the file none
    H.rise("#s08-n0", w("two") - 0.05, { y: 16, dur: 0.45 }); H.show("#s08-n1", w("two") + 0.15, 0.3);
    H.hide("#s08-l1", w("only") - 0.3, 0.3);
    H.rise("#s08-f0", w("only"), { y: 12, dur: 0.4 }); H.show("#s08-f1", w("only") + 0.1, 0.3);
    // once more, with Escape first: the same window, the same two sentences
    const again = w("Press") - 0.1;
    H.hide(["#s08-x0", "#s08-x1", "#s08-n0", "#s08-n1", "#s08-f0", "#s08-f1", "#s08-stop"], again - 0.2, 0.25);
    H.open(win, again, true); H.hide("#s08-gap", again + 0.25, 0.15);
    tl.fromTo(H.all("#s08-win .x"), { "--hit": 1 }, { "--hit": 0, duration: 0.02, immediateRender: false }, again);
    H.lampOn(light, again + 0.1, { again: true });
    const shut2 = w("close") + 0.2;
    H.wheels(G, C, again + 0.1, shut2 + 0.1, 0.9, { at: H.turned(shut + 0.1, run) });
    H.show("#s08-esc", again + 0.35, 0.25);
    tl.fromTo("#s08-esc", { y: 0 }, { y: 5, duration: 0.1, yoyo: true, repeat: 1, ease: "power1.inOut" }, w("Escape") + 0.1);
    // the light of the two sentences goes into the file
    H.hide(["#s08-w8", "#s08-w9"], w("Escape") + 0.25, 0.5, { to: 0.42 });
    H.write("#s08-i0 span", w("Escape") + 0.25, 0.5); H.write("#s08-i1 span", w("Escape") + 0.65, 0.5);
    H.hide("#s08-s1", w("Escape") + 0.2, 0.3);
    // and only then the window
    H.shut(win, shut2); H.lampOff(light, shut2 + 0.12);
    H.show("#s08-first", shut2 + 0.3, 0.3); H.show("#s08-gap", shut2 + 0.2, 0.3, { again: true });
    H.rise("#s08-f2", w("those", 1) - 0.1, { y: 12, dur: 0.4 }); H.show("#s08-f1", w("those", 1), 0.3, { again: true });
  }),
  sfx: (ctx) => [
    { name: "lock", at: ctx.word("lose") - 0.05, vol: 0.36 },
    { name: "tick", at: ctx.word("only"), vol: 0.22 },
    { name: "keys", at: ctx.word("Escape") + 0.1, vol: 0.2 },
    { name: "pencil", at: ctx.word("Escape") + 0.3, vol: 0.3 },
    { name: "lock", at: ctx.word("close") + 0.16, vol: 0.3 },
  ],
};
