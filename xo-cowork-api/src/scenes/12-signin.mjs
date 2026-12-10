// 12 · Sign-in. The three lifelines draw first: the front end, this service and the XO
// platform it asks (api-swarm-beta.xo.builders by default). On "starts" the start call goes
// across; on "browser" the answer comes back with authorize_url, auth_session_id and the poll
// token; on "sign-in" the browser leg draws; on "trades" the status polls (with the poll token)
// and the consume call go across; on "access" the access token comes back and stops in
// auth_state, in memory, on the second "token"; the reply to the front end carries no token.
// Sources: routers/auth/auth.py:16-27 and 145-250.

import { PLATE_CSS } from "./_cw.mjs";

export default {
  id: "12",
  css: PLATE_CSS("#s12"),
  html(ctx) {
    return `${ctx.fig(8, "WHO IS ASKING · THE BROWSER SIGN-IN")}
<div class="cam" id="s12-cam"><div class="pw">${ctx.plate("signin")}</div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    if (!svg) return;
    const SH = "path,line,circle,ellipse,rect,polyline,polygon";
    const G = (key) => svg.querySelector('[data-key="' + key + '"]');
    const shapes = (key) => (G(key) ? Array.from(G(key).querySelectorAll(SH)) : []);
    const texts = (key) => (G(key) ? Array.from(G(key).querySelectorAll("text")) : []);
    const W = (w, n) => k.word(seg, w, n);

    k.camera(el.querySelector("#s12-cam"), S, T, { from: { scale: 1.03, x: 0, y: 10 }, mid: { scale: 1, x: 0, y: 0 }, to: { scale: 1.012, x: 0, y: -4 }, settle: 1.4 });
    // the ruler and the lifelines, then the three heads
    k.draw(Array.from(svg.querySelectorAll(".L-con line, .L-con path")), S + 0.05, 0.9, 0.5, "power1.inOut");
    k.draw(shapes("heads"), S + 0.15, 0.7, 0.3, "power2.inOut");
    k.rise(texts("heads-lbl"), S + 0.35, { y: 6, dur: 0.45, stagger: 0.12 });
    k.rise(texts("heads-sub"), S + 0.8, { y: 4, dur: 0.45 });

    // it starts a browser sign-in
    const st = W("starts");
    k.draw(shapes("s1"), st - 0.15, 0.5, 0.25, "power2.out");
    k.rise(texts("s1-lbl"), st, { y: 6, dur: 0.4, stagger: 0.12 });
    const br = W("browser");
    k.draw(shapes("s1r"), br - 0.1, 0.5, 0.2, "power2.out");
    k.rise(texts("s1r-lbl"), br + 0.1, { y: 6, dur: 0.4 });
    k.rise(texts("s1r-acc"), br + 0.2, { y: 6, dur: 0.4 });
    const si = W("sign-in");
    k.draw(shapes("s2"), si - 0.15, 0.7, 0, "power2.inOut");
    k.rise(texts("s2-lbl"), si + 0.1, { y: 6, dur: 0.45 });

    // and trades a poll token for an access token
    const tr = W("trades");
    k.draw(shapes("s3"), tr - 0.15, 0.45, 0.2, "power2.out");
    k.draw(shapes("s3-loop"), tr + 0.1, 0.4, 0, "power1.out");
    k.rise(texts("s3-lbl"), tr - 0.05, { y: 6, dur: 0.4, stagger: 0.1 });
    k.rise(texts("s3-note"), W("poll") - 0.05, { y: 6, dur: 0.4, stagger: 0.12 });
    const tk = W("token");
    k.draw(shapes("s4"), tk - 0.2, 0.45, 0.2, "power2.out");
    k.rise(texts("s4-lbl"), tk - 0.1, { y: 6, dur: 0.4, stagger: 0.1 });
    const ac = W("access");
    k.draw(shapes("s4r"), ac - 0.15, 0.5, 0, "power2.out");
    k.rise(texts("s4r-lbl"), ac, { y: 6, dur: 0.4 });
    const t2 = W("token", 1);
    k.draw(shapes("tok"), t2 - 0.1, 0.5, 0, "power2.inOut");
    k.rise(texts("tok-lbl"), t2, { y: 6, dur: 0.4, stagger: 0.1 });
    const end = seg.voStart + seg.vo.duration;
    k.draw(shapes("s5"), end - 0.05, 0.45, 0, "power2.out");
    k.rise(texts("s5-lbl"), end + 0.1, { y: 6, dur: 0.45, stagger: 0.15 });
  },
  sfx(ctx) {
    return [
      { name: "whoosh", at: ctx.word("sign-in") - 0.15, vol: 0.08 },
      { name: "lock", at: ctx.word("token", 1) - 0.05, vol: 0.16 },
    ];
  },
};
