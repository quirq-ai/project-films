// 16 · Lose the row, and nobody comes. The same day, another way: the same world at half past
// twelve. A frame goes round all the server knows: the three tables, and not the container. The
// tables break and empty; last night's copy goes back in with other people's rows, and yours have
// only an empty place. The server asks as before and finds nobody late. The container runs on
// (lab/out.txt, step 9; docs/install/operate/disaster-recovery.md:134 to 139 at v2.40.2).

import { worldCss, world, hands, at, HOUSE, VAULT, GROUND, WORKERS, BOX, DISK } from "./_world.mjs";

const SHOW = [...GROUND, ...WORKERS, ...HOUSE, ...VAULT, ...BOX, ...DISK, "table", "r1", "r2", "r2t", "r3", "r3s", "r3b", "crate", "crated", "lid", "n-program", "n-database", "n-box"];

export default {
  id: "16",
  css: `${worldCss("#s16", SHOW)}
#s16 .plate-day .K-crated { color: color-mix(in oklab, var(--ink) 34%, var(--bg)); }
#s16 .time { position: absolute; left: 118px; top: 214px; font: var(--display-w) 76px/1 var(--display); color: var(--ink); font-variant-numeric: tabular-nums; white-space: nowrap; }
#s16 .acc { color: var(--link); }
#s16 .over text { fill: var(--link); stroke: none; font: 500 19.5px "JetBrains Mono", monospace; }
#s16 .pk path { stroke: color-mix(in oklab, var(--ink) 34%, var(--bg)); stroke-width: 4; }
#s16 .pk rect { fill: var(--surface); stroke: var(--ink); stroke-width: 1.8; }
#s16 .on { position: absolute; left: 1402px; top: 296px; font: italic var(--serif-w) 40px/1.1 var(--serif); color: var(--link); white-space: nowrap; }
#s16 .small { position: absolute; font: 500 16px/1.62 "JetBrains Mono", monospace; letter-spacing: 1.6px; color: var(--muted); white-space: nowrap; }
`,
  html(ctx) {
    const [h, m] = at(12, 30);
    // an empty place: a row's outline in short strokes
    const place = (x, i) => {
      const a = x + 4, b = x + 276, t = 522, u = 550;
      let d = "";
      for (let p = a; p < b; p += 16) d += `M${p},${t}H${Math.min(b, p + 9)}M${p},${u}H${Math.min(b, p + 9)}`;
      for (let p = t + 5; p < u; p += 13) d += `M${a},${p}V${Math.min(u, p + 8)}M${b},${p}V${Math.min(u, p + 8)}`;
      return `<path id="s16-e${i}" d="${d}" stroke-width="2.4"/>`;
    };
    const pack = (i) => `<g class="pk" id="s16-p${i}"><rect pathLength="100" x="-40" y="-14" width="80" height="28" rx="4"/><path pathLength="100" d="M-28,0H-6M4,0H28"/></g>`;
    const over = `
<g class="hands">${hands("s16", h, m)}</g>
<rect class="acc" id="s16-all" pathLength="100" x="208" y="392" width="944" height="252" rx="4" stroke-width="6"/>
<g id="s16-crack" stroke-width="2.8"><path pathLength="100" d="M352,392L330,436L366,474L338,520L372,566L350,644"/><path pathLength="100" d="M700,392L722,442L684,480L716,530L690,580L712,644"/><path pathLength="100" d="M1004,392L982,440L1020,490L990,540L1022,590L1000,644"/></g>
<g class="acc">${place(230, 1)}${place(540, 2)}${place(850, 3)}
<text id="s16-t1" x="246" y="542.8">my-ws: 0 rows</text><text id="s16-t2" x="556" y="542.8">late: 0</text></g>
${pack(1)}${pack(2)}${pack(3)}
<path class="acc" id="s16-go" pathLength="100" d="M530,214V369H680V408" stroke-width="4.6"/>`;
    return `${ctx.fig(11, "EXAMPLE: THE SAME DAY, ANOTHER WAY · RUN ON THIS MAC")}
${world(ctx, "s16", over, SHOW)}
<div class="time" id="s16-time">12:30</div>
<div class="on" id="s16-on">still running</div>
<div class="small" id="s16-copy" style="left:121px;top:850px">LAST NIGHT'S COPY</div>
<div class="small" id="s16-also" style="left:1402px;top:812px">OUR RUN: 0 FOUND LATE AT 18:28,<br>0 IN THE NEXT 7 DAYS.</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    const svg = $(".plate-svg");
    const g = (key) => svg.querySelector(".K-" + key);
    const shapes = (key) => Array.from(g(key).querySelectorAll("path,rect"));
    const show = (els, t, d = 0.3) => tl.fromTo(els, { opacity: 0 }, { opacity: 1, duration: d, ease: "none", immediateRender: true }, t);
    const hide = (els, t, d = 0.3) => tl.fromTo(els, { opacity: 1 }, { opacity: 0, duration: d, ease: "none", immediateRender: false }, t);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    tl.fromTo($("#s16-w"), { x: -4, y: 4, scale: 1.065 }, { x: 10, y: 8, scale: 1.05, duration: 1.0, ease: "expo.out" }, S);
    k.rise($("#s16-time"), S + 0.15, { y: 14, dur: 0.5 });
    [670, 850, 1030].forEach((bx, i) => {
      tl.fromTo([g("cone" + (i + 1)), g("bulb" + (i + 1))], { opacity: 0 }, { opacity: 0, duration: 0.01 }, S);
      tl.fromTo(g("head" + (i + 1)), { y: 13, rotation: 15, svgOrigin: `${bx} 246` }, { y: 13, rotation: 15, svgOrigin: `${bx} 246`, duration: 0.01 }, S);
    });
    k.counter(S + 0.1, "BUILDS", 1, 0.3);

    // ------------------------------------------------------------ all the server knows
    ["r1", "r2", "r3"].forEach((key, i) => tl.fromTo(g(key), { scale: 1, transformOrigin: "50% 50%" }, { scale: 1.045, duration: 0.11, ease: "power2.out", yoyo: true, repeat: 1 }, w("rows") + i * 0.2));
    k.draw([$("#s16-all")], w("all") - 0.1, 0.8, 0, "power2.inOut");
    hide($("#s16-all"), w("say") - 0.1, 0.35);

    // ------------------------------------------------------------ the database breaks
    const br = w("breaks"), all = ["vault", "vaultd", "t1", "t2", "t3", "td1", "td2", "td3"].map(g);
    [[0, -6], [-6, 5], [5, -3], [-3, 0]].forEach(([a, b], i) => tl.fromTo(all, { x: a }, { x: b, duration: 0.07, ease: "sine.inOut", immediateRender: false }, br + i * 0.07));
    k.draw(Array.from($("#s16-crack").children), br, 0.24, 0.1, "power3.out");
    const old = ["old1", "old2", "old3", "old3b"].map(g), ours = ["r1", "r2", "r2t", "r3", "r3s", "r3b"].map(g);
    tl.fromTo([...old, ...ours], { y: 0, opacity: 1 }, { y: 26, opacity: 0, duration: 0.4, ease: "power2.in", immediateRender: false }, br + 0.12);

    // ------------------------------------------------------------ last night's copy goes back in
    const c0 = w("last") - 0.1, go = w("goes") - 0.05;
    show([g("crate"), g("lid")], c0, 0.12); k.draw([...shapes("crate"), ...shapes("lid")], c0, 0.5, 0.15);
    show(g("crated"), c0 + 0.35, 0.25);
    k.fade($("#s16-copy"), c0 + 0.1, 0.35);
    tl.fromTo(g("lid"), { y: 0, rotation: 0, svgOrigin: "22 530" }, { y: -8, rotation: -13, svgOrigin: "22 530", duration: 0.25, ease: "back.out(2)", immediateRender: false }, go - 0.2);
    hide(g("crated"), go + 0.1, 0.2);
    [370, 680, 990].forEach((x, i) => {
      const p = $("#s16-p" + (i + 1)), t = go + i * 0.11, d = 0.5 + i * 0.06;
      tl.fromTo(p, { opacity: 0 }, { opacity: 1, duration: 0.08, ease: "none" }, t);
      tl.fromTo(p, { x: 106 }, { x, duration: d, ease: "power2.inOut" }, t);
      tl.fromTo(p, { y: 520 }, { y: 470, duration: d, ease: "power3.out" }, t);
      tl.fromTo(p, { opacity: 1 }, { opacity: 0, duration: 0.12, ease: "none", immediateRender: false }, t + d);
      tl.fromTo(i < 2 ? old[i] : [old[2], old[3]], { opacity: 0, y: 0 }, { opacity: 1, y: 0, duration: 0.2, ease: "none", immediateRender: false }, t + d - 0.02);
    });
    hide($("#s16-crack"), go + 0.5, 0.35);
    k.counter(w("in"), "BUILDS", 0, 0.5);

    // ------------------------------------------------------------ yours isn't in it
    const places = [1, 2, 3].map((i) => $("#s16-e" + i));
    tl.fromTo($("#s16-on"), { opacity: 0, y: 12 }, { opacity: 0, y: 12, duration: 0.01 }, S);
    tl.fromTo([g("prompt"), g("winfill")], { opacity: 1 }, { opacity: 0.3, duration: 0.2, ease: "sine.inOut", yoyo: true, repeat: 3 }, w("workspace") - 0.05);
    places.forEach((p, i) => show(p, w("isn't") - 0.1 + i * 0.12, 0.2));
    tl.fromTo(places, { opacity: 1 }, { opacity: 0.3, duration: 0.2, ease: "sine.inOut", yoyo: true, repeat: 3, immediateRender: false }, w("that") + 0.05);
    show($("#s16-t1"), w("isn't") + 0.1, 0.25);

    // ------------------------------------------------------------ it keeps running
    k.rise($("#s16-on"), w("keeps") - 0.1, { y: 12, dur: 0.45 });
    const t0 = w("keeps") - 0.15, t1 = w("running") + 0.4, d0 = w("nobody"), DAY = 0.2;
    const time = $("#s16-time"), hh = $("#s16-h"), mh = $("#s16-m"), o = { t: S };
    const two = (n) => String(n).padStart(2, "0");
    const draw = () => {
      const u = Math.max(0, Math.min(1, (o.t - t0) / (t1 - t0))), e = u < 0.5 ? 2 * u * u : 1 - 2 * (1 - u) * (1 - u);
      const min = 750 + (1108 - 750) * e, day = o.t < d0 ? 0 : Math.min(7, Math.floor((o.t - d0) / DAY) + 1);
      hh.setAttribute("transform", `rotate(${((min / 60) % 12 * 30).toFixed(2)} 530 174)`);
      mh.setAttribute("transform", `rotate(${((min % 60) * 6).toFixed(2)} 530 174)`);
      time.textContent = day ? `${day} day${day > 1 ? "s" : ""} later` : `${two(Math.floor(min / 60))}:${two(Math.floor(min) % 60)}`;
    };
    draw();
    tl.fromTo(o, { t: S }, { t: S + T, duration: T, ease: "none", onUpdate: draw }, S);
    tl.fromTo(g("n-program"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none" }, d0 - 0.2);
    // the question, as before; nobody is late
    const q = $("#s16-go");
    tl.fromTo(q, { strokeDashoffset: 101 }, { strokeDashoffset: 101, duration: 0.01 }, S);
    for (let i = 0; i < 4; i++) {
      const t = t1 - 0.05 + i * 0.44;
      tl.fromTo(q, { strokeDashoffset: 101 }, { strokeDashoffset: 0, duration: 0.24, ease: "none", immediateRender: false }, t);
      tl.fromTo(q, { opacity: 1 }, { opacity: 0, duration: 0.15, ease: "none", immediateRender: false }, t + 0.24);
    }
    show($("#s16-t2"), w("nobody") - 0.05, 0.2);
    k.rise($("#s16-also"), w("comes") - 0.1, { y: 8, dur: 0.4 });
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("rows"), vol: 0.12 },
      { name: "tick", at: ctx.word("rows") + 0.2, vol: 0.12 },
      { name: "tick", at: ctx.word("rows") + 0.4, vol: 0.12 },
      { name: "lock", at: ctx.word("breaks"), vol: 0.34 },
      { name: "page", at: ctx.word("goes") - 0.05, vol: 0.24 },
      ...[0, 1, 2, 3].map((i) => ({ name: "tick", at: ctx.word("running") + 0.6 + i * 0.44, vol: 0.12 })),
    ];
  },
};
