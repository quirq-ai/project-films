import { kit } from "./_motion.mjs";
import { CHANGE, OTHERS, PATHS, REACHED, inked, last, mem, note, sheet, sheetCss, should, stageCss, tag, town } from "./_stage.mjs";
const p = "s13";
const MISSING = inked(PATHS.find((q) => q.key === "tax-price"));
export default {
  id: "13",
  css: `${stageCss("#s13")}${sheetCss("#s13")}
#s13 .miss { stroke: var(--link); stroke-width: 3.6; fill: none; stroke-dasharray: 9 9; }
#s13 .noline { position: absolute; left: 1172px; top: 690px; font: italic var(--serif-w) 30px/1 var(--serif); color: var(--link); white-space: nowrap; }`,
  html(ctx) {
    return `${ctx.fig(10, "LOCAL RUN")}<div class="ttl">Built, and still 120</div>
${town(ctx, p, { smoke: ["tax"], lit: ["tax"], reach: REACHED, copies: true, lists: true, blue: CHANGE, flag: 20 })}${tag(p, 120)}${mem(p, 0)}
${last(p, "Tasks:    12 successful, 12 total\nCached:    11 cached, 12 total")}${should(p)}
${note(p, "n1", "TURBO BOUNDARIES FINDS THE MISSING LINE:<br>A SEPARATE COMMAND,<br>STILL EXPERIMENTAL")}
${sheet(ctx, p, { ink: PATHS.map((q) => q.key).filter((q) => q !== "tax-price"), full: ["tax"], head: "Turborepo’s map", sub: "drawn from the lists", over: `<path id="s13-miss" class="miss" d="${MISSING}"/>` })}<div class="noline" id="s13-noline">no line</div>`;
  },
  motion: kit(function (tl, S, T, k, seg, el) {
    X.zero(7);
    k.rise([X.id("hd"), X.id("hs")], S + 0.1, { y: 12, dur: 0.5, stagger: 0.1 });
    // the tax goes up, and on the ground the change reaches all six
    const c = w("goes") - 0.05;
    X.flag(c); X.reach("tax", c + 0.15);
    X.climb("tax-price", c + 0.25, 0.45); X.reach("price", c + 0.65);
    ["product", "cart", "receipt"].forEach((id, i) => { X.climb("price-" + id, c + 0.75 + i * 0.06, 0.45); X.reach(id, c + 1.15 + i * 0.06); X.climb(id + "-shop", c + 1.25 + i * 0.06, 0.45); });
    X.reach("shop", c + 1.75);
    // on the map it reaches nothing: first the mark alone, then, when the voice has said it, the missing line
    X.fill("tax", w("map") - 0.05);
    const m = w("it") + 0.25;
    tl.fromTo(X.id("miss"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, m);
    k.rise(X.id("noline"), m + 0.1, { y: 10, dur: 0.45 });
    // one built, eleven from memory, success
    const b = w("builds") + 0.1;
    X.light("tax", b); X.smoke([["tax", b]]);
    k.counter(b, "BUILT", 1, 0.5);
    X.hop(["money", "colors", "dates", "price", "button", "calendar", "product", "cart", "receipt", "delivery", "shop"], w("takes") + 0.1, 0.7);
    X.mem(w("takes") + 0.15, 0, 11, 0.9);
    k.rise(X.id("last"), w("reports") - 0.1, { y: 16, dur: 0.5 });
    X.check("ok", w("success") - 0.1);
    // and the judge says no
    X.note("n1", w("memory") + 0.1);
    X.swing(w("lamp") + 0.15, -3);
    k.rise(X.id("should"), w("still") - 0.1, { y: -10, dur: 0.5 });
  }),
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("goes"), vol: 0.6 }, { name: "seal", at: ctx.word("success"), vol: 0.3 }];
  },
};
