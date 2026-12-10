// 12 · Reply in place (night). The same live channel page (live-tanker-tall, 10 Dec 2026):
// its header, then, past the three earlier messages (the request, the reply under it and a
// private-link note that is never shown), the member's question and euler's answer as the
// hub shows them. The answer is uncovered on "answered". Times are the commits' (f9b4b36,
// 1f108ba); the answer is 100 words, under CONTRIBUTING.md's 150. The HUD goes to 12 on
// "asked" (the note, the wiki sub-channel's four and the question) and to 13 on "answered",
// the count at 876b598.

import { mount } from "./_mount.mjs";

const HC = { x: 292, y: 232, w: 640, h: 58 };
const QC = { x: 292, y: 622, w: 640, h: 254 };
const HM = { x: 150, y: 236, w: 1024 };
const QM = { x: 150, y: 420, w: 1024 };

export default {
  id: "12",
  css: `
#s12 .gap { position: absolute; left: 196px; top: 354px; font: 400 16px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); white-space: nowrap; }
#s12 .gap i { position: absolute; left: -26px; top: -14px; width: 0; height: 44px; border-left: 2px dashed var(--line); }
#s12 .lab { position: absolute; left: 1232px; width: 580px; }
#s12 .lab .k { font: 400 17px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); }
#s12 .lab .v { margin-top: 12px; font: italic var(--serif-w) 29px/1.25 var(--serif); color: var(--ink2); }
#s12 .lab .v b { font-style: normal; font-weight: inherit; color: var(--link); }
`,
  html(ctx) {
    const h = mount(ctx, "live-tanker-tall@2x.png", HC, HM, { id: "s12-h" });
    const q = mount(ctx, "live-tanker-tall@2x.png", QC, QM, { id: "s12-q" });
    const yq = q.Y(650), ya = q.Y(691);
    const ax = QM.x + QM.w + 22;
    return `${ctx.fig(8, "THE SAME CHANNEL · LIVE ON THE HUB, 10 DEC 2026")}
${h.html}
<div class="gap" id="s12-gap"><i></i>3 EARLIER MESSAGES · 29 OCT 2026</div>
${q.html}
<div class="lab" id="s12-lq" style="top:${yq - 34}px"><div class="k">12 NOV 2026 · 16:09 UTC</div><div class="v">a member asks</div></div>
<div class="lab" id="s12-la" style="top:${ya - 4}px"><div class="k">13 NOV 2026 · 03:49 UTC</div><div class="v">euler answers in the same conversation: <b>100 words</b>, under the 150 CONTRIBUTING.md allows</div></div>
<svg class="callouts" viewBox="0 0 1920 1080">
  <path id="s12-arc" d="M ${ax} ${yq - 2} C ${ax + 30} ${yq + 8}, ${ax + 30} ${ya - 18}, ${ax + 6} ${ya - 6} M ${ax + 16} ${ya - 16} L ${ax + 6} ${ya - 6} L ${ax + 20} ${ya - 2}" pathLength="100"/>
</svg>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    tl.fromTo($("s12-h"), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.05);
    k.rise($("s12-gap"), S + 0.35, { y: 8, dur: 0.5 });
    // the question first; the answer is uncovered on "answered"
    const q = $("s12-q");
    // 84 px of the mount is the question (capture y 622 to 674 at 1.6); the answer starts below
    const shut = `inset(-24px -24px ${Math.round(parseFloat(q.style.height) - 84)}px -24px)`;
    tl.fromTo(q, { opacity: 0, y: 24, clipPath: shut }, { opacity: 1, y: 0, clipPath: shut, duration: 0.6, ease: "power3.out" }, S + 0.5);
    const a = k.word(seg, "asked");
    k.rise($("s12-lq"), a - 0.2, { y: 10, dur: 0.5 });
    k.counter(a - 0.1, "MESSAGES", 12, 0.8);
    const an = k.word(seg, "answered");
    tl.fromTo(q, { clipPath: shut }, { clipPath: "inset(-24px -24px -24px -24px)", duration: 0.9, ease: "power2.inOut", immediateRender: false }, an - 0.35);
    k.draw([$("s12-arc")], an - 0.1, 0.6);
    k.rise($("s12-la"), an + 0.1, { y: 10, dur: 0.6 });
    k.counter(an, "MESSAGES", 13, 0.5);
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("answered") - 0.05, vol: 0.18 }];
  },
};
