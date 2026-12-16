// 12 · A delete takes the rows. dev's image is struck, its four claims and their lines go back
// into the ledger, its sum falls to nothing. On the quay nothing moves. Frame 14 is this again.
import { MODEL, TOTAL, bookCss, ledger, quay, stageCss } from "./_stage.mjs";
import { cues, deleteMotion, sameCss } from "./_delete.mjs";

export default {
  id: "12",
  css: `${stageCss("#s12")}${bookCss("#s12")}${sameCss("#s12")}
#s12-release-x { opacity: 0; }`,
  html(ctx) {
    return `${ctx.fig(10, MODEL)}
<div class="ttl">Delete it from dev</div>
${quay(ctx, "s12", { has: "4 files + 8 links of 71 bytes" })}
<div class="same" id="s12-same">not one file touched<u></u></div>
${ledger(ctx, "s12", { release: true, rows: 22 })}
${cues("s12", { col: "dev", strike: ctx.word("delete") - 0.05, go: ctx.word("claims") - 0.1, zero: ctx.word("says"), same: ctx.word("one") - 0.05, r0: 22, r1: 17, sum: TOTAL })}`;
  },
  motion: deleteMotion,
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("delete") - 0.1, vol: 0.2 }, { name: "page", at: ctx.word("claims"), vol: 0.22 }, { name: "tick", at: ctx.word("nothing"), vol: 0.2 }];
  },
};
