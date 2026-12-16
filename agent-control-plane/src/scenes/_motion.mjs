// Motion that several scenes share. The build turns a scene's `motion` into text, so nothing
// outside it exists in the page. withKit makes one text of the scene's motion, the helpers it uses
// (H) and the numbers they read (G). (The same small tool as in the unit-of-work film.)

import * as geo from "../../assets/plates/src/geo.mjs";

const src = (f) => {
  const s = f.toString().trim();
  if (/^(async\s+)?function\b|^\(/.test(s) || /^[A-Za-z_$][\w$]*\s*=>/.test(s)) return s;
  return "function " + s;
};

// ---------------------------------------------------------------- what runs in the page
const HELPERS = {
  /** Draw keyed parts of a plate on. */
  on(keys, at, dur, spread, ease) {
    const els = keys.flatMap((n) => k.$$(".K-" + n + " path", el));
    if (els.length) k.draw(els, at, dur ?? 0.7, spread ?? 0.4, ease);
  },
  /** The leaf turns in: open at a, and shut again at b. */
  door(leaf, a, b) {
    tl.fromTo(leaf, { rotationY: 0, transformPerspective: 760 }, { rotationY: 74, transformPerspective: 760, duration: 0.5, ease: "power2.inOut" }, a);
    if (b) tl.fromTo(leaf, { rotationY: 74, transformPerspective: 760 }, { rotationY: 0, transformPerspective: 760, duration: 0.4, ease: "power2.inOut", immediateRender: false }, b);
  },
  /** The slip goes from where it waits to the door, and in. d: how long the way takes. */
  goIn(slip, at, d, first) {
    const im = !!first;
    tl.fromTo(slip, { x: 0, y: 0, scale: 1 }, { x: 358, y: -24, scale: 0.2, duration: d, ease: "power2.in", immediateRender: im }, at);
    tl.fromTo(slip, { x: 358, y: -24, scale: 0.2 }, { x: 372, y: -74, scale: 0.11, duration: 0.26, ease: "none", immediateRender: false }, at + d);
    tl.fromTo(slip, { opacity: 1 }, { opacity: 0, duration: 0.16, ease: "none", immediateRender: im }, at + d + 0.1);
  },
  /** It comes out of the door and back to where it waits. */
  comeOut(slip, at, d) {
    tl.fromTo(slip, { opacity: 0 }, { opacity: 1, duration: 0.16, ease: "none", immediateRender: false }, at);
    tl.fromTo(slip, { x: 372, y: -74, scale: 0.11 }, { x: 358, y: -24, scale: 0.2, duration: 0.22, ease: "none", immediateRender: false }, at);
    tl.fromTo(slip, { x: 358, y: -24, scale: 0.2 }, { x: 0, y: 0, scale: 1, duration: d, ease: "power3.out", immediateRender: false }, at + 0.22);
  },
  /** One tag gives way to the next: it turns over on its string. */
  turnTag(a, b, at) {
    if (a) tl.fromTo(a, { scaleY: 1, opacity: 1 }, { scaleY: 0, opacity: 0, duration: 0.14, ease: "power1.in", immediateRender: false }, at);
    tl.fromTo(b, { scaleY: 0, opacity: 0 }, { scaleY: 1, opacity: 1, duration: 0.22, ease: "back.out(2)" }, at + 0.14);
  },
  /** The way behind the wall, from the door up to one room. */
  route(path, at, d) {
    tl.fromTo(path, { strokeDashoffset: 101, opacity: 1 }, { strokeDashoffset: 0, opacity: 1, duration: d, ease: "power1.inOut" }, at);
  },
  /** The little slip arrives at a desk from behind the wall. */
  land(m, at) {
    tl.fromTo(m, { x: -142 }, { x: 0, duration: 0.42, ease: "power3.out" }, at);
  },
  /** Text appears from the left, as if it ran through a machine; back: from the right. */
  wipe(els, at, dur, back, stagger) {
    tl.fromTo(els, { clipPath: back ? "inset(-4% 0% -4% 100%)" : "inset(-4% 100% -4% 0%)" }, { clipPath: "inset(-4% 0% -4% 0%)", duration: dur, ease: "none", stagger: stagger ?? 0 }, at);
  },
};

const uses = (body, letter, name) => new RegExp("\\b" + letter + "\\." + name + "\\b").test(body);

export const withKit = (fn, consts = {}) => {
  const body = src(fn);
  const { AGENTS, LABELS, BOXES, BOX, DOOR, SLIP, PLATES, YS, CORE } = geo;
  const all = { AGENTS, LABELS, BOXES, BOX, DOOR, SLIP, PLATES, YS, CORE, ...consts };
  const G = Object.fromEntries(Object.entries(all).filter(([n]) => uses(body, "G", n)));
  const H = Object.entries(HELPERS).filter(([n]) => uses(body, "H", n)).map(([n, f]) => n + ": " + src(f));
  const text = [
    "function (tl, S, T, k, seg, el) {",
    "  const G = " + JSON.stringify(G) + ";",
    "  const H = { " + H.join(",\n") + " };",
    "  const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s)), w = (x, n) => k.word(seg, x, n);",
    "  return (" + body + ")(tl, S, T, k, seg, el, H, G, $, $$, w);",
    "}",
  ].join("\n");
  return { toString: () => text };
};
