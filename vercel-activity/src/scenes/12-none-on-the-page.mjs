// 12 · None on the page (night, LOCAL RUN). The three real commands and outputs from the local
// run (FACTS.md "The proof", 10 Dec 2026 22:54 UTC): the made-up stand-in API serves the
// address dev@example.com 165 times across its 85 deploys (85 creators, 80 commit authors);
// the page and /account, built from it, serve it 0 times. The count runs up on "email", the
// zeros are underlined on "zero" and the HUD turns to "EMAILS ON THE PAGE 0".

const C1 = 'curl -s "127.0.0.1:47521/v6/deployments?limit=100" | grep -o dev@example.com | wc -l';
const C2 = "curl -s 127.0.0.1:47522/ | grep -o dev@example.com | wc -l";
const C3 = "curl -s 127.0.0.1:47522/account | grep -o dev@example.com | wc -l";

export default {
  id: "12",
  css: `
#s12 .term { position: absolute; left: 200px; top: 290px; width: 1520px; height: 452px; border: 2px solid var(--ink); border-radius: 14px; background: var(--surface); box-shadow: 0 2px 6px rgba(28,27,24,.06), 0 40px 80px -30px rgba(0,0,0,.45); overflow: hidden; }
#s12 .bar { height: 52px; display: flex; align-items: center; gap: 12px; padding: 0 22px; border-bottom: 1.5px solid var(--line); }
#s12 .bar i { width: 13px; height: 13px; border-radius: 50%; border: 1.6px solid var(--ink2); }
#s12 .bar span { margin-left: 18px; font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); white-space: nowrap; }
#s12 .body { padding: 30px 36px; font: 400 23px/1.62 "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink); }
#s12 .ln { position: relative; height: 37px; white-space: pre; }
#s12 .ps { color: var(--link); }
#s12 .o { color: var(--ink2); }
#s12 .gap { height: 26px; }
#s12 .n { position: relative; color: var(--ink); font-weight: 600; }
#s12 .n u { position: absolute; left: -3px; right: -3px; bottom: -4px; height: 3px; background: var(--link); transform-origin: 0 50%; }
#s12 .nt { position: absolute; left: 200px; top: 9px; font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); }
#s12 .nt b { font-weight: 500; color: var(--ink); }
`,
  html(ctx) {
    const e = ctx.esc;
    const q = (t) => e(t).replace(/"/g, "&quot;");
    const cmd = (i, c) => `<div class="ln"><span class="ps" id="s12-p${i}">$ </span><span id="s12-c${i}" data-text="${q(c)}">${e(c)}</span></div>`;
    return `${ctx.fig(8, "THE PROOF · LOCAL RUN")}
<div class="term" id="s12-term">
  <div class="bar"><i></i><i></i><i></i><span>LOCAL RUN · :47521 THE STAND-IN API, MADE UP · :47522 THE PAGE</span></div>
  <div class="body">
    ${cmd(1, C1)}
    <div class="ln o" id="s12-o1">     <span class="n" id="s12-n1">165</span><span class="nt" id="s12-t1"><b>THE API</b> · 85 DEPLOYS: 85 CREATORS, 80 COMMIT AUTHORS</span></div>
    <div class="gap"></div>
    ${cmd(2, C2)}
    <div class="ln o" id="s12-o2">       <span class="n">0<u id="s12-u2"></u></span><span class="nt" id="s12-t2"><b>THE PAGE</b> · /</span></div>
    <div class="gap"></div>
    ${cmd(3, C3)}
    <div class="ln o" id="s12-o3">       <span class="n">0<u id="s12-u3"></u></span><span class="nt" id="s12-t3"><b>THE PAGE</b> · /account</span></div>
  </div>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s12-term"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S + 0.05);
    k.typeOn($("#s12-c1"), k.word(seg, "local") - 0.15, 1.5);
    const em = k.word(seg, "email");
    tl.fromTo($("#s12-o1"), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, em - 0.15);
    k.countUp($("#s12-n1"), em - 0.15, 0.6, 0, 165);
    tl.fromTo($("#s12-t1"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, em + 0.35);
    tl.fromTo([$("#s12-p2"), $("#s12-p3")], { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none", stagger: 0.75 }, k.word(seg, "address") + 0.1);
    k.typeOn($("#s12-c2"), k.word(seg, "address") + 0.15, 0.6);
    tl.fromTo([$("#s12-o2"), $("#s12-t2")], { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, k.word(seg, "page") - 0.05);
    k.typeOn($("#s12-c3"), k.word(seg, "page") + 0.05, 0.55);
    const z = k.word(seg, "zero");
    tl.fromTo([$("#s12-o3"), $("#s12-t3")], { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, z - 0.25);
    k.strike([$("#s12-u2"), $("#s12-u3")], z - 0.05, 0.4, 0.12);
    k.counter(z - 0.05, "EMAILS ON THE PAGE", 0, 0.6);
  },
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.word("local") - 0.15, vol: 0.28 },
      { name: "keys", at: ctx.word("address") + 0.15, vol: 0.24 },
      { name: "tick", at: ctx.word("zero") - 0.05, vol: 0.28 },
    ];
  },
};
