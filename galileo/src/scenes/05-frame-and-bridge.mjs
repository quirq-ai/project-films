// 05 · The frame and the bridge. An engraved terminal with two real exchanges from the LOCAL
// RUN (10 Dec 2026): the sample app's pricing page asked directly on its port, and the same
// page asked through galileo at acme.localhost. The output lines are the real ones; "…"
// marks what is left out (the other headers, the page body, and the app's own policy line,
// which galileo keeps minus its frame-ancestors). The app's refusals (DENY, 'none') are
// underlined on "refuse"; galileo's own frame-ancestors on "only"; its header and the script
// it appends after the page's last byte arrive on "page" and "script", the script's path in
// the accent on "bridge".

const C1 = "curl -si localhost:47411/pricing";
const C2 = 'curl -si -H "Accept: text/html" acme.localhost:47410/pricing';

export default {
  id: "05",
  css: `
#s05 .term { position: absolute; left: 230px; top: 232px; width: 1460px; border: 2px solid var(--ink); border-radius: 14px; background: var(--surface); box-shadow: 0 2px 6px rgba(28,27,24,.06), 0 40px 80px -30px rgba(28,27,24,.35); overflow: hidden; }
#s05 .bar { height: 52px; display: flex; align-items: center; gap: 12px; padding: 0 22px; border-bottom: 1.5px solid var(--line); }
#s05 .bar i { width: 13px; height: 13px; border-radius: 50%; border: 1.6px solid var(--ink2); }
#s05 .bar span { margin-left: 18px; font: 500 16px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); }
#s05 .body { position: relative; padding: 28px 36px 30px; font: 400 22px/1 "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink); }
#s05 .ln { position: relative; height: 36px; line-height: 36px; white-space: pre; }
#s05 .ps { color: var(--link); }
#s05 .o { color: var(--ink2); }
#s05 .m { color: var(--muted); }
#s05 .gap { height: 24px; }
#s05 .hl { position: relative; color: var(--ink); font-weight: 600; }
#s05 .hl u { position: absolute; left: 0; right: 0; bottom: 2px; height: 3px; background: var(--link); transform-origin: 0 50%; }
#s05 .mix { --mix: 0; color: color-mix(in oklab, var(--link) calc(var(--mix) * 100%), var(--ink)); }
#s05 .nt { position: absolute; right: 0; top: 0; font: 500 16px/36px "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); }
`,
  html(ctx) {
    const e = ctx.esc;
    const q = (t) => e(t).replace(/"/g, "&quot;");
    const ln = (id, html, cls = "o") => `<div class="ln ${cls}" id="s05-${id}">${html}</div>`;
    return `${ctx.fig(3, "ONE PAGE, DIRECT AND THROUGH GALILEO · LOCAL RUN")}
<div class="term" id="s05-term">
  <div class="bar"><i></i><i></i><i></i><span>LOCAL RUN · ACME NOTES ON :47411 · GALILEO ON :47410</span></div>
  <div class="body">
    <div class="ln"><span class="ps">$ </span><span id="s05-c1" data-text="${q(C1)}">${e(C1)}</span><span class="nt" id="s05-n1">THE APP, ON ITS PORT</span></div>
    ${ln("a0", "HTTP/1.1 200 OK")}
    ${ln("a1", "…", "o m")}
    ${ln("a2", `x-frame-options: <span class="hl">DENY<u id="s05-u1"></u></span>`)}
    ${ln("a3", `content-security-policy: default-src 'self'; … <span class="hl">frame-ancestors 'none'<u id="s05-u2"></u></span>`)}
    <div class="gap"></div>
    <div class="ln"><span class="ps" id="s05-p2">$ </span><span id="s05-c2" data-text="${q(C2)}">${e(C2)}</span><span class="nt" id="s05-n2">THROUGH GALILEO</span></div>
    ${ln("b0", `HTTP/1.1 200 OK<span class="nt" id="s05-n3">NO X-FRAME-OPTIONS</span>`)}
    ${ln("b1", "…", "o m")}
    ${ln("b2", `content-security-policy: <span class="hl">frame-ancestors 'self' http://localhost:47410 http://127.0.0.1:47410<u id="s05-u3"></u></span>`)}
    ${ln("b3", "date: Thu, 10 Dec 2026 07:14:48 GMT")}
    ${ln("b4", `<span class="hl">x-galileo-bridge: added<u id="s05-u4"></u></span>`)}
    ${ln("b5", "…", "o m")}
    ${ln("b6", `${e('<script async nonce="6fyPMyB9sReedCM/uU95xw==" src="')}<span class="hl mix" id="s05-src">/__xo/bridge.js<u id="s05-u5"></u></span>${e('"></script>')}`)}
  </div>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const ids = (p, n) => Array.from({ length: n }, (_, i) => $(`#s05-${p}${i}`));
    tl.fromTo($("#s05-term"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.03);
    // the app, asked directly
    k.typeOn($("#s05-c1"), S + 0.2, 0.55);
    k.fade($("#s05-n1"), S + 0.5, 0.4);
    tl.fromTo(ids("a", 4), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none", stagger: 0.07 }, S + 0.8);
    k.strike($("#s05-u1"), k.word(seg, "refuse") - 0.05, 0.4, 0);
    k.strike($("#s05-u2"), k.word(seg, "frames") - 0.05, 0.5, 0);
    // the same page through galileo
    const still = k.word(seg, "still");
    tl.fromTo($("#s05-p2"), { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none" }, still - 0.3);
    k.typeOn($("#s05-c2"), still - 0.2, 0.8);
    k.fade($("#s05-n2"), still + 0.3, 0.4);
    const since = k.word(seg, "since");
    tl.fromTo(ids("b", 4), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none", stagger: 0.07 }, since - 0.25);
    k.fade($("#s05-n3"), since + 0.1, 0.4);
    k.strike($("#s05-u3"), k.word(seg, "only") - 0.05, 0.7, 0);
    // the bridge
    const page = k.word(seg, "page");
    tl.fromTo([$("#s05-b4"), $("#s05-b5")], { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none", stagger: 0.1 }, page - 0.15);
    k.strike($("#s05-u4"), page + 0.15, 0.4, 0);
    tl.fromTo($("#s05-b6"), { opacity: 0, x: -10 }, { opacity: 1, x: 0, duration: 0.35, ease: "power2.out" }, k.word(seg, "script") - 0.2);
    const bridge = k.word(seg, "bridge");
    tl.fromTo($("#s05-src"), { "--mix": 0 }, { "--mix": 1, duration: 0.3, ease: "none" }, bridge - 0.1);
    k.strike($("#s05-u5"), bridge - 0.1, 0.45, 0);
  },
  sfx(ctx) {
    const S = ctx.seg.start;
    return [
      { name: "keys", at: S + 0.2, vol: 0.26 },
      { name: "keys", at: ctx.word("still") - 0.2, vol: 0.26 },
      { name: "tick", at: ctx.word("only") - 0.05, vol: 0.2 },
      { name: "seal", at: ctx.word("bridge") - 0.1, vol: 0.22 },
    ];
  },
};
