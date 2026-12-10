// 07 · The status page. https://xo.quirq.dev itself, captured live on 10 Dec 2026 at 06:48 UTC
// with the browser's clock on UTC (so the page's own "Updated 6:48:16 AM" is UTC). Nothing on
// the page is covered or retouched. Callouts land on the narration: the page on "page", the
// four rows on "requests" (the HUD turns to REQUESTS · KEPT 100, server.py:223), the Route and
// Status headings on "route" and "status", the footnote's promise on "never", with the reason
// from the code (server.py:1160-1175: a route's name is kept, never the path).

import { mount } from "./_mount.mjs";

// The capture is 1100 x 720 at 1x; the page runs x 136 to 963, y 28 to 478.
const CROP = { x: 116, y: 12, w: 868, h: 482 };
const M = { x: 150, y: 212, w: 1180 };

export default {
  id: "07",
  css: `
#s07 .lab { left: 1404px; }
#s07 .ul { position: absolute; height: 3px; background: var(--link); transform-origin: 0 50%; }
`,
  html(ctx) {
    const m = mount(ctx, "status-utc@2x.png", CROP, M, { id: "s07-m", capW: 1100 });
    const { X, Y } = m;
    // the page's own pixels (1x) for the callouts
    const title = { x0: X(126), x1: X(346), y0: Y(22), y1: Y(56) };
    const rows = { x: X(963) + 14, y0: Y(250), y1: Y(405) };
    const ul = (id, x0, x1, y) => `<div class="ul" id="${id}" style="left:${x0}px;top:${y}px;width:${x1 - x0}px"></div>`;
    const lab = (id, y, html) => `<div class="callout-label lab" id="${id}" style="top:${y - 18}px">${html}</div>`;
    const ty = Math.round((title.y0 + title.y1) / 2), ry = Math.round((rows.y0 + rows.y1) / 2), fy = Y(432);
    return `${ctx.fig(3, "XO.QUIRQ.DEV · LIVE, 10 DEC 2026, 06:48 UTC")}
<div class="pg" id="s07-pg">
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <rect pathLength="100" id="s07-c0" x="${title.x0}" y="${title.y0}" width="${title.x1 - title.x0}" height="${title.y1 - title.y0}" rx="12"/>
  <path pathLength="100" id="s07-k0" d="M${title.x1 + 6} ${ty}H1390"/>
  <path pathLength="100" id="s07-c1" d="M${rows.x - 10} ${rows.y0}H${rows.x}V${rows.y1}H${rows.x - 10}"/>
  <path pathLength="100" id="s07-k1" d="M${rows.x + 4} ${ry}H1390"/>
  <path pathLength="100" id="s07-k3" d="M${X(938) + 8} ${fy}H1390"/>
</svg>
${ul("s07-u0", X(495), X(531), Y(236))}
${ul("s07-u1", X(691), X(732), Y(236))}
${ul("s07-u2", X(869), X(938), Y(440))}
${ul("s07-u3", X(136), X(265), Y(459))}
</div>
${lab("s07-l0", ty, "the xo server's page, live")}
${lab("s07-l1", ry, "the last 100 requests")}
${lab("s07-l3", fy + 18, "it keeps a route's name,<br>never its path")}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s07-pg"), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s07-m-cam"), { scale: 1.03, transformOrigin: "40% 45%" }, { scale: 1, duration: 1.4, ease: "power2.out" }, S + 0.05);
    const page = k.word(seg, "page");
    k.draw([$("#s07-c0"), $("#s07-k0")], page - 0.15, 0.5, 0.25, "power2.inOut");
    k.rise($("#s07-l0"), page + 0.2, { y: 8, dur: 0.5 });
    const req = k.word(seg, "requests");
    k.draw([$("#s07-c1"), $("#s07-k1")], req - 0.15, 0.45, 0.2, "power2.inOut");
    k.rise($("#s07-l1"), req + 0.15, { y: 8, dur: 0.5 });
    k.counter(req, "REQUESTS · KEPT", 100, 0.8);
    k.strike($("#s07-u0"), k.word(seg, "route") - 0.05, 0.4, 0);
    k.strike($("#s07-u1"), k.word(seg, "status", 1) - 0.05, 0.4, 0);
    const never = k.word(seg, "never");
    k.strike([$("#s07-u2"), $("#s07-u3")], never - 0.05, 0.4, 0.3);
    k.draw([$("#s07-k3")], never + 0.5, 0.35, 0, "power2.out");
    k.rise($("#s07-l3"), k.word(seg, "user") - 0.1, { y: 8, dur: 0.5 });
  },
};
