// The page itself (lab/page.html), shared by frames 01 to 03: its text in two sheets on the left,
// what Chrome makes of it on the right. Frame 03 takes both to the two ends of the workshop.

// The picture is 960 by 720, 1.2 to a pixel of the page. Beside the text it stands at 1096, 300,
// scaled to 688 wide (01, 02 and the start of 03).
export const WORDS = { x: 120, y: 300, w: 820, h: 292 };
export const RULES = { x: 120, y: 614, w: 820, h: 224 };

const px = (o) => `left:${o.x}px;top:${o.y}px;width:${o.w}px;height:${o.h}px`;
const line = (html, cls = "") => `<div class="cl ${cls}">${html}</div>`;

export function sheets(ctx, p) {
  const e = ctx.esc;
  return `<div class="sheet" id="${p}-words" style="${px(WORDS)}"><i class="hd">WORDS</i><div class="code">
${line(`${e('<div class="card')}<em id="${p}-open">&nbsp;open</em><span id="${p}-rest">${e('" id="first">')}</span>`)}
${line(e("  <b>How does a page become a picture?</b>"))}
${line(e("  <p>Step by step, always in the same ...</p>"))}
${line(e("</div>"))}
${line(e('<div class="card"><b>Question 2</b> ...</div>'))}
${line("... and 998 more", "m")}</div></div>
<div class="sheet" id="${p}-rules" style="${px(RULES)}"><i class="hd">AND RULES FOR THEM</i><div class="code">
${line("body         { font: 20px/1.5 Georgia; ... }")}
${line(".card        { border: 1px solid #bbb; ... }")}
${line(".card p      { display: none; ... }")}
${line(".card.open p { display: block; }")}</div></div>`;
}

/** The picture: the open page, and over it the closed one from the card's lower edge down. With
 *  that part 120 px lower (100 pixels of the page) the two are the same, dot for dot. */
export const picture = (ctx, p) => `<div class="shot" id="${p}-shot"><div class="view"><img src="${ctx.capture("open.png")}" alt=""><div class="low" id="${p}-low"><img src="${ctx.capture("closed.png")}" alt=""></div></div>
<svg class="pf" id="${p}-pf" viewBox="-32 -32 1024 784"><path pathLength="100" d="M-30 -30H990V750H-30Z"/><path pathLength="100" d="M-4 -4H964V724H-4Z"/><path class="mi" pathLength="100" d="M-30 -30L-4 -4"/><path class="mi" pathLength="100" d="M990 -30L964 -4"/><path class="mi" pathLength="100" d="M990 750L964 724"/><path class="mi" pathLength="100" d="M-30 750L-4 724"/><path class="mi" pathLength="100" d="M-10 -22H900M60 -16H968M-12 -10H700M30 742H970M-10 736H840M120 730H960"/><path class="mi" pathLength="100" d="M-22 6V600M-16 90V716M-10 20V500M970 10V640M976 70V710M982 30V560"/></svg></div>`;

export const cursor = (id) => `<svg class="cur" id="${id}" viewBox="0 0 24 32"><path d="M2 2V25L8 19.5L12 29L16.5 27L12.5 18H21Z"/></svg>`;
export const ring = (id) => `<div class="ring" id="${id}"></div>`;

export const pageCss = (sc) => `
${sc} .sheet { position: absolute; box-sizing: border-box; padding: 20px 28px; background: var(--surface); border: 1.6px solid var(--ink); border-radius: 4px; box-shadow: 0 26px 50px -30px rgba(28,27,24,.45); transform-origin: 0 0; }
${sc} .sheet .hd { display: block; font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); margin-bottom: 10px; }
${sc} .sheet .code { font: 400 24px/37px "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink); }
${sc} .sheet .cl { white-space: pre; height: 37px; }
${sc} .sheet .cl.m { color: var(--muted); }
${sc} .sheet em { display: inline-block; font-style: normal; font-weight: 600; color: var(--link); }
${sc} .sheet span { display: inline-block; }
${sc} .shot { position: absolute; left: 0; top: 0; width: 960px; height: 720px; transform-origin: 0 0; }
${sc} .view { position: absolute; inset: 0; overflow: hidden; background: #fff; outline: 1.6px solid var(--ink2); box-shadow: 0 40px 80px -36px rgba(28,27,24,.5); }
${sc} .view img { position: absolute; left: 0; top: 0; width: 960px; height: 720px; display: block; }
${sc} .low { position: absolute; left: 0; top: 0; width: 960px; height: 720px; clip-path: inset(123.6px 0 0 0); }
${sc} .pf { position: absolute; left: -32px; top: -32px; width: 1024px; height: 784px; overflow: visible; fill: none; stroke: var(--ink); stroke-width: 3; stroke-linejoin: round; }
${sc} .pf path { stroke-dasharray: 100 110; }
${sc} .pf .mi { stroke-width: 1.5; stroke: var(--ink2); }
${sc} .cur { position: absolute; left: 0; top: 0; width: 36px; height: 48px; overflow: visible; }
${sc} .cur path { fill: var(--ink); stroke: var(--surface); stroke-width: 2.4; stroke-linejoin: round; }
${sc} .ring { position: absolute; width: 64px; height: 64px; margin: -32px 0 0 -32px; border-radius: 50%; border: 4px solid var(--ink); box-sizing: border-box; }
${sc} .ttl { position: absolute; left: 110px; right: 110px; top: 172px; text-align: center; font: var(--display-w) 100px/1 var(--display); color: var(--ink); white-space: nowrap; }
${sc} .ttl span { display: inline-block; }
${sc} .go { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke: var(--ink); stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; }
${sc} .go path { stroke-dasharray: 100 110; }
${sc} .lab { position: absolute; font: 500 18px/1.2 "JetBrains Mono", monospace; letter-spacing: 2.5px; color: var(--ink2); white-space: nowrap; }
`;
