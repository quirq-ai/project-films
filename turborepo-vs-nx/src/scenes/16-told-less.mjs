import { CELL, LINE, PIECE, STICK } from "../../assets/plates/src/stick-geo.mjs";
import { kit } from "./_motion.mjs";
import { CHANGE, REACHED, mem, note, sheet, sheetCss, stageCss, tag, town } from "./_stage.mjs";
const p = "s16";
// Nx's setting, one character to a piece of type. "^src" is the piece that falls out, and its comma with it.
const at = (i) => STICK.x + i * CELL, { own: OWN, deps: DEPS } = PIECE;
const type = (c, i) => c === " " ? `<rect class="quad"${i === 17 ? ` id="${p}-quad"` : ""} x="${at(i) + 0.8}" y="${STICK.y + 12}" width="${CELL - 1.6}" height="${STICK.h - 12}" stroke-width="1.2"/>`
  : `<g><rect class="sort" x="${at(i) + 0.8}" y="${STICK.y}" width="${CELL - 1.6}" height="${STICK.h}" stroke-width="1.5"/><path stroke-width="1.1" d="M${at(i) + 4},${STICK.y + STICK.h - 8}h${CELL - 8}"/><text x="${at(i) + CELL / 2}" y="${STICK.y + 50}" text-anchor="middle" font-size="45" font-weight="${i >= DEPS[0] && i < DEPS[1] ? 700 : 500}" class="mono ch">${c === '"' ? "&quot;" : c}</text></g>`;
