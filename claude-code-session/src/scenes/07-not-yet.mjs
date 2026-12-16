// 07 NOT IN THE FILE YET. Back from the notebook to the whole desk. Two places in it are empty:
// the check is still turning, and the answer is still being said on the glass.
import { WHEELS } from "../../assets/plates/src/desk-geo.mjs";
import { css, motion, over, stroke, len } from "./_kit.mjs";
import { desk, deskCss, taskWindow } from "./_desk.mjs";
import { base, SLOT, slotCss, slots } from "./_slots.mjs";
import { LINES } from "./_lab.mjs";

const sc = "#s07", cx = WHEELS.x + 2 * WHEELS.r;
export default {
  id: "07",
  css: `${css(sc)}${deskCss(sc)}${slotCss(sc)}
${sc} .ov.mk path, ${sc} .ov.mk rect { stroke-width: 3.6; }
`,
  html: (ctx) => `
<div class="cam" id="s07-cam">
${desk(ctx, "s07")}
${slots("s07")}
${taskWindow("s07")}
${over([
    len(`<rect x="${cx - 176}" y="${WHEELS.y - 64}" width="352" height="152" rx="14"/>`, "s07-ring"),
    stroke(`M${cx + 178} ${WHEELS.y + 30}C${cx + 330} ${WHEELS.y + 66} ${SLOT.x - 190} ${base(11) + 30} ${SLOT.x - 12} ${base(11) - 14}`, "s07-a0"),
    stroke(`M18 397V452`, "s07-two"),
  ], "mk")}
</div>
${ctx.fig(3, `LOCAL RUN · A STAND-IN MODEL · 10 OF THE FILE'S ${LINES} LINES`)}`,
  motion: motion(function (tl, S, T, k, seg, el, H) {
    const w = H.w, C = { x: 226, y: 628, r: 47 };
    H.wheels([".K-g0", ".K-g1", ".K-g2"], C, S, S + T, 0);
    H.show("#s07-gap", S + T + 5, 0.1);
    tl.fromTo("#s07-cam", { x: -796 }, { x: 0, duration: 0.95, ease: "power3.inOut" }, S);
    // two places wait
    H.draw("#s07-s0", w("two"), 0.6, 0);
    H.draw("#s07-s1", w("things"), 0.7, 0);
    // the check
    H.draw("#s07-ring", w("result") - 0.1, 0.6, 0);
    H.write("#s07-l0 span", w("result"), 0.7);
    H.hide("#s07-ring", w("and") + 0.1, 0.3);
    // the answer
    H.draw("#s07-two", w("answer") - 0.1, 0.35, 0);
    H.write("#s07-l1 span", w("answer"), 0.8);
    H.show("#s07-a0", S + T + 5, 0.1);
  }),
  sfx: (ctx) => [
    { name: "tick", at: ctx.word("result"), vol: 0.22 },
    { name: "tick", at: ctx.word("answer"), vol: 0.22 },
  ],
};
