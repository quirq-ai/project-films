---
format: 1920x1080
duration: 91.88
message: "XO Earth puts the whole planet in a browser tab: spin it, fly to twenty curated places, measure along the curve of the Earth, and keep what you find in your own browser."
arc: Hook → Promise → I (explore) → II (measure and keep) → Close (callback to the hook)
audience: portfolio visitors; curious about the app, no mapping or GIS background needed
mode: automation
---

# XO Earth · A field guide in plates

**Message.** XO Earth is a 3D globe in the browser (CesiumJS, Esri imagery). It switches
between satellite imagery and a street map, flies in 2.4 s to any of 20 curated places,
runs four guided journeys, measures distances along the Earth's surface, and keeps saved
places and projects in one localStorage key, with no account.

**The spine.** One surveyor frame: the HUD (XO EARTH · FIELD GUIDE, the chapter line), the
ruler with stations 14,000 km (the home camera), I, II and fin, and FIG. 1 to 8. The HUD
counter is the app's own SAVED PLACES: 3 in a fresh browser, 4 from the save in F10 to the
end. Chapter I is paper and real screens plus the places plate; chapter II is night, two
real screens and two plates.

**Brand.** Paper theme, the link blue as the one accent (callouts on paper, the arc, the
cities, the storage key). The app's own dark UI appears only inside mounts, as captured;
callouts over it use the series' light blue stroke. Display serif for the name, italic serif
for callouts, JetBrains Mono for labels.

