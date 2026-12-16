// 05 · Into the tea shop. From outside, nobody can say who is at work. The front swings away: a plain
// screen on a desk, and beside it a printer that keeps the log, one line for every step. Below, the
// folder's own path turns into the name of the place where that log is kept: every slash a hyphen.
import { withKit } from "./_motion.mjs";
import { cutLine, log, paperCss } from "./_papers.mjs";
import { CUT } from "./_lines.mjs";
import { square, squareCss } from "./_square.mjs";

const SL = `<em><u>/</u><b>-</b></em>`;
export default {
  id: "05",
  css: `${squareCss("#s05")}${paperCss("#s05")}
#s05 svg .in { fill: color-mix(in oklab, var(--ink) 5%, var(--bg)); }
#s05 .shop { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; }
/* while the square comes nearer its top fades out, so that it never runs over the chapter's name */
#s05 #s05-sq { --veil: 1; -webkit-mask-image: linear-gradient(to bottom, rgba(0,0,0,var(--veil)) 140px, #000 300px); mask-image: linear-gradient(to bottom, rgba(0,0,0,var(--veil)) 140px, #000 300px); }
#s05 .who { position: absolute; left: 190px; top: 664px; width: 311px; text-align: center; font: var(--display-w) 126px/1 var(--display); color: var(--ink); }
#s05 .ag { position: absolute; left: 238px; top: 590px; width: 163px; text-align: center; }
#s05 .ag i { display: block; font: italic var(--serif-w) 31px/1 var(--serif); color: var(--ink); }
#s05 .ag span { display: block; margin-top: 12px; font: 500 18px/1 "JetBrains Mono", monospace; color: var(--ink2); }
#s05 .lines { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: visible; }
#s05 .lines path { fill: none; stroke: var(--ink2); stroke-width: 1.4; stroke-dasharray: 100 110; }
#s05 .ff .r { height: 50px; font-size: 21px; }
#s05 .ff .rw { top: 50px; }
#s05 .ff::before, #s05 .ff::after { background-size: 28px 50px; background-position: 0 6px; }
#s05 .ff .r i { font-style: normal; color: var(--ink2); }
#s05 .wh { position: absolute; left: 800px; font: 400 18px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--ink2); white-space: nowrap; }
#s05 .pa { position: absolute; left: 1010px; font: 500 31px/1 "JetBrains Mono", monospace; color: var(--ink); white-space: pre; }
#s05 .pa s { text-decoration: none; color: var(--muted); font-weight: 400; }
#s05 .pa em { position: relative; display: inline-block; width: 18.6px; font-style: normal; }
#s05 .pa em u, #s05 .pa em b { position: absolute; left: 0; top: -25px; text-decoration: none; font-weight: 600; display: inline-block; }
#s05 .pa em b { color: var(--link); }
#s05 .pa em u { color: var(--ink); }
#s05 .oth { left: 800px; top: 786px; }`,
  html(ctx) {
    const row = (c, last) => cutLine(c, { last });
    return `${ctx.fig(3, "LOCAL RUN")}
<div class="ttl" id="s05-ttl">The agent keeps a log</div>
${square(ctx, "s05-sq")}
<div class="shop" id="s05-shop">${ctx.plate("inside")}
<div class="who" id="s05-who">?</div>
<div class="ag" id="s05-ag"><i>the agent</i><span>claude_code</span></div></div>
<svg class="lines" viewBox="0 0 1920 1080"><path id="s05-l0" pathLength="100" d="M662 766L798 282"/><path id="s05-l1" pathLength="100" d="M662 808L798 538"/></svg>
${log("s05-log", { x: 800, y: 282, w: 1002, h: 256, head: "THE AGENT'S LOG · 4 OF ITS 33 LINES, CUT", rows: [row(CUT.ask, 34), row(CUT.menu), row(CUT.style), row(CUT.edit)] })}
<div class="wh" id="s05-a" style="top:620px">YOUR FOLDER</div><div class="pa" id="s05-pa" style="top:611px">.../projects/tea-shop</div>
<div class="wh" id="s05-b" style="top:698px">ITS LOG</div><div class="pa" id="s05-pb" style="top:689px"><s>~/.claude/projects/</s>...${SL}projects${SL}tea-shop</div>
<div class="sm oth" id="s05-oth">CODEX WRITES YOUR FOLDER'S NAME IN ITS LOG.<br>OTHER AGENTS ARE SEEN WHEN STARTED FROM THE APP.</div>`;
  },
  motion: withKit(function (tl, S, T, k, seg, el, H, G, $, $$, w) {
    const sq = $("#s05-sq"), svg = $("#s05-sq svg"), can = w("agent") - 0.1, lg = w("log") - 0.15, ln = w("line") - 0.1, nm = w("name") - 0.1, wh = w("where");
    k.rise($("#s05-ttl"), S + 0.85, { y: 14, dur: 0.45 });
    // from the square down to the tea shop
    H.run((t) => {
      const p = H.s01(t, 0, 1.0), v = [0, 0, 1920, 1080].map((a, i) => a + ([1351, 342, 660, 371][i] - a) * p);
      svg.setAttribute("viewBox", v.map((x) => x.toFixed(2)).join(" "));
      H.look(sq, 308.8, 1 - H.s01(t, 0.1, 0.6));
    });
    tl.fromTo(sq, { "--veil": 1 }, { "--veil": 0, duration: 0.3, ease: "none" }, S + 0.05);
    tl.fromTo(sq, { opacity: 1 }, { opacity: 0, duration: 0.35, ease: "none" }, S + 0.58);
    tl.fromTo($("#s05-shop"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, S + 0.6);
    tl.fromTo($("#s05-shop"), { x: 540 }, { x: 0, duration: 0.9, ease: "power3.inOut" }, S + lg - 1.0);
    // nobody can say who is in there
    k.pop($("#s05-who"), S + w("say") - 0.1, { from: 0.5 });
    H.to($("#s05-who"), { opacity: 1 }, { opacity: 0 }, S + can - 0.15, 0.2, "none");
    // the front swings away
    tl.fromTo($(".K-front"), { scaleX: 1, svgOrigin: "168 600" }, { scaleX: 0.03, svgOrigin: "168 600", duration: 0.7, ease: "power2.inOut" }, S + can);
    tl.fromTo($(".K-front"), { opacity: 1 }, { opacity: 0, duration: 0.15, ease: "none" }, S + can + 0.6);
    tl.fromTo($(".K-paper"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, S + lg - 0.5);
    k.draw(k.$$("path", $(".K-paper")), S + lg - 0.45, 0.7, 0.4);
    k.rise($("#s05-ag"), S + can + 0.45, { y: 10, dur: 0.4 });
    // the log, a line for every step
    k.draw([$("#s05-l0"), $("#s05-l1")], S + lg - 0.25, 0.4, 0);
    tl.fromTo($("#s05-log"), { opacity: 0, x: -60, scale: 0.92, transformOrigin: "0% 100%" }, { opacity: 1, x: 0, scale: 1, duration: 0.5, ease: "power3.out" }, S + lg - 0.15);
    H.wipe([0, 1, 2, 3].map((i) => $("#s05-log-r" + i + " span")), S + ln, 0.45, 0.42);
    tl.fromTo([0, 1, 2, 3].map((i) => $("#s05-log-r" + i + " i")), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none", stagger: 0.42 }, S + ln);
    // the name of the folder says where
    k.rise($("#s05-oth"), S + w("pick") - 0.1, { y: 10, dur: 0.5 });
    k.rise([$("#s05-a"), $("#s05-pa")], S + w("folder's") - 0.25, { y: 12, dur: 0.45 });
    k.rise([$("#s05-b"), $("#s05-pb")], S + nm + 0.05, { y: -34, dur: 0.5 });
    tl.fromTo($$("#s05-pb em u"), { rotation: 0, opacity: 1 }, { rotation: 62, opacity: 0, duration: 0.4, ease: "power2.in", stagger: 0.22, transformOrigin: "50% 50%" }, S + wh - 0.1);
    tl.fromTo($$("#s05-pb em b"), { rotation: -50, opacity: 0 }, { rotation: 0, opacity: 1, duration: 0.35, ease: "back.out(2)", stagger: 0.22, transformOrigin: "50% 50%" }, S + wh + 0.2);
  }),
  sfx(ctx) {
    const a = ctx.word("line") - 0.1;
    return [{ name: "page", at: ctx.word("agent") - 0.05, vol: 0.2 }, ...[0, 1, 2, 3].map((i) => ({ name: "keys", at: a + i * 0.42, vol: 0.12 })), { name: "tick", at: ctx.word("where") + 0.2, vol: 0.18 }, { name: "tick", at: ctx.word("where") + 0.42, vol: 0.18 }];
  },
};
