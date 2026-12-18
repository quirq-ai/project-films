// 10 · A speech model, fetched once. Three pieces of the LOCAL RUN: Options with Light chosen
// before the first transcript (left), the saved call's Transcript section with its own words
// about the download (right), and, filling its empty place on "fetches", the page getting the
// model. Underlines land on "Whisper", "once" and "computer".

import { mount } from "./_mount.mjs";

const CROP_A = { x: 0, y: 756, w: 336, h: 212 };
const M_A = { x: 130, y: 290, w: 540 };
const CROP_B = { x: 382, y: 634, w: 664, h: 114 };
const M_B = { x: 760, y: 290, w: 1030 };
const CROP_C = { x: 382, y: 650, w: 664, h: 64 };
const M_C = { x: 760, y: 530, w: 1030 };

export default {
  id: "10",
  css: `
#s10 .slot { position: absolute; border: 2px dashed var(--line); border-radius: 6px; }
#s10 .note { position: absolute; left: 760px; top: 680px; font: 500 18px/1.5 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); white-space: nowrap; }
#s10 .note b { font-weight: 500; color: var(--link); }
#s10 .lbl { position: absolute; left: 130px; top: 676px; font: italic var(--serif-w) 30px/1.25 var(--serif); color: var(--ink2); width: 540px; }
`,
  html(ctx) {
    const a = mount(ctx, "options-light@2x.png", CROP_A, M_A, { id: "s10-a" });
    const b = mount(ctx, "saved@2x.png", CROP_B, M_B, { id: "s10-b" });
    const c = mount(ctx, "model-getting@2x.png", CROP_C, M_C, { id: "s10-c" });
    return `${ctx.fig(6, "THE SPEECH MODEL · LOCAL RUN")}
${a.html}
${b.html}
<div class="slot" id="s10-slot" style="left:${M_C.x}px;top:${M_C.y}px;width:${M_C.w}px;height:${c.h}px"></div>
${c.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <rect pathLength="100" id="s10-ring" x="${c.X(386)}" y="${c.Y(686)}" width="${c.X(586) - c.X(386)}" height="${c.Y(708) - c.Y(686)}" rx="8"/>
  <path pathLength="100" id="s10-u1" d="M${a.X(21)} ${a.Y(947)}L${a.X(140)} ${a.Y(947)}"/>
  <path pathLength="100" id="s10-u2" d="M${b.X(808)} ${b.Y(690)}L${b.X(1001)} ${b.Y(690)}"/>
  <path pathLength="100" id="s10-u3" d="M${b.X(575)} ${b.Y(690)}L${b.X(671)} ${b.Y(690)}"/>
</svg>
<div class="lbl" id="s10-lbl">Light, chosen under Options before the first transcript</div>
<div class="note" id="s10-note">MEASURED HERE: <b>486,212,372 BYTES</b>, ABOUT 73 S, ONCE</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s10-a"), { opacity: 0, x: -40 }, { opacity: 1, x: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s10-b"), { opacity: 0, x: 40 }, { opacity: 1, x: 0, duration: 0.8, ease: "power3.out" }, S + 0.15);
    k.fade($("#s10-slot"), S + 0.3, 0.5);
    k.rise($("#s10-lbl"), S + 0.5, { y: 10, dur: 0.6 });
    const f = k.word(seg, "fetches") - 0.25;
    tl.fromTo($("#s10-c"), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, f);
    tl.to($("#s10-slot"), { opacity: 0, duration: 0.3, ease: "none" }, f + 0.3);
    k.draw([$("#s10-ring")], f + 0.4, 0.5, 0, "power2.inOut");
    k.rise($("#s10-note"), f + 0.6, { y: 10, dur: 0.5 });
    k.draw([$("#s10-u1")], k.word(seg, "Whisper") - 0.2, 0.5, 0, "power2.out");
    k.draw([$("#s10-u2")], k.word(seg, "once") - 0.3, 0.6, 0, "power2.out");
    k.draw([$("#s10-u3")], k.word(seg, "computer") - 0.3, 0.45, 0, "power2.out");
  },
  sfx(ctx) {
    return [
      { name: "page", at: ctx.word("fetches") - 0.25, vol: 0.14 },
      { name: "pencil", at: ctx.word("Whisper") - 0.2, vol: 0.12 },
      { name: "pencil", at: ctx.word("once") - 0.3, vol: 0.12 },
    ];
  },
};
