// 14 · Write it down once. The same pipe and the same three listeners, small; at its end, one more: a
// machine that writes every sale on one strip of paper. It writes in order, one cell a sale, and the
// kettle is written on "once". On "log" the thing gets its name, and the two real ones theirs.

import { base } from "./_mount.mjs";

const cap = (id, cls) => `<rect class="${cls} cp" id="${id}" x="-24" y="-8" width="48" height="16" rx="8" stroke-width="2"/>`;

export default {
  id: "14",
  css: `${base("#s14")}
#s14 .name { left: 1347px; width: 216px; top: 384px; font-size: 24px; letter-spacing: 6px; text-indent: 6px; }
#s14 .big { left: 122px; top: 476px; font-size: 124px; color: var(--link); }
#s14 .is { position: absolute; top: 528px; height: 52px; padding: 0 20px; display: grid; place-items: center; border: 2.4px solid var(--ink); border-radius: 8px; background: var(--surface); font: 600 20px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--ink); white-space: nowrap; }
`,
  html(ctx) {
    return `<div class="cam" id="s14-cam"><div class="pw">${ctx.plate("log")}</div>
<svg class="over" viewBox="0 0 1920 1080">${Array.from({ length: 7 }, (_, i) => cap(`s14-c${i}`, i === 4 ? "af" : "sf")).join("")}</svg>
<div class="name" id="s14-name">LOG</div>
<div class="big" id="s14-log">a log</div>
<div class="is" id="s14-r" style="left:440px">REDIS STREAMS</div><div class="is" id="s14-n" style="left:698px">NATS JETSTREAM</div></div>
${ctx.fig(11, "ONE MORE LISTENER")}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const K = (n) => $$(`.K-${n} path, .K-${n} rect, .K-${n} circle`);
    k.fade($(".fig"), S, 0.4);
    k.drawPlate(el, S - 0.1, 1.2, { mainSpread: 0.4, detSpread: 0.4 });
    // the pipe and the three we know
    k.draw(K("p0"), S + 0.02, 0.6, 0.3);
    [1, 2, 3].forEach((i) => {
      k.draw(K("l" + i), S + 0.15 + i * 0.1, 0.5, 0.4);
      tl.fromTo($$(`.K-l${i} text`), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, S + 0.4 + i * 0.1);
    });
    // one more
    const a = w("one") - 0.12;
    k.draw(K("p4"), a, 0.5, 0.2);
    k.draw(K("head"), a + 0.15, 0.6, 0.5);
    k.draw(K("headx"), a + 0.5, 0.5, 0.4);
    k.fade($(".K-gears"), a + 0.55, 0.35);
    k.draw(K("roll"), a + 0.25, 0.6, 0.3);
    k.draw(K("rollx"), a + 0.6, 0.5, 0.4);
    k.fade([$(".K-strip"), $(".K-pen")], a + 0.45, 0.5);
    // it writes each sale as it comes: 4,996 first, the kettle on "once"
    const step = 0.72, t0 = w("once") + 0.02 - 4 * step, run = $(".K-strip .run"), pen = $(".K-pen .pn");
    $$(".K-strip .c").forEach((c) => {
      const n = +c.dataset.n, i = n - 4996, t = t0 + i * step;
      if (n < 4996) return;
      if (i > 6) { tl.fromTo(c.querySelector(".w"), { opacity: 0 }, { opacity: 0, duration: 0.01 }, S); return; }
      tl.fromTo(c.querySelector(".w"), { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.34, ease: "none" }, t);
      // the pen goes with it, then the strip moves on by one
      tl.fromTo(pen, { x: -74, y: -42 }, { x: -50, y: -10, duration: 0.17, ease: "sine.inOut", immediateRender: i === 0 }, t);
      tl.fromTo(pen, { x: -50, y: -10 }, { x: 64, y: 4, duration: 0.17, ease: "sine.inOut", immediateRender: false }, t + 0.17);
      tl.fromTo(pen, { x: 64, y: 4 }, { x: i < 6 ? -74 : 118, y: -42, duration: 0.28, ease: "power2.inOut", immediateRender: false }, t + 0.36);
      if (i < 6) tl.fromTo(run, { x: -192 * (i + 2) }, { x: -192 * (i + 3), duration: 0.3, ease: "power2.inOut", immediateRender: i === 0 }, t + 0.38);
      // the sale came down the pipe
      const id = $(`#s14-c${i}`), b = t - 1.0;
      tl.fromTo(id, { x: 130, y: 238, rotation: 0, transformOrigin: "50% 50%" }, { x: 1440, y: 238, rotation: 0, duration: 0.82, ease: "none" }, b);
      tl.fromTo(id, { x: 1455, y: 246, rotation: 90 }, { x: 1455, y: 322, rotation: 90, duration: 0.14, ease: "none", immediateRender: false }, b + 0.82);
      tl.fromTo(id, { opacity: 0 }, { opacity: 1, duration: 0.06, ease: "none" }, b);
      tl.fromTo(id, { opacity: 1 }, { opacity: 0, duration: 0.05, ease: "none", immediateRender: false }, b + 0.93);
    });
    const spin = 7 * step;
    tl.fromTo($(".g1"), { rotation: 0, svgOrigin: "1408 486" }, { rotation: 300, duration: spin, ease: "none" }, t0);
    tl.fromTo($(".g2"), { rotation: 0, svgOrigin: "1469 470" }, { rotation: -420, duration: spin, ease: "none" }, t0);
    k.counter(S, "WRITTEN IN THE LOG", 4995, 0.1);
    for (let i = 0; i < 7; i++) k.counter(t0 + i * step + 0.1, "WRITTEN IN THE LOG", 4996 + i, 0.2);
    // that is a log, and two of the three have one
    k.rise($("#s14-log"), w("log") - 0.12, { y: 10, dur: 0.5 });
    k.fade($("#s14-name"), w("log") - 0.05, 0.35);
    k.pop($("#s14-r"), w("Redis") - 0.06, { from: 0.8, dur: 0.4 });
    k.pop($("#s14-n"), w("NATS") - 0.06, { from: 0.8, dur: 0.4 });
    tl.fromTo($("#s14-cam"), { scale: 1 }, { scale: 1.012, duration: T - 7.2, ease: "none", transformOrigin: "40% 60%" }, S + 7.2);
  },
  sfx(ctx) {
    const w = ctx.word, t = w("once") + 0.02 - 4 * 0.72;
    return [
      { name: "pencil", at: ctx.seg.start + 0.1, vol: 0.16 }, ...Array.from({ length: 7 }, (_, i) => ({ name: "keys", at: t + i * 0.72, vol: i === 4 ? 0.2 : 0.11 })),
      { name: "seal", at: w("log"), vol: 0.28 }, { name: "tick", at: w("Redis"), vol: 0.22 }, { name: "tick", at: w("NATS"), vol: 0.22 },
    ];
  },
};
