// Twelve constellations. Each star is [x, y, brightness]; a line joins two stars by number.
// Places and brightness come from the Hipparcos catalogue, as kept in github.com/ofrohn/d3-celestial
// (Copyright (c) 2015, Olaf Frohn, BSD 3-Clause).
export const SKY = [
  { slug: "bootes", name: "Boötes", means: "The Herdsman", brightest: "Arcturus", at: [219.0, 27.7],
    stars: [[61.4, 72.2, -0.05], [42.1, 50.1, 2.35], [24.4, 31.5, 3.46], [33.6, 12, 3.49], [49.9, 18.4, 3.04], [50.3, 40.8, 3.57], [75.6, 73.7, 2.68], [44.2, 88, 3.78]],
    lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [0, 6], [0, 7]] },
  { slug: "cassiopeia", name: "Cassiopeia", means: "The Queen", brightest: "Navi", at: [14.8, 60.4],
    stars: [[88, 54.4, 2.28], [64.8, 73.4, 2.24], [51, 48.5, 2.15], [29, 50.4, 2.66], [12, 26.6, 3.35]],
    lines: [[0, 1], [1, 2], [2, 3], [3, 4]] },
  { slug: "crux", name: "Crux", means: "The Southern Cross", brightest: "Acrux", at: [187.5, -59.7],
    stars: [[56.8, 88, 0.77], [50, 12, 1.59], [23.6, 45.6, 1.25], [76.4, 33.5, 2.79]],
    lines: [[0, 1], [2, 3]] },
  { slug: "cygnus", name: "Cygnus", means: "The Swan", brightest: "Deneb", at: [304.8, 37.2],
    stars: [[38.1, 21.5, 1.25], [49.5, 39, 2.23], [67.3, 56, 3.89], [88, 78.6, 3.05], [72, 21.4, 2.86], [32.5, 59.6, 2.48], [12, 70.4, 3.21]],
    lines: [[0, 1], [1, 2], [2, 3], [4, 1], [1, 5], [5, 6]] },
  { slug: "gemini", name: "Gemini", means: "The Twins", brightest: "Pollux", at: [106.1, 25.1],
    stars: [[21.7, 21.1, 1.58], [12, 34.9, 1.16], [40.1, 28, 4.41], [62.7, 46.6, 3.06], [81, 55.3, 2.87], [88, 54.8, 3.31], [19.4, 39.6, 4.06], [32, 58.4, 3.5], [45.8, 63.9, 4.01], [69.4, 78.9, 1.93], [28, 36.7, 3.78]],
    lines: [[0, 1], [0, 2], [2, 3], [3, 4], [4, 5], [1, 6], [6, 7], [7, 8], [8, 9], [2, 10], [10, 6]] },
  { slug: "leo", name: "Leo", means: "The Lion", brightest: "Regulus", at: [158.1, 19.4],
    stars: [[75.6, 68.5, 1.36], [75.9, 56, 3.48], [67.9, 48.2, 2.01], [69.7, 38.9, 3.43], [83.5, 31.5, 3.88], [88, 37.1, 2.97], [35.1, 45.7, 2.56], [12, 59.5, 2.14], [34.2, 59, 3.33]],
    lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [2, 6], [6, 7], [7, 8], [8, 0], [6, 8]] },
  { slug: "lyra", name: "Lyra", means: "The Lyre", brightest: "Vega", at: [282.3, 35.9],
    stars: [[77.6, 12, 0.03], [58.8, 27.1, 4.34], [45.6, 79.9, 3.52], [22.4, 88, 3.25], [34.7, 35.9, 4.22]],
    lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 1]] },
  { slug: "orion", name: "Orion", means: "The Hunter", brightest: "Rigel", at: [84.0, 0.3],
    stars: [[49.7, 12, 3.39], [30.4, 21.8, 0.45], [59.4, 25.9, 1.64], [44.3, 58, 1.74], [52.8, 51.7, 2.25], [48.7, 55.1, 1.69], [37.6, 88, 2.07], [69.6, 82.3, 0.18]],
    lines: [[0, 1], [0, 2], [1, 2], [1, 3], [2, 4], [4, 5], [5, 3], [3, 6], [4, 7]] },
  { slug: "pegasus", name: "Pegasus", means: "The Winged Horse", brightest: "Enif", at: [344.8, 16.7],
    stars: [[46.5, 56.3, 2.49], [47.2, 29.5, 2.44], [17.4, 25.5, 2.07], [12, 54.7, 2.83], [58.3, 65.3, 3.41], [74.8, 74.5, 3.52], [88, 65.9, 2.38]],
    lines: [[0, 1], [1, 2], [2, 3], [3, 0], [0, 4], [4, 5], [5, 6]] },
  { slug: "scorpius", name: "Scorpius", means: "The Scorpion", brightest: "Antares", at: [252.2, -33.6],
    stars: [[83.5, 12, 2.56], [86.6, 21.6, 2.29], [86.5, 33.2, 2.89], [70.2, 30.1, 2.9], [64.1, 32.5, 1.06], [59.2, 38.2, 2.82], [49, 57.8, 2.29], [48, 70, 3], [46.5, 84, 3.62], [36.1, 87.3, 3.32], [21, 88, 1.86], [13.4, 79.6, 2.99], [16.1, 75.5, 2.39], [20.9, 68.6, 1.62]],
    lines: [[0, 1], [1, 2], [1, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13]] },
  { slug: "taurus", name: "Taurus", means: "The Bull", brightest: "Aldebaran", at: [69.8, 18.5],
    stars: [[88, 76.9, 3.41], [72.3, 67.1, 3.65], [65.3, 66.4, 3.4], [59.5, 64.4, 0.87], [12, 47.2, 2.97], [69.7, 60.8, 3.77], [65.2, 55.5, 3.53], [22.7, 23.1, 1.65]],
    lines: [[0, 1], [1, 2], [2, 3], [3, 4], [1, 5], [5, 6], [6, 7]] },
  { slug: "ursa-major", name: "Ursa Major", means: "The Great Bear", brightest: "Alioth", at: [186.0, 56.5],
    stars: [[82.4, 31.8, 1.81], [88, 47.4, 2.34], [67.2, 60.1, 2.41], [57.1, 50.6, 3.32], [40.6, 53.2, 1.76], [27.3, 54.2, 2.23], [12, 68.2, 1.85]],
    lines: [[0, 1], [1, 2], [2, 3], [3, 0], [3, 4], [4, 5], [5, 6]] },
];
export const find = (slug) => SKY.find((c) => c.slug === slug);

/** How high a place in the sky stands now, in degrees above the horizon, seen from Greenwich. */
export function height([ra, dec], now) {
  const r = Math.PI / 180, days = now / 86400000 - 10957.5, lat = 51.48 * r;
  const turn = (280.46061837 + 360.98564736629 * days - ra) * r;
  return Math.asin(Math.sin(lat) * Math.sin(dec * r) + Math.cos(lat) * Math.cos(dec * r) * Math.cos(turn)) / r;
}
