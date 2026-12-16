// Type shared by the scenes: one mono label, one display line, one italic line, one hairline.
export const typeCss = (s) => `
${s} .lab { position: absolute; font: 500 20px/1.35 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--ink2); white-space: nowrap; }
${s} .lab.sm { font-size: 18px; letter-spacing: 2px; color: var(--muted); font-weight: 400; }
${s} .lab b { color: var(--link); font-weight: 600; }
${s} .dis { position: absolute; font: var(--display-w) 60px/1 var(--display); color: var(--ink); white-space: nowrap; }
${s} .it { position: absolute; font: italic var(--serif-w) 30px/1.28 var(--serif); color: var(--ink2); white-space: nowrap; }
${s} .rule { position: absolute; height: 2px; background: var(--ink); transform-origin: 0 50%; }
${s} .ac { color: var(--link); }
${s} .ov { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke: var(--ink); stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; }
${s} .ov path, ${s} .ov line, ${s} .ov circle, ${s} .ov ellipse, ${s} .ov rect, ${s} .ov polyline { stroke-dasharray: 100 110; }
${s} .ov .acc { stroke: var(--link); stroke-width: 3; }
${s} .ov .thin { stroke: var(--ink2); stroke-width: 1.5; }
`;
