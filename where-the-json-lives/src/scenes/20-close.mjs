// 20 Where it should live. Morning, the same tram, and an umbrella on its rail again. Three empty
// places, filled one after the other with the chapters' own pictures: the list, the turnstile, the
// safe. Then the row every film of the series ends on.
import { Art, mono } from "../../assets/plates/src/ink.mjs";
import { shut } from "../../assets/plates/src/parts.mjs";
import { closeCss, closeHtml } from "./_close.mjs";
import { L, list, listCss } from "./_list.mjs";
import { at, base, own } from "./_mount.mjs";
import { SF, safeBody, safeCss, safeDoor, safeInner } from "./_safe.mjs";
import { TS, cabinet, rotor } from "./_turnstile.mjs";

const X = [760, 1115, 1470], W = 330, Y = 316, H = 190, r = (n) => Math.round(n * 10) / 10;
const TL = 0.7, TT = 0.66, TF = 0.375;
const over = (inner) => `<svg class="over" viewBox="0 0 1920 1080">${inner}</svg>`;
const SAYS = ["answers what<br>you'll ask", "keeps what<br>you can't lose", "can't be<br>taken away"];
export default {
  id: "20",
  css: `${base("#s20")}${listCss("#s20")}${safeCss("#s20")}${closeCss("#s20")}
#s20 .dkk { fill: var(--ink); } #s20 .K-rain { display: none; }
#s20 #s20-tram { transform-origin: 0 0; transform: translate(73.6px, 87.5px) scale(.62); }
#s20-cam { clip-path: inset(0px 952px 0px 0px); }
#s20 .pic { position: absolute; top: ${Y}px; width: ${W}px; height: ${H}px; box-sizing: border-box; border: 2.2px solid var(--ink); border-radius: 7px; background: var(--bg); overflow: hidden; }
#s20 .pic .sc { position: absolute; left: -2.2px; top: -2.2px; width: 1920px; height: 1080px; transform-origin: 0 0; }
#s20 .say { position: absolute; top: ${Y + H + 18}px; font: var(--display-w) 47px/1.06 var(--display); color: var(--ink); white-space: nowrap; }`,
  html(ctx) {
    const u = new Art();
    shut(u, 340, 318, 1.06, { m: "a", d: "a", f: "kf" });
    const slip = (id, x, w, t, cls) => `<g id="${id}"><rect class="sf ${cls}" x="${x}" y="${TS.cy - 20}" width="${w}" height="40" rx="5" stroke-width="2.2"/>${mono(x + w / 2, TS.cy + 8, t, { a: "middle", size: 24, weight: 600, cls: cls ? "ta" : "" })}</g>`;
    const pic = (i, s, tx, ty, inner) => `<div class="pic" id="s20-p${i}" style="left:${X[i]}px"><div class="sc" style="transform:translate(${r(tx)}px,${r(ty)}px) scale(${s})">${inner}</div></div>`;
    const tsw = W / 2 - TS.cx * TT, tsy = H / 2 - (TS.y + TS.h / 2) * TT;
    return `<div class="pw" id="s20-tram"><div class="pw" id="s20-cam">${own(ctx.plate("tram"), "20")}</div>${over(`<path stroke-width="2.6" d="M968 204V870"/><path class="d2" stroke-width="1.3" d="M960 212V862"/><g id="s20-umb">${u.svg()}</g>`)}</div>
<div class="ttl" id="s20-q" style="left:756px;top:202px;font-size:86px">Where should your JSON live?</div>
${over(X.map((x, i) => `<path id="s20-e${i}" class="d2" stroke-width="2.2" stroke-dasharray="3 9" d="M${x + 1} ${Y + 1}H${x + W - 1}V${Y + H - 1}H${x + 1}Z"/>`).join(""))}
${pic(0, TL, W / 2 - (L.x + L.w / 2) * TL, 16 - L.y * TL, list("s20", { head: "An index", on: true }))}
${pic(1, TT, tsw, tsy, `<svg class="over" viewBox="0 0 1920 1080"><defs><clipPath id="s20-k0"><rect x="600" y="600" width="${TS.cx - 600}" height="250"/></clipPath><clipPath id="s20-k1"><rect x="${TS.cx}" y="600" width="400" height="250"/></clipPath></defs>${cabinet("s20", "SQLite")}<g clip-path="url(#s20-k0)">${slip("s20-sl", 754, 128, "claimed", "a")}</g><g clip-path="url(#s20-k1)">${slip("s20-sr", 1060, 106, "seen", "")}</g>${rotor("s20")}</svg>`)}
${pic(2, TF, W / 2 - (SF.x + SF.w / 2) * TF, 10 - 232 * TF, `<svg class="over" viewBox="0 0 1920 1080">${safeBody("s20-sb")}<rect class="sf" x="1353" y="402" width="238" height="113" rx="3" stroke-width="2.2"/><path class="d2" stroke-width="2" d="M1372 428H1540M1372 446H1500M1372 492C1384 474 1390 506 1402 488S1420 500 1440 486"/>${safeInner("s20-si")}${safeDoor("s20-sd")}</svg>`)}
${SAYS.map((t, i) => `<div class="say" id="s20-t${i}" style="left:${X[i] + 2}px">${t}</div>`).join("")}
${closeHtml("s20")}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => k.$(s, el), w = (x, n) => k.word(seg, x, n), off = { immediateRender: false };
    const where = w("where"), answers = w("answers"), keeps = w("keeps"), lose = w("lose"), cant = w("can't", 1), away = w("away");
    const end = seg.voStart + seg.vo.duration;
    // the tram, in the morning
    tl.fromTo($(".mv"), { x: 0 }, { x: -430, duration: T, ease: "none" }, S);
    const sw = [[0, 2.6, -2.1, 1.6], [1.6, -2.1, 1.7, 1.6], [3.2, 1.7, -1.3, 1.6], [4.8, -1.3, 1, 1.6], [6.4, 1, -0.8, 1.6], [8, -0.8, 0.5, 1.6], [9.6, 0.5, 0, 1.6]];
    sw.forEach(([t, a, b, d], i) => tl.fromTo($("#s20-umb"), { rotation: a, svgOrigin: "340 318" }, { rotation: b, svgOrigin: "340 318", duration: d, ease: "sine.inOut", immediateRender: i === 0 }, S + t));
    // three empty places
    k.rise($("#s20-q"), where - 0.15, { y: 20, dur: 0.6 });
    [0, 1, 2].forEach((i) => k.fade($(`#s20-e${i}`), where + 0.25 + i * 0.16, 0.4));
    const hinge = "1648 462", o = { svgOrigin: "960 724" };
    tl.fromTo($("#s20-sd"), { opacity: 0 }, { opacity: 0, duration: 0.01 }, S);
    tl.fromTo($("#s20-si"), { scaleX: -0.36, svgOrigin: hinge }, { scaleX: -0.36, svgOrigin: hinge, duration: 0.01 }, S);
    // and what goes into each, on its word
    [[0, answers], [1, keeps], [2, cant]].forEach(([i, t]) => {
      tl.fromTo($(`#s20-p${i}`), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, t - 0.2);
      tl.fromTo($(`#s20-e${i}`), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", ...off }, t - 0.1);
      k.rise($(`#s20-t${i}`), t - 0.05, { y: 14, dur: 0.5 });
    });
    tl.fromTo($("#s20-sl"), { x: 0 }, { x: 230, duration: 0.45, ease: "power1.in" }, lose - 0.35);
    tl.fromTo($("#s20-rot"), { rotation: 0, ...o }, { rotation: 60, ...o, duration: 0.35, ease: "back.out(1.5)" }, lose - 0.05);
    tl.fromTo($("#s20-sr"), { x: 0 }, { x: -230, duration: 0.45, ease: "power1.in" }, lose + 0.3);
    const swing = away - 0.35;
    tl.fromTo($("#s20-si"), { scaleX: -0.36, svgOrigin: hinge }, { scaleX: -0.01, svgOrigin: hinge, duration: 0.28, ease: "power2.in", ...off }, swing);
    tl.fromTo($("#s20-si"), { opacity: 1 }, { opacity: 0, duration: 0.01, ...off }, swing + 0.28);
    tl.fromTo($("#s20-sd"), { opacity: 0 }, { opacity: 1, duration: 0.01, ...off }, swing + 0.28);
    tl.fromTo($("#s20-sd"), { scaleX: 0.01, svgOrigin: hinge }, { scaleX: 1, svgOrigin: hinge, duration: 0.26, ease: "sine.out", ...off }, swing + 0.28);
    tl.fromTo($("#s20-sdw"), { rotation: 0, svgOrigin: "1508 462" }, { rotation: 216, svgOrigin: "1508 462", duration: 0.75, ease: "power2.inOut" }, swing + 0.6);
    // where to read more
    k.rise($("#s20-more"), end + 0.1, { y: 16, dur: 0.7 });
    k.rise($("#s20-url"), end + 0.35, { y: 16, dur: 0.7 });
    k.rise($("#s20-credit"), end + 0.8, { y: 12, dur: 0.8 });
  },
  sfx: (ctx) => [{ name: "tick", at: ctx.word("answers") - 0.1, vol: 0.24 }, { name: "tick", at: ctx.word("keeps") - 0.1, vol: 0.24 }, { name: "lock", at: ctx.word("lose"), vol: 0.16 }, { name: "tick", at: ctx.word("can't", 1) - 0.1, vol: 0.24 }, { name: "lock", at: ctx.word("away") + 0.18, vol: 0.34 }],
};
