// 08 · One change, twice, in the same type: its line in the agent's log, 1,596 bytes with the whole
// menu in it, and its line in the watcher's notes, 232 bytes. When, what and which file are taken out
// of the first and stand in the second. The menu's words stay behind. Every letter is the lab's own.
import { LINE, NOTE, CUT } from "./_lines.mjs";
import { withKit } from "./_motion.mjs";
import { paperCss } from "./_papers.mjs";

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const line = LINE.map(([k, v]) => (k === "x" ? `<s>${"/".repeat(v)}</s>` : k === "m" ? esc(v) : `<span class="${k}">${esc(v)}</span>`)).join("");
const note = esc(NOTE)
  .replace('"ts": "2026-12-16T04:26:52.038Z"', '<span class="t">$&</span>')
  .replace('"type": "file.created"', '<span class="n">$&</span>')
  .replace('"path": "menu.html"', '<span class="f">$&</span>');
const short = (c) => `{... ${c.cut.slice(0, -1).map(esc).join(" ... ")}${c.cut.length > 1 ? " ... " : ""}<b>${esc(c.cut[c.cut.length - 1])}</b> ...}`;

export default {
  id: "08",
  css: `${paperCss("#s08")}
#s08 .ttl { position: absolute; left: 118px; top: 194px; font: var(--display-w) 56px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s08 .pg { position: absolute; left: 118px; width: 1420px; }
#s08 .ff .ph { left: 46px; }
#s08 .out { position: absolute; right: 48px; top: 14px; font: 400 18px/1 "JetBrains Mono", monospace; letter-spacing: 0; color: var(--ink2); white-space: nowrap; }
#s08 .out s { text-decoration: none; background: color-mix(in oklab, var(--ink) 9%, transparent); color: var(--muted); }
#s08 .ff .r { height: 36px; font-size: 18px; padding-left: 17px; letter-spacing: 0; }
#s08 .ff .rw { top: 42px; }
#s08 .ff .r b { color: var(--muted); font-weight: 500; }
#s08 .ff .r:nth-child(odd) { background: none; }
#s08 .ff .r:nth-child(2) { background: color-mix(in oklab, var(--ink) 4%, transparent); }
#s08 .ff::before, #s08 .ff::after { background-size: 28px 36px; }
#s08 .full { position: relative; width: 1329px; margin: 8px 0 0 17px; font: 400 18px/27px "JetBrains Mono", monospace; letter-spacing: 0; color: var(--muted); white-space: pre-wrap; word-break: break-all; line-break: anywhere; }
#s08 .full s { text-decoration: none; background: color-mix(in oklab, var(--ink) 9%, transparent); }
#s08 .nb .full { margin-top: 2px; color: var(--link); }
/* --m: a piece is named (0 to 1); --u: a line under it */
#s08 .ff b, #s08 .full span { --m: 0; --u: 0; border-radius: 3px; }
#s08 .ff .r b, #s08 .full .w, #s08 .full .c { color: color-mix(in oklab, var(--ink) calc(var(--m) * 100%), var(--muted)); text-decoration: underline; text-decoration-thickness: 2.5px; text-underline-offset: 4px; text-decoration-color: color-mix(in oklab, var(--ink) calc(var(--u) * 100%), transparent); }
#s08 .full .w { background: color-mix(in oklab, var(--ink) calc(var(--m) * 14%), transparent); font-weight: 600; }
#s08 .full .c { text-decoration: none; }
#s08 .ff .t, #s08 .ff .n, #s08 .ff .f { color: color-mix(in oklab, var(--link) calc(var(--m) * 100%), var(--muted)); background: color-mix(in oklab, var(--link) calc(var(--m) * 16%), transparent); }
#s08 .nb .t, #s08 .nb .n, #s08 .nb .f { background: color-mix(in oklab, var(--link) calc(var(--m) * 18%), transparent); }
#s08 .num { position: absolute; left: 1572px; width: 240px; }
#s08 .num b { display: block; font: var(--display-w) 92px/1 var(--display); color: var(--ink); font-variant-numeric: tabular-nums; }
#s08 .num span { display: block; margin-top: 8px; font: 400 18px/1.4 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--ink2); white-space: nowrap; }
#s08 .num.b b { color: var(--link); }
#s08 .lab { position: absolute; left: 1572px; font: italic var(--serif-w) 30px/1.15 var(--serif); color: var(--ink); white-space: nowrap; }
#s08 .lab::before { content: ""; position: absolute; left: -30px; top: 17px; width: 22px; height: 2px; background: var(--ink); }
#s08 .exc { position: absolute; right: 118px; top: 206px; text-align: right; font: 400 18px/1.5 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--ink); white-space: nowrap; }`,
  html(ctx) {
    return `${ctx.fig(5, "LOCAL RUN · THE SAME CHANGE, TWICE")}
<div class="ttl" id="s08-ttl">Short notes, and none of the words</div>
<div class="ff pg" id="s08-log" style="top:268px;height:486px"><div class="ph">THE AGENT'S LOG</div><div class="out"><s>//////</s> LEFT OUT: A PATH ON THIS MAC, A MODEL'S NAME</div><div class="rw">
<div class="r" id="s08-q"><span>${short(CUT.ask)}</span></div><div class="r" id="s08-a"><span>${short(CUT.done)}</span></div>
<div class="full" id="s08-full">${line}</div></div></div>
<div class="lab" id="s08-l0" style="top:305px">your words</div>
<div class="lab" id="s08-l1" style="top:344px">its own answers</div>
<div class="lab" id="s08-l2" style="top:438px">what it put<br>in your files</div>
<div class="num" id="s08-n0" style="top:566px"><b data-layout-allow-overlap>1,596</b><span data-layout-allow-overlap>BYTES</span></div>
<div class="nb pg" id="s08-note" style="top:768px;height:108px"><div class="ph">THE WATCHER'S NOTES</div><div class="rw" style="top:42px"><div class="full" id="s08-nt">${note}</div></div></div>
<div class="num b" id="s08-n1" style="top:772px"><b data-layout-allow-overlap>232</b><span data-layout-allow-overlap>BYTES</span></div>
<div class="exc" id="s08-exc">ELSEWHERE, THE APP'S COST COUNTER, A SEPARATE PART,<br>KEEPS YOUR FIRST MESSAGE AS A TITLE.</div>`;
  },
  motion: withKit(function (tl, S, T, k, seg, el, H, G, $, $$, w) {
    k.rise($("#s08-ttl"), S + 0.1, { y: 14, dur: 0.5 });
    tl.fromTo($("#s08-log"), { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.1);
    H.wipe([$("#s08-q span"), $("#s08-a span")], S + 0.4, 0.5, 0.15);
    tl.fromTo($("#s08-full"), { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 -1% 0)", duration: 1.1, ease: "none" }, S + 0.5);
    k.rise($("#s08-n0"), S + 1.5, { y: 14, dur: 0.5 });
    // an empty page waits for the notes
    tl.fromTo($("#s08-note"), { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, S + 0.5);
    // a light tone behind a piece as it is named: ink in the log, blue where the watcher takes it
    const tone = (els, at, v, dur) => tl.fromTo(els, { "--m": 0 }, { "--m": v, duration: dur || 0.35, ease: "power2.out" }, at);
    tone($$("#s08-q b"), S + w("words") - 0.15, 1);
    k.rise($("#s08-l0"), S + w("words") - 0.15, { y: 8, dur: 0.35 });
    tone($$("#s08-a b"), S + w("answers") - 0.15, 1);
    k.rise($("#s08-l1"), S + w("answers") - 0.15, { y: 8, dur: 0.35 });
    tone($$("#s08-full .w, #s08-full .c"), S + w("everything") - 0.05, 1, 0.6);
    k.rise($("#s08-l2"), S + w("everything") + 0.1, { y: 8, dur: 0.35 });
    // the note is written
    H.wipe([$("#s08-nt")], S + w("notes") - 0.15, 0.9);
    k.rise($("#s08-n1"), S + w("short") - 0.1, { y: 14, dur: 0.45 });
    [["t", w("when")], ["n", w("done") - 0.25], ["f", w("file") - 0.05]].forEach(([c, at]) => {
      tone($$("#s08-full ." + c + ", #s08-nt ." + c), S + at - 0.1, 1);
    });
    // none of the words
    tl.fromTo($$("#s08-full .w, #s08-q b, #s08-a b"), { "--u": 0 }, { "--u": 1, duration: 0.5, ease: "power2.inOut" }, S + w("None") - 0.05);
    k.rise($("#s08-exc"), S + w("None") + 0.1, { y: 8, dur: 0.4 });
  }),
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("notes") - 0.1, vol: 0.22 }, { name: "tick", at: ctx.word("when") - 0.05, vol: 0.18 }, { name: "tick", at: ctx.word("done") - 0.3, vol: 0.18 }, { name: "tick", at: ctx.word("file") - 0.1, vol: 0.18 }];
  },
};
