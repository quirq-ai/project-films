// Motion that the scenes share. The build turns a scene's `motion` into text, so nothing outside it
// exists in the page: kit(fn) makes one text of the scene's motion and of the helpers it uses (X).
// Everything is a pure function of time: the same second always gives the same picture.
const src = (f) => {
  const s = f.toString().trim();
  return /^(async\s+)?function\b|^\(/.test(s) || /^[A-Za-z_$][\w$]*\s*=>/.test(s) ? s : "function " + s;
};

const HELPERS = {
  /** One clock for the whole scene: fn(film time). */
  run(fn) {
    const o = { t: S };
    tl.fromTo(o, { t: S }, { t: S + T, duration: T, ease: "none", onUpdate: () => fn(o.t) }, S);
    fn(S);
  },
  id(x) { return $("#s" + seg.id + "-" + x); },
  /** A value that changes more than once: steps = [[time, value, seconds], ...]. The first value holds from the start. */
  track(steps, set) {
    X.run((t) => {
      let v = steps[0][1];
      for (const [at, to, d = 0.25] of steps.slice(1)) {
        if (t < at) break;
        const q = Math.min(1, (t - at) / Math.max(0.001, d));
        v = v + (to - v) * q * q * (3 - 2 * q);
      }
      set(v);
    });
  },
  /** Opacity with several changes. */
  op(e, steps) { const l = [].concat(e).filter(Boolean); X.track(steps, (v) => { for (const n of l) n.style.opacity = v.toFixed(3); }); },
  /** Shown from `at` (and gone again from `to`), with a small rise. */
  note(e, at, to, o = {}) {
    const y = o.y ?? 12, d = o.dur ?? 0.4, l = [].concat(e).filter(Boolean);
    X.run((t) => {
      const a = Math.max(0, Math.min(1, (t - at) / d)), b = to == null ? 0 : Math.max(0, Math.min(1, (t - to) / 0.3)), q = 1 - Math.pow(1 - a, 3);
      for (const n of l) { n.style.opacity = (Math.min(1, a * 1.4) * (1 - b)).toFixed(3); n.style.transform = "translateY(" + (y * (1 - q) - 6 * b).toFixed(2) + "px)"; }
    });
  },
  /** Draw keyed groups of a plate on: their fills fade in while their strokes grow. */
  groups(root, keys, at, dur, o = {}) {
    keys.forEach((key, i) => {
      const g = $(".K-" + key, root);
      if (!g) return;
      const a = at + i * (o.gap ?? 0.16);
      tl.fromTo(g, { opacity: 0 }, { opacity: 1, duration: Math.min(0.5, dur * 0.5), ease: "none" }, a);
      k.draw($$("path,circle", g), a, dur * 0.55, dur * 0.45, "power1.inOut");
      const t = $$("text", g);
      if (t.length) tl.fromTo(t, { opacity: 0 }, { opacity: 1, duration: 0.3, stagger: 0.04, ease: "none" }, a + dur * 0.5);
    });
  },
  /** A part that is simply there, drawn in full. */
  whole(e) { for (const n of [].concat(e)) if (n) tl.set($$("path,circle,line,rect,ellipse", n), { strokeDashoffset: 0 }, S); },
  /** Flags in the wind. */
  flags() {
    const l = $$(".flag").map((e, i) => ({ e, i, x: +e.dataset.x, y: +e.dataset.y, w: +e.dataset.w, h: +e.dataset.h, k: +e.dataset.k }));
    X.run((t) => {
      for (const f of l) {
        const top = [], bot = [], n = 9;
        for (let j = 0; j <= n; j++) {
          const u = j / n, wv = (Math.sin(t * 3.1 - u * 5.4 + f.i * 1.9) * 0.2 + Math.sin(t * 1.7 - u * 3.1 + f.i) * 0.09) * f.h * u, x = f.x + f.w * u * (0.97 + 0.03 * Math.sin(t * 2.2 + f.i));
          top.push(x.toFixed(1) + "," + (f.y + f.h * f.k * u + wv).toFixed(1));
          bot.push(x.toFixed(1) + "," + (f.y + f.h - f.h * (f.k < 0.3 ? f.k : 1 - f.k - 0.06) * u + wv).toFixed(1));
        }
        f.e.setAttribute("d", "M" + top.join("L") + (f.k < 0.3 ? "L" + (f.x + f.w * 0.82).toFixed(1) + "," + (f.y + f.h * 0.5 + Math.sin(t * 3.1 - 4.4 + f.i * 1.9) * 0.18 * f.h).toFixed(1) : "") + "L" + bot.reverse().join("L") + "Z");
      }
    });
  },
  /** Two rings where a finger taps, at `at`. */
  tap(id, at) {
    const l = $$("#s" + seg.id + "-" + id + " i");
    X.run((t) => l.forEach((e, i) => {
      const u = (t - at - i * 0.17) / 0.78;
      if (u <= 0 || u >= 1) { e.style.opacity = "0"; return; }
      e.style.opacity = (u < 0.14 ? u / 0.14 : 1 - (u - 0.14) / 0.86).toFixed(3);
      e.style.transform = "scale(" + (0.28 + 1.25 * (1 - Math.pow(1 - u, 2.4))).toFixed(3) + ")";
    }));
  },
  /** The server's light: steps = [[time, 1 or 0], ...]. The first one is how it is at the start. words: what stands beside the lamp. */
  power(id, steps, words = ["OFF", "ON"], o = {}) {
    const q = (x) => X.id(id + "-" + x), s = steps.map(([t, v]) => [t, v, v ? 0.22 : 0.3]), word = q("word"), lit = (o.only ?? ["lit", "glow", "lamp"]).map(q).filter(Boolean), dim = (o.dim ?? []).filter(Boolean);
    X.track(s, (v) => { for (const n of lit) n.style.opacity = v.toFixed(3); for (const n of dim) n.style.opacity = (o.low + (1 - o.low) * v).toFixed(3); });
    X.run((t) => { let v = steps[0][1]; for (const [a, b] of steps.slice(1)) if (t >= a) v = b; const x = words[v ? 1 : 0]; if (word.textContent !== x) word.textContent = x; });
  },
  /** An hourglass: steps of its angle (0 standing, 1 on its side), and the times it runs. */
  hour(id, tips, runs, o = {}) {
    const g = X.id(id), up = X.id(id + "-up"), low = X.id(id + "-low"), side = X.id(id + "-side"), dots = X.id(id + "-dots"), r = X.id(id + "-run"), line = r && r.querySelector("path"), h = o.drop ?? 82;
    X.track(tips, (v) => {
      // it tips over a corner of its foot: 214 and 132 are half its height and half its width
      const a = (v * Math.PI) / 2, tall = (214 * Math.cos(a) + 132 * Math.sin(a)) * (h / 82);
      g.setAttribute("transform", "translate(0 " + (214 * (h / 82) - tall).toFixed(1) + ") rotate(" + (90 * v).toFixed(2) + ")");
      if (side) { const s = Math.max(0, Math.min(1, (v - 0.35) / 0.45)); side.setAttribute("opacity", s.toFixed(3)); for (const n of [up, low, dots]) if (n) n.setAttribute("opacity", (1 - s).toFixed(3)); }
    });
    X.run((t) => {
      const on = runs.some(([a, b]) => t >= a && t < b);
      r.setAttribute("opacity", on ? "1" : "0");
      if (on) line.style.strokeDashoffset = (-(t * 46) % 1100).toFixed(1);
    });
  },
  /** Digits that change: fn(time) returns the text, with the same number of characters every time. */
  digits(e, fn) {
    const l = Array.from(e.children);
    X.run((t) => { const s = fn(t); l.forEach((n, i) => { if (n.textContent !== s[i]) n.textContent = s[i]; }); });
  },
  text(e, fn) { X.run((t) => { const s = fn(t); if (e.textContent !== s) e.textContent = s; }); },
  /** Seconds as h:mm:ss. */
  hms(s, pad) { s = Math.max(0, Math.ceil(s - 1e-6)); const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, c = s % 60; return (pad ? String(h).padStart(2, "0") : h) + ":" + String(m).padStart(2, "0") + ":" + String(c).padStart(2, "0"); },
  /** The day line of chapter II. d = { tap, off, a, b, on }: the tap and the two seconds after it are real time; from a to b
   *  the clock is moved on to 16:59:58; from `on` it is real time again, up to `to` (five o'clock, if not given). Returns the seconds since nine at a film time. */
  day(p, d) {
    const q = (x) => X.id(p + "-" + x), E = 28798, x0 = +q("svg").dataset.a, x1 = +q("svg").dataset.b;
    const at = (t) => (t < d.tap ? 0 : t < d.off ? Math.min(2, t - d.tap) : t < d.a ? 2 : t < d.b ? 2 + (E - 2) * ((u) => (u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2))((t - d.a) / (d.b - d.a)) : t < d.on ? E : Math.min(d.to ?? 28800, E + t - d.on));
    X.run((t) => {
      const s = at(t), x = x0 + ((x1 - x0) * s) / 28800;
      q("head").setAttribute("transform", "translate(" + x.toFixed(1) + " 0)");
      const c = X.hms(32400 + Math.floor(s + 1e-6), true);
      if (q("now").textContent !== c) q("now").textContent = c;
      q("now").setAttribute("x", Math.max(x0 + 52, Math.min(x1 - 52, x)).toFixed(1));
      q("band").setAttribute("width", Math.max(0, (t < d.off ? 0 : Math.min(x, x1 - 5) - x0 - 5)).toFixed(1));
    });
    X.note(q("m0"), d.tap - 0.05, null, { y: 8, dur: 0.25 });
    X.note(q("m1"), d.off - 0.05, null, { y: 8, dur: 0.25 });
    X.note(q("m2"), d.on - 0.05, null, { y: 8, dur: 0.25 });
    X.op(q("offl"), [[S, 0], [d.a + (d.b - d.a) * 0.62, 1, 0.2]]);
    return at;
  },
  /** The number pulses, where somebody says it. ats: one time or several. */
  pulse(e, ats, o = {}) {
    const l = [].concat(e).filter(Boolean), A = [].concat(ats);
    X.run((t) => { let s = 1; for (const a of A) { const u = (t - a) / 0.62; if (u > 0 && u < 1) s = 1 + ((o.to ?? 1.09) - 1) * Math.sin(Math.pow(u, 0.6) * Math.PI); } for (const n of l) n.style.transform = s === 1 ? "none" : "scale(" + s.toFixed(4) + ")"; });
  },
  /** A thing that flies from where it is drawn by (dx, dy) to its place. */
  fly(e, at, dur, dx, dy, o = {}) {
    X.run((t) => {
      const q = Math.max(0, Math.min(1, (t - at) / dur)), u = q < 0.5 ? 4 * q * q * q : 1 - Math.pow(-2 * q + 2, 3) / 2, lift = (o.lift ?? -60) * Math.sin(u * Math.PI);
      e.style.opacity = t < at ? "0" : "1";
      e.style.transform = "translate(" + (dx * (1 - u)).toFixed(1) + "px," + (dy * (1 - u) + lift).toFixed(1) + "px)";
    });
  },
};

export const kit = (fn) => {
  const s = src(fn), body = s.slice(s.indexOf("{", s.indexOf(")")) + 1, s.lastIndexOf("}"));
  const need = new Set(), add = (text) => { for (const m of text.matchAll(/\bX\.([a-zA-Z]+)/g)) if (HELPERS[m[1]] && !need.has(m[1])) { need.add(m[1]); add(HELPERS[m[1]].toString()); } };
  add(body);
  const have = [...need].map((n) => HELPERS[n].toString()).join(",\n");
  return new Function("tl", "S", "T", "k", "seg", "el", `const $ = (s, e) => (e || el).querySelector(s), $$ = (s, e) => Array.from((e || el).querySelectorAll(s)), w = (x, n) => k.word(seg, x, n);
const X = {
${have}
};
${body}`);
};
