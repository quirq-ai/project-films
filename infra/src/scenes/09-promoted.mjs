// 09 · Promoted (night). Top: the last two stages of the 8 Dec run record (deploy and probe,
// promote), as stored. Middle: the two release-state commits of 8 Dec, 03:41 UTC: first the
// operation is recorded (76ff820, the op key b34be05f2c60), then the pointer moves
// (3e1bfc3). Bottom: the live monitoring dashboard's xo-space channels (monitoring.quirq.dev/
// release, 10 Dec 2026, 20:25 UTC): canary green at 1d90251 gen 15, dev and stable not
// promoted yet. The crop leaves out the card's lkgr column, which read "unknown ... token
// rejected" that day (the dashboard's own GitHub token; STORYBOARD.md).

import { mount, acts, actsCss, card, cardCss } from "./_kit.mjs";

const CROP = { x: 540, y: 404, w: 772, h: 104 };
const M = { x: 130, y: 640, w: 1160 };

export default {
  id: "09",
  css: `
${actsCss("#s09")}
${cardCss("#s09", { size: 19, lh: 1.5 })}
#s09 .card { left: 130px; width: 1660px; }
#s09 .tg { position: relative; }
#s09 .tg u { bottom: -3px; left: 0; right: 0; }
#s09 .card .ln .h { color: var(--muted); }
#s09 .callout-label { left: 1322px; }
#s09 .src { position: absolute; left: 130px; top: 596px; font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); }
`,
  html(ctx) {
    const m = mount(ctx, "monitoring-release@2x.png", CROP, M, { id: "s09-m" });
    const { X, Y } = m;
    const can = [X(550), Y(412), X(668), Y(500)];
    const yc = Y(480);
    const st = card(ctx, "s09-c1", `<b>release</b> · release-state · canary/xo-space/runs/2026-12-08.json · "stages": […`, [
      { h: `{"detail": "<span class="tg">1 probe path(s) passed on 1 deployment(s)<u id="s09-u1"></u></span>", "name": "deploy-probe", "ok": true, "ran": true, "seconds": 20.2},` },
      { h: `{"detail": "channels/canary -> 1d902511201b (pushed)", "name": "promote", "ok": true, "seconds": 0}` },
    ], { style: "top:262px" });
    const lg = card(ctx, "s09-c2", `<b>release</b> · release-state branch · its commits, 8 Dec 2026 (UTC)`, [
      { h: `<span class="h">76ff820  03:41:44</span>  record promote xo-space channels/canary -> 1d902511201b (<span class="tg">b34be05f2c60<u id="s09-u2"></u></span>)` },
      { h: `<span class="h">3e1bfc3  03:41:47</span>  <span class="tg">promote xo-space channels/canary 1fa79245b9af -> 1d902511201b<u id="s09-u3"></u></span> (b34be05f2c60)` },
    ], { style: "top:420px" });
    return `${ctx.fig(7, "PROMOTED · RELEASE-STATE, AND MONITORING.QUIRQ.DEV LIVE")}
${acts("s09", ["release"])}
${st}
${lg}
<div class="rig" id="s09-rig" style="position:absolute;inset:0">
<div class="src" id="s09-src">MONITORING.QUIRQ.DEV/RELEASE · XO-SPACE · 10 DEC 2026, 20:25 UTC</div>
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <rect pathLength="100" id="s09-r1" x="${can[0]}" y="${can[1]}" width="${can[2] - can[0]}" height="${can[3] - can[1]}" rx="8"/>
  <path pathLength="100" id="s09-l1" d="M${can[2] + 6} ${yc}L1310 ${yc}"/>
</svg>
<div class="callout-label" id="s09-t1" style="top:${yc - 18}px">the canary pointer, live</div>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s09-m"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    k.fade($("#s09-src"), S + 0.25, 0.5);
    tl.fromTo($("#s09-rig"), { scale: 1, transformOrigin: "30% 80%" }, { scale: 1.015, duration: T, ease: "none" }, S);
    tl.fromTo($("#s09-c1"), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.1);
    tl.fromTo($("#s09-c1-l0"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, k.word(seg, "Deployed") - 0.05);
    k.strike($("#s09-u1"), k.word(seg, "probed") - 0.1, 0.5, 0);
    tl.fromTo($("#s09-c1-l1"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, k.word(seg, "promoted") - 0.1);
    const rl = k.word(seg, "release");
    k.pop($("#s09-a0"), rl - 0.1);
    k.fade($("#s09-al"), (rl - 0.1) - 0.1, 0.3);
    tl.fromTo($("#s09-c2"), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, rl - 0.05);
    tl.fromTo($("#s09-c2-l0"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, k.word(seg, "recorded") - 0.1);
    k.strike($("#s09-u2"), k.word(seg, "operation") - 0.05, 0.45, 0);
    const mv = k.word(seg, "moved");
    tl.fromTo($("#s09-c2-l1"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, mv - 0.1);
    k.strike($("#s09-u3"), mv + 0.1, 0.6, 0);
    const pt = k.word(seg, "pointer");
    k.counter(mv, "MIN SINCE PR #304", 1235, 1.0);
    k.draw([$("#s09-r1")], pt - 0.35, 0.6, 0, "power2.inOut");
    k.draw([$("#s09-l1")], pt + 0.1, 0.35, 0, "power2.out");
    k.rise($("#s09-t1"), pt + 0.3, { y: 10, dur: 0.5 });
    k.pulseMeter(k.word(seg, "promoted") - 0.1, 1.2);
  },
  sfx(ctx) {
    return [
      { name: "seal", at: ctx.word("promoted") - 0.05, vol: 0.26 },
      { name: "tick", at: ctx.word("moved"), vol: 0.18 },
    ];
  },
};
