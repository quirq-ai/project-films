# XO Earth: the facts

The single source of truth for the narrator, the plates and every on-screen label. There is
no public repo. Every claim here was checked on 2026-12-10 against the live app at
https://earth-xo-ninqr1a.dev.apps.hello-xo.nl (headless Chrome with the GPU on, 1600x1000
viewport, a fresh browser profile per run, through `scripts/shoot.mjs` and a scratch runner
built on it) or against the files that app serves, copied read-only to `.src/served/`
(index.html served 2026-12-10, `last-modified: Wed, 09 Dec 2026 13:52:11 GMT`, see
`.src/served/headers.txt`). The bundle is minified, so a fact names the file and the exact
string to search for, with its byte offset: `index` is `.src/served/assets/index-RFASbjIo.js`
and `Globe` is `.src/served/assets/Globe-Du-d20U6.js`. Only what the running app shows or
what it serves is used; anything else was left out.

## Numbers at a glance

| Fact | Value | Checked in |
| --- | --- | --- |
| Curated destinations | 20 (`Le`; the Explore panel says "20 places") | `index` @198786 `var Ie={id:\`lauterbrunnen\``, list `Le=[Ie,...]`; live Explore panel "Find your next wonder · 20 places" |
| Categories | Nature 8, Culture 7, Cities 5 (filter pills All, Nature, Cities, Culture) | `index` each entry's `category`; pills @238456 |
| Continents | 6 (Europe 5, Asia 4, North America 3, South America 3, Africa 2, Oceania 2; none in Antarctica) | the 20 `country` fields (table below), standard seven-continent split |
| Hemispheres | 13 north, 7 south of the equator | the 20 `lat` fields |
| Guided journeys | 4: Shaped by nature (6 stops), Stories in stone (6), Cities by the water (6), A living world (5) | `index` @211595 `Re=[...]` |
| Cities by the water | New York City, Tokyo, Sydney, Cape Town, Reykjavík, Venice, in that order | `Re[2].placeIds`; live journey bar "Cities by the water · 1 / 6", "2 / 6" |
| Fly-to | 2.4 s camera flight, straight down (pitch -90°) to the place's own altitude; 0 s if the system asks for reduced motion | `Globe` @2372 `function Q(e,t=2.4)`; `Tt` calls `flyTo(t)` with no duration (`index`); `k=()=>matchMedia("(prefers-reduced-motion: reduce)")` |
| Journey autoplay | next stop every 10 s, flight 2.3 s | `index` @223445 `flyTo(n,2.3)},1e4)` |
| Home view | lat 25, lng 35, camera 14,000 km (18,000 km on a tall narrow screen) | `Globe` @1176 `O={lat:25,lng:35,altitude:14e6}`, `function X()`; live readout "Camera 14,000 km" |
| Satellite imagery | Esri World_Imagery (ArcGIS MapServer tiles) | `Globe` @860 |
| Street map ("Maps") | Esri World_Street_Map; the eyebrow switches from "SATELLITE IMAGERY" to "STREET MAP" | `Globe` @944; panel credit "Map preview © Esri & licensors" (`index` @249194); live capture kyoto-map |
| Labels layer | Esri Reference/World_Boundaries_and_Places, toggle "Borders & place labels" | `Globe` @1041; live Layers panel |
| 3D terrain | Esri WorldElevation3D (off until switched on) | `Globe` @1136; live Layers panel "3D terrain" |
| Fallback globe image | `/media/earth.jpg`, 2048x1024, credited "NASA GSFC · Reto Stöckli & Robert Simmon" | `Globe` @7677; `.src/served/media/earth.jpg` (ffprobe 2048x1024) |
| Earth radius used | 6,371,008.8 m (the mean radius) | `index` @197731 `Ae=6371008.8` |
| Distance formula | haversine: a = sin²(Δφ/2) + cos φ1 cos φ2 sin²(Δλ/2), d = 2R asin(√a), summed over the points | `index` @197994 `function Ne(e)` |
| Measurement line | geodesic (great circle), clamped to the ground, colour #fbbc04 | `Globe` @11776 `arcType:f.GEODESIC` |
| Measure pick | the clicked point on the globe (`globe.pick`, else the ellipsoid) | `Globe` @6915 |
| Our measurement | Reykjavík to Cape Town: panel "11,463.59 km · 2 points · Surface distance"; label on the globe "11,463.6 km"; points listed as 64.1466° N, 21.9426° W and 33.9249° S, 18.4241° E | live, 2026-12-10: flew to each place, clicked the centre of the view (where the place sits) |
| Cross-check | haversine of the two catalogue coordinates with R = 6,371,008.8 m: 11,463.596 km; central angle 103.094° (1.79933 rad × 6,371.0088 km) | `node -e` on the rows above; the app's 11,463.59 is the same arc within the few metres of a click |
| Default saved places | 3: Lauterbrunnen, Sigiriya, Kyoto | `index` @212691 `Ve={saved:[...]}`; live Saved panel "3 locations" in a fresh profile |
| Default project | "Places to go", 2 places (Lauterbrunnen, Sigiriya) | `Ve.projects`; live Projects panel |
| Storage | one localStorage entry, key `quirq-earth-v1`, JSON, written on every change | `index` @212606 `ze=\`quirq-earth-v1\``, @222110 `localStorage.setItem(ze,JSON.stringify(i))` |
| After our save | `{"saved":["lauterbrunnen","sigiriya","kyoto","santorini"],"projects":[{"id":"first-journey","name":"Places to go",...,"placeIds":["lauterbrunnen","sigiriya","santorini"],...}],"customPlaces":[],"units":"metric","basemap":"satellite"}` | live `localStorage.getItem("quirq-earth-v1")` after the save flow |
| Export | a project downloads as a GeoJSON FeatureCollection of Point features (coordinates [lng, lat], properties name, description, country) | `index` @215227 `function Xe(e,t)`; toast "Project exported as GeoJSON" |
| Import | a GeoJSON FeatureCollection of up to 100 Point locations | `index` @215760 |