**Bans.** No mocked or redrawn UI. No decorative glow, no gradient text. No em or en dashes
in anything this film writes. No private data: the captures hold only the app's own content
(the "J" avatar in the top bar is a fixed letter in the app's bundle, not an account).

**Truthfulness.** Live: every screen is the live app at
earth-xo-ninqr1a.dev.apps.hello-xo.nl, used in headless Chrome with the GPU on, on 10 Dec
2026, in fresh browser profiles. F01 and F05 are real recordings (a drag that turns the
globe; a click on Santorini and the flight that follows). The plates are diagrams: the
coastline is traced from the app's own fallback image (/media/earth.jpg); the 20 places sit
at their catalogue coordinates; the sphere plate's numbers are the app's radius, our
measurement and the haversine it runs; the browser plate's JSON is the value read back after
our save, abridged where it says "...". Illustrative: the browser window outline and the
tile glyph on that plate.

**Crops and screen text.** Every capture is cropped above page y 945, which leaves out the
globe's own credit row (11 px type, unreadable in a mount); the close names the providers the
app itself credits (Esri imagery, street maps and elevation; built with CesiumJS) beside the
projects.json credit. The save toast ("Santorini saved to your places") sits on that credit
row, so F10 shows the filled bookmark instead. Kyoto's street map and Santorini's satellite
labels carry Japanese and Greek place names as Esri draws them. No dash appears in any
captured text the film shows.

**Not shown.** The whole-Earth view of the measured line: after any flight, this headless
browser drew two place markers (in the Alps and on Sri Lanka) as large blurs at whole-Earth
view, with labels on or off, so F08 shows the Cape Town end of the line, where the app
labels it. The GeoJSON
export (it downloads a file), Share, Day and night, 3D terrain.

**Seams.** Cuts spike chroma; F05 enters on a whip; the dusk turn falls on the chapter II
card, dawn on the close.

## Frame 1: A whole world (0:00 to 0:09.1)

- scene: the live app's home view, the globe turning under a real drag (spin-open.mp4), the
  name and "the whole planet, in a browser tab" in the margin, three facts below
- duration: 9.12
- transition_in: cut
- voiceover: "This is XO Earth: the whole planet as a 3D globe, in your browser. Spin it, search it, fly anywhere."
- src: index.html#s01
- status: done

The name rises at once; the line on "planet"; 3D GLOBE · CESIUMJS, HOME VIEW · 14,000 KM UP,
IMAGERY · ESRI on "globe". An arc traces the turn on "Spin"; a ring finds the search field on
"search".

## Frame 2: Chapter I · Explore (0:09.1 to 0:11.7)

- scene: chapter card, "switch · pick · fly"
- duration: 2.6
- voiceover: none
- status: done

## Frame 3: Two maps (0:11.7 to 0:18.9)

- scene: FIG. 1, Kyoto on satellite imagery, then the same view as Esri's street map
- duration: 7.16
- voiceover: "One switch trades Esri's satellite imagery for its street map, here over Kyoto."
- src: index.html#s03
- status: done

A ring on the map-type switch on "switch"; the street map wipes in left to right on "street";
the margin names ESRI WORLD_IMAGERY and ESRI WORLD_STREET_MAP; a ring on the Kyoto pin and
"same place, same view, one click apart" on "Kyoto".

## Frame 4: Twenty places (0:18.9 to 0:28.0)

- scene: FIG. 2, the places plate: world map, 20 marks, the list by category
- duration: 9.13
- voiceover: "It comes with twenty curated places on six continents: five cities, seven of culture, and eight of nature."
- src: index.html#s04
- status: done

"20 CURATED PLACES" on "twenty", "6 CONTINENTS" on "continents", then each category marks its
places and fills its list on its word: cities (squares, link blue), culture (diamonds),
nature (circles).

## Frame 5: Fly there (0:28.0 to 0:35.6)

- scene: FIG. 3, the real fly-to clip (flyto-cut.mp4): the Search list, the click on
  Santorini, 2.4 s of flight, the island sharpening
- duration: 7.61
- transition_in: whip
- voiceover: "Pick one, and the camera flies there in 2.4 seconds, straight down onto Santorini."
- src: index.html#s05
- status: done

A ring on the Santorini row as the card opens (0.567 s); a stopwatch counts 0.0 to 2.4 s at
clock speed through the flight; on "Santorini" a ring on the landing and LANDS 15 KM UP,
LOOKING STRAIGHT DOWN.

## Frame 6: Journeys (0:35.6 to 0:43.2)

- scene: FIG. 4, "Cities by the water" running live: New York City (1 / 6), then Tokyo (2 / 6)
- duration: 7.55
- voiceover: "Four guided journeys link them. Cities by the water runs six stops, New York to Venice."
- src: index.html#s06
- status: done

The four journeys and their stop counts on "Four"; "Cities by the water" lights and the
journey bar gets a ring on "Cities"; the six stops list on "six"; the screen moves on to stop
2 after "Venice".

## Frame 7: Chapter II · Measure and keep (0:43.2 to 0:45.8)

- scene: chapter card at dusk, "on a sphere · in this browser"
- duration: 2.6
- voiceover: none
- status: done

## Frame 8: Measure (0:45.8 to 0:55.8)

- scene: FIG. 5, the Measure panel and the Cape Town end of the line (measure-ct)
- duration: 10.0
- voiceover: "Click the globe to measure. Reykjavík to Cape Town: 11,463.6 kilometres."
- src: index.html#s08
- status: done

A ring on the second point on "Click"; the point list on "Reykjavík" with 1 REYKJAVÍK,
2 CAPE TOWN in the margin; the TOTAL DISTANCE box on the number, which the margin repeats:
11,463.59 KM · SURFACE DISTANCE.

## Frame 9: On a sphere (0:55.8 to 1:06.8)

- scene: FIG. 6, the sphere plate: the cut through the Earth along the great circle
- duration: 11.04
- voiceover: "It follows the Earth's curve: an arc of 103 degrees, on a mean radius of 6,371 kilometres."
- src: index.html#s09
- status: done

The arc draws in the accent on "curve"; θ = 103.09° on "103"; R = 6,371,008.8 m on "radius",
then the app's haversine working; 11,463.6 KM and THE APP: 11,463.59 KM on "kilometres".

## Frame 10: Keep (1:06.8 to 1:14.5)

- scene: FIG. 7, the side panel (Santorini's card, then Your places, then Projects) and the
  Add to a project dialog
- duration: 7.71
- voiceover: "Bookmark a place, and it joins your saved list. Add it to a project, like Places to go."
- src: index.html#s10
- status: done

A ring on the bookmark and the filled bookmark on "Bookmark"; the HUD's SAVED PLACES ticks 3
to 4; "Saved places · 4 locations" on "saved"; the dialog on "Add" with a ring on Places to
go; the Projects panel ("3 places · Saved on this device") follows.

## Frame 11: This browser (1:14.5 to 1:23.6)

- scene: FIG. 8, the browser plate
- duration: 9.08
- voiceover: "It all stays in this browser, under one storage key, with no account. A GeoJSON export takes it with you."
- src: index.html#s11
- status: done

The window and the Esri tiles coming in engrave; the key quirq-earth-v1 and its JSON on
"storage"; "Saved on this device. No account needed." on "account"; the export to
places-to-go.geojson on "GeoJSON". The music closes in under this beat.

## Frame 12: Close (1:23.6 to 1:31.9)

- scene: the home view again in a band mount; "XO Earth" engraved then inked; the tagline;
  the address; CREDIT and MAPS rows
- duration: 8.28
- voiceover: "That's XO Earth: a real place, a new perspective."
- src: index.html#s12
- status: done

The name draws on "XO"; "a real place" and "a new perspective" land on their words; the
address as the line ends; the credit, then the providers; about 2.8 s of stillness while the
music resolves.
