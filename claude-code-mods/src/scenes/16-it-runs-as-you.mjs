// 16 · The price. The same gate, seen as what it is: a place where everything passes. A prompt, a
// command and a message hang before its eye. It runs as you, so it carries your key, and it opens
// even a file you have closed to Claude (a drawn safe with nothing readable in it). Then the mod
// itself is looked into: the two lines of `claude plugin validate`, from the docs' own example.

import { stage, stageCss, act, pick, FLOOR, WIRED, GANTRY, work, slip, names } from "./_stage.mjs";
import { L, R, SLIP } from "../../assets/plates/src/line-geo.mjs";
import { S as SAFE, D, SIGN } from "../../assets/plates/src/safe-geo.mjs";

const W = 232, X = -W / 2 + 20, Y = SLIP.top;
const paper = (id, t) => slip(id, "", "", { w: W, more: `<g id="${id}-t"><text x="${X}" y="${Y + 42}" class="nm">${t}</text></g><g class="wr" stroke-width="2"><path pathLength="100" d="M${X},${Y + 64}h168M${X},${Y + 82}h112"/></g>` });

export default {
  id: "16",
  css: `${stageCss("#s16")}
#s16 .stg .slip .nm, #s16 .stg .nm { font: italic 500 34px/1 var(--serif); }
#s16 .stg .slip .rl { display: none; }
#s16 .stg .wr { color: var(--muted); }
#s16 .stg .K-safed, #s16 .stg .K-doord, #s16 .stg .K-signd, #s16 .stg .K-shutd, #s16 .stg .K-ajard, #s16 .stg .K-keyd { color: var(--ink2); }
#s16 .stg .K-inside { color: var(--bg); } #s16 .stg .K-insided { color: var(--muted); }
#s16 .stg .fn { font: 700 27px/1 "JetBrains Mono", monospace; }
#s16 .stg .sg { font: 600 18px/1 "JetBrains Mono", monospace; letter-spacing: 2.2px; }
#s16 .stg .sg.b { font-weight: 500; font-size: 17px; letter-spacing: 0.6px; fill: var(--ink2); }
#s16 .ca { left: 468px; top: 576px; width: 664px; height: 240px; }
#s16 .ca::before, #s16 .ca::after { display: none; }
#s16 .ca .tx { position: absolute; left: 34px; font: 500 23px/1 "JetBrains Mono", monospace; font-variant-ligatures: none; white-space: pre; color: var(--ink); }
#s16 .ca .tx i { font-style: normal; color: var(--muted); }
#s16 .ca .gl { position: absolute; font: italic var(--serif-w) 27px/1 var(--serif); color: var(--ink2); white-space: nowrap; }
#s16 .ca .ft { position: absolute; left: 34px; bottom: 17px; font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--muted); }
#s16 .ca .tl { position: absolute; left: 34px; right: 34px; top: 62px; height: 1.4px; background: var(--con); }
#s16 .pj { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke: var(--muted); stroke-width: 1.8; stroke-linecap: round; }`,
  html(ctx) {
    const p = ctx.plate("safe"), g = (...ks) => ks.map((k) => pick(p, k)).join("\n");
    const dash = (a, b) => { const n = Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 14); let d = ""; for (let i = 0; i < n; i++) { const u = i / n, v = (i + 0.5) / n; d += `M${(a[0] + (b[0] - a[0]) * u).toFixed(1)},${(a[1] + (b[1] - a[1]) * u).toFixed(1)}L${(a[0] + (b[0] - a[0]) * v).toFixed(1)},${(a[1] + (b[1] - a[1]) * v).toFixed(1)}`; } return d; };
    return `${ctx.fig(13, "WHAT A MOD MAY SEE AND OPEN")}
${stage(ctx, "s16", {
      back: [...FLOOR, ...WIRED, ...GANTRY, "latch", "latchd"], mod: true,
      under: `${work("s16-a1", "start", L, 0)}${work("s16-a2", "price", L, 1)}${work("s16-a3", "yours", L, 2)}
${work("s16-b1", "start", R, 0)}${work("s16-b2", "price", R, 1)}${work("s16-hers", "hers", R, 2)}${names()}
<g id="s16-safe">${g("safe", "safed", "inside", "insided")}</g>
<g id="s16-door">${g("door", "doord", "nameplate")}<text class="fn" id="s16-fn" x="${D.x + 121}" y="${D.y + 53}" text-anchor="middle">.env</text></g>
<g id="s16-hinge">${g("hinge")}</g>
<g id="s16-sign">${g("sign", "signd")}<text class="sg" x="${SIGN.x + SIGN.w / 2 + 1}" y="${SIGN.y + 30}" text-anchor="middle">CLOSED TO CLAUDE</text><text class="sg b" x="${SIGN.x + SIGN.w / 2}" y="${SIGN.y + 52}" text-anchor="middle">deny: Read(.env)</text></g>
<g id="s16-lk"><g id="s16-shut">${g("shut", "shutd")}</g><g id="s16-ajar">${g("ajar", "ajard")}</g></g>`,
      slips: `${paper("s16-p1", "a prompt")}${paper("s16-p2", "a command")}${paper("s16-p3", "a message")}
<g id="s16-key"><path pathLength="100" d="M0,-46V-24" stroke-width="2.2"/><circle pathLength="100" cx="0" cy="-52" r="7" stroke-width="2.2"/><g id="s16-kt">${g("key", "keyd")}</g><g id="s16-kn"><text class="nm" x="36" y="10">your key</text></g></g>`,
    })}
<svg class="pj" viewBox="0 0 1920 1080"><g id="s16-pj"><path d="${dash([860, 358], [470, 574])}"/><path d="${dash([1060, 358], [1130, 574])}"/></g></svg>
<div class="ttl" id="s16-t">The price</div>
<div class="sm" id="s16-s1" style="left:1136px;top:216px">ON A MANAGED MACHINE, OR A TEAM OR<br>ENTERPRISE LOGIN, A BUILT-IN GUARD<br>CLOSES SOME EVENTS TO YOUR MODS</div>
<div class="board ca" id="s16-ca"><div class="tx" style="top:24px">claude plugin validate ./some-mod</div><div class="tl"></div>
<div class="tx" id="s16-h" style="top:82px"><i>hooks:</i> session.start, tool.call, ...</div>
<div class="tx" id="s16-c" style="top:124px"><i>calls:</i> $.fs.read, $.http.fetch, ...</div>
<div class="gl" id="s16-g1" style="left:131px;top:158px">reads files</div><div class="gl" id="s16-g2" style="left:284px;top:158px">makes network requests</div>
<div class="ft">THE DOCS' EXAMPLE, SHORTENED</div></div>`;
  },
  motion: act(function (tl, S, T, k, seg, el, M) {
    const { $, $$, w, mv, set, show, hide } = M;
    M.fig(); M.swing.put(0);
    k.rise($("#s16-t"), S + 0.1, { y: 14, dur: 0.5 });
    k.rise($("#s16-s1"), w("see") - 0.1, { y: 8, dur: 0.4 });
    // it sees every prompt, every command, every message
    const P = [$("#s16-p1"), $("#s16-p2"), $("#s16-p3")], N = P.map((e, i) => $("#s16-p" + (i + 1) + "-t"));
    P.forEach((e, i) => { set(e, { x: [120, 372, 624][i], y: -18, opacity: 0 }); mv(e, S + 0.15 + i * 0.1, { opacity: 1 }, 0.25, "none"); mv(e, S + 0.15 + i * 0.1, { y: 0 }, 0.4, "power2.out"); });
    const at = [w("prompt"), w("command"), w("message")];
    N.forEach((e, i) => { set(e, { opacity: 0, x: -10 }); mv(e, at[i] - 0.12, { opacity: 1 }, 0.2, "none"); mv(e, at[i] - 0.12, { x: 0 }, 0.3, "power2.out"); });
    M.look(at[0] - 0.2, -9, 3, 0.25); M.look(at[1] - 0.2, -7, 6, 0.25); M.look(at[2] - 0.2, -4, 8, 0.25);
    M.turn(S + 0.3, 420, 5.6);
    // it runs as you: it has your key, and comes to a file you have closed to Claude
    const key = $("#s16-key"), kt = $("#s16-kt"), kn = $("#s16-kn"), sign = $("#s16-sign"), shut = $("#s16-shut"), ajar = $("#s16-ajar"), lk = $("#s16-lk"), door = $("#s16-door");
    set(key, { x: 960, y: 380, opacity: 0 }); set(sign, { opacity: 0, y: -40 }); set(ajar, { opacity: 0 }); set(shut, { opacity: 1 });
    mv(key, w("runs"), { opacity: 1 }, 0.2, "none"); mv(key, w("runs"), { y: 404 }, 0.4, "back.out(1.6)");
    M.look(w("you"), 8, 4, 0.3);
    mv(key, w("open") - 0.15, { x: 1064 }, 0.9, "power2.inOut");
    mv(sign, w("closed") - 0.12, { opacity: 1 }, 0.12, "none"); mv(sign, w("closed") - 0.12, { y: 0 }, 0.3, "power2.in");
    hide(kn, w("even") - 0.1, 0.2);
    mv(key, w("even"), { y: 596 }, 0.75, "power2.inOut");
    const t1 = w("to") - 0.05, o = { svgOrigin: "0 0", smoothOrigin: false };
    mv(kt, t1, { scaleX: -1 }, 0.35, "power1.inOut", o);
    mv(ajar, t1 + 0.3, { opacity: 1 }, 0.02, "none"); mv(shut, t1 + 0.33, { opacity: 0 }, 0.02, "none");
    const t2 = w("Claude");
    mv(lk, t2, { y: 46, opacity: 0 }, 0.3, "power2.in"); mv(key, t2, { opacity: 0 }, 0.25, "none");
    mv(door, t2 + 0.1, { scaleX: 0.13 }, 0.7, "power2.inOut", { svgOrigin: "1268 660", smoothOrigin: false });
    set($("#s16-fn"), { opacity: 1 }); hide($("#s16-fn"), t2 + 0.3, 0.2);
    // so look inside the mod itself
    const t3 = w("So") - 0.1;
    P.forEach((e, i) => mv(e, t3 + i * 0.05, { opacity: 0 }, 0.25, "none"));
    M.look(t3, 0, 0, 0.3);
    const pj = $("#s16-pj"); set(pj, { opacity: 0 }); mv(pj, w("inside") - 0.2, { opacity: 1 }, 0.3, "none");
    const ca = $("#s16-ca");
    tl.fromTo(ca, { opacity: 0, scale: 0.9, transformOrigin: "50% 0%" }, { opacity: 1, scale: 1, duration: 0.45, ease: "power3.out" }, w("look") - 0.05);
    k.rise($("#s16-h"), w("inside") - 0.1, { y: 8, dur: 0.35 }); k.rise($("#s16-c"), w("inside") + 0.2, { y: 8, dur: 0.35 });
    k.rise($("#s16-g1"), w("mod") - 0.05, { y: 6, dur: 0.3 }); k.rise($("#s16-g2"), w("mod") + 0.15, { y: 6, dur: 0.3 });
  }),
  sfx(ctx) {
    return [
      ...["prompt", "command", "message"].map((x) => ({ name: "tick", at: ctx.word(x), vol: 0.16 })),
      { name: "seal", at: ctx.word("closed") + 0.15, vol: 0.2 }, { name: "lock", at: ctx.word("to") + 0.25, vol: 0.34 },
      { name: "page", at: ctx.word("look"), vol: 0.24 },
    ];
  },
};