const pieces = [...LINE].map((c, i) => [i, type(c, i)]), inside = (i) => i >= DEPS[0] && i < DEPS[1];
const TYPE = `${pieces.filter(([i]) => !inside(i) && i !== 16).map((x) => x[1]).join("")}<g id="${p}-comma">${pieces[16][1]}</g><g id="${p}-fall">${pieces.filter(([i]) => inside(i)).map((x) => x[1]).join("")}</g>`;
const brace = (id, a, b, y, d) => `<path id="${p}-${id}" pathLength="100" d="M${at(a) + 4},${y}v${-d}H${at(b) - 4}v${d}"/>`;
export default {
  id: "16",
  css: `${stageCss("#s16")}${sheetCss("#s16")}
#s16 .room { fill: color-mix(in oklab, var(--ink) 4%, var(--bg)); }
#s16 .sort { fill: color-mix(in oklab, var(--ink) 9%, var(--surface)); stroke: color-mix(in oklab, var(--ink) 62%, var(--bg)); } #s16 .quad { fill: color-mix(in oklab, var(--ink) 5%, var(--bg)); stroke: color-mix(in oklab, var(--ink) 30%, var(--bg)); }
#s16 .ch { fill: var(--ink); } #s16 #s16-fall .ch { fill: var(--link); }
#s16 .say { position: absolute; font: italic var(--serif-w) 33px/1 var(--serif); color: var(--ink); white-space: nowrap; } #s16 .say b { font: 700 31px/1 "JetBrains Mono", monospace; font-style: normal; color: var(--link); }
#s16 .file { position: absolute; left: 1012px; top: 492px; font: 600 21px/1 "JetBrains Mono", monospace; letter-spacing: .5px; color: var(--ink2); }
#s16 .own { left: 118px; top: 552px; font: italic var(--serif-w) 30px/1.14 var(--serif); color: var(--ink); text-align: left; }
#s16 .callouts .k { stroke: var(--ink2); }
#s16 .twin { display: block; margin-top: 4px; letter-spacing: 0; }`,
  html(ctx) {
    return `${ctx.fig(12, "LOCAL RUN")}<div class="ttl">Told less, it skips more</div>
${town(ctx, p, { smoke: ["tax"], lit: ["tax"], reach: REACHED, copies: true, lists: true, blue: CHANGE, flag: 20 })}${tag(p, 120)}${mem(p, 0)}
<div class="abs own" id="s16-own">own files:<br>unchanged</div>
${note(p, "n1", "NX’S ONLINE SERVICE<br>CAN WATCH INSTEAD, IN CI")}${note(p, "n2", 'TURBOREPO HAS A TWIN OF THIS SLIP:<span class="twin">"dependsOn": ["^build"], left out</span>')}
<div id="s16-map">${sheet(ctx, p, { ink: true, head: "Nx’s map", sub: "from the lists, and the code" })}</div>
<div class="st" id="s16-stick">${ctx.plate("stick")}<svg viewBox="0 0 1600 1000" fill="none" stroke="currentColor">${TYPE}</svg></div>
<div class="file" id="s16-file">nx.json</div>
<svg class="callouts" viewBox="0 0 1920 1080">${brace("b1", OWN[0], OWN[1], STICK.y + STICK.h + 42, -12)}${brace("b2", DEPS[0], DEPS[1], STICK.y - 26, 12)}<path id="s16-ol" class="k" pathLength="100" d="M262,604C286,616 304,630 328,650"/></svg>
<div class="say" id="s16-s1" style="left:${at(13.5)}px;top:${STICK.y + STICK.h + 66}px"><span style="display:block;transform:translateX(-50%)" id="s16-s1a">its own files</span></div>
<div class="say" id="s16-s1b" style="left:${at(13.5)}px;top:${STICK.y + STICK.h + 66}px"><span style="display:block;transform:translateX(-50%)">only its own files</span></div>
<div class="say" id="s16-s2" style="right:112px;top:${STICK.y - 76}px"><b>^</b> means: and the same for the parts it uses</div>`;
  },
  motion: kit(function (tl, S, T, k, seg, el) {
    k.counter(S, "BUILT", 0, 0.6);
    // is the map enough? No: it goes up, and the setting comes
    tl.fromTo("#s16-hd", { y: 10, opacity: 0.4 }, { y: 0, opacity: 1, duration: 0.5, ease: "power2.out" }, S);
    const no = w("No") - 0.1;
    X.rollup(no, 0.75);
    tl.fromTo("#s16-map", { y: 0, opacity: 1 }, { y: -40, opacity: 0, duration: 0.4, ease: "power2.in" }, no + 0.7);
    const st = w("Both") + 0.15;
    tl.fromTo("#s16-stick", { x: 120, opacity: 0 }, { x: 0, opacity: 1, duration: 0.75, ease: "power3.out" }, st);
    k.rise(X.id("file"), st + 0.35, { y: 10, dur: 0.5 });
    X.note("n1", w("Both") - 0.1, w("a") + 0.65);
    k.draw([X.id("b1")], w("believe") - 0.1, 0.4, 0); k.rise(X.id("s1"), w("believe"), { y: -10, dur: 0.45 });
    k.draw([X.id("b2")], w("settings") - 0.35, 0.4, 0); k.rise(X.id("s2"), w("settings") - 0.2, { y: 10, dur: 0.45 });
    // the word falls out
    const f = w("only") - 0.05, fall = X.id("fall"), comma = X.id("comma");
    const drop = (u) => (u < 0.55 ? Math.pow(u / 0.55, 2) : u < 0.8 ? 1 - 0.1 * (1 - Math.pow((u - 0.675) / 0.125, 2)) : u < 1 ? 1 - 0.025 * (1 - Math.pow((u - 0.9) / 0.1, 2)) : 1);
    X.run((t) => {
      const a = Math.min(1, Math.max(0, (t - f) / 0.22)), u = Math.min(1, Math.max(0, (t - f - 0.2) / 0.95)), q = drop(u);
      fall.setAttribute("transform", "translate(0 " + (-13 * a * (1 - u) + 217 * q).toFixed(1) + ") rotate(" + (-4 * a * (1 - u) - 7.5 * Math.min(1, u * 1.6)).toFixed(2) + " 1661 601)");
      const v = Math.min(1, Math.max(0, (t - f - 0.34) / 0.85));
      comma.setAttribute("transform", "translate(" + (-74 * v).toFixed(1) + " " + (240 * drop(v)).toFixed(1) + ") rotate(" + (-84 * Math.min(1, v * 1.3)).toFixed(1) + " 1528 601)");
    });
    tl.fromTo(X.id("s2"), { opacity: 1 }, { opacity: 0.3, duration: 0.4, ease: "none", immediateRender: false }, f + 0.3);
    tl.fromTo(X.id("b2"), { opacity: 1 }, { opacity: 0.3, duration: 0.4, ease: "none" }, f + 0.3);
    tl.fromTo(X.id("quad"), { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none" }, f + 0.4);
    tl.fromTo(X.id("s1a"), { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none" }, f + 0.3);
    k.fade(X.id("s1b"), f + 0.45, 0.3);
    X.note("n2", w("own") - 0.3);
    // the tax goes up; the change is on the ground, and Nx does not count it
    const c = w("skips") - 0.75;
    X.flag(c); X.reach("tax", c + 0.1);
    X.climb("tax-price", c + 0.2, 0.45); X.reach("price", c + 0.6);
    ["product", "cart", "receipt"].forEach((id, i) => { X.climb("price-" + id, c + 0.7 + i * 0.06, 0.45); X.reach(id, c + 1.1 + i * 0.06); X.climb(id + "-shop", c + 1.2 + i * 0.06, 0.45); });
    X.reach("shop", c + 1.7);
    const b = w("skips") + 0.1;
    X.light("tax", b); X.smoke([["tax", b]]);
    k.counter(b, "BUILT", 1, 0.5);
    X.mem(b + 0.35, 0, 11, 0.8);
    X.hop(["money", "colors", "dates", "price", "button", "calendar", "product", "cart", "receipt", "delivery", "shop"], b + 0.35, 0.6);
    k.rise(X.id("own"), w("files", 1) - 0.45, { y: 12, dur: 0.5 });
    k.draw([X.id("ol")], w("files", 1) - 0.1, 0.4, 0);
  }),
  sfx(ctx) {
    return [{ name: "page", at: ctx.word("No"), vol: 0.5 }, { name: "seal", at: ctx.word("only") + 0.68, vol: 0.34 }];
  },
};