## The 20 destinations

Name, country, category, catalogue lat and lng, and the camera altitude it flies to
(`index`, `Le`; each arrival read back on the live coordinate readout, 2026-12-10).

| Name | Country | Category | Lat, lng | Camera |
| --- | --- | --- | --- | --- |
| Lauterbrunnen | Switzerland | Nature | 46.595, 7.9075 | 16 km |
| Sigiriya | Sri Lanka | Culture | 7.9569, 80.7597 | 7 km |
| Grand Canyon | United States | Nature | 36.1069, -112.1129 | 50 km |
| Kyoto | Japan | Culture | 35.0116, 135.7681 | 25 km |
| Santorini | Greece | Culture | 36.4618, 25.3753 | 15 km |
| New York City | United States | Cities | 40.7128, -74.006 | 24 km |
| Tokyo | Japan | Cities | 35.6895, 139.6917 | 30 km |
| Reykjavík | Iceland | Cities | 64.1466, -21.9426 | 20 km |
| Amazon Rainforest | Brazil | Nature | -3.1367, -59.9047 | 90 km |
| Great Barrier Reef | Australia | Nature | -18.2861, 147.7 | 200 km |
| Machu Picchu | Peru | Culture | -13.1633, -72.5456 | 9 km |
| Petra | Jordan | Culture | 30.3306, 35.4433 | 10 km |
| Cape Town | South Africa | Cities | -33.9249, 18.4241 | 40 km |
| Torres del Paine | Chile | Nature | -51, -73 | 70 km |
| Moraine Lake | Canada | Nature | 51.3225, -116.1856 | 18 km |
| Lofoten Islands | Norway | Nature | 67.9325, 13.0896 | 24 km |
| Ubud | Indonesia | Culture | -8.5069, 115.2625 | 18 km |
| Erg Chebbi | Morocco | Nature | 31.167, -3.983 | 45 km |
| Venice | Italy | Culture | 45.4408, 12.3155 | 13 km |
| Sydney | Australia | Cities | -33.8568, 151.2153 | 25 km |

## What it is

The portfolio line: "An interactive Earth with satellite imagery, journeys and saved
places." (`projects.json`, entry `earth`). The app's own words: "XO Earth is built with
CesiumJS. Satellite imagery, street maps, and elevation are supplied by Esri; the fallback
Earth image is from NASA. Provider credits remain on the map. This app does not connect to
a Google account." (settings dialog, `index` @254991). It is a React and Vite build (JSX
runtime and a rolldown runtime chunk in `.src/served/assets/`) around a CesiumJS globe
(`/cesium/Workers/...` and `/cesium/Assets/...` requested at load). TypeScript is named in
the portfolio but cannot be seen in a built bundle, so the film does not say it.

The close borrows the app's own line: a place card's footnote reads "A real place. A new
perspective." (`index` @237254, `detail-footnote`).

## How it works, end to end

1. **The globe.** A 3D CesiumJS globe opens on the home view ("A whole world to discover.",
   camera 14,000 km). Drag to move around it, scroll to zoom, Ctrl and drag to tilt (help
   dialog, `index`). A 2D button morphs it to a flat map.
2. **Two base maps.** "Satellite" streams Esri World_Imagery tiles; "Maps" streams Esri
   World_Street_Map ("Roads, cities & places"). The choice is saved (`basemap`). Labels come
   from Esri's Borders and Places layer and can be switched off in Layers.
3. **Curated places.** 20 destinations with a photo, a short description, three facts and
   coordinates. Picking one ("Explore <name>") flies the camera there in 2.4 s and opens its
   details: Fly here, Save place (a bookmark), Add to project, Copy coordinates.
4. **Journeys.** Four guided journeys step through 5 or 6 places with a bar at the bottom
   ("GUIDED JOURNEY", stop count, previous, play, next, end).
