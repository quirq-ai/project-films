// 05 · One way to read it. The stage goes straight on from 04. The rest of the file is read, line by
// line, and the other branch grows with its two pears. Then each branch is lit as it is named, and
// the fruit at the end swings. The heading's spelling is in plain sight and nothing points at it.

import { act } from "./_act.mjs";
import { file, stageCss, theApple, tree } from "./_stage.mjs";

export default {
  id: "05",
  css: `${stageCss("#s05")}
#s05 .cap { bottom: auto; top: 604px; }
#s05 .cap .cap-unit { font-size: 22px; letter-spacing: 4px; }
`,
  html(ctx) {
    return `${ctx.fig(2, "THE FILE, AND WHAT GROWS FROM IT")}
${tree(ctx, "s05")}${theApple("s05-apple")}
${file("s05")}
${ctx.cap("s05", { big: "1", unit: "way to read it", title: "As a tree", line: "the same one for every program that reads it" })}`;
  },
  motion: act(({ S, T, k, w, tw, gone, lit, hot, grow, plateIn, hold, hang, $ }) => {
    k.capBlock("s05", S + 0.1);
    // the rest of the text, top to bottom
    const r = w("one") - 0.15, d = 0.4;
    [1, 2, 3, 5, 6].forEach((n, i) => lit(n, r + i * d, r + i * d + 0.5));
    grow("project", r - 0.1, 0.9, [1100, 381]);
    plateIn(".G-projectT .np", r + 0.25);
    hold(".G-projectT .key", { opacity: 0 });
    ["name", "version"].forEach((n, i) => {
      const at = r + d * (i + 1);
      tw(".G-projectT .key:nth-of-type(" + (i + 1) + ")", { opacity: 0 }, { opacity: 1 }, at, 0.3, "none");
      const g = $(".G-" + n), o = i ? "906 388" : "800 388";
      tw(g, { scale: 0, opacity: 0, svgOrigin: o }, { scale: 1, opacity: 1, svgOrigin: o }, at + 0.05, 0.55, "back.out(1.4)");
    });
    // as a tree: the whole of it, once
    ["trunk", "project", "tool", "balck"].forEach((n) => hot(n, w("as") - 0.05, w("This") - 0.25, 0.85));
    // this branch, this one, and the end
    hot("tool", w("branch") - 0.12, w("This", 1) - 0.1);
    hot("toolT", w("branch") - 0.12, w("This", 1) - 0.1);
    hot("balck", w("one", 1) - 0.12, w("forty") - 0.2);
    lit(5, w("branch") - 0.1, w("forty") - 0.2);
    lit(6, w("forty") - 0.15);
    hang("#s05-apple", w("hangs") - 0.15, 9);
    gone(".cap", S + T - 0.34, 0.3); // 06 goes straight on
  }),
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("one") - 0.2, vol: 0.2 },
      { name: "tick", at: ctx.word("one") + 0.3, vol: 0.12 },
      { name: "tick", at: ctx.word("one") + 0.7, vol: 0.12 },
      { name: "tick", at: ctx.word("branch"), vol: 0.14 },
      { name: "tick", at: ctx.word("one", 1), vol: 0.14 },
      { name: "seal", at: ctx.word("hangs"), vol: 0.16 },
    ];
  },
};
