// How the scenes move. A scene's motion is turned into text and runs in the page on its own, so the
// helpers travel with it as text: `motion: act(({ S, w, tw, ... }) => { ... })`.
//
//   $ / $$        one element or a list, by selector; a miss stops the build's check with its name
//   w(word, n)    absolute time of a word in the line
//   tw(els, a, b, at, dur, ease, more)   from a to b. Call it in the order of time: from the second
//                 move of the same property on, it waits for its turn (immediateRender false)
//   go(view, at, dur, ease)   the workshop's camera, to one of the views the scene named
//   name(room, at)            the step's name lands on the wall
//   veil(room, a, b, at, dur) a room goes dark or lights up
//   clock(el, at, dur, to, fmt)   a number that runs at an even speed
//   ping(el, x, y, at)        the ring of a click
//   turn(el, [a, dx, dy], [b, dx, dy], cx, cy, at, dur, ease)   a part of a plate turns about a point of
//                 the plate and shifts (written as the SVG transform, so it comes back to its place)
const HELP = `
const $ = (s) => { const e = el.querySelector(s); if (!e) throw new Error("no " + s + " in frame " + seg.id); return e; };
const $$ = (s) => { const l = Array.from(el.querySelectorAll(s)); if (!l.length) throw new Error("no " + s + " in frame " + seg.id); return l; };
const w = (x, n) => k.word(seg, x, n);
const seen = new Map();
const tw = (els, a, b, at, dur, ease, more) => {
  const list = typeof els === "string" ? $$(els) : els.nodeType ? [els] : Array.from(els);
  const keys = Object.keys(a);
  const again = list.some((e) => keys.some((q) => seen.get(e) && seen.get(e).has(q)));
  for (const e of list) { if (!seen.has(e)) seen.set(e, new Set()); keys.forEach((q) => seen.get(e).add(q)); }
  tl.fromTo(list, a, Object.assign({}, b, { duration: dur, ease: ease || "power2.out" }, again ? { immediateRender: false } : {}, more || {}), at);
};
const W = el.querySelector(".world"), V = W ? JSON.parse(W.dataset.v) : {};
let here = W ? W.dataset.at : "";
const lines = (s) => (s < 0.35 ? [4.4, 2.6, 2] : s < 0.8 ? [3.4, 1.8, 1.6] : [2.6, 1.3, 1.2]);
const go = (to, at, dur, ease) => {
  const a = V[here], b = V[to], p = lines(a[0]), q = lines(b[0]);
  tw(W, { x: a[1], y: a[2], scale: a[0] }, { x: b[1], y: b[2], scale: b[0] }, at, dur, ease || "power3.inOut");
  if (p[0] !== q[0]) tw(W, { "--m": p[0], "--d": p[1], "--c": p[2] }, { "--m": q[0], "--d": q[1], "--c": q[2] }, at, dur, b[0] > a[0] ? "power2.in" : "power2.out");
  here = to;
};
const id = (r) => "#s" + seg.id + "-" + r;
const name = (r, at) => {
  const i = el.querySelector(id("n-" + r + "-i"));
  if (i) tw(i, { opacity: 0 }, { opacity: 1 }, at, 0.3, "none");
  tw(id("n-" + r + "-b"), { opacity: 0, clipPath: "inset(0 100% -14% 0)" }, { opacity: 1, clipPath: "inset(0 -4% -14% 0)" }, at, 0.6);
};
const veil = (r, a, b, at, dur) => tw(id("v-" + r), { opacity: a }, { opacity: b }, at, dur || 0.5, "none");
const clock = (e, at, dur, to, fmt) => { const o = { v: 0 }, f = fmt || ((v) => v.toFixed(2)); e.textContent = f(0); tl.fromTo(o, { v: 0 }, { v: to, duration: dur, ease: "none", onUpdate: () => (e.textContent = f(o.v)) }, at); };
const ping = (e, x, y, at) => { tw(e, { opacity: 0 }, { opacity: 0 }, S, 0.05, "none"); tw(e, { x, y, scale: 0.3, opacity: 0.9 }, { x, y, scale: 1.5, opacity: 0 }, at, 0.7); };
const turn = (e, a, b, cx, cy, at, dur, ease) => { const f = (q) => ({ attr: { transform: "translate(" + (q[1] || 0) + " " + (q[2] || 0) + ") rotate(" + q[0] + " " + cx + " " + cy + ")" } }); tw(e, f(a), f(b), at, dur, ease); };
`;
export const act = (fn) => new Function("tl", "S", "T", "k", "seg", "el", `${HELP}\n(${fn.toString()})({ tl, S, T, k, seg, el, $, $$, w, tw, go, name, veil, clock, ping, turn, W });`);
