// 04 · One file. The template's own company.json, character for character as it ships
// (bde14c3; Aster Labs and aster.example are its made-up example). On "ID" the other settings
// dim and the ID is underlined (README.md:30); on "names" the node's two names are bracketed
// (README.md:33); on "certificate" a plaque says what carries them (README.md:41: "every
// certificate and every record carries them"); on "never" three padlocks click shut and the
// last label lands (README.md:41; chat:67-81 refuses a changed ID or name).

import { termBody, termCss, bar, geometry } from "./_term.mjs";

const JSON_LINES = [
  "{",
  '  "name": "Aster Labs",',
  '  "id": "aster.example",',
  '  "color": "#6c5ce7",',
  '  "hosts": {',
  '    "chat": "chat.aster.example",',
  '    "peer": "peer.aster.example",',
  '    "orderer": "orderer.aster.example"',
  "  },",
  '  "admin": {',
  '    "handle": "alice",',
  '    "name": "Alice Ahn",',
  '    "title": "Founder"',
  "  },",
  '  "listen": {',
  '    "address": "127.0.0.1",',
  '    "port": 8080',
  "  },",
  '  "images": "ghcr.io/quirq-ai/fabric-chat",',
  '  "release": "0.3.0"',
  "}",
];
const LINES = JSON_LINES.map((s) => ["o", s]);
const FIXED = [2, 6, 7];
const TM = { x: 150, y: 206, w: 650, lh: 27, pad: 18, gap: 10 };
const { top, mid, H } = geometry(TM, LINES);
const BX = TM.x + TM.w + 16;
const LX = BX + 54;

export default {
  id: "04",
  css: `${termCss("#s04", { font: 20, lh: TM.lh, pad: TM.pad, padX: 28 })}
#s04 .term { left: ${TM.x}px; top: ${TM.y}px; width: ${TM.w}px; height: ${H}px; }
#s04 .lab { left: ${LX}px; }
#s04 .lock { position: absolute; left: ${TM.x + TM.w - 52}px; width: 22px; height: 26px; }
#s04 .lock svg { width: 22px; height: 26px; overflow: visible; stroke: var(--link); stroke-width: 2.2; fill: none; stroke-linecap: round; stroke-linejoin: round; }
#s04 .plq { position: absolute; left: ${LX}px; display: flex; align-items: center; gap: 18px; }
#s04 .plq svg { width: 46px; height: 38px; stroke: var(--link); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; flex: none; }
#s04 .plq .callout-label { position: static; }
`,
  html(ctx) {
    const lock = (i) => `<div class="lock" id="s04-k${i}" style="top:${Math.round(mid(i) - 15)}px"><svg viewBox="0 0 22 26"><path class="shk" d="M5 11V7.5a6 6 0 0 1 12 0V11"/><rect x="2" y="11" width="18" height="13" rx="3"/><path d="M11 16v3"/></svg></div>`;
    const cert = `<svg viewBox="0 0 46 38"><rect x="1.5" y="1.5" width="38" height="27" rx="3"/><path d="M8 9h20M8 15h12"/><circle cx="34" cy="25" r="6.5"/><path d="M30.5 30.5 29 36.5M37.5 30.5 39 36.5"/></svg>`;
    const yA = mid(2), yB = Math.round((mid(6) + mid(7)) / 2);
    const yC = mid(11), yD = mid(14);
    return `${ctx.fig(1, "company.json · THE ONE FILE A COMPANY FILLS IN")}
<div class="term" id="s04-term">${bar("company.json · <b>AS THE TEMPLATE SHIPS IT</b>")}<div class="body">${termBody(ctx, "s04", LINES, { 2: "aster.example", 6: "peer.aster.example", 7: "orderer.aster.example" })}</div></div>
${FIXED.map(lock).join("")}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <path pathLength="100" id="s04-kA" d="M${BX - 8} ${yA}H${BX + 42}"/>
  <path pathLength="100" id="s04-bB" d="M${BX - 8} ${top(6) + 5}H${BX}V${top(7) + TM.lh - 5}H${BX - 8}"/><path pathLength="100" id="s04-kB" d="M${BX + 4} ${yB}H${BX + 42}"/>
  <path pathLength="100" id="s04-vC" d="M${BX + 22} ${yB + 4}V${yC}H${LX - 12}"/>
</svg>
<div class="callout-label lab" id="s04-nA" style="top:${yA - 18}px">the company's ID: a domain it owns</div>
<div class="callout-label lab" id="s04-nB" style="top:${yB - 18}px">the names other nodes reach it by</div>
<div class="plq" id="s04-nC" style="top:${yC - 22}px">${cert}<span class="callout-label">every certificate and record carries them</span></div>
<div class="callout-label lab" id="s04-nD" style="top:${yD - 18}px">so they never change: ./chat up refuses</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const L = (i) => $("#s04-l" + i);
    tl.fromTo($("#s04-term"), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.03);
    tl.fromTo($("#s04-term"), { scale: 1 }, { scale: 1.01, duration: T, ease: "none", transformOrigin: "30% 40%" }, S);
    // the other settings step back on "ID"
    // self-contained (the motion runs in the page): company.json has 21 lines; 2, 6, 7 stay lit
    const FIXED = [2, 6, 7];
    const id = k.word(seg, "ID");
    const rest = Array.from({ length: 21 }, (_, i) => i).filter((i) => !FIXED.includes(i)).map(L);
    tl.fromTo(rest, { opacity: 1 }, { opacity: 0.32, duration: 0.5, ease: "power1.inOut", immediateRender: false }, id - 0.3);
    k.strike($("#s04-u2"), id - 0.05, 0.45, 0);
    k.draw([$("#s04-kA")], id + 0.15, 0.3, 0, "power2.out");
    k.rise($("#s04-nA"), id + 0.3, { y: 8, dur: 0.5 });
    const nm = k.word(seg, "names");
    k.strike([$("#s04-u6"), $("#s04-u7")], nm - 0.3, 0.45, 0.12);
    k.draw([$("#s04-bB"), $("#s04-kB")], nm + 0.05, 0.4, 0.2, "power2.inOut");
    k.rise($("#s04-nB"), nm + 0.3, { y: 8, dur: 0.5 });
    const cert = k.word(seg, "certificate");
    k.draw([$("#s04-vC")], cert - 0.35, 0.4, 0, "power2.out");
    k.rise($("#s04-nC"), cert - 0.1, { y: 10, dur: 0.55 });
    const nv = k.word(seg, "never");
    FIXED.forEach((i, j) => {
      const lk = $("#s04-k" + i);
      k.pop(lk, nv - 0.2 + j * 0.12, { from: 0.4, dur: 0.45 });
      tl.fromTo(lk.querySelector(".shk"), { y: -4 }, { y: 0, duration: 0.18, ease: "power2.in" }, nv + 0.15 + j * 0.12);
    });
    k.rise($("#s04-nD"), nv + 0.2, { y: 8, dur: 0.5 });
  },
  sfx(ctx) {
    return [{ name: "lock", at: ctx.word("never") + 0.3, vol: 0.3 }];
  },
};
