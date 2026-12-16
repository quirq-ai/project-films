// The map of dots. The waiting ones are in ink, the drawn ones in the accent.
export const dotsCss = (s) => `
${s} .plate-dots .L-con { color: color-mix(in oklab, var(--ink) 45%, var(--bg)); }
${s} .plate-dots .L-con .bar { stroke-width: 4.2; stroke-linecap: butt; color: color-mix(in oklab, var(--ink) 62%, var(--bg)); }
${s} .plate-dots .K path { stroke-dasharray: none; }
${s} .plate-dots .K-a { color: var(--ink2); }
${s} .plate-dots .K-b { color: var(--link); }
${s} .plate-dots .rest { stroke-width: 1.9; }
`;
