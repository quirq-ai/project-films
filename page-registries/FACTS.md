# Facts

Checked 16 Dec 2026. The article is "A Table With Two Columns" (28 September 2026), in the clone at
.src/writings/page-registries/. It gives the idea; the example is mine, so every fact about the map was
checked at its source: OpenStreetMap's public records, the map style's own files at v6.0.0 and v6.1.0
(github.com/openstreetmap-carto/openstreetmap-carto, CC0; v6.1.0 is the newest release), the servers'
public settings, and the live map, looked at signed out. Runs are on this Mac: `lab/run.sh`, output in
`lab/out.txt`. Map data © OpenStreetMap contributors, Open Database License.

## The thesis

Article, first lines: a page registry is a table, "a shape name that appears in your data on the left,
the code allowed to draw it on the right." Section 01: it is a trust boundary, the one place where a
string from the data decides what runs. Section 02, "Nominal, not structural": look at the declared
name, never at which fields happen to be there. Section 05: an unknown name is skipped by default, and a
piece that must not be lost needs a flag. The film says all four with two gates on a map.

## The example

| | The gate on the road | The famous gate |
| --- | --- | --- |
| Record | node 7816444271, version 2 | way 555763409, version 27 (13 Aug 2026) |
| What it is | a torii on a vehicle road of the island, 185 m from the other | the Great Torii of Itsukushima Shrine |
| Details on the record | 4 | 33 |
| The label `man_made` | `ceremonial_gate` since 2 Sep 2025 | `torii`, then `ceremonial_gate` from 2 to 4 Sep 2025, then none |
| `building` | none | `yes`, then `religious` since 4 Sep 2025 |
| The map today | the sign for a gate | a plain building shape, with its name |

## Claims, by frame