5. **Measure.** In Measure, each click on the globe adds a point; the panel shows TOTAL
   DISTANCE with the point count, "Surface distance", each point's coordinates and the
   running total. "Distances follow the Earth's surface between points. They do not include
   elevation changes or walking routes." (`index` @247624). The sum is the haversine
   distance on a sphere of radius 6,371,008.8 m; the line is drawn as a geodesic.
6. **Keep.** Save place adds the id to `saved`; Add to project adds it to a project.
   A toast confirms ("Santorini saved to your places", "Added to Places to go"). The whole
   state is written to localStorage key `quirq-earth-v1` on every change; the header says
   "All changes saved locally" ("Changes saved for this session" if storage fails). Settings:
   "Your local explorer · Saved on this device. No account needed." and "Saved places and
   projects stay in this browser. Export projects as GeoJSON to keep a portable copy."

## Live checks (2026-12-10)

- Fresh profile: Saved panel "Saved places · 3 locations" (Lauterbrunnen, Sigiriya, Kyoto).
- Explore Santorini, Save place: toast "Santorini saved to your places", bookmark filled;
  Saved panel "4 locations". Add to project, Places to go: toast "Added to Places to go";
  Projects panel "Places to go · 3 places · Saved on this device".
- The same profile opened again in a new browser: Saved panel still "4 locations".
- Network log of the whole session: every request was a GET, either to the app's own host
  (page, scripts, Cesium workers, destination photos, `/media/earth.jpg`) or to
  `services.arcgisonline.com` (World_Imagery and World_Boundaries_and_Places tiles). Between
  the Save place click and 2.2 s later, and between Add to project and 2.6 s later: no
  requests at all. Nothing was posted anywhere.
- Fly-to Santorini: the panel switches to Santorini, the camera lands at
  36.4618° N, 25.3753° E, "Camera 15 km" (coordinate readout).
- Measure Reykjavík to Cape Town: see "Our measurement" above. The film shows the Cape Town
  end of the line (capture measure-ct), where the app draws its label "11,463.6 km". The
  whole-Earth view of the line is not used: after any flight, this headless browser drew two
  place markers (in the Alps and on Sri Lanka) as large blurs at whole-Earth view, with
  "Borders & place labels" on or off, and in a profile with no saved places too.
- Kyoto, Search → Explore Kyoto, then one click on "Maps": the same camera, the eyebrow
  turns from "SATELLITE IMAGERY" to "STREET MAP" (captures kyoto-sat and kyoto-map).
- Journey "Cities by the water" started from Explore: the bar reads "GUIDED JOURNEY ·
  Cities by the water · 1 / 6" at New York City, then "2 / 6" at Tokyo (journey-1, journey-2).
- The two recordings: `spin.mp4` is a real drag on the home view (14.1 s; the film uses 1.0
  to 10.4 s, page y 0 to 870, as `spin-open.mp4`). `flyto.mp4` is a click on Santorini in
  the Search list ("Places worth exploring") and the flight that follows (the film uses it
  from 0.4 s, page y 0 to 870, as `flyto-cut.mp4`). In `flyto-cut.mp4` the panel switches to
  Santorini's card at frame 17 (0.567 s) and the globe moves from frame 17 to frame 89
  (2.97 s): 72 frames at 30 fps, 2.4 s, the app's default flight. Single-frame tile refreshes
  follow until frame 151 (5.0 s), then nothing changes (ffmpeg scene score per frame over the
  map area of the clip, run 2026-12-10).
- Export file name: `${name}.geojson` with every run of characters other than letters and
  digits turned into one hyphen and lower-cased, so "Places to go" saves as
  `places-to-go.geojson`; the page builds the file itself as a Blob
  (`application/geo+json`) and clicks a download link (`index`, `Nt=e=>{...}`, next to
  `function Xe`). Nothing is uploaded.
- The "J" avatar in the top bar is fixed in the bundle (`profile-avatar`, title "Local
  explorer profile", ``children:`J` ``), not an account.
- Not shown: the GeoJSON export (it downloads a file), Share, Day and night, 3D terrain.

## Credits

- `credit` (projects.json, entry `earth`): "Globe imagery: NASA Blue Marble (NASA GSFC, Reto
  Stockli and Robert Simmon). Destination photos from Pexels." Shown at the close. The
  served files carry no photo credits of their own; the Pexels line comes from
  projects.json only.
- Map attribution drawn by the globe: a credit row at the bottom left ("NASA GSFC · Reto
  Stöckli & Robert Simmon", "Data attribution") at about 11 px. Too small to read in a
  mount, so every capture is cropped above it. The close lists the providers the app names:
  imagery, street maps and elevation by Esri, the fallback image by NASA, built with CesiumJS.
- No maker credit: no README or site names one (not a quirq-ai repo).

## Words the narrator must say right

- XO Earth: "ex oh earth".
- Reykjavík: "RAKE-yah-vick" (the caption keeps the accent).
- Esri: "EZ-ree".
- GeoJSON: "jee-oh jay-son".
- 11,463 kilometres: "eleven thousand, four hundred and sixty-three kilometres".
- 6,371: "six thousand, three hundred and seventy-one".
- 2.4 seconds: "two point four seconds".
