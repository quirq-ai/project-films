// 10 · The workspace calls home. The container stands where the crane put it. Arrows bounce off
// it: no door. So its own wire goes out to the house, a small copy of the house comes back along
// it into the window, starts, and calls home.

import { BX, HX0, HS, WY, GY } from "../../assets/plates/src/wires-geo.mjs";
import { codeCss, codeCard } from "./_code.mjs";
import { only } from "./_world.mjs";

const OFF = "lap lapd copy2 end1 end2 dots straight vault vaultd tabs tabsd rows empty".split(" ");

export const wiresCss = (sc) => `
${sc} .pw { position: absolute; left: 160px; top: 108px; width: 1600px; height: 1000px; }
${sc} .plate-svg .K { color: var(--ink); }
${sc} .plate-svg .K text { fill: currentColor; }
${sc} .plate-svg :is(.K-groundd, .K-boxd, .K-diskd, .K-srvd, .K-no1, .K-no2, .K-no3, .K-door, .K-lapd, .K-vaultd, .K-tabsd) { color: var(--ink2); }
${sc} .plate-svg :is(.K-winfill, .K-prompt, .K-nodoor, .K-out, .K-copy, .K-copy2, .K-end1, .K-end2, .K-dots, .K-straight, .K-empty) { color: var(--link); }
${sc} .tint { opacity: 0.16; }
${sc} .lbl { position: absolute; font: 500 16px/1.6 "JetBrains Mono", monospace; letter-spacing: 1.4px; color: var(--muted); white-space: nowrap; }
${sc} .lbl b { font-weight: 600; color: var(--ink); letter-spacing: 0; font-size: 23px; }
`;