| Frame | Claim | Where it was checked |
| --- | --- | --- |
| 01 | Two shrine gates by the same shore in Japan, one on a road, and a famous one out in the sea | The records above (the road gate's point is part of way 421833704, a road). miyajima.or.jp/english/spot/spot_ootorii.html: the O-Torii "stands in the sea". Japan's tourism ministry, mlit.go.jp/tagengo-db R1-00518: "the symbol of Miyajima" |
| 01 | The map that anyone can edit | wiki.openstreetmap.org, About OpenStreetMap: "a free, editable geographic database"; "Anyone can create an account and contribute." |
| 01 | The first is drawn as a gate, the famous one as just another building | openstreetmap.org, standard map, zoom 19, looked at signed out on 16 Dec 2026: the gate sign at 34.29767, 132.32009; a plain building shape marked 大鳥居 (great torii) at 34.2973, 132.3181. The same from the style's files: lab step 2 |
| 02 | It has a list of records; each gives a place and a label; nothing says how to draw it | The shore's own records, lab/data/shore.json: 891 of them, 361 single points. Some name a colour or link to a photograph, none says how the map should draw it |
| 02, small print | 792 records on this sheet | The same file: 792 of the 891 have their middle on the plan's sheet; the others lie outside it |
| 02 | Tree, bench, lamp | All three are on this shore: `natural=tree`, `amenity=bench` (6), `man_made=lamp` (20). The three slips are nodes 13433825908, 13403687047 and 7816520388 |
| 04 | A table with two columns: a label, and how to draw it | The style's amenity-points.mss at v6.1.0, line 2949: `[feature = 'man_made_ceremonial_gate']` and then `marker-file: url('symbols/man_made/ceremonial_gate.svg')`. Which labels it accepts is in project.mml, line 1641. With trees, 156 labels have a drawing (lab step 1) |
| 04 | One row draws any bench in the world | `amenity_bench`, bench.svg, from zoom 19. 3,497,389 records say `amenity=bench` (taginfo, data to 15 Dec 2026) |
| 05 | The label had no row for a whole year | Both gates got it on 2 Sep 2025 (the two records' own histories). The style did not know it at v5.9.0 or v6.0.0. The row is in v6.1.0, 10 Sep 2026, and the public servers were set to use it on 11 Sep 2026, 16:52 UTC (github.com/openstreetmap/chef, commit e2b54e4d): one year and nine days |
| 05 | There was a row for a gate in a fence | `barrier_gate`, gate.svg, in both releases. 6,902,824 records say `barrier=gate` |
| 05 | It skipped this gate, and went on with the list | lab step 2: "no row, nothing drawn" with the table of before September. That skipping is a choice: our own page without that rule stopped after 4 of 361 records (lab step 6) |
| 07 | Anyone may write in the list | 11,132,573 accounts (planet.openstreetmap.org/statistics, 16 Dec 2026) |
| 07 | One bad drawing could ruin the map for everyone | lab step 6, our own page: one more record brings its own drawing. Looked up in the table, it is skipped. Trusted, it replaced the whole page with "a stranger was here": 0 drawings left. The two pictures in 07 are lab step 8, the same with the shore's buildings too: 623 records, 527 drawn and 96 skipped, then 0 left |
| 07 | Only a few people may add a row | The style's README at v6.1.0 names four maintainers. Anyone may suggest a row: this one was suggested by a volunteer on 27 May 2026 and accepted on 6 June (pull request 5236). They want to see a label really used first (issue 5135, 23 Sep 2025 and 16 Mar 2026) |
| 08 | A drawing made of five strokes | ceremonial_gate.svg at v6.1.0: one path with five bars, two posts and three beams |
| 08 | More than thirteen thousand gates had been waiting | taginfo, history of the label: 13,321 on 11 Sep 2026; 14,085 on 14 Dec. In the planet file of 7 Dec 2026 it is 14,028, and the table of before September has no drawing for 13,880 of them; today's draws 13,973 as a gate (lab step 5). The plate has one dot for each of the 14,028: 10,555 in the big window and 3,473 in the small one |
| 08 | Not one record had to change | The row was added to the style alone: three files, 37 lines added and 3 taken out. lab step 2: the same record, before and after |
| 10 | It had that label too, for two days | Version 20, 2 Sep 2025 02:34 UTC, to version 22, 4 Sep 2025 12:42 UTC. lab step 3 puts each version through today's table |
| 10 | Someone noted what kind of building it is; saving that took the label off | Version 22 sets `building=religious` and has no `man_made`; its changeset holds this one change and says "Survey buildings". The app's own code, BuildingTypeCreator.kt at v61.3, lines 23 to 25: "switch between man-made and building", and one line that removes `man_made`. No one is named in the film |
| 11 | The word torii fifteen times | Counted in the record of 16 Dec 2026, in any case and with Ōtorii: lab step 2. The other gate's record has it once |
| 11 | It links to a photograph | `image=https://commons.wikimedia.org/wiki/File:Itsukushima_Shrine_Torii_Gate_...` |
| 11 | It finds building | lab step 2. `tourism=attraction` has a row too, but that only prints a name, and only for things that are not buildings (amenity-points.mss, line 2882) |
| 11, small print | The longest record of any torii; the next has 23 details, the middle one 3 | All 11,410 records with `ceremonial_gate=torii` in the planet file of 7 Dec 2026, asked at qlever.dev. Of them, six lack the gate label: four still say `torii`, one says `gantry`, and the famous gate has none |
| 12 | Thirty-six lanterns on that shore, none shown | lab step 4: each is named or noted as a lantern (灯籠), in Japanese; 20 say `man_made=lamp`, 16 say `historic=toro`; neither has a row. The live map agrees (16 Dec 2026, a circle put round each of the 36): the four signs inside a circle belong to other records, two statues, a viewpoint and a notice board. The records do not say what they are made of, so the film does not say stone |
| 13 | Many shop pages work this way too, and the missing piece could be the price | WooCommerce 11.2.3, its ready-made product page names the price as a piece: `wp:woocommerce/product-price`. WordPress 7.2, class-wp-block.php: line 137 looks the name up; with no row a piece that brings no text of its own comes out empty (lines 575 to 784). Shopify's Dawn 16.2.0, sections/main-product.liquid, lines 90 to 688: a `case` over the piece's type, with `price` in it and no `else` |
| 13 | A record that matters needs a mark of its own | PNG, third edition, W3C Recommendation, 24 June 2025, section 5.4: a piece whose name starts with a capital letter is critical, and a program that does not know it "shall indicate to the user that the image contains information it cannot safely interpret". A small letter may be skipped |
| 14 | The gate label put back, on our own copy, draws a gate | lab step 3 (today's record plus the one label) and step 6 (our own page: four gates drawn, then five). Nothing on the public map was changed |

## Small print the screens need

- The standard map is drawn on OpenStreetMap's servers and arrives as finished squares. The lookup is
  the same; our own page does it in the browser.
- Anyone may suggest a row. Four people decide.
- Dates and "16 DEC 2026" on every screen that shows the famous gate's record: it can change any day.
- The credit: "© OpenStreetMap contributors" in the corner of each map picture, and
  openstreetmap.org/copyright in the description (osmfoundation.org, Attribution Guidelines, film and
  video).

## Where the article is wrong or out of date

- Section 05 says of a piece that must not be dropped: "Mark those on the entry, and when one is
  unknown, fail the page". An unknown name has no entry, so nobody can read the mark. It has to travel
  with the record, or in the name, as PNG does. The film says it that way.
- Section 03's sample looks names up in a plain object, `registry[b.tag]`, and then asks
  `if (!C)`. A plain object answers to 12 names nobody put in it, `constructor` and `toString` among
  them (lab step 7), so those pass the check. A Map, or `Object.hasOwn`, answers to none. Section 01
  calls this same table a trust boundary.
- Section 05 says "Never render a generic fallback in production"; section 04's status row says
  "removed renders the fallback".
- Figure 8's caption counts five fields and three; the drawing does not match it.
- Its vendor examples (Payload, Puck, Airbnb, Yelp, Lyft) were not re-read: the film uses none.

## Left out

- Both MagicPath sections, how to build the table six ways, migrations, versions in the name, lazy
  loading, the table that maps addresses to pages (the Next.js film tells that one).
- "Five gates on the shore": two of the small ones are hidden on the live map by an information sign
  beside them (signs that overlap are dropped). True, but another idea.
- How tall the gate on the road is, and what it is made of: no source found.
- The number of shops or sites that work this way: not needed, and not checked.
