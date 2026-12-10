// The app's ephemeris, transcribed line for line from .src/experiments/lib/ephemeris.ts
// (quirq-ai/experiments, branch space/solar-system, 3ae9b6f) so the plates are drawn from the
// code's own numbers. Only the types are dropped. FACTS.md records the check that this file
// and the TypeScript original give the same results.

export const J2000_MS = Date.UTC(2000, 0, 1, 12, 0, 0); // ephemeris.ts:8
const DEG = Math.PI / 180;
export const dayToDate = (t) => new Date(J2000_MS + t * 86400000); // :12
export const msToDay = (ms) => (ms - J2000_MS) / 86400000; // :13
export const norm360 = (a) => ((a % 360) + 360) % 360; // :15
export const wrap180 = (a) => { const x = norm360(a); return x > 180 ? x - 360 : x; }; // :16

// :22 to :31
export function sunLongitude(t) {
  const T = t / 36525;
  const L0 = 280.46646 + 0.98564736 * t;
  const M = 357.52911 + 0.98560028 * t;
  const C = (1.914602 - 0.004817 * T) * Math.sin(M * DEG) + 0.019993 * Math.sin(2 * M * DEG) + 0.000289 * Math.sin(3 * M * DEG);
  return norm360(L0 + C);
}

// :34 to :57
export const MOON = {
  Lp: [218.3164477, 13.17639648], D: [297.8501921, 12.19074912], M: [357.5291092, 0.98560028],
  Mp: [134.9633964, 13.06499295], F: [93.272095, 13.22935024],
};
export function moonArgs(t) {
  return { Lp: MOON.Lp[0] + MOON.Lp[1] * t, D: MOON.D[0] + MOON.D[1] * t, M: MOON.M[0] + MOON.M[1] * t, Mp: MOON.Mp[0] + MOON.Mp[1] * t, F: MOON.F[0] + MOON.F[1] * t };
}
// the six longitude terms and four latitude terms, [coefficient, argument(args)]
export const LON_TERMS = [
  [6.288774, (a) => a.Mp, "sin M′"],
  [1.274027, (a) => 2 * a.D - a.Mp, "sin (2D − M′)"],
  [0.658314, (a) => 2 * a.D, "sin 2D"],
  [0.213618, (a) => 2 * a.Mp, "sin 2M′"],
  [-0.185116, (a) => a.M, "sin M"],
  [-0.114332, (a) => 2 * a.F, "sin 2F"],
];
export const LAT_TERMS = [
  [5.128122, (a) => a.F, "sin F"],
  [0.280602, (a) => a.Mp + a.F, "sin (M′ + F)"],
  [0.277693, (a) => a.Mp - a.F, "sin (M′ − F)"],
  [0.173237, (a) => 2 * a.D - a.F, "sin (2D − F)"],
];
export function moonPosition(t) {
  const a = moonArgs(t);
  const lon = a.Lp + LON_TERMS.reduce((s, [c, f]) => s + c * Math.sin(f(a) * DEG), 0);
  const lat = LAT_TERMS.reduce((s, [c, f]) => s + c * Math.sin(f(a) * DEG), 0);
  return { lon: norm360(lon), lat };
}

export const moonNode = (t) => norm360(125.0445479 - 0.05295376 * t); // :60 to :62

// :65 to :70
export function sunMoonSeparation(t) {
  const s = sunLongitude(t), m = moonPosition(t), dl = wrap180(m.lon - s);
  return Math.hypot(dl * Math.cos(m.lat * DEG), m.lat);
}

// :73 to :88
export function refineNewMoon(approx) {
  const f = (d) => wrap180(moonPosition(d).lon - sunLongitude(d));
  let a = approx - 2.5, b = approx + 2.5;
  for (let i = 0; i < 4 && !(f(a) < 0 && f(b) > 0); i++) { a -= 1; b += 1; }
  for (let i = 0; i < 50; i++) { const mid = (a + b) / 2; if (f(mid) > 0) b = mid; else a = mid; }
  return (a + b) / 2;
}

export const SYNODIC = 29.530588; // :97
export const ELONGATION_RATE = 12.190749; // :98

// :103 to :117, with every new moon it looks at returned as well (the plates draw them)
export function scan(fromT, max = 240) {
  const seen = [];
  const phase = norm360(moonPosition(fromT).lon - sunLongitude(fromT));
  let est = fromT + ((360 - phase) % 360) / ELONGATION_RATE;
  for (let i = 0; i < max; i++) {
    const nm = refineNewMoon(est);
    if (nm > fromT + 0.02) {
      const lat = moonPosition(nm).lat;
      seen.push({ t: nm, lat, est });
      if (Math.abs(lat) < 1.45) return { hit: { t: nm, date: dayToDate(nm), moonLat: lat, central: Math.abs(lat) < 0.95 }, seen, phase };
    }
    est = Math.max(nm, est) + SYNODIC;
  }
  return { hit: null, seen, phase };
}
export const findNextSolarEclipse = (fromT) => scan(fromT).hit;

// the planets: solar-system.tsx:40 to :49 (L0 deg at J2000, n deg a day, au), orbitRadius :57
export const PLANETS = [
  ["Mercury", 252.2503, 4.0923388, 0.387],
  ["Venus", 181.9798, 1.6021305, 0.723],
  ["Earth", 100.4644, 0.9856091, 1.0],
  ["Mars", 355.4533, 0.5240207, 1.524],
  ["Jupiter", 34.3964, 0.0830853, 5.203],
  ["Saturn", 49.9542, 0.0334441, 9.537],
  ["Uranus", 313.2381, 0.0117313, 19.191],
  ["Neptune", 304.88, 0.0059811, 30.069],
];
export const orbitRadius = (au) => 13 * Math.pow(au, 0.45);
export const planetLongitude = (L0, n, t) => norm360(L0 + n * t); // ephemeris.ts:120 to :122
export const earthLongitude = (t) => norm360(sunLongitude(t) + 180); // :125 to :127

// "today" on the plates: the live predictor capture, paused at Today, 10 Dec 2026 04:26 UTC
export const T_TODAY = 9839.68;