export default {
  id: "10",
  css: `
${codeCss("#s10", { font: 21, lh: 34, padY: 10, padX: 24 })}
${wiresCss("#s10")}
#s10 .zero { position: absolute; left: 118px; top: 212px; display: flex; align-items: center; gap: 30px; white-space: nowrap; }
#s10 .zero b { font: var(--display-w) 196px/0.84 var(--display); color: var(--link); }
#s10 .zero i { display: block; font: italic var(--serif-w) 44px/1.15 var(--serif); color: var(--ink); }
#s10 .zero u { display: block; margin-top: 12px; text-decoration: none; font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--muted); }
#s10 .ok { position: absolute; left: 758px; top: 546px; height: 36px; padding: 0 17px; border-radius: 18px; background: var(--link); color: var(--surface); font: 500 19px/36px "JetBrains Mono", monospace; white-space: nowrap; }
#s10 .dot { position: absolute; left: -8px; top: -8px; width: 16px; height: 16px; border-radius: 50%; background: var(--link); }
`,
  html(ctx) {
    const geo = { bx: BX, wall: Math.round(HX0 + 902 * HS) + 4, wy: WY, gy: GY };
    return `${ctx.fig(6, "FROM THE SOURCE · CODER V2.40.2")}
<div class="pw" id="s10-pw" data-geo='${JSON.stringify(geo)}'>${only(ctx.plate("wires"), (key) => !OFF.includes(key))}</div>
<div class="zero" id="s10-zero"><b data-layout-allow-overlap>0</b><span><i>doors to come in by</i><u>THIS TEMPLATE PUBLISHES NO PORT</u></span></div>
<div class="lbl" id="s10-l1" style="left:1292px;top:374px"><b>my-ws</b></div>
<div class="lbl" id="s10-l2" style="left:1582px;top:716px">A SMALLER COPY,<br>WITHOUT THE<br>SERVER PART.</div>
${codeCard(ctx, "s10-q", { label: "bootstrap_linux.sh · v2.40.2", lines: ["BINARY_URL=${ACCESS_URL}bin/coder-linux-${ARCH}", "...", "exec ./${BINARY_NAME} agent"], style: "left:118px;top:686px;width:672px;height:178px" })}
<div class="ok" id="s10-ok">connected</div>
<div class="lbl" id="s10-l3" style="left:760px;top:608px">THIS FIRST CALL GOES ON A ROW TOO</div>
<i class="dot" id="s10-d0"></i><i class="dot" id="s10-d1"></i><i class="dot" id="s10-d2"></i>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    const svg = $(".plate-svg");
    const g = (key) => svg.querySelector(".K-" + key);
    const shapes = (key) => Array.from(g(key).querySelectorAll("path,rect,circle,line,ellipse"));
    const on = (key, at, dur = 0.6, spread = 0.4, ease) => {
      const els = shapes(key), solid = els.filter((e) => e.getAttribute("fill") === "currentColor");
      tl.fromTo(g(key), { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none" }, at);
      if (solid.length) tl.fromTo(solid, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.2, ease: "none" }, at + dur * 0.7);
      k.draw(els, at, dur, spread, ease);
    };
    const G = JSON.parse($("#s10-pw").dataset.geo);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    // the container is already there; the house comes up on the same ground
    tl.fromTo($("#s10-pw"), { y: 8 }, { y: 0, duration: 0.9, ease: "expo.out" }, S);
    on("srv", S + 0.05, 0.6, 0.9); on("srvd", S + 0.5, 0.5, 0.7); on("bell", S + 0.7, 0.4, 0.2);
    k.rise($("#s10-q"), S + 0.7, { y: 20, dur: 0.6 });
    // nobody can reach in
    on("no1", w("nobody") + 0.1, 0.55, 0.45, "none"); on("no2", w("reach"), 0.55, 0.45, "none"); on("no3", w("new") - 0.05, 0.5, 0.45, "none");
    on("door", w("opens") - 0.1, 0.4, 0.1);
    k.draw(shapes("nodoor"), w("no") + 0.02, 0.22, 0.22, "power2.out");
    k.rise($("#s10-zero"), w("no") - 0.05, { y: 20, dur: 0.5 });
    // so it calls out itself
    const so = w("So") - 0.25;
    tl.fromTo(["no1", "no2", "no3", "door", "nodoor", "prompt"].map(g), { opacity: 1 }, { opacity: 0, duration: 0.35, ease: "none", immediateRender: false }, so);
    on("out", so + 0.15, 0.6, 0, "power1.inOut");
    tl.fromTo($("#s10-q-b0"), { scaleX: 0 }, { scaleX: 1, duration: 0.3, ease: "power2.out" }, w("copy") - 0.1);
    // a copy of the house comes back along the wire, into the window
    const c = g("copy"), c0 = w("copy"), c1 = w("server") + 0.1, win = { x: 0, y: 0, scale: 1 };
    const fx = G.wall + 60 - 1473, fy = G.wy - 6 - 566;
    tl.fromTo(c, { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, c0);
    tl.fromTo(c, { x: fx, y: fy, scale: 0.5, transformOrigin: "50% 100%" }, { x: fx, y: fy, scale: 1.25, duration: 0.35, ease: "back.out(1.7)" }, c0);
    tl.fromTo(c, { x: fx }, { x: G.bx - 62 - 1473, duration: c1 - c0 - 0.4, ease: "power1.inOut", immediateRender: false }, c0 + 0.4);
    tl.fromTo(c, { x: G.bx - 62 - 1473, y: fy, scale: 1.25 }, { ...win, duration: 0.5, ease: "power2.inOut", immediateRender: false }, c1);
    k.rise($("#s10-l2"), w("same") - 0.1, { y: 8, dur: 0.5 });
    // starts it
    const st = w("starts");
    tl.fromTo($("#s10-q-b2"), { scaleX: 0 }, { scaleX: 1, duration: 0.3, ease: "power2.out" }, st - 0.1);
    tl.fromTo(g("winfill"), { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none" }, st);
    tl.fromTo(c, { scale: 1 }, { scale: 1.14, duration: 0.16, ease: "power2.out", yoyo: true, repeat: 1, immediateRender: false }, st + 0.02);
    // and calls home
    [0, 1, 2].forEach((i) => {
      const d = $("#s10-d" + i), t = w("calls") - 0.05 + i * 0.2;
      tl.fromTo(d, { opacity: 0 }, { opacity: 1, duration: 0.08, ease: "none" }, t);
      tl.fromTo(d, { x: G.bx, y: G.wy }, { x: G.wall + 6, y: G.wy, duration: 0.55, ease: "power1.in" }, t);
      tl.fromTo(d, { opacity: 1 }, { opacity: 0, duration: 0.1, ease: "none", immediateRender: false }, t + 0.5);
    });
    k.pop($("#s10-ok"), w("home") + 0.05, { from: 0.6 });
    k.rise($("#s10-l3"), w("calls") - 0.1, { y: 8, dur: 0.4 });
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("nobody") + 0.55, vol: 0.18 },
      { name: "tick", at: ctx.word("reach") + 0.5, vol: 0.18 },
      { name: "tick", at: ctx.word("new") + 0.45, vol: 0.18 },
      { name: "whoosh", at: ctx.word("copy") + 0.4, vol: 0.12 },
      { name: "seal", at: ctx.word("server") + 0.55, vol: 0.2 },
      { name: "tick", at: ctx.word("home") + 0.05, vol: 0.24 },
    ];
  },
};
