// What cannot wait to be asked: a message. A sundial that does ring, with a lens and a small cannon
// (popular in the 18th century): one shot, and seven castles hear it. One alarm, not seven.
import { stageCss } from "./_stage.mjs";
import { FUSE, MUZZLE } from "../../assets/plates/src/cannon.mjs";
import { miniCastle } from "../../assets/plates/src/mini-art.mjs";
import { kit } from "./_motion.mjs";

const K = 0.53, ALL = [[1148, 424], [1326, 424], [1504, 424], [1682, 424], [1237, 570], [1415, 570], [1593, 570]], X0 = 1070;
export default {
  id: "10",
  css: `${stageCss("#s10")}
#s10 .plate-cannon .K-ray { color: color-mix(in oklab, var(--lamp) 88%, var(--ink)); }
#s10 .mini { --on: 0; }
#s10 .mini .dark { fill: color-mix(in oklab, var(--lamp) calc(var(--on) * 100%), color-mix(in oklab, var(--ink) 6%, var(--bg))); }
#s10 .mini .wall, #s10 .mini .plain { fill: color-mix(in oklab, var(--lamp) calc(var(--on) * 14%), var(--surface)); }
#s10 .mini .mg { opacity: calc(var(--on) * 0.3); }
#s10 .arc { stroke: var(--ink); stroke-width: 2.4; }
#s10 .puff { fill: color-mix(in oklab, var(--ink) 24%, var(--bg)); stroke: var(--ink2); stroke-width: 1.8; }
#s10 .num { top: 622px; font-size: 168px; }
#s10 .lab { line-height: 1.5; }
#s10 .cut { position: absolute; left: 1458px; top: 712px; width: 86px; height: 5px; background: var(--ink); transform-origin: 0 50%; }
#s10 .nt { left: ${X0}px; top: 812px; }`,
  html(ctx) {
    const castles = ALL.map(([x, y], i) => `<g class="mini" id="s10-c${i}" transform="translate(${x} ${y})"><ellipse class="mg" cx="-6" cy="-40" rx="112" ry="78" fill="url(#s10-glow)" stroke="none"/>${miniCastle(K, { tower: i === 3 ? "stump" : i % 3 === 1 ? "done" : "none", w: 1.9, dial: false })}</g>`).join("");
    return `${ctx.fig(6, "AN ALARM THAT GOES OFF BY ITSELF")}<div class="st" id="s10-gun">${ctx.plate("cannon")}
<svg class="ov" viewBox="0 0 1600 1000" data-m="${MUZZLE}" data-f="${FUSE}"><defs><radialGradient id="s10-glow"><stop offset="0" stop-color="var(--lamp)"/><stop offset="1" stop-color="var(--lamp)" stop-opacity="0"/></radialGradient></defs>
<circle id="s10-spark" cx="${FUSE[0] + 1}" cy="${FUSE[1] - 12}" r="60" fill="url(#s10-glow)" stroke="none" opacity="0"/>${[0, 1, 2].map((i) => `<path class="arc" id="s10-arc${i}" opacity="0"/>`).join("")}<circle id="s10-flash" cx="${MUZZLE[0] + 30}" cy="${MUZZLE[1] - 4}" r="190" fill="url(#s10-glow)" stroke="none" opacity="0"/>${[0, 1, 2, 3, 4, 5, 6].map((i) => `<circle class="puff" id="s10-puff${i}" cx="0" cy="0" r="0" opacity="0"/>`).join("")}${castles}</svg></div>
<div class="say" id="s10-msg" style="left:${X0}px;top:212px;font-size:76px">The contest is over.</div>
<div class="num" id="s10-n1" style="left:${X0}px">1</div><div class="lab" id="s10-t1" style="left:${X0 + 78}px;top:684px">ALARM FOR<br>EACH CONTEST</div>
<div class="num" id="s10-n7" style="left:1476px;color:var(--ink2)">7</div><div class="lab" id="s10-t7" style="left:1560px;top:684px;color:var(--ink2)">ALARMS, ONE FOR<br>EACH CASTLE</div><div class="cut" id="s10-cut"></div>
<div class="nt" id="s10-na">SUNDIALS THAT FIRE AT NOON WERE POPULAR IN<br>THE 18TH CENTURY (ROYAL MUSEUMS GREENWICH)</div>
<div class="nt" id="s10-nb">ONE ALARM FOR EACH CASTLE WORKS TOO,<br>IF THE SERVER IS AWAKE AT FIVE</div>`;
  },
  motion: kit(function (tl, S, T, k, seg, el) {
    const gun = X.id("gun"), plate = $(".plate-cannon", gun), those = w("Those"), shot = w("alarm") - 0.02;
    X.groups(plate, ["stone", "hours", "arms", "gun", "fuse"], S + 0.02, 1.1, { gap: 0.18 });
    // everyone
    const all = Array.from({ length: 7 }, (_, i) => X.id("c" + i)), at = all.map((g) => g.getAttribute("transform").match(/[\d.]+/g).map(Number));
    X.whole(all);
    const m = $(".ov", gun).dataset.m.split(",").map(Number), away = at.map(([x, y]) => Math.hypot(x - m[0], y - 40 - m[1])), V = 1150;
    X.run((t) => all.forEach((g, i) => {
      const u = Math.max(0, Math.min(1, (t - S - 0.5 - i * 0.09) / 0.45)), up = (t - w("everyone") + 0.06 - i * 0.05) / 0.34, q = 1 - Math.pow(1 - u, 3), on = Math.max(0, Math.min(1, (t - shot - away[i] / V) / 0.18)), hop = (t - shot - away[i] / V) / 0.34;
      g.setAttribute("opacity", Math.min(1, u * 1.5).toFixed(3));
      g.setAttribute("transform", "translate(" + at[i][0] + " " + (at[i][1] + 16 * (1 - q) - (hop > 0 && hop < 1 ? 7 * Math.sin(hop * Math.PI) : 0) - (up > 0 && up < 1 ? 9 * Math.sin(up * Math.PI) : 0)).toFixed(1) + ")");
      g.style.setProperty("--on", on.toFixed(3));
    }));
    X.note(X.id("msg"), w("contest") - 0.05, null, { y: 18 });
    // the noon sun, the lens, the fuse
    const ray = $$(".K-ray path", plate);
    tl.set($(".K-ray", plate), { opacity: 1 }, S);
    ray.forEach((p, i) => { const b = i < 5 ? those - 0.1 : those + 0.42; tl.fromTo(p, { strokeDashoffset: 101 }, { strokeDashoffset: 0, duration: i < 5 ? 0.5 : 0.3, ease: "none" }, b + (i % 5) * 0.015); });
    X.op($(".K-ray", plate), [[S, 1], [shot + 0.5, 0, 0.8]]);
    X.run((t) => { const u = (t - those - 0.7) / (shot - those - 0.7); X.id("spark").setAttribute("opacity", u > 0 && t < shot + 0.1 ? (0.5 + 0.5 * Math.abs(Math.sin(t * 31))).toFixed(2) : "0"); });
    // the shot
    X.run((t) => {
      const u = t - shot, back = u > 0 ? (u < 0.07 ? u / 0.07 : Math.exp(-(u - 0.07) * 5)) : 0;
      for (const g of [$(".K-gun", plate), $(".K-fuse", plate)]) g.setAttribute("transform", "translate(" + (-15 * back).toFixed(2) + " 0)");
      X.id("flash").setAttribute("opacity", u > 0 && u < 0.4 ? (1 - u / 0.4).toFixed(3) : "0");
      for (let i = 0; i < 7; i++) {
        const p = X.id("puff" + i), v = u - i * 0.035, a = [-0.35, 0.1, -0.12, 0.28, -0.6, 0.02, -0.25][i], far = (46 + i * 27) * (1 - Math.exp(-v * 3.2));
        if (v <= 0 || v > 2.1) { p.setAttribute("opacity", "0"); continue; }
        p.setAttribute("cx", (m[0] + 8 + far * Math.cos(a)).toFixed(1)); p.setAttribute("cy", (m[1] + far * Math.sin(a) - 16 * v * v).toFixed(1));
        p.setAttribute("r", (9 + (27 - i * 1.6) * (1 - Math.exp(-v * 2.4))).toFixed(1)); p.setAttribute("opacity", Math.max(0, 1 - v / 2.1).toFixed(3));
      }
      for (let i = 0; i < 3; i++) {
        const p = X.id("arc" + i), v = u - i * 0.16, r = V * v, a = 0.5, f = (x) => x.toFixed(1);
        if (v <= 0.03 || r > 1000) { p.setAttribute("opacity", "0"); continue; }
        p.setAttribute("d", "M" + f(m[0] + r * Math.cos(-a)) + "," + f(m[1] + r * Math.sin(-a)) + "A" + f(r) + "," + f(r) + " 0 0 1 " + f(m[0] + r * Math.cos(a * 0.5)) + "," + f(m[1] + r * Math.sin(a * 0.5)));
        p.setAttribute("opacity", (0.62 * (1 - r / 1000)).toFixed(3));
      }
    });
    // one for the contest, not one for each castle
    X.note([X.id("n1"), X.id("t1")], w("one") - 0.08, null, { y: 18 });
    X.note([X.id("n7"), X.id("t7")], w("one", 1) - 0.12, null, { y: 18 });
    k.strike(X.id("cut"), w("castle") - 0.05, 0.4);
    X.note(X.id("na"), S + 0.6, w("Those") - 0.05);
    X.note(X.id("nb"), w("one") - 0.14, null);
  }),
  sfx: (ctx) => [{ name: "whoosh", at: ctx.word("Those") - 0.05, vol: 0.1 }, { name: "seal", at: ctx.word("alarm") - 0.02, vol: 0.6 }, { name: "tick", at: ctx.word("one"), vol: 0.3 }, { name: "pencil", at: ctx.word("castle") - 0.05, vol: 0.2 }],
};
