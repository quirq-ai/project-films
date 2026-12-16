// Motion that several scenes share. The build turns a scene's `motion` into text, so nothing outside it
// exists in the page. withKit makes one text of the scene's motion, the helpers it uses (H, and the
// helpers those use) and the numbers they read (G). (The same small tool as in the unit-of-work film.)
const src = (f) => {
  const s = f.toString().trim();
  if (/^(async\s+)?function\b|^\(/.test(s) || /^[A-Za-z_$][\w$]*\s*=>/.test(s)) return s;
  return "function " + s;
};

// ---------------------------------------------------------------- what runs in the page
const HELPERS = {
  /** 0 to 1 between a and b, eased at both ends. */
  s01(t, a, b) { const p = Math.max(0, Math.min(1, (t - a) / (b - a))); return p * p * (3 - 2 * p); },
  /** 0 to 1 between a and b, in a straight line. */
  l01(t, a, b) { return Math.max(0, Math.min(1, (t - a) / (b - a))); },
  /** One clock for the whole scene: fn(seconds into the scene), a pure function of time. */
  run(fn) {
    const o = { t: 0 };
    tl.fromTo(o, { t: 0 }, { t: T, duration: T, ease: "none", onUpdate: () => fn(o.t) }, S);
    fn(0);
  },
  /** Parts of a sheet come in: the fills fade in while the lines draw. */
  on(names, at, dur, spread, ease) {
    names.forEach((n) => {
      const g = typeof n === "string" ? el.querySelector(/^[.#]/.test(n) ? n : ".K-" + n) : n;
      if (!g) { console.error("no part " + n); return; }
      tl.fromTo(g, { opacity: 0 }, { opacity: 1, duration: Math.min(0.45, (dur || 0.8) * 0.6), ease: "none" }, S + at);
      const ls = k.$$("path,line,circle", g).filter((p) => !/\b(no|glow|bk|pn|pl)\b/.test(p.getAttribute("class") || ""));
      if (ls.length) k.draw(ls, S + at, dur || 0.8, spread === undefined ? 0.4 : spread, ease);
    });
  },
  /** Show, or take away, later than something else that moved the same thing. */
  to(els, a, b, at, dur, ease) { tl.fromTo(els, a, Object.assign({ duration: dur, ease: ease || "power2.inOut", immediateRender: false }, b), S + at); },
  /** Fade to a value from a value. first: it's the first time this thing moves. */
  dim(els, a, b, at, dur, first) { tl.fromTo(els, { opacity: a }, { opacity: b, duration: dur || 0.4, ease: "none", immediateRender: !!first }, S + at); },
  /** Text appears from the left, as if it were being written. */
  wipe(els, at, dur, stagger) {
    tl.fromTo(els, { clipPath: "inset(-20% 100% -20% 0%)" }, { clipPath: "inset(-20% -2% -20% 0%)", duration: dur, ease: "none", stagger: stagger || 0 }, S + at);
  },
  /** Words come in, a little from below. */
  say(els, at, o) { k.rise(typeof els === "string" ? el.querySelector(els) : els, S + at, Object.assign({ y: 12, dur: 0.45 }, o || {})); },
  /** A slat turns. h: its height. seq: [[when, side], ...], the first side shows from the start.
   *  The sides go round w, p, d. It swings a little past its place and comes back. */
  slat(g, h, seq, t, D) {
    D = D || 0.6;
    let i = 0;
    while (i + 1 < seq.length && t >= seq[i + 1][0]) i++;
    const cur = seq[i][1], was = i ? seq[i - 1][1] : cur, t0 = seq[i][0], far = h / (2 * Math.sqrt(3));
    const way = (("wpd".indexOf(cur) - "wpd".indexOf(was) + 3) % 3) === 1 ? 1 : -1;
    let a = 120;
    if (was !== cur) { const d = t - t0; a = d < D ? 120 * Math.pow(H.s01(d, 0, D), 0.9) : 120 + 9 * Math.exp(-6.5 * (d - D)) * Math.sin(15 * (d - D)); }
    g.querySelectorAll(".fc").forEach((f) => {
      const me = f.classList.contains(cur), old = was !== cur && f.classList.contains(was);
      const phi = me ? way * (a - 120) : old ? way * a : 180, r = (phi * Math.PI) / 180, c = Math.cos(r);
      const show = c > 0.004 && (me || old);
      f.setAttribute("transform", show ? "translate(0 " + (-far * Math.sin(r)).toFixed(2) + ") scale(1 " + c.toFixed(4) + ")" : "translate(0 -4000) scale(1 0.001)");
    });
    return { turn: was === cur ? 0 : way * a, i };
  },
  /** A thing goes along a path: a point of it, 0 to 1. */
  alongPath(p, u) { const L = p.__len || (p.__len = p.getTotalLength()), q = p.getPointAtLength(L * Math.max(0, Math.min(1, u))); return [q.x, q.y]; },
  /** The hand of a clock that goes round in thirty seconds; it asks when the hand is at the top. */
  hand(h, x, y, secs) { h.setAttribute("transform", "rotate(" + ((((secs % 30) + 30) % 30) * 12).toFixed(2) + " " + x + " " + y + ")"); },
};

const uses = (body, letter, name) => new RegExp("\\b" + letter + "\\." + name + "\\b").test(body);

export const withKit = (fn, consts = {}) => {
  const body = src(fn), want = new Set();
  const add = (text) => { for (const n of Object.keys(HELPERS)) if (!want.has(n) && uses(text, "H", n)) { want.add(n); add(src(HELPERS[n])); } };
  add(body);
  const helpers = Object.entries(HELPERS).filter(([n]) => want.has(n)).map(([n, f]) => n + ": " + src(f));
  const text = [
    "function (tl, S, T, k, seg, el) {",
    "  const G = " + JSON.stringify(consts) + ";",
    "  const H = { " + helpers.join(",\n") + " };",
    "  const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s)), w = (x, n) => k.word(seg, x, n) - S;",
    "  return (" + body + ")(tl, S, T, k, seg, el, H, G, $, $$, w);",
    "}",
  ].join("\n");
  return { toString: () => text };
};
