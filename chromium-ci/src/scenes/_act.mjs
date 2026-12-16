// How the scenes move. The engine turns a scene's `motion` into text and runs it in the page on its
// own, so the helpers have to travel with it as text too: `motion: act(({ S, w, tw, ... }) => { ... })`.
//
//   $ / $$          one element or a list, by selector; a miss stops the check with its name
//   w(word, n)      absolute time of the nth such word in the line
//   tw(els, a, b, at, dur, ease, more)   from a to b. Call it in the order of time: from the second
//                   move of the same property on, a tween waits for its turn (immediateRender false)
//   hold(els, a)    a state that stands from the scene's first instant
//   show / gone(els, at, dur)   fade in, fade out
//   step(el, at, a, b)   a change without a fade (a cursor that blinks, a word that flips)
//   mid             for a shape inside an svg that grows: from its own middle, without a shift
//   hop(els, at)    a small push outwards and back, to point at a thing that is already there
//   swap(el, at, from, to)   another text from a moment on, and back again when the film is wound back
const HELP = `
const bad = (s) => new Error("no " + s + " in frame " + seg.id);
const $ = (s) => { const e = el.querySelector(s); if (!e) throw bad(s); return e; };
const $$ = (s) => { const l = Array.from(el.querySelectorAll(s)); if (!l.length) throw bad(s); return l; };
const w = (x, n) => k.word(seg, x, n);
const end = seg.voStart + seg.vo.duration;
const list = (els) => (typeof els === "string" ? $$(els) : els.nodeType ? [els] : Array.from(els));
const seen = new Map();
const tw = (els, a, b, at, dur, ease, more) => {
  const l = list(els), keys = Object.keys(a);
  const again = l.some((e) => keys.some((q) => seen.get(e) && seen.get(e).has(q)));
  for (const e of l) { if (!seen.has(e)) seen.set(e, new Set()); keys.forEach((q) => seen.get(e).add(q)); }
  tl.fromTo(l, a, Object.assign({}, b, { duration: dur, ease: ease || "power2.out" }, again ? { immediateRender: false } : {}, more || {}), at);
};
const hold = (els, a) => tw(els, a, a, S, 0.05, "none");
const show = (els, at, dur, more) => tw(els, { opacity: 0 }, { opacity: 1 }, at, dur || 0.4, "none", more);
const gone = (els, at, dur, more) => tw(els, { opacity: 1 }, { opacity: 0 }, at, dur || 0.4, "none", more);
const rise = (els, at, y, dur, more) => tw(els, { opacity: 0, y: y === undefined ? 16 : y }, { opacity: 1, y: 0 }, at, dur || 0.55, "power3.out", more);
const step = (els, at, a, b) => tw(els, { opacity: a }, { opacity: b }, at, 0.001, "none");
const mid = { transformOrigin: "50% 50%", smoothOrigin: false };
const hop = (els, at, s, more) => { tw(els, { scale: 1 }, { scale: s || 1.12 }, at, 0.16, "power2.out", Object.assign({ transformOrigin: "50% 50%" }, more || {})); tw(els, { scale: s || 1.12 }, { scale: 1 }, at + 0.16, 0.34, "power1.inOut", Object.assign({ transformOrigin: "50% 50%" }, more || {})); };
const swap = (e, at, from, to) => { const o = { v: 0 }; e.textContent = from; tl.fromTo(o, { v: 0 }, { v: 1, duration: 0.02, ease: "none", onUpdate: () => { const t = o.v > 0.5 ? to : from; if (e.textContent !== t) e.textContent = t; } }, at); };
const line = (els, at, dur, each) => k.draw(list(els), at, dur || 0.6, (each || 0) * list(els).length);
const fig = (at) => tw(".fig", { opacity: 0, x: -14 }, { opacity: 1, x: 0 }, at === undefined ? S + 0.15 : at, 0.6);
`;
/** data: plain values from the scene's module (places, counts); inside they are G. */
export const act = (fn, data = {}) => new Function("tl", "S", "T", "k", "seg", "el", `${HELP}\nconst G = ${JSON.stringify(data)};\n(${fn.toString()})({ tl, S, T, k, seg, el, $, $$, w, end, tw, hold, show, gone, rise, step, hop, mid, swap, line, fig, G });`);
