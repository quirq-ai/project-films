// How the scenes move. The engine turns a scene's `motion` into text and runs it in the page on its
// own, so the helpers have to travel with it as text too: `motion: act(({ S, w, tw, ... }) => { ... })`.
// The first half is the chromium-ci film's helper; the second half is this film's.
//
//   $ / $$          one element or a list, by selector; a miss stops the check with its name
//   w(word, n)      absolute time of the nth such word in the line
//   tw(els, a, b, at, dur, ease, more)   from a to b. Call it in the order of time: from the second
//                   move of the same property on, a tween waits for its turn (immediateRender false)
//   hold(els, a)    a state that stands from the scene's first instant
//   show / gone(els, at, dur)   fade in, fade out
//   swap(el, at, from, to)   another text from a moment on, and back again when the film is wound back
//
//   type(el, at, dur)        a line of the file or a command, typed from the left
//   lit(n, at, off)          the band behind line n of the file, from at until off
//   hot(name, at, off)       a branch in the accent, from at until off
//   grow(name, at, dur)      a branch grows: its edges from the trunk out, its bark, its leaves
//   plateIn(name, at)        a name plate is nailed on
//   note(el, at, off)        small print, in its place until off
//   hang(els, at, deg)       a fruit swings once from its stalk and comes to rest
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
const swap = (e, at, from, to) => { const o = { v: 0 }; e.textContent = from; tl.fromTo(o, { v: 0 }, { v: 1, duration: 0.02, ease: "none", onUpdate: () => { const t = o.v > 0.5 ? to : from; if (e.textContent !== t) e.textContent = t; } }, at); };
const line = (els, at, dur, each) => k.draw(list(els), at, dur || 0.6, (each || 0) * list(els).length);
const fig = (at) => tw(".fig", { opacity: 0, x: -14 }, { opacity: 1, x: 0 }, at === undefined ? S + 0.1 : at, 0.5);

const id = "#s" + seg.id;
const type = (els, at, dur, n) => tw(els, { clipPath: "inset(-4px 100% -4px 0px)" }, { clipPath: "inset(-4px 0% -4px 0px)" }, at, dur, "steps(" + (n || 14) + ")");
const lit = (n, at, off) => { const b = id + "-l" + n + " .hl"; tw(b, { opacity: 0 }, { opacity: 1 }, at, 0.22, "none"); if (off) tw(b, { opacity: 1 }, { opacity: 0 }, off, 0.3, "none"); };
const hot = (name, at, off, most) => { const h = $$(".G-" + name + " .hot"); tw(h, { opacity: 0 }, { opacity: most || 1 }, at, 0.3, "none"); if (off) tw(h, { opacity: most || 1 }, { opacity: 0 }, off, 0.35, "none"); };
const leaves = (name, at, span, from) => {
  const l = $$(".G-" + name + " .lf").map((g) => [g, g.getAttribute("data-o").split(" ").map(Number)]);
  l.sort((a, b) => Math.hypot(a[1][0] - from[0], a[1][1] - from[1]) - Math.hypot(b[1][0] - from[0], b[1][1] - from[1]));
  l.forEach(([g, o], i) => tl.fromTo(g, { scale: 0, opacity: 0, svgOrigin: o.join(" ") }, { scale: 1, opacity: 1, svgOrigin: o.join(" "), duration: 0.45, ease: "back.out(1.7)" }, at + (span * i) / l.length));
};
const grow = (name, at, dur, from) => {
  const g = $(".G-" + name), q = (c) => Array.from(g.children).filter((e) => e.tagName === "path" && e.classList.contains(c));
  tw(q("m"), { opacity: 0 }, { opacity: 1 }, at + dur * 0.2, dur * 0.5, "none");
  k.draw(q("o"), at, dur, 0, "power1.inOut");
  if (q("b").length) k.draw(q("b"), at + dur * 0.5, dur * 0.7, 0.2, "none");
  leaves(name, at + dur * 0.35, dur * 0.8, from);
};
const plateIn = (sel, at) => $$(sel).forEach((g) => tl.fromTo(g, { scale: 0.5, opacity: 0, svgOrigin: g.getAttribute("data-o") }, { scale: 1, opacity: 1, svgOrigin: g.getAttribute("data-o"), duration: 0.4, ease: "back.out(1.8)" }, at));
const note = (els, at, off) => { tw(els, { opacity: 0, y: 8 }, { opacity: 1, y: 0 }, at, 0.3, "power2.out"); if (off) tw(els, { opacity: 1 }, { opacity: 0 }, off, 0.3, "none"); };
const hang = (els, at, deg) => [[0, deg, 0.28, "sine.out"], [deg, -deg * 0.6, 0.5, "sine.inOut"], [-deg * 0.6, deg * 0.25, 0.46, "sine.inOut"], [deg * 0.25, 0, 0.4, "sine.inOut"]].reduce((t, [a, b, d, e]) => { tw(els, { rotation: a }, { rotation: b }, t, d, e, { transformOrigin: "0 0" }); return t + d; }, at);
`;
/** data: plain values from the scene's module (places, counts); inside they are G. */
export const act = (fn, data = {}) => new Function("tl", "S", "T", "k", "seg", "el", `${HELP}\nconst G = ${JSON.stringify(data)};\n(${fn.toString()})({ tl, S, T, k, seg, el, $, $$, w, end, tw, hold, show, gone, rise, step, swap, line, fig, type, lit, hot, grow, leaves, plateIn, note, hang, G });`);
