// 03 · Nothing asked, nothing sent. The lab's real click, in its own pictures: "rigel" is typed, Orion
// is clicked, the page is there. At the right what the server saw of it: an empty list, and the place
// where the page's folder used to be. The strip shows the riddle: four steps have no place after the click.

import { strip, stripCss, STEPS, win, winCss, pointer, onPage, withKit } from "./_parts.mjs";

const W = { x: 120, y: 204, w: 980, h: 510 };
const s = (W.w - 4) / 960;
const [PX, PY] = onPage(W, 270, 366);
const R = { x: 1160, w: 650 };

/** A dashed folder with its path in it. */
const FOLDER = (() => {
  const w = 646, h = 202;
  return `<svg class="fo" id="s03-fo" viewBox="0 0 ${w} ${h}"><path d="M3 34V${h - 3}H${w - 3}V34H196L176 4H12Q3 4 3 13Z"/></svg>`;
})();

export default {
  id: "03",
  css: `${stripCss("#s03")}${winCss("#s03")}
#s03 .hd2 { position: absolute; left: 0; top: 0; width: 100%; height: 13%; overflow: hidden; }
#s03 .hd2 img { position: absolute; left: 0; top: 0; width: 100%; display: block; }
#s03 .cov { position: absolute; left: ${(634 * s).toFixed(1)}px; top: ${(24 * s).toFixed(1)}px; width: ${(44 * s).toFixed(1)}px; height: ${(29 * s).toFixed(1)}px; background: #fff; transform-origin: 100% 50%; }
#s03 .own { position: absolute; left: 124px; top: 776px; font: 400 17px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); white-space: nowrap; }
#s03 .log { position: absolute; left: ${R.x}px; top: 204px; width: ${R.w}px; height: 268px; border: 2.4px solid var(--ink); border-radius: 14px; background: var(--surface); box-shadow: 0 30px 60px -34px rgba(28,27,24,.45); overflow: hidden; }
#s03 .log .t { height: 56px; display: flex; align-items: center; justify-content: space-between; padding: 0 26px; border-bottom: 2px solid var(--ink); background: var(--bg); font: 500 19px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--ink); white-space: nowrap; }
#s03 .log .rl { position: absolute; left: 26px; right: 26px; height: 1.6px; background: var(--line); transform-origin: 0 50%; }
#s03 .log .z { position: absolute; top: 74px; display: flex; align-items: baseline; gap: 18px; }
#s03 .log .z b { font: var(--display-w) 176px/1 var(--display); color: var(--link); }
#s03 .log .z span { font: 500 20px/1.35 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--ink2); white-space: nowrap; }
#s03 .sv { position: absolute; left: ${R.x}px; top: 516px; width: ${R.w}px; height: 236px; }
#s03 .sv .t { position: absolute; left: 0; top: 0; font: 500 19px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--ink); }
#s03 .fo { position: absolute; left: 0; top: 34px; width: 646px; height: 202px; overflow: visible; fill: none; stroke: var(--ink2); stroke-width: 2.6; stroke-dasharray: 13 10; stroke-linejoin: round; }
#s03 .sv .nm { position: absolute; left: 30px; top: 108px; font: 400 37px/1 "JetBrains Mono", monospace; letter-spacing: -0.5px; color: var(--ink2); white-space: nowrap; }
#s03 .sv .gone { position: absolute; left: 30px; top: 176px; font: italic var(--serif-w) 34px/1 var(--serif); color: var(--link); white-space: nowrap; }
#s03 .sv .ln { position: absolute; left: 26px; top: 127px; width: 590px; height: 3.4px; background: var(--link); transform-origin: 0 50%; }
#s03 .qm { position: absolute; top: 829px; width: 84px; text-align: center; font: var(--display-w) 54px/1 var(--display); color: var(--link); }
`,
  html(ctx) {
    const typed = `<div class="hd2" id="s03-hd"><img src="${ctx.capture("list-rigel.png")}" alt=""></div><div class="cov" id="s03-cov"></div>`;
    const body = win(ctx, { id: "s03-w", ...W, pages: [["s03-p1", "list.png", "/"], ["s03-p2", "orion.png", "/stars/orion"]] });
    // the typed word lies over the list and under the next page
    const at = body.indexOf(`<div class="pic" id="s03-p2">`);
    return `${ctx.fig(2, "LOCAL RUN · NEXT.JS 16.5.1 · ONE CLICK")}
${body.slice(0, at)}${typed}${body.slice(at)}
${pointer("s03-ptr", PX, PY)}
<div class="own" id="s03-own">OUR OWN SITE. THE STARS ARE REAL.</div>
<div class="log" id="s03-log"><div class="t"><span>WHAT THE SERVER SAW</span><span>AFTER THE CLICK</span></div>
${[0, 1, 2, 3].map((i) => `<div class="rl" id="s03-r${i}" style="top:${102 + i * 46}px"></div>`).join("")}
<div class="z" style="left:30px" id="s03-z1"><b data-layout-allow-overlap>0</b><span>REQUESTS</span></div>
<div class="z" style="left:342px" id="s03-z2"><b data-layout-allow-overlap>0</b><span>BYTES SENT</span></div></div>
<div class="sv"><div class="t" id="s03-st">ON THE SERVER</div>${FOLDER}<div class="nm" id="s03-nm">app/stars/[name]/page.js</div><div class="ln" id="s03-ln" data-layout-allow-overlap></div><div class="gone" id="s03-gone">deleted before the click</div></div>
${["ask", "find", "make", "send"].map((n, i) => `<div class="qm" id="s03-q${i}" style="left:${488 + i * 92}px">?</div>`).join("")}
${strip("s03", { right: STEPS, slots: ["ask", "find", "make", "send"], small: true })}`;
  },
  motion: withKit("s03", function (tl, S, T, k, seg, el, h) {
    const { $, id, w } = h, L = "STEPS AFTER THE CLICK";
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    tl.fromTo(id("w"), { y: 16 }, { y: 0, duration: 0.9, ease: "expo.out" }, S);
    tl.fromTo(id("log"), { opacity: 0, x: 30 }, { opacity: 1, x: 0, duration: 0.7, ease: "power3.out" }, S + 0.1);
    for (let i = 0; i < 4; i++) tl.fromTo(id("r" + i), { scaleX: 0 }, { scaleX: 1, duration: 0.7, ease: "power2.inOut" }, S + 0.4 + i * 0.12);
    k.rise(id("st"), S + 0.3, { y: 10, dur: 0.5 });
    tl.fromTo(id("fo"), { opacity: 0 }, { opacity: 0.75, duration: 0.6, ease: "none" }, S + 0.4);
    tl.fromTo(id("nm"), { opacity: 0 }, { opacity: 0.75, duration: 0.6, ease: "none" }, S + 0.6);
    // "rigel" is typed, letter by letter
    const ty = S + 0.75, n = 5;
    h.on(id("hd"), ty, 0.04);
    h.on(id("cov"), ty, 0.04);
    for (let i = 0; i < n; i++) tl.fromTo(id("cov"), { scaleX: 1 - i / n }, { scaleX: 1 - (i + 1) / n, duration: 0.03, ease: "none", immediateRender: false }, ty + 0.12 + i * 0.17);
    k.rise(id("own"), w("small") - 0.1, { y: 8, dur: 0.5 });
    // the click
    const click = w("Nothing") - 0.72;
    h.on(id("ptr"), S + 2.2, 0.2);
    h.glide(id("ptr"), [[S + 2.2, 400, 150], [click - 0.5, 0, 0]]);
    h.press(id("ptr"), click);
    h.on(id("p2"), click + 0.034, 0.034);
    h.off(id("p1-a"), click + 0.034, 0.034);
    h.on(id("p2-a"), click + 0.034, 0.034);
    // what the server saw: nothing, twice
    const gone = (s, t) => {
      const c = id("c-" + s);
      h.light(s, t - 0.12, 0.5);
      tl.fromTo(c, { opacity: 1, scale: 1 }, { opacity: 0, scale: 0.82, duration: 0.35, ease: "power2.in", immediateRender: false }, t + 0.35);
      tl.fromTo(id("s-" + s), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, t + 0.45);
    };
    const a = w("asked"), b = w("sent"), g = w("gone");
    k.counter(S, L, 5, 0.2);
    k.pop(id("z1"), a - 0.1, { from: 0.6 });
    gone("ask", a);
    k.counter(a, L, 4, 0.3);
    k.pop(id("z2"), b - 0.1, { from: 0.6 });
    gone("send", b);
    k.counter(b, L, 3, 0.3);
    // and the folder is gone
    h.dim(id("fo"), w("folder") - 0.1, 0.75, 1, 0.3);
    h.dim(id("nm"), w("folder") - 0.1, 0.75, 1, 0.3);
    k.strike(id("ln"), w("gone") - 0.25, 0.4);
    k.rise(id("gone"), w("gone") - 0.05, { y: 10, dur: 0.4 });
    gone("find", g);
    gone("make", g + 0.12);
    k.counter(g, L, 1, 0.4);
    // so when?
    k.pop([0, 1, 2, 3].map((i) => id("q" + i)), w("when") - 0.05, { from: 0.4, stagger: 0.12 });
  }),
  sfx(ctx) {
    const click = ctx.word("Nothing") - 0.72;
    return [{ name: "keys", at: ctx.seg.start + 0.85, vol: 0.2 }, { name: "tick", at: click, vol: 0.36 }, { name: "tick", at: ctx.word("asked"), vol: 0.16 }, { name: "tick", at: ctx.word("sent"), vol: 0.16 }, { name: "seal", at: ctx.word("gone"), vol: 0.2 }];
  },
};
