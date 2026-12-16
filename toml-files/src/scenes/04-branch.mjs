// 04 · A branch and a fruit. The wall with its wires and a bare trunk wait. The heading is lit and
// its branch grows out of the trunk; then the name, the equal sign and the value are lit in turn,
// and the fruit swells at the branch's end. The other heading's branch has not grown yet (05).

import { act } from "./_act.mjs";
import { charX, file, lineY, stageCss, theApple, tree } from "./_stage.mjs";

const Y6 = lineY(6) + 19;
export default {
  id: "04",
  css: `${stageCss("#s04")}
#s04 .G-project, #s04 .G-projectT, #s04 .G-name, #s04 .G-version { display: none; }
#s04 .br { display: inline-block; }
#s04 .is { position: absolute; left: 120px; width: 560px; height: 92px; display: flex; align-items: center; border-top: 2px solid var(--line); }
#s04 .is code { width: 244px; font: 600 34px/1 "JetBrains Mono", monospace; color: var(--ink); white-space: pre; }
#s04 .is span { font: var(--display-w) 62px/1 var(--display); color: var(--link); white-space: nowrap; }
`,
  html(ctx) {
    const p = 'pathLength="100"';
    return `${ctx.fig(1, "THE FILE, AND WHAT GROWS FROM IT")}
${tree(ctx, "s04")}${theApple("s04-apple")}
${file("s04")}
<svg class="ov" viewBox="0 0 1920 1080"><path ${p} id="s04-u0" d="M${charX(0)} ${Y6}H${charX(11)}"/><path ${p} id="s04-u1" d="M${charX(12)} ${Y6}H${charX(13)}"/><path ${p} id="s04-u2" d="M${charX(14)} ${Y6}H${charX(16)}"/></svg>
<div class="is" id="s04-k0" style="top:618px"><code>[ ... ]</code><span>a branch</span></div>
<div class="is" id="s04-k1" style="top:710px"><code>... = ...</code><span>a fruit</span></div>`;
  },
  motion: act(({ S, T, k, w, tw, show, rise, gone, lit, line, fig, grow, plateIn, hold, hang, $$ }) => {
    fig();
    show("#s04-file", S + 0.02, 0.3);
    // the garden, before anything has grown in it
    k.draw($$(".G-wires line, .G-wires circle, .G-ground line"), S + 0.05, 0.8, 0.2);
    k.draw($$(".G-wall line, .G-wall rect, .G-wall path"), S + 0.1, 0.4, 0.9);
    k.draw($$(".G-soil path"), S + 0.4, 0.8, 0.1);
    grow("trunk", S + 0.1, 0.95, [1100, 612]);
    rise("#s04-k0 code, #s04-k1 code", S + 0.35, 12, 0.5, { stagger: 0.12 });
    show("#s04-k0, #s04-k1", S + 0.2, 0.3);
    // a heading in brackets
    lit(5, w("heading") - 0.08, w("name") - 0.1);
    const b = $$("#s04-l5 .br");
    b.forEach((e, i) => {
      tw(e, { scale: 1, color: "var(--ink)" }, { scale: 1.45, color: "var(--link)" }, w("brackets") - 0.08 + i * 0.1, 0.22, "back.out(2)");
      tw(e, { scale: 1.45 }, { scale: 1 }, w("brackets") + 0.5 + i * 0.1, 0.4, "power2.inOut");
    });
    // makes a branch
    const g = w("makes") - 0.1;
    grow("tool", g, 0.95, [1100, 500]);
    plateIn(".G-toolT .np", g + 0.45);
    grow("balck", g + 0.45, 1.15, [1284, 504]);
    plateIn(".G-balckT .wrong", g + 1.1);
    rise("#s04-k0 span", w("branch") - 0.08, 12, 0.5);
    // a name, an equal sign, a value
    lit(6, w("name") - 0.1, S + T - 0.34);
    line("#s04-u0", w("name") - 0.06, 0.45);
    line("#s04-u1", w("equal") - 0.06, 0.25);
    line("#s04-u2", w("value") - 0.06, 0.3);
    hold(".G-balckT .key", { opacity: 0 });
    show(".G-balckT .key", w("make") - 0.12, 0.35);
    tw("#s04-apple", { scale: 0, opacity: 0, transformOrigin: "0 0" }, { scale: 1, opacity: 1, transformOrigin: "0 0" }, w("make") + 0.02, 0.6, "back.out(1.4)");
    rise("#s04-k1 span", w("make") - 0.05, 12, 0.5);
    hang("#s04-apple", w("fruit") + 0.25, 5);
    // 05 goes straight on: only the garden stays
    gone("#s04-k0, #s04-k1, .ov", S + T - 0.34, 0.3);
    tw(b, { color: "var(--link)" }, { color: "var(--ink)" }, S + T - 0.34, 0.3, "none");
  }),
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.seg.start + 0.15, vol: 0.18 },
      { name: "tick", at: ctx.word("brackets"), vol: 0.16 },
      { name: "pencil", at: ctx.word("makes") - 0.05, vol: 0.2 },
      { name: "tick", at: ctx.word("name"), vol: 0.1 },
      { name: "tick", at: ctx.word("equal"), vol: 0.1 },
      { name: "tick", at: ctx.word("value"), vol: 0.1 },
      { name: "seal", at: ctx.word("make") + 0.2, vol: 0.2 },
    ];
  },
};
