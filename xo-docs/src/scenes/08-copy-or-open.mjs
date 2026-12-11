// 08 · Copy or open (night). FIG. 4: the Glossary guide live in the site's dark mode, signed
// out, with its "Open" menu clicked (11 Dec 2026). Both buttons are boxed on "buttons", the
// copy button is named on "copy" and the menu on "open"; the three chats the line names are
// ringed on their words. The caption block counts the pages that carry the two buttons: 135 of
// the 136 guide pages (all but the guides home, src/app/docs/[[...slug]]/page.tsx:28-62). The
// crop stops above the glossary's second row, which names a private repository.

import { mount } from "./_kit.mjs";

const CROP = { x: 300, y: 96, w: 996, h: 510 };
const M = { x: 665, y: 250, w: 1145 };

export default {
  id: "08",
  css: `
#s08 .cap { width: 500px; }
#s08 .cap-line { max-width: 500px; }
#s08 .callout-label { text-align: right; }
`,
  html(ctx) {
    const m = mount(ctx, "glossary-open-dark@2x.png", CROP, M, { id: "s08-m" });
    const { X, Y } = m;
    const box = (id, x0, y0, x1, y1, r = 8) => `<rect pathLength="100" id="${id}" x="${X(x0)}" y="${Y(y0)}" width="${X(x1) - X(x0)}" height="${Y(y1) - Y(y0)}" rx="${r}"/>`;
    // the two buttons (1x): Copy Markdown 316 to 446, Open 455 to 525, y 214 to 243
    const b1 = box("s08-b1", 313, 211, 449, 246);
    const b2 = box("s08-b2", 452, 211, 528, 246);
    // the menu's rows (1x x 379 to 601): ChatGPT y 311, Claude 347, Cursor 383
    const row = (id, y) => box(id, 379, y - 16, 601, y + 16, 7);
    const rows = row("s08-gpt", 311) + row("s08-cl", 347) + row("s08-cu", 383);
    // labels at the left, each with a leader to what it names
    const ly1 = Y(228), ly2 = Y(342);
    const lead1 = `<path pathLength="100" id="s08-k1" d="M${M.x - 52} ${ly1}L${X(309)} ${ly1}"/>`;
    const lead2 = `<path pathLength="100" id="s08-k2" d="M${M.x - 52} ${ly2}L${X(367)} ${ly2}"/>`;
    return `${ctx.fig(4, "COPY OR OPEN · THE GLOSSARY, LIVE, DARK, 11 DEC 2026")}
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">${b1}${b2}${rows}${lead1}${lead2}</svg>
<div class="callout-label" id="s08-l1" style="right:${1920 - (M.x - 62)}px;top:${ly1 - 18}px">copy it as markdown</div>
<div class="callout-label" id="s08-l2" style="right:${1920 - (M.x - 62)}px;top:${ly2 - 18}px">or open it in a chat</div>
${ctx.cap("s08c", { big: "135", unit: "OF 136", title: "Copy or open", line: "every guide page but the home" })}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s08-m"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    k.camera($("#s08-m-cam"), S, T, { from: { scale: 1.03, x: 0, y: 8 }, mid: { scale: 1, x: 0, y: 0 }, to: { scale: 1, x: 0, y: 0 }, settle: 1.1 });
    // "two buttons": both boxed; the caption block counts the pages that have them
    const two = k.word(seg, "two") - 0.1;
    k.draw([$("#s08-b1"), $("#s08-b2")], two, 0.55, 0.25, "power2.inOut");
    k.capBlock("s08c", two - 0.1);
    k.countUp($("#s08c-big"), two, 0.9, 0, 135);
    // "copy ... markdown": the copy button named; the HUD turns to the markdown count
    const copy = k.word(seg, "copy") - 0.1;
    k.draw([$("#s08-k1")], copy, 0.4, 0, "power1.out");
    k.rise($("#s08-l1"), copy + 0.1, { y: 10, dur: 0.45 });
    k.counter(k.word(seg, "markdown") - 0.2, "AS MARKDOWN", 136, 1.0);
    // "open ... Claude, ChatGPT or Cursor": the menu named, the three rows ringed in turn
    const open = k.word(seg, "open") - 0.1;
    k.draw([$("#s08-k2")], open, 0.45, 0, "power1.out");
    k.rise($("#s08-l2"), open + 0.1, { y: 10, dur: 0.45 });
    k.draw([$("#s08-cl")], k.word(seg, "Claude") - 0.15, 0.5, 0, "power2.inOut");
    k.draw([$("#s08-gpt")], k.word(seg, "ChatGPT") - 0.15, 0.5, 0, "power2.inOut");
    k.draw([$("#s08-cu")], k.word(seg, "Cursor") - 0.15, 0.5, 0, "power2.inOut");
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("two"), vol: 0.16 },
      { name: "page", at: ctx.word("copy") - 0.05, vol: 0.12 },
    ];
  },
};
