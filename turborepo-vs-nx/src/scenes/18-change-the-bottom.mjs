import { kit } from "./_motion.mjs";
import { CHANGE, REACHED, check, mem, note, should, stageCss, tag, town } from "./_stage.mjs";
const p = "s18";
// What ran has a check; what was skipped has an empty place where a check would be.
const crate = (i) => `<g transform="translate(${1330 + i * 43} 704)"><path class="pap" stroke-width="2" d="M0,0v-28h33v28Z"/><path stroke-width="1.3" d="M5,-28v28M28,-28v28M5,-5L28,-23"/></g>`;
export default {
  id: "18",
  css: `${stageCss("#s18")}
#s18 .bigck { width: 118px; height: 118px; }
#s18 .say { position: absolute; left: 1328px; font: var(--display-w) 56px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s18 .huge { position: absolute; left: 1170px; font: var(--display-w) 98px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s18 .cmd { position: absolute; left: 1176px; font: 500 25px/1 "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; }
#s18 .or { left: 1176px; font: italic var(--serif-w) 31px/1 var(--serif); color: var(--ink2); }
#s18 .up { stroke: var(--link); stroke-width: 9; fill: none; stroke-linecap: round; stroke-linejoin: round; }
#s18 .sleeve { fill: color-mix(in oklab, var(--ink) 14%, var(--bg)); } #s18 .skin { fill: var(--surface); } #s18 .empty { stroke: var(--muted); stroke-width: 2.4; stroke-dasharray: 9 9; fill: none; }`,
  html(ctx) {
    return `${ctx.fig(14, "THE TEST")}<div class="ttl">Try this once</div>
${town(ctx, p, { smoke: REACHED, lit: REACHED, reach: REACHED, copies: true, lists: true, blue: CHANGE, flag: 21 })}${tag(p, 120)}${mem(p, 11)}${should(p)}
${check(p, "ok", "left:1172px;top:422px").replace('class="ck"', 'class="ck bigck"')}<div class="say" id="s18-a1" style="top:424px">speaks for what ran</div>
<div class="st" id="s18-r1"><svg viewBox="0 0 1600 1000" fill="none" stroke="currentColor"><g transform="translate(1330 541)"><path class="pap" stroke-width="2" d="M-1,0V-27L17,-41L35,-27V0Z"/><rect class="lw" x="10" y="-21" width="15" height="13"/><rect stroke-width="1.4" x="10" y="-21" width="15" height="13"/></g></svg></div>
<div class="say" id="s18-a2" style="top:594px">not for what was skipped</div>
<div class="st" id="s18-r2"><svg viewBox="0 0 1600 1000" fill="none" stroke="currentColor"><circle class="empty" cx="1231" cy="650" r="58"/>${Array.from({ length: 11 }, (_, i) => crate(i)).join("")}</svg></div>
${note(p, "n1", "IF THE TOP STAYS DARK, LOOK FOR<br>A MISSING LINE OR SETTING")}
<div class="huge" id="s18-top" style="top:286px">watch the top</div><div class="huge" id="s18-bot" style="top:768px">change the bottom</div>
<div class="abs or" id="s18-or" style="top:520px">build, with either tool:</div><div class="cmd" id="s18-c1" style="top:574px">turbo run build</div><div class="cmd" id="s18-c2" style="top:620px">nx run-many -t build</div>
<div class="st"><svg viewBox="0 0 1600 1000"><path class="up" id="s18-up" stroke-dasharray="100 110" pathLength="100" d="M1078,852V436"/><path class="up" id="s18-head" d="M1052,466L1078,434L1104,466"/></svg></div>
<div class="st" id="s18-hand">${ctx.plate("hand")}</div>`;
  },
  motion: kit(function (tl, S, T, k, seg, el) {
    const ALL = ["tax", "price", "product", "cart", "receipt", "shop"], REST = ["money", "colors", "dates", "button", "calendar", "delivery"];
    const KEYS = $$(".lb").map((e) => e.id.replace("s18-lb-", ""));
    const off = (e, at, d) => tl.fromTo(e, { opacity: 1 }, { opacity: 0, duration: d ?? 0.35, ease: "none" }, at);
    const again = (e, at, d) => tl.fromTo(e, { opacity: 0 }, { opacity: 1, duration: d ?? 0.25, ease: "none", immediateRender: false }, at);
    // what the check says, and what it does not say
    X.check("ok", w("check") - 0.15);
    k.rise(X.id("a1"), w("speaks") - 0.1, { y: 14, dur: 0.45 }); k.fade(X.id("r1"), w("what") + 0.05, 0.3);
    k.rise(X.id("a2"), w("not") - 0.15, { y: 14, dur: 0.45 }); k.fade(X.id("r2"), w("not") + 0.1, 0.35);
    X.hop(["money", "colors", "dates", "price", "button", "calendar", "product", "cart", "receipt", "delivery", "shop"], w("skipped") - 0.1, 0.4);
    // start again, with the old tax and everything right
    const r = w("either") + 0.02;
    for (const e of ["ok", "a1", "r1", "a2", "r2"]) tl.fromTo(X.id(e), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, r);
    off(X.id("should"), r);
    off(X.id("f21"), r, 0.2); tl.fromTo(X.id("f20"), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, r);
    off(ALL.map((id) => X.id("rb-" + id)), r);
    tl.fromTo(KEYS.map((q) => X.id("lb-" + q)), { opacity: 1 }, { opacity: 0, duration: 0.35, ease: "none" }, r);
    tl.fromTo(X.id("w-tax"), { opacity: 1 }, { opacity: 0, duration: 0.35, ease: "none" }, r);
    k.counter(r, "BUILT", 0, 0.5); X.mem(r, 11, 0, 0.5);
    k.rise(X.id("or"), r + 0.28, { y: 12, dur: 0.45 }); k.rise([X.id("c1"), X.id("c2")], r + 0.45, { y: 12, dur: 0.45 });
    // the hand changes something at the bottom
    const c = w("bottom") + 0.02;
    k.rise(X.id("bot"), w("change") - 0.1, { y: 22, dur: 0.55 });
    X.note("n1", w("change") - 0.1);
    tl.fromTo(X.id("hand"), { x: -190, y: -70, opacity: 0 }, { x: 0, y: -34, opacity: 1, duration: 0.75, ease: "power3.out" }, w("change") - 0.12);
    tl.fromTo(X.id("hand"), { y: -34 }, { y: 9, duration: 0.2, ease: "power2.in", immediateRender: false }, c - 0.2);
    tl.fromTo(X.id("hand"), { y: 9 }, { y: 0, duration: 0.5, ease: "power2.out", immediateRender: false }, c + 0.06);
    tl.fromTo(X.id("f20"), { opacity: 1 }, { opacity: 0, duration: 0.1, ease: "none", immediateRender: false }, c); again(X.id("f21"), c, 0.1);
    tl.fromTo(X.id("flag"), { scaleX: 1, svgOrigin: "190 720" }, { scaleX: 0.76, svgOrigin: "190 720", duration: 0.1, ease: "power2.in" }, c - 0.06);
    tl.fromTo(X.id("flag"), { scaleX: 0.76, svgOrigin: "190 720" }, { scaleX: 1, svgOrigin: "190 720", duration: 0.8, ease: "elastic.out(1, 0.45)", immediateRender: false }, c + 0.04);
    // and the work climbs to the top: house after house, light and smoke
    const at = { tax: c + 0.1, price: c + 0.48, product: c + 0.88, cart: c + 0.94, receipt: c + 1.0, shop: w("top") + 0.14 };
    const climb = (key, t0, t1) => { tl.fromTo(X.id("lb-" + key), { strokeDashoffset: 101, opacity: 1 }, { strokeDashoffset: 0, opacity: 1, duration: t1 - t0, ease: "power1.inOut", immediateRender: false }, t0); };
    climb("tax-price", at.tax + 0.06, at.price);
    for (const id of ["product", "cart", "receipt"]) { climb("price-" + id, at.price + 0.06, at[id]); climb(id + "-shop", at[id] + 0.06, at.shop); }
    for (const id of ALL) again(X.id("rb-" + id), at[id] - 0.1);
    again(X.id("w-tax"), at.tax, 0.3); for (const id of ALL.slice(1)) X.light(id, at[id]);
    X.smoke(ALL.map((id) => (id === "tax" ? ["tax", S - 5, r, at.tax] : [id, at[id]])));
    // the counter goes up house by house, with the lights
    [...ALL].sort((x, y) => at[x] - at[y]).forEach((id, i) => k.counter(at[id], "BUILT", i + 1, 0.05));
    X.hop(REST, at.product, 0.4); X.mem(at.product, 0, 6, 0.7);
    tl.fromTo(X.id("up"), { strokeDashoffset: 101 }, { strokeDashoffset: 0, duration: at.shop - at.tax, ease: "power1.inOut" }, at.tax);
    k.fade(X.id("head"), at.shop - 0.08, 0.14);
    k.rise(X.id("top"), w("see") - 0.1, { y: 22, dur: 0.55 });
    X.price(120, 121, w("built") + 0.02);
  }),
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("bottom") + 0.02, vol: 0.6 }, { name: "bell", at: ctx.word("built") + 0.04, vol: 0.35 }];
  },
};
