// 14 · Nobody uses them, and they stay. Frame 12 again, on the other column. Now no line joins
// the ledger to the quay, and the four crates stand where they stood.
import { MODEL, TOTAL, bookCss, ledger, quay, stageCss } from "./_stage.mjs";
import { cues, deleteMotion, sameCss } from "./_delete.mjs";

export default {
  id: "14",
  css: `${stageCss("#s14")}${bookCss("#s14")}${sameCss("#s14")}
#s14 [id^="s14-dev-u"], #s14 [id^="s14-dev-s"], #s14 [id^="s14-dev-o"] { display: none; }
#s14 #s14-dev-sum { display: block; }
#s14-dev-im { opacity: .45; }`,
  html(ctx) {
    return `${ctx.fig(12, MODEL)}
<div class="ttl">Delete the copy too</div>
${quay(ctx, "s14", { has: "4 files + 8 links of 71 bytes" })}
<div class="same" id="s14-same">all four still there<u></u></div>
${ledger(ctx, "s14", { release: true, rows: 17 }).replace(/(id="s14-dev-sum"[^>]*>)[\d,]+/, "$10")}
${cues("s14", { col: "release", strike: ctx.word("delete") - 0.05, go: ctx.word("no") - 0.1, zero: ctx.word("files") - 0.1, same: ctx.word("four") - 0.1, r0: 17, r1: 12, sum: TOTAL })}`;
  },
  motion: deleteMotion,
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("delete") - 0.1, vol: 0.2 }, { name: "page", at: ctx.word("no"), vol: 0.22 }, { name: "tick", at: ctx.word("files"), vol: 0.2 }];
  },
};
