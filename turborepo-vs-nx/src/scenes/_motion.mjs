// Motion that the scenes share. The build turns a scene's `motion` into text, so nothing outside it
// exists in the page. kit(fn) makes one text of the scene's motion and the helpers in X.
//
// Everything here is a pure function of time: the same second always gives the same picture.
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
  /** Smoke: jobs = [[part, from, to, again], ...] in film time. Puffs are born at the chimney while it
   *  works, and the ones already in the air finish their way when it stops. */
  smoke(jobs) {
    const all = jobs.map(([id, a, b, c]) => ({ a, b: b ?? S + T + 9, c: c ?? S + T + 9, g: $("#s" + seg.id + "-sm-" + id) })).map((j) => ({ ...j, x: +j.g.dataset.x, y: +j.g.dataset.y, k: +j.g.dataset.k, pf: Array.from(j.g.querySelectorAll(".pf")) }));
    const P = 3.1;
    X.run((t) => {
      for (const j of all) {
        const n = j.pf.length;
        j.pf.forEach((e, i) => {
          const u = (t - j.a) / P - i / n, q = u - Math.floor(u), born = t - q * P, on = (born >= j.a - 0.02 && born <= j.b) || born >= j.c - 0.02;
          if (!on) { e.setAttribute("opacity", "0"); return; }
          const up = 62 * j.k, r = (0.3 + 0.92 * Math.pow(q, 0.62)) * j.k, x = j.x - 13 * j.k * q + 3.4 * j.k * Math.sin(q * 7 + i * 2), y = j.y - 3 - up * Math.pow(q, 0.82);
          e.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ") scale(" + r.toFixed(3) + ") rotate(" + (q * 26 - 10).toFixed(1) + ")");
          e.setAttribute("opacity", Math.min(1, q * 9, (1 - q) * 2.6).toFixed(3));
        });
      }
    });
  },
  id(x) { return $("#s" + seg.id + "-" + x); },
  /** A window lights up, or is lit from the start. */
  light(id, at, dur) { tl.fromTo(X.id("w-" + id), { opacity: 0 }, { opacity: 1, duration: dur ?? 0.3, ease: "power2.out" }, at); if (id === "shop" && X.id("lampon")) tl.fromTo(X.id("lampon"), { opacity: 0 }, { opacity: 1, duration: dur ?? 0.3, ease: "power2.out" }, at); },
  dark(id, at, dur) { tl.fromTo(X.id("w-" + id), { opacity: 1 }, { opacity: 0, duration: dur ?? 0.4, ease: "none", immediateRender: false }, at); if (id === "shop" && X.id("lampon")) tl.fromTo(X.id("lampon"), { opacity: 1 }, { opacity: 0, duration: dur ?? 0.4, ease: "none", immediateRender: false }, at); },
  /** A house's name turns blue: the change has got this far. */
  reach(id, at) { tl.fromTo(X.id("rb-" + id), { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none" }, at); },
  /** The change climbs a path. */
  climb(key, at, dur) { k.draw([X.id("lb-" + key)], at, dur ?? 0.6, 0, "power1.inOut"); },
  /** The flag: 20 goes, 21 comes. */
  flag(at) {
    tl.fromTo(X.id("f20"), { opacity: 1 }, { opacity: 0, duration: 0.12, ease: "none", immediateRender: false }, at + 0.1);
    tl.fromTo(X.id("f21"), { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none" }, at + 0.1);
    tl.fromTo(X.id("flag"), { scaleX: 1, svgOrigin: "190 720" }, { scaleX: 0.72, svgOrigin: "190 720", duration: 0.14, ease: "power2.in" }, at);
    tl.fromTo(X.id("flag"), { scaleX: 0.72, svgOrigin: "190 720" }, { scaleX: 1, svgOrigin: "190 720", duration: 0.7, ease: "elastic.out(1, 0.5)", immediateRender: false }, at + 0.14);
  },
  /** The tag swings a little on its string. */
  swing(at, deg) { tl.fromTo(X.id("tag"), { rotation: deg ?? -3, svgOrigin: "810 306" }, { rotation: 0, svgOrigin: "810 306", duration: 1.5, ease: "elastic.out(1, 0.35)", immediateRender: false }, at); },
  /** The price turns from one number to the other. */
  price(from, to, at) {
    tl.fromTo(X.id("n" + from), { opacity: 1, y: 0 }, { opacity: 0, y: -26, duration: 0.2, ease: "power2.in", immediateRender: false }, at - 0.06);
    tl.fromTo(X.id("n" + to), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.42, ease: "back.out(1.7)" }, at + 0.1);
    X.swing(at, -3.4);
  },
  /** FROM MEMORY changes. */
  mem(at, from, to, dur) {
    const e = X.id("mem"), o = { v: from };
    tl.fromTo(o, { v: from }, { v: to, duration: dur ?? 0.8, ease: "power2.out", immediateRender: false, onUpdate: () => (e.textContent = String(Math.round(o.v))) }, at);
  },
  /** The weathervane: fn(time) is its direction, 0 for right, half a turn for left, a quarter turn for
   *  straight at the viewer, where the front of the arrow takes over from its side. */
  vane(fn) {
    const v = X.id("vane"), f = X.id("vanef");
    X.run((t) => {
      const d = fn(t), c = Math.cos(d), q = Math.min(1, Math.max(0, (Math.sin(d) - 0.86) / 0.14));
      v.setAttribute("transform", "translate(752 0) scale(" + c.toFixed(3) + " 1) translate(-752 0)");
      v.setAttribute("opacity", Math.min(1, Math.abs(c) * 4).toFixed(3));
      f.setAttribute("transform", "translate(752 187) scale(" + (0.5 + 0.5 * q).toFixed(3) + ") translate(-752 -187)");
      f.setAttribute("opacity", q.toFixed(3));
    });
  },
  /** A new run: both counters go back to nothing. */
  zero(memory) { k.counter(S, "BUILT", 0, 0.6); if (memory) X.mem(S, memory, 0, 0.6); },
  /** A line of the map, inked from the lists (ik) or found in the code (nk). */
  ink(keys, at, dur, spread) { k.draw(keys.map((q) => X.id("ik-" + q)), at, dur ?? 0.6, spread ?? 0, "power1.inOut"); },
  found(keys, at, dur, spread) { k.draw(keys.map((q) => X.id("nk-" + q)), at, dur ?? 0.6, spread ?? 0, "power1.inOut"); },
  /** A pencil writes the lines one after another: pre-key are the lines, pn is the pencil. */
  write(pre, keys, at, dur, gap, pn) {
    const ls = keys.map((q) => X.id(pre + "-" + q)).map((e) => ({ e, L: e.getTotalLength() })), g = X.id(pn), n = ls.length, st = dur + gap, end = at + n * st - gap;
    const cl = (u) => Math.min(1, Math.max(0, u)), ez = (u) => (u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2), pt = (i, u) => ls[i].e.getPointAtLength(ls[i].L * u);
    X.run((t) => {
      ls.forEach((o, i) => { o.e.style.strokeDashoffset = (101 * (1 - ez(cl((t - at - i * st) / dur)))).toFixed(2); });
      const i = Math.min(n - 1, Math.max(0, Math.floor((t - at) / st))), v = t - at - i * st, a = pt(i, ez(cl(v / dur)));
      let x = a.x, y = a.y;
      if (gap > 0 && v > dur && i < n - 1) { const b = pt(i + 1, 0), q = ez(cl((v - dur) / gap)); x += (b.x - x) * q; y += (b.y - y) * q - 14 * Math.sin(Math.PI * q); }
      const inn = cl((t - at + 0.4) / 0.4), out = cl((t - end) / 0.45);
      g.setAttribute("transform", "translate(" + (x + 46 * (1 - ez(inn)) + 40 * ez(out)).toFixed(1) + " " + (y - 60 * (1 - ez(inn)) - 50 * ez(out)).toFixed(1) + ")");
      g.setAttribute("opacity", Math.min(inn * 1.6, (1 - out) * 1.4, 1).toFixed(3));
    });
  },
  /** The ground's own paths draw, from the foot of the hill to the top. */
  lanes(at, dur, spread) { for (const c of ["le", "li"]) k.draw($$("." + c), at, dur ?? 0.8, spread ?? 0.8, "power1.inOut"); },
  /** A path in ink, drawn down from the part that needs to the part that it needs. */
  need(key, at, dur) { tl.fromTo(X.id("dk-" + key), { strokeDashoffset: -101 }, { strokeDashoffset: 0, duration: dur ?? 0.5, ease: "power1.inOut" }, at); },
  pick(id, at) { tl.fromTo(X.id("pk-" + id), { opacity: 0 }, { opacity: 1, duration: 0.22, ease: "none" }, at); },
  unpick(id, at) { tl.fromTo(X.id("pk-" + id), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, at); },
  /** Copies: they come out beside the houses (keep), and hop when they are used (hop). */
  keep(ids, at, spread) { tl.fromTo(ids.map((i) => X.id("cp-" + i)), { opacity: 0, scale: 0.2, transformOrigin: "50% 100%" }, { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(2.2)", stagger: { amount: spread ?? 0.5 } }, at); },
  hop(ids, at, spread) {
    const els = ids.map((i) => X.id("cp-" + i));
    tl.fromTo(els, { y: 0 }, { y: -11, duration: 0.16, ease: "power2.out", stagger: { amount: spread ?? 0.5 }, immediateRender: false }, at);
    tl.fromTo(els, { y: -11 }, { y: 0, duration: 0.42, ease: "bounce.out", stagger: { amount: spread ?? 0.5 }, immediateRender: false }, at + 0.16);
  },
  /** A check lands. */
  check(id, at) { tl.fromTo(X.id(id), { opacity: 0, scale: 0.3, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.42, ease: "back.out(2)" }, at); k.draw($$("#s" + seg.id + "-" + id + " path"), at + 0.1, 0.3, 0); },
  /** Small print comes, and goes if it must make room. */
  note(id, at, to) { tl.fromTo(X.id(id), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.45, ease: "power2.out" }, at); if (to) tl.fromTo(X.id(id), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, to); },
  /** The sheet comes down from its roller, or goes back up. */
  unroll(at, dur) {
    tl.fromTo(X.id("paper"), { clipPath: "inset(0px -400px 700px 0px)" }, { clipPath: "inset(0px -400px 120px 0px)", duration: dur ?? 0.9, ease: "power2.inOut" }, at);
    tl.fromTo(X.id("batten"), { y: -566 }, { y: 0, duration: dur ?? 0.9, ease: "power2.inOut" }, at);
  },
  rollup(at, dur) {
    tl.fromTo(X.id("paper"), { clipPath: "inset(0px -400px 120px 0px)" }, { clipPath: "inset(0px -400px 700px 0px)", duration: dur ?? 0.8, ease: "power2.inOut", immediateRender: false }, at);
    tl.fromTo(X.id("batten"), { y: 0 }, { y: -566, duration: dur ?? 0.8, ease: "power2.inOut", immediateRender: false }, at);
  },
  /** From the town to the front of the price's workshop, and back. */
  closer(at) {
    tl.fromTo(X.id("town"), { scale: 1, x: 0, transformOrigin: "390px 660px" }, { scale: 1.7, x: 120, transformOrigin: "390px 660px", duration: 0.6, ease: "power2.in" }, at);
    tl.fromTo(X.id("town"), { opacity: 1 }, { opacity: 0, duration: 0.36, ease: "none" }, at + 0.08);
    tl.fromTo(X.id("front"), { scale: 0.5, x: -90, transformOrigin: "614px 660px" }, { scale: 1, x: 0, transformOrigin: "614px 660px", duration: 0.8, ease: "power3.out" }, at + 0.34);
    tl.fromTo(X.id("front"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, at + 0.36);
  },
  back(at) {
    tl.fromTo(X.id("front"), { scale: 1, x: 0, transformOrigin: "614px 660px" }, { scale: 0.5, x: -90, transformOrigin: "614px 660px", duration: 0.55, ease: "power2.in" }, at);
    tl.fromTo(X.id("front"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none" }, at + 0.2);
    tl.fromTo(X.id("town"), { scale: 1.7, x: 120, transformOrigin: "390px 660px" }, { scale: 1, x: 0, transformOrigin: "390px 660px", duration: 0.8, ease: "power3.out" }, at + 0.4);
    tl.fromTo(X.id("town"), { opacity: 0 }, { opacity: 1, duration: 0.36, ease: "none" }, at + 0.42);
  },
  /** The two leaves of the shutter. */
  shutters(at, dur) {
    if (at === undefined) { gsap.set($("#s" + seg.id + "-front .K-left"), { scaleX: -0.17, svgOrigin: "588 640" }); gsap.set($("#s" + seg.id + "-front .K-right"), { scaleX: -0.17, svgOrigin: "1056 640" }); return; }
    tl.fromTo($("#s" + seg.id + "-front .K-left"), { scaleX: 1, svgOrigin: "588 640" }, { scaleX: -0.17, svgOrigin: "588 640", duration: dur ?? 0.9, ease: "power2.inOut" }, at);
    tl.fromTo($("#s" + seg.id + "-front .K-right"), { scaleX: 1, svgOrigin: "1056 640" }, { scaleX: -0.17, svgOrigin: "1056 640", duration: dur ?? 0.9, ease: "power2.inOut" }, at);
  },
  /** One heading takes another's place. */
  swap(a, b, at) {
    tl.fromTo(X.id(a), { opacity: 1, y: 0 }, { opacity: 0, y: -14, duration: 0.25, ease: "power2.in", immediateRender: false }, at - 0.1);
    tl.fromTo(X.id(b), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }, at + 0.12);
  },
  /** A mark on the sheet fills: the tool knows that this part must be built. */
  fill(id, at) { tl.fromTo(X.id("mb-" + id), { opacity: 0 }, { opacity: 1, duration: 0.22, ease: "none" }, at); },
};

/** One text of the scene's motion and the helpers it uses. */
export const kit = (fn) => {
  const s = src(fn), body = s.slice(s.indexOf("{", s.indexOf(")")) + 1, s.lastIndexOf("}"));
  const need = new Set(), look = (t) => { for (const m of t.matchAll(/\bX\.(\w+)/g)) if (!need.has(m[1])) { if (!HELPERS[m[1]]) throw new Error(`_motion.mjs has no helper ${m[1]}`); need.add(m[1]); look(src(HELPERS[m[1]])); } };
  look(body);
  const have = [...need].map((n) => `${n}: ${src(HELPERS[n])}`).join(",\n");
  return new Function("tl", "S", "T", "k", "seg", "el", `const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s)), w = (x, n) => k.word(seg, x, n);\nconst X = {\n${have}\n};\n${body}`);
};
