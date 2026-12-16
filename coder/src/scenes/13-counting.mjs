// 13 · Nobody is counting. Half past five on the street: you walk out of a lit door and the wire
// to the workspace goes dark. The camera goes over to the workspace, still lit, with an empty ring
// where a clock would hang. Then it steps back, and under the street lies the one cell that
// decides, very large. The day runs again from nine: the cell says 17:00:00 and stays there until
// an hour from now is later than that; from then on it moves 25 times, always an hour ahead
// (lab/out.txt, step 6). At half past five you leave, and it stands.
//
// One function of time sets the hands, the cell, the count and the marks on the ruler.

import { G, CLK, WALK, ROWY, RUL } from "../../assets/plates/src/street-geo.mjs";
import { hands, at } from "./_world.mjs";

export default {
  id: "13",
  css: `
#s13 .wv { position: absolute; left: 110px; top: 192px; width: 1700px; height: 694px; overflow: hidden; -webkit-mask-image: linear-gradient(90deg, transparent 0, #000 40px, #000 calc(100% - 40px), transparent 100%); mask-image: linear-gradient(90deg, transparent 0, #000 40px, #000 calc(100% - 40px), transparent 100%); }
#s13 .world { position: absolute; left: 0; top: 0; width: 1600px; height: 1000px; transform-origin: 0 0; }
#s13 .plate-svg .K { color: var(--ink); }
#s13 .plate-svg .K text { fill: currentColor; }
#s13 .plate-svg :is(.K-groundd, .K-boxd, .K-diskd, .K-clockd, .K-officed, .K-deskd, .K-ruled, .K-lead, .K-rulel, .K-rowh) { color: var(--ink2); }
#s13 .plate-svg :is(.K-stars, .K-wire0) { color: var(--con); }
#s13 .plate-svg :is(.K-winfill, .K-prompt, .K-ring, .K-wire1, .K-doorfill, .K-room, .K-cell) { color: var(--link); }
#s13 .plate-svg .K-rowt { color: var(--ink); }
#s13 .tint { opacity: 0.2; }
#s13 .over { color: var(--ink); }
#s13 .acc { color: var(--link); }
#s13 .over text { fill: currentColor; stroke: none; font: 500 18px "JetBrains Mono", monospace; }
#s13 .now { position: absolute; left: 410px; top: 206px; font: var(--display-w) 168px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s13 .none { position: absolute; left: 880px; top: 606px; white-space: nowrap; }
#s13 .none i { display: block; font: italic var(--serif-w) 56px/1.1 var(--serif); color: var(--ink); }
#s13 .none u { display: block; margin-top: 12px; text-decoration: none; font: 500 18px/1.4 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--muted); }
#s13 .cellt { position: absolute; left: ${ROWY.b + 42}px; top: ${ROWY.top}px; height: ${ROWY.h}px; display: flex; font: var(--display-w) 240px/${ROWY.h + 10}px var(--display); color: var(--link); }
#s13 .cellt span { display: block; width: 101px; text-align: center; }
#s13 .cellt span.c { width: 47px; }
#s13 .cnt { position: absolute; left: 1486px; top: 540px; white-space: nowrap; }
#s13 .cnt b { display: block; font: var(--display-w) 156px/0.92 var(--display); color: var(--ink); font-variant-numeric: tabular-nums; }
#s13 .cnt i { display: block; margin-top: 2px; font: italic var(--serif-w) 33px/1.14 var(--serif); color: var(--ink2); }
#s13 .ex { position: absolute; left: 121px; top: 694px; font: 500 16px/1.55 "JetBrains Mono", monospace; letter-spacing: 1.4px; color: var(--muted); white-space: nowrap; }
`,
  html(ctx) {
    const [h, m] = at(17, 30);
    const r = RUL, y = r.y;
    const over = `
<g class="hands">${hands("s13", h, m, CLK.x, CLK.y, CLK.r)}</g>
<g id="s13-brk" class="acc" stroke-width="2.4"><path pathLength="100" d="M7,${y - 25}H${r.hour - 7}"/><path pathLength="100" d="M16,${y - 31}L7,${y - 25}L16,${y - 19}"/><path pathLength="100" d="M${r.hour - 16},${y - 31}L${r.hour - 7},${y - 25}L${r.hour - 16},${y - 19}"/><rect pathLength="100" x="${r.hour / 2 - 22}" y="${y - 37}" width="44" height="24" fill="var(--bg)" stroke="none"/><text x="${r.hour / 2}" y="${y - 18}" text-anchor="middle">1 h</text></g>
<g id="s13-mn"><path pathLength="100" d="M0,${y - 3}L-8,${y - 17}H8Z" fill="currentColor" stroke="none"/><path pathLength="100" d="M0,${y - 16}V${y - 36}" stroke-width="2.4"/><text x="-12" y="${y - 18}" text-anchor="end">now</text></g>
<g id="s13-ms" class="acc"><path pathLength="100" d="M0,${y - 3}L-8,${y - 17}H8Z" fill="currentColor" stroke="none"/><path pathLength="100" d="M0,${y - 16}V${y - 36}" stroke-width="2.4"/><text x="12" y="${y - 18}">stop</text></g>`;
    const geo = { g: G, clk: [CLK.x, CLK.y], walk: WALK, rul: RUL };
    const svg = ctx.plate("street").replace(/<\/svg>\s*$/, `<g class="over" id="s13-over" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">${over}</g></svg>`);
    const slots = "18:27:30".split("").map((c, i) => `<span class="${c === ":" ? "c" : "d"}" id="s13-c${i}" data-layout-allow-overlap>${c}</span>`).join("");
    return `${ctx.fig(8, "RUN ON THIS MAC · CODER'S QUERY, OUR CLOCK")}
<div class="wv"><div class="world" id="s13-w" data-geo='${JSON.stringify(geo)}'>${svg}
<div class="cellt" id="s13-cell">${slots}</div></div></div>
<div class="now" id="s13-now">17:30</div>
<div class="none" id="s13-none"><i>no clock in here</i><u>THE PART INSIDE ONLY REPORTS THAT SOMEBODY IS CONNECTED.</u></div>
<div class="cnt" id="s13-cnt"><b id="s13-n" data-layout-allow-overlap>0</b><i>times it moved,<br>while you were there</i></div>
<div class="ex" id="s13-ex">EXAMPLE: THIS<br>TEMPLATE STOPS<br>AFTER 8 HOURS.<br>THE DEFAULT<br>IS 24.</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    const svg = $(".plate-svg");
    const g = (key) => svg.querySelector(".K-" + key);
    const shapes = (key) => Array.from(g(key).querySelectorAll("path,rect,circle,line,ellipse"));
    const on = (key, t, dur = 0.6, spread = 0.4) => {
      tl.fromTo(g(key), { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none" }, t);
      k.draw(shapes(key), t, dur, spread);
      const tx = Array.from(g(key).querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, t + dur * 0.4);
    };
    const show = (els, t, d = 0.3) => tl.fromTo(els, { opacity: 0 }, { opacity: 1, duration: d, ease: "none", immediateRender: false }, t);
    const hide = (els, t, d = 0.3) => tl.fromTo(els, { opacity: 1 }, { opacity: 0, duration: d, ease: "none", immediateRender: false }, t);
    const G = JSON.parse($("#s13-w").dataset.geo);
    const you = ["you", "youd", "legsA", "legsB"].map(g);

    // ------------------------------------------------------------ three places to look from
    const cam = $("#s13-w");
    const A = { x: -1410, y: -206, scale: 1.72 }, B = { x: -190, y: -322, scale: 1.9 }, C = { x: -110, y: -192, scale: 1 };
    const off = w("who") - 0.2, back = w("its") - 0.5;
    tl.fromTo(cam, { x: -1370, y: -206, scale: 1.72 }, { ...A, duration: off - S, ease: "none" }, S);
    tl.fromTo(cam, A, { ...B, duration: 1.65, ease: "power2.inOut", immediateRender: false }, off);
    tl.fromTo(cam, B, { x: -205, y: -330, scale: 1.92, duration: back - off - 1.65, ease: "none", immediateRender: false }, off + 1.65);
    tl.fromTo(cam, { x: -205, y: -330, scale: 1.92 }, { ...C, duration: 1.3, ease: "power3.inOut", immediateRender: false }, back);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);

    // ------------------------------------------------------------ you go home
    k.rise($("#s13-now"), w("half") - 0.15, { y: 18, dur: 0.5 });
    hide($("#s13-now"), off - 0.1, 0.35);
    const walks = []; // [from, to]: the legs step while you walk (see draw)
    const walk = (t0, x0, t1, x1) => {
      tl.fromTo(you, { x: x0, y: G.g }, { x: x1, y: G.g, duration: t1 - t0, ease: "none", immediateRender: t0 === S }, t0);
      walks.push([t0, t1]);
    };
    walk(S, 1500, S + 4.6, 1856);
    hide([g("you"), g("youd")], S + 4.6, 0.1);
    tl.fromTo(g("room"), { opacity: 0 }, { opacity: 0, duration: 0.01 }, S);
    tl.fromTo([g("desk"), g("deskd")], { opacity: 0 }, { opacity: 0, duration: 0.01 }, S);
    // the wire goes dark from your end
    const wire = shapes("wire1");
    tl.fromTo(wire, { strokeDashoffset: 0 }, { strokeDashoffset: 101, duration: 0.9, ease: "power2.in" }, w("go") - 0.1);
    hide(g("doorfill"), w("home") + 0.4, 0.4);

    // ------------------------------------------------------------ nothing in there is counting
    on("ring", w("nothing") - 0.1, 0.5, 0.1); on("lead", w("nothing") + 0.35, 0.3, 0);
    k.rise($("#s13-none"), w("workspace") - 0.35, { y: 14, dur: 0.6 });
    hide([$("#s13-none"), g("lead")], back, 0.3);
    hide(g("ring"), back + 0.4, 0.5);

    // ------------------------------------------------------------ one more cell
    on("row", back + 0.35, 0.8, 0.2); show(g("rowh"), w("stop") + 0.1, 0.3);
    tl.fromTo(g("rowh"), { opacity: 0 }, { opacity: 0, duration: 0.01 }, S);
    tl.fromTo($("#s13-cell"), { opacity: 0 }, { opacity: 1, duration: 0.45, ease: "none" }, w("stop") + 0.05);
    tl.fromTo(g("rowt"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, w("time") + 0.1);
    k.draw(shapes("cell"), w("cell") - 0.15, 0.6, 0, "power2.inOut");
    on("rule", w("cell") + 0.2, 0.7, 0); on("rulem", w("cell") + 0.4, 0.5, 0); on("ruled", w("cell") + 0.5, 0.5, 0);
    tl.fromTo(g("rulel"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, w("cell") + 0.6);
    tl.fromTo([$("#s13-mn"), $("#s13-ms")], { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, w("database") + 0.05);
    k.fade($("#s13-ex"), w("database") + 0.3, 0.4);

    // ------------------------------------------------------------ the day again
    const sec = (h, m, s = 0) => h * 3600 + m * 60 + s;
    const NINE = sec(9, 0), END = sec(17, 30), FIRST = sec(16, 3, 30), STEP = 210, MOVES = 25;
    const r0 = w("said") - 0.3, r1 = r0 + 1.1; // back to nine
    const f1 = w("kept") + 0.02, f0 = f1 - 0.85; // through the day, nothing moves
    const EACH = 0.15, e1 = f1 + (MOVES - 1) * EACH, z = e1 + 0.3; // 25 moves, then half past five
    const io = (u) => (u < 0.5 ? 2 * u * u : 1 - 2 * (1 - u) * (1 - u));
    const nowAt = (t) => {
      if (t < r0) return END;
      if (t < r1) return END + (NINE - END) * io((t - r0) / (r1 - r0));
      if (t < f0) return NINE;
      if (t < f1) return NINE + (FIRST - NINE) * io((t - f0) / (f1 - f0));
      if (t < e1) return FIRST + ((t - f1) / EACH) * STEP;
      const last = FIRST + (MOVES - 1) * STEP;
      return Math.min(END, last + Math.max(0, (t - z) / 0.4) * (END - last));
    };
    const movesAt = (now) => (now < FIRST - 0.5 ? 0 : Math.min(MOVES, Math.floor((now - FIRST) / STEP + 1e-4) + 1));
    const cellAt = (now) => { const n = movesAt(now); return n ? FIRST + (n - 1) * STEP + 3600 : sec(17, 0); };
    const two = (n) => String(n).padStart(2, "0");
    const hms = (s) => `${two(Math.floor(s / 3600))}:${two(Math.floor(s / 60) % 60)}:${two(Math.round(s) % 60)}`;
    const R = G.rul, X = (s) => R.x + ((s - R.from * 3600) / 3600) * R.hour;
    const slots = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => $("#s13-c" + i));
    const num = $("#s13-n"), hh = $("#s13-h"), mh = $("#s13-m"), mn = $("#s13-mn"), ms = $("#s13-ms"), brk = $("#s13-brk");
    const o = { t: S };
    const draw = () => {
      const wk = walks.find(([a, b]) => o.t >= a && o.t < b), step = wk ? Math.floor((o.t - wk[0]) / 0.27) % 2 : -1;
      g("legsA").style.opacity = step === 0 ? 1 : 0;
      g("legsB").style.opacity = step === 1 ? 1 : 0;
      const t = o.t, now = nowAt(t), cell = cellAt(now), n = movesAt(now), a = ((now / 3600) % 12) * 30, b = ((now / 60) % 60) * 6;
      hh.setAttribute("transform", `rotate(${a.toFixed(2)} ${G.clk[0]} ${G.clk[1]})`);
      mh.setAttribute("transform", `rotate(${b.toFixed(2)} ${G.clk[0]} ${G.clk[1]})`);
      const s = hms(cell), prev = n > 1 ? hms(cell - STEP) : "17:00:00";
      // a digit that has just changed settles into its place
      const u = t >= f1 && t < e1 + EACH ? ((t - f1) / EACH) % 1 : 1;
      slots.forEach((q, i) => { q.textContent = s[i]; q.style.transform = u < 1 && s[i] !== prev[i] ? `translateY(${(-16 * (1 - u) * (1 - u)).toFixed(1)}px)` : "none"; });
      num.textContent = String(t < f1 ? 0 : n);
      mn.setAttribute("transform", `translate(${X(now).toFixed(1)} 0)`);
      ms.setAttribute("transform", `translate(${X(cell).toFixed(1)} 0)`);
      brk.setAttribute("transform", `translate(${X(now).toFixed(1)} 0)`);
    };
    // you are back at your desk while it runs
    hide(g("stars"), r0 + 0.1, 0.6);
    show([g("room"), g("desk"), g("deskd")], r0 + 0.45, 0.35);
    tl.fromTo(wire, { strokeDashoffset: 101 }, { strokeDashoffset: 0, duration: 0.6, ease: "power2.out", immediateRender: false }, r1 - 0.2);
    tl.fromTo(g("cell"), { opacity: 1 }, { opacity: 0.35, duration: 0.18, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, w("five", 1));
    k.rise($("#s13-cnt"), f1 - 0.15, { y: 14, dur: 0.4 });
    tl.fromTo(brk, { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, f1);
    hide(brk, z, 0.2);
    // and at half past five you leave again
    hide([g("desk"), g("deskd"), g("room")], z + 0.1, 0.3);
    show(g("stars"), z - 0.2, 0.5); show(g("doorfill"), z + 0.15, 0.2);
    tl.fromTo(wire, { strokeDashoffset: 0 }, { strokeDashoffset: 101, duration: 0.7, ease: "power2.in", immediateRender: false }, z + 0.15);
    show([g("you"), g("youd")], z + 0.2, 0.12);
    walk(z + 0.2, 1500, S + T + 0.05, 1500 + (S + T - z - 0.15) * 77);
    draw();
    tl.fromTo(o, { t: S }, { t: S + T, duration: T, ease: "none", onUpdate: draw }, S);
  },
  sfx(ctx) {
    const k0 = ctx.word("kept") + 0.02;
    return [
      { name: "lock", at: ctx.word("go"), vol: 0.14 },
      { name: "tick", at: ctx.word("nothing"), vol: 0.16 },
      { name: "seal", at: ctx.word("cell"), vol: 0.24 },
      { name: "whoosh", at: ctx.word("said") - 0.25, vol: 0.12 },
      ...Array.from({ length: 13 }, (_, i) => ({ name: "tick", at: k0 + i * 0.3, vol: 0.09 })),
    ];
  },
};
