// 17 · Lent, not given. A library slip: the kettle is lent to the report, due back in ten seconds. No
// one says done, so it is overdue and goes out again, and Google still has it. On the report's page
// the same kettle, number 5,000, is there twice, and the report counts two.

import { base } from "./_mount.mjs";
import { billBox, billCss, billHtml } from "./_bill.mjs";
import { kettleArt } from "../../assets/plates/src/kettle-art.mjs";

const card = (id, x, y, more = "") => `<g id="${id}"><g transform="translate(${x} ${y})"><rect class="sf" width="150" height="130" rx="3"/><g class="num"><text x="12" y="25">5,000</text></g>${kettleArt(71, 117, 0.58, { w: 2.3, dw: 1.1 })}${more}</g></g>`;
const row = (i, y) => `<div class="cellt" id="s17-to${i}" style="left:160px;top:${y}px">the report</div><div class="cellt" id="s17-due${i}" style="left:400px;top:${y}px">in 10 s</div>`;

export default {
  id: "17",
  css: `${base("#s17")}${billCss("#s17")}
#s17 .h { position: absolute; font: var(--display-w) 58px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s17 .src { left: 400px; width: 342px; top: 262px; text-align: right; }
#s17 .thd { position: absolute; top: 498px; font: 500 16px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); white-space: nowrap; }
#s17 .cellt { position: absolute; font: var(--display-w) 46px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s17 .num text { font: 600 18px/1 "JetBrains Mono", monospace; letter-spacing: 1px; fill: var(--ink); stroke: none; }
#s17 .stamp { position: absolute; left: 584px; top: 545px; width: 158px; height: 46px; display: grid; place-items: center; border: 3.4px solid var(--ink); border-radius: 6px; font: 700 24px/1 "JetBrains Mono", monospace; letter-spacing: 3px; text-indent: 3px; color: var(--ink); background: var(--surface); }
#s17 .wh { position: absolute; left: 342px; top: 350px; font: var(--display-w) 66px/1 var(--display); color: var(--link); }
#s17 .kept { left: 344px; top: 428px; font-size: 27px; color: var(--link); }
#s17 .fine { left: 160px; top: 704px; width: 600px; font-size: 25px; }
#s17 .sold { left: 884px; top: 540px; font-size: 34px; color: var(--ink); }
#s17 .tot { position: absolute; left: 1100px; width: 150px; top: 512px; height: 150px; text-align: right; font: var(--display-w) 150px/1 var(--display); color: var(--ink); }
#s17 .tot span { position: absolute; right: 0; top: 0; }
#s17 .but { left: 884px; top: 590px; font-size: 27px; }
#s17 .run { left: 852px; top: 716px; width: 470px; font-size: 25px; }
`,
  html(ctx) {
    return `<svg class="over" viewBox="0 0 1920 1080"><rect class="sf" id="s17-sb" x="130" y="226" width="640" height="560" rx="6" stroke="none"/><rect class="sf" id="s17-pb" x="850" y="226" width="440" height="456" stroke="none"/>
<g id="s17-sl"><path class="dr" pathLength="100" d="M136 226H764Q770 226 770 232V780Q770 786 764 786H136Q130 786 130 780V232Q130 226 136 226"/><path class="dr d2" pathLength="100" stroke-width="1.5" d="M152 318H748"/><path class="dr d2" pathLength="100" stroke-width="1.5" d="M152 323H748"/><path class="dr d2" pathLength="100" stroke-width="1.5" d="M152 528H748"/><path class="dr d2" pathLength="100" stroke-width="1.2" d="M152 606H748"/><path class="dr d2" pathLength="100" stroke-width="1.2" d="M152 684H748"/><path class="dr d2" pathLength="100" stroke-width="1.2" d="M380 488V684"/><path class="dr d2" pathLength="100" stroke-width="1.2" d="M570 488V684"/></g>
<g id="s17-pl"><path class="dr" pathLength="100" d="M850 226H1290V682H850Z"/><path class="dr d2" pathLength="100" stroke-width="1.5" d="M872 318H1268"/><path class="dr d2" pathLength="100" stroke-width="1.5" d="M872 323H1268"/><path class="dr d2" pathLength="100" stroke-width="1.5" d="M872 500H1268"/></g>
<path class="dr" id="s17-go" pathLength="100" d="M782 408H838M826 397L838 408L826 419"/>
<path class="a" id="s17-t1" stroke-width="5" d="M402 596H550"/>
${card("s17-k0", 162, 342)}</svg>
<div class="h" id="s17-h" style="left:158px;top:248px">On loan</div><div class="lab src" id="s17-src">GOOGLE PUB/SUB</div>
<div class="h" id="s17-dr" style="left:884px;top:248px">Daily report</div>
<div class="wh" id="s17-wh">kettle</div><div class="note kept" id="s17-kept">still here, until someone says done</div>
<div class="thd" style="left:160px">LENT TO</div><div class="thd" style="left:400px">DUE BACK</div><div class="thd" style="left:590px">DONE?</div>
${row(1, 544)}${row(2, 622)}
<div class="stamp" id="s17-st">OVERDUE</div>
<div class="note fine" id="s17-fast">the ten seconds are shown 4 times faster</div><div class="note fine" id="s17-fine">10 s is the default. Google&rsquo;s own libraries<br>keep renewing the loan, for up to an hour.</div>
<div class="note sold" id="s17-sold">kettles sold</div><div class="tot"><span id="s17-n1">1</span><span class="acc" id="s17-n2">2</span></div>
<div class="note but" id="s17-but">the shop sold one</div>
<div class="note run" id="s17-run">The same rule run here, in Redis Streams:<br>the kettle was handed over 2 times.</div>
<svg class="over" viewBox="0 0 1920 1080">${card("s17-k1", 162, 342)}${card("s17-k2", 162, 342)}</svg>
${billBox(billHtml("s17", { held: [["Google", "until someone says done"]], paid: ["you"], amounts: ["a sale counted twice"], hands: { b1: "bare", b2: "bare" }, ask: [false, true] }))}
${ctx.fig(14, "FROM THE SOURCE, GOOGLE'S DOCS")}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    k.counter(S, "TIMES THE KETTLE WENT OUT", 0, 0.1);
    k.fade($(".fig"), S, 0.4);
    // the slip, with the kettle clipped to it, and the report's page
    k.fade([$("#s17-sb"), $("#s17-pb")], S, 0.4);
    k.draw($$("#s17-sl path"), S + 0.02, 0.55, 0.4);
    k.draw($$("#s17-pl path"), S + 0.2, 0.55, 0.3);
    k.rise([$("#s17-h"), $("#s17-dr")], S + 0.2, { y: 14, dur: 0.4, stagger: 0.15 });
    k.fade([$("#s17-src"), ...$$(".thd")], S + 0.45, 0.4);
    k.fade($("#s17-k0"), S + 0.3, 0.35);
    k.rise($("#s17-wh"), S + 0.5, { y: 12, dur: 0.4 });
    const bill = $("#s17-bill");
    tl.fromTo(bill, { rotation: -2.4 }, { rotation: 0, duration: 1.5, ease: "elastic.out(1,0.36)" }, S);
    // a copy goes over to the report; the kettle itself stays on the slip
    const lend = (id, t, x) => {
      const c = $(id);
      tl.fromTo(c, { opacity: 0 }, { opacity: 1, duration: 0.04, ease: "none" }, t);
      tl.fromTo(c, { x: 0 }, { x, duration: 0.72, ease: "power2.inOut" }, t);
      tl.fromTo(c, { y: 0 }, { y: -46, duration: 0.36, ease: "sine.out" }, t);
      tl.fromTo(c, { y: -46 }, { y: 0, duration: 0.36, ease: "sine.in", immediateRender: false }, t + 0.36);
    };
    const a = w("lends"), b = w("again") - 0.42;
    k.draw([$("#s17-go")], a - 0.3, 0.4, 0);
    lend("#s17-k1", a - 0.1, 743);
    tl.fromTo($("#s17-k0"), { opacity: 1 }, { opacity: 0.34, duration: 0.3, ease: "none", immediateRender: false }, a);
    k.rise($("#s17-to1"), a + 0.05, { y: 10, dur: 0.35 });
    k.rise($("#s17-due1"), a + 0.4, { y: 10, dur: 0.35 });
    k.counter(a + 0.4, "TIMES THE KETTLE WENT OUT", 1, 0.3);
    // ten seconds run out, in two and a half, and nobody has said done
    const due = w("time");
    tl.fromTo($("#s17-t1"), { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none" }, a + 0.45);
    tl.fromTo($("#s17-t1"), { scaleX: 1, transformOrigin: "0% 50%" }, { scaleX: 0.001, duration: 2.5, ease: "none" }, due - 2.5);
    k.rise($("#s17-fast"), a + 0.45, { y: 8, dur: 0.35 });
    tl.fromTo($("#s17-fast"), { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, due + 0.1);
    tl.fromTo($("#s17-t1"), { opacity: 1 }, { opacity: 0, duration: 0.05, ease: "none", immediateRender: false }, due);
    tl.fromTo($("#s17-st"), { opacity: 0 }, { opacity: 1, duration: 0.06, ease: "none" }, due + 0.02);
    tl.fromTo($("#s17-st"), { scale: 1.9, rotation: -2 }, { scale: 1, rotation: -7, duration: 0.2, ease: "power3.in" }, due + 0.02);
    k.rise($("#s17-fine"), due + 0.35, { y: 8, dur: 0.4 });
    // so it goes out again
    lend("#s17-k2", b, 923);
    k.rise($("#s17-to2"), b + 0.15, { y: 10, dur: 0.35 });
    k.rise($("#s17-due2"), b + 0.4, { y: 10, dur: 0.35 });
    k.counter(b + 0.4, "TIMES THE KETTLE WENT OUT", 2, 0.3);
    k.rise($("#s17-run"), b + 0.85, { y: 10, dur: 0.4 });
    // nothing is lost
    const l = w("lost") - 0.12;
    tl.fromTo($("#s17-k0"), { opacity: 0.34 }, { opacity: 1, duration: 0.25, ease: "none", immediateRender: false }, l);
    tl.fromTo($("#s17-k0"), { scale: 1, transformOrigin: "50% 100%" }, { scale: 1.07, duration: 0.16, ease: "power2.out" }, l);
    tl.fromTo($("#s17-k0"), { scale: 1.07 }, { scale: 1, duration: 0.5, ease: "elastic.out(1,0.5)", immediateRender: false }, l + 0.16);
    k.rise($("#s17-kept"), l + 0.05, { y: 8, dur: 0.4 });
    // but the report may count it twice
    const c1 = w("count") - 0.1, c2 = w("twice") - 0.1;
    k.rise($("#s17-sold"), c1 - 0.25, { y: 10, dur: 0.4 });
    tl.fromTo($("#s17-n1"), { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.35, ease: "power3.out" }, c1);
    tl.fromTo($("#s17-n1"), { opacity: 1, y: 0 }, { opacity: 0, y: -46, duration: 0.22, ease: "power2.in", immediateRender: false }, c2 - 0.12);
    tl.fromTo($("#s17-n2"), { opacity: 0, y: 46 }, { opacity: 1, y: 0, duration: 0.4, ease: "back.out(1.6)" }, c2);
    k.rise($("#s17-but"), c1 + 0.05, { y: 8, dur: 0.35 });
    // and that is the bill
    const p = c2 + 0.1;
    tl.fromTo($("#s17-b2"), { opacity: 1 }, { opacity: 0, duration: 0.15, ease: "none" }, p - 0.1);
    k.rise([$("#s17-p0"), $("#s17-a0")], p, { y: 12, dur: 0.35, stagger: 0.1 });
    tl.fromTo($$(".hd-b1, .hd-b2"), { y: 200, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: "power3.out", stagger: 0.03 }, p);
    k.pulseMeter(c2, 1.2);
  },
  sfx(ctx) {
    const w = ctx.word, s = ctx.seg.start;
    return [
      { name: "pencil", at: s + 0.1, vol: 0.16 }, { name: "page", at: w("lends"), vol: 0.3 }, { name: "seal", at: w("time") + 0.18, vol: 0.34 }, { name: "page", at: w("again") - 0.2, vol: 0.3 },
      { name: "tick", at: w("lost"), vol: 0.24 }, { name: "tick", at: w("count"), vol: 0.22 }, { name: "bell", at: w("twice"), vol: 0.2 }, { name: "page", at: w("twice") + 0.12, vol: 0.26 },
    ];
  },
};
