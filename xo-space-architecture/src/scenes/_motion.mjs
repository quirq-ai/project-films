// Motion that several scenes share. The build turns a scene's `motion` into text, so nothing outside
// it exists in the page. withKit makes one text of the scene's motion, the helpers it uses (H, and
// the helpers those use) and the numbers they read (G).
import { CX, CY, HUT, M } from "../../assets/plates/src/square-geo.mjs";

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
  /** A value that goes through [t, v] pairs, eased between them. */
  thru(t, keys) {
    if (t <= keys[0][0]) return keys[0][1];
    for (let i = 1; i < keys.length; i++) if (t < keys[i][0]) return keys[i - 1][1] + (keys[i][1] - keys[i - 1][1]) * (keys[i][2] === "line" ? H.l01(t, keys[i - 1][0], keys[i][0]) : H.s01(t, keys[i - 1][0], keys[i][0]));
    return keys[keys.length - 1][1];
  },
  /** One clock for the whole scene: fn(seconds into the scene), a pure function of time. */
  run(fn) {
    const o = { t: 0 };
    tl.fromTo(o, { t: 0 }, { t: T, duration: T, ease: "none", onUpdate: () => fn(o.t) }, S);
    fn(0);
  },
  /** World to screen, as in square-geo.mjs. */
  at(X, Y, Z) { return [G.CX + X - Y, G.CY + G.M * (X + Y) - (Z || 0)]; },
  /** The way from the hut to a place on the ground, given on the screen, in world degrees. */
  aim(x, y) {
    const s = (y - G.CY) / G.M, d = x - G.CX, X = (s + d) / 2, Y = (s - d) / 2;
    return ((Math.atan2(Y - G.HUT.Y, X - G.HUT.X) * 180) / Math.PI + 360) % 360;
  },
  /** The outline round some points. */
  hull(ps) {
    const p = ps.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]), half = (q) => {
      const h = [];
      for (const c of q) {
        while (h.length > 1) {
          const a = h[h.length - 2], b = h[h.length - 1];
          if ((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) > 0) break;
          h.pop();
        }
        h.push(c);
      }
      h.pop();
      return h;
    };
    return half(p).concat(half(p.reverse()));
  },
  d(ps) { return "M" + ps.map((p) => p[0].toFixed(1) + " " + p[1].toFixed(1)).join("L") + "Z"; },
  /** The lens looks one way. deg: world degrees; light: 0 to 1; to: a box on the screen to look at
   *  instead of the shops, as [x0, y0, x1, y1]. */
  look(sq, deg, light, to) {
    const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a), Z = G.HUT.lens, r = G.HUT.barrel, hx = G.HUT.X, hy = G.HUT.Y;
    const disc = (o, q) => Array.from({ length: 22 }, (_, i) => { const b = (i / 22) * Math.PI * 2; return H.at(hx + o * c - q * Math.cos(b) * s, hy + o * s + q * Math.cos(b) * c, Z + q * Math.sin(b)); });
    const front = disc(27, r), back = disc(-21, r * 0.82), near = c + s > 0;
    const set = (cls, d) => { const e = sq.querySelector(cls); if (e) e.setAttribute("d", d); };
    set(".lb", H.d(H.hull(front.concat(back))));
    set(".le", H.d(near ? front : back));
    set(".lr", H.d(near ? disc(27, r * 0.7) : disc(-21, r * 0.42)));
    set(".lf", near ? "M0 0Z" : H.d(front));
    const le = sq.querySelector(".le");
    if (le) le.style.setProperty("--glass", near ? 1 : 0);
    // the light: from the front of the lens to the fronts of the shops
    let wall = 1, far, low, high;
    if (to) {
      far = [[to[0], to[1]], [to[2], to[1]], [to[2], to[3]], [to[0], to[3]]];
      low = far; high = [];
    } else {
      low = []; high = [];
      const g = ((deg % 360) + 360) % 360, end = 752, air = [];
      wall = H.s01(g, 128, 140) * (1 - H.s01(g, 310, 322));
      for (let i = 0; i <= 12; i++) {
        const b = ((deg - 9 + (18 * i) / 12) * Math.PI) / 180, cb = Math.cos(b), sb = Math.sin(b);
        const t = Math.min(cb < -1e-6 ? -hx / cb : 1e9, sb < -1e-6 ? -hy / sb : 1e9), X = hx + cb * t, Y = hy + sb * t;
        // past the end of a row the light goes on over the ground, but the fronts end there
        const past = t > 1e8 || X > end || Y > end, gx = past ? hx + cb * 600 : X, gy = past ? hy + sb * 600 : Y;
        air.push(wall > 0.6 && t < 900 ? [Math.min(X, end), Math.min(Y, end)] : [gx, gy]);
        if (!past || (t < 900 && wall > 0.6)) high.push([Math.min(X, end), Math.min(Y, end)]);
      }
      low = high.map((p) => H.at(p[0], p[1], 0));
      high = high.map((p) => H.at(p[0], p[1], 112 * wall));
      far = air.map((p) => H.at(p[0], p[1], 0));
    }
    const lit = sq.querySelector(".lite");
    if (lit) lit.style.opacity = (light * (to ? 1 : 0.22 + 0.78 * wall)).toFixed(3);
    set(".bm", H.d(H.hull(front.concat(far, high))));
    set(".pt", to ? H.d(far) : low.length > 1 ? H.d(low.concat(high.slice().reverse())) : "M0 0Z");
    sq.style.setProperty("--on", light.toFixed(3));
  },
  /** A bell (of _bells.mjs) at t, rung at each of the given times: it swings and dies down, with its marks. */
  bell(g, t, rings) {
    let a = 0, o = 0;
    rings.forEach((r) => { const d = t - r; if (d > 0 && d < 2) { a = 19 * Math.sin(d * 14) * Math.exp(-2.6 * d); o = H.s01(d, 0, 0.1) * (1 - H.s01(d, 0.45, 0.85)); } });
    g.querySelector(".bb").setAttribute("transform", "rotate(" + a.toFixed(2) + ")");
    g.querySelector(".bw").style.opacity = o.toFixed(3);
  },
  /** Seconds since midnight as 23:27:11 */
  hms(s) { const q = Math.floor(s + 1e-6), p = (v) => String(v).padStart(2, "0"); return p(Math.floor(q / 3600) % 24) + ":" + p(Math.floor(q / 60) % 60) + ":" + p(q % 60); },
  /** Keyed parts of a plate come in: the fills fade in while the lines draw. */
  on(keys, at, dur, spread) {
    keys.forEach((n) => {
      const g = el.querySelector(".K-" + n);
      if (!g) return;
      tl.fromTo(g, { opacity: 0 }, { opacity: 1, duration: Math.min(0.5, (dur || 0.8) * 0.6), ease: "none" }, at);
      k.draw(k.$$("path", g), at, dur || 0.8, spread === undefined ? 0.5 : spread);
    });
  },
  /** Text appears from the left, as if it were being written. */
  wipe(els, at, dur, stagger) {
    tl.fromTo(els, { clipPath: "inset(-20% 100% -20% 0%)" }, { clipPath: "inset(-20% -2% -20% 0%)", duration: dur, ease: "none", stagger: stagger || 0 }, at);
  },
  /** Show, or take away, later than something else that moved the same thing. */
  to(els, a, b, at, dur, ease) { tl.fromTo(els, a, Object.assign({ duration: dur, ease: ease || "power2.inOut", immediateRender: false }, b), at); },
};

const uses = (body, letter, name) => new RegExp("\\b" + letter + "\\." + name + "\\b").test(body);

export const withKit = (fn, consts = {}) => {
  const body = src(fn), want = new Set();
  const add = (text) => { for (const n of Object.keys(HELPERS)) if (!want.has(n) && uses(text, "H", n)) { want.add(n); add(src(HELPERS[n])); } };
  add(body);
  const helpers = Object.entries(HELPERS).filter(([n]) => want.has(n)).map(([n, f]) => n + ": " + src(f));
  const read = body + helpers.join(), stage = { CX, CY, M, HUT };
  const G = { ...Object.fromEntries(Object.entries(stage).filter(([n]) => uses(read, "G", n))), ...consts };
  const text = [
    "function (tl, S, T, k, seg, el) {",
    "  const G = " + JSON.stringify(G) + ";",
    "  const H = { " + helpers.join(",\n") + " };",
    "  const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s)), w = (x, n) => k.word(seg, x, n) - S;",
    "  return (" + body + ")(tl, S, T, k, seg, el, H, G, $, $$, w);",
    "}",
  ].join("\n");
  return { toString: () => text };
};
