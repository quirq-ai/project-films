// The map of dots: a Mercator window on Japan, and a small world for the others.
const my = (lat) => (Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360)) * 180) / Math.PI;
export const DOTS = { w: 1060, h: 668, m: 11, win: { lon: 115.2, top: 45.9, k: 33 }, inset: [716, 494] };
export const place = (lon, lat) => [11 + (lon - DOTS.win.lon) * DOTS.win.k, 11 + (my(DOTS.win.top) - my(lat)) * DOTS.win.k];
export const small = (lon, lat) => [DOTS.inset[0] + 10 + (((lon + 190) % 360) / 360) * 316, DOTS.inset[1] + 36 + ((75 - lat) / 135) * 122];
