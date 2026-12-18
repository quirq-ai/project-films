// 15 · Ordinary files. The call's folder from the LOCAL RUN, listed and read in a terminal,
// as printed (owner and group hidden by -go; "…" marks the transcript's last three entries,
// left out). The listing lands on "ordinary files"; the sound, both tracks and the transcript
// are underlined on their words; on "plain text" a bar marks the transcript as read.

import { termCss, termCard } from "./_term.mjs";

const C = { x: 260, y: 206, w: 1400 };
const ID = "20261218-071257-c0ca";
const LINES = [
  ["c", `ls -lhgo recordings/${ID}`],
  ["o2", "total 1248"],
  ["o", "-rw-r--r--@ 1    209B Dec 18 07:15 log.txt"],
  ["o", "-rw-r--r--@ 1    250K Dec 18 07:13 media.m4a"],
  ["o", "-rw-r--r--@ 1    1.4K Dec 18 07:15 meta.json"],
  ["o", "-rw-r--r--@ 1    6.3K Dec 18 07:13 peaks.json"],
  ["o", "-rw-r--r--@ 1    346K Dec 18 07:13 tracks.webm"],
  ["o", "-rw-r--r--@ 1    716B Dec 18 07:15 transcript.json"],
  ["o", "-rw-r--r--@ 1    446B Dec 18 07:15 transcript.txt"],
  ["g", ""],
  ["c", `cat recordings/${ID}/transcript.txt`],
  ["o", "[0:01] You: Hi Theo, thanks for calling back. Are we still on for the garden cleanup?"],
  ["g", ""],
  ["o", "[0:06] Other side: We are, but I moved it to Saturday morning. Sunday looks like rain."],
  ["g", ""],
  ["o", "[0:11] You: Saturday is fine, what should I bring?"],
  ["m", "…"],
];

export default {
  id: "15",
  css: `${termCss("#s15", { font: 23, lh: 35, pad: 22, padX: 34 })}
#s15 .a-term { left: ${C.x}px; top: ${C.y}px; width: ${C.w}px; }
#s15 .bar-mark { position: absolute; left: ${C.x + 14}px; top: 654px; width: 4px; height: 141px; background: var(--link); border-radius: 2px; transform-origin: 50% 0; }
`,
  html(ctx) {
    const card = termCard(ctx, "s15", { label: "LOCAL RUN · THE DATA FOLDER", lines: LINES, under: { 3: "media.m4a", 6: "tracks.webm", 8: "transcript.txt" } });
    return `${ctx.fig(11, "THE CALL'S FOLDER · LOCAL RUN")}
<div class="term a-term" id="s15-t">${card}</div>
<div class="bar-mark" id="s15-bar"></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const ln = (a, b) => { const out = []; for (let i = a; i <= b; i++) { const e = $("#s15-l" + i); if (e) out.push(e); } return out; };
    tl.fromTo($("#s15-t"), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, S + 0.03);
    k.typeOn($("#s15-c0"), S + 0.15, 0.55);
    const files = Math.min(S + 0.8, k.word(seg, "ordinary") - 0.15);
    tl.fromTo(ln(1, 8), { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none", stagger: 0.08 }, files);
    const cat = files + 1.4;
    tl.fromTo(ln(9, 10), { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none" }, cat);
    k.typeOn($("#s15-c10"), cat + 0.05, 0.8);
    tl.fromTo(ln(11, 16), { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none", stagger: 0.08 }, cat + 0.9);
    k.strike($("#s15-u3"), k.word(seg, "sound") - 0.15, 0.45, 0);
    k.strike($("#s15-u6"), k.word(seg, "tracks") - 0.2, 0.45, 0);
    k.strike($("#s15-u8"), k.word(seg, "transcript") - 0.2, 0.45, 0);
    tl.fromTo($("#s15-bar"), { scaleY: 0, opacity: 0 }, { scaleY: 1, opacity: 1, duration: 0.6, ease: "power2.out" }, k.word(seg, "plain") - 0.2);
  },
  sfx(ctx) {
    const files = Math.min(ctx.seg.start + 0.8, ctx.word("ordinary") - 0.15);
    return [
      { name: "keys", at: ctx.seg.start + 0.15, vol: 0.18 },
      { name: "keys", at: files + 1.45, vol: 0.18 },
      { name: "page", at: ctx.word("plain") - 0.2, vol: 0.12 },
    ];
  },
};
