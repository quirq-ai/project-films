---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "A page never sees the thing. It looks up the label, and draws only what its table has."
destination: embed
aspect: 1920x1080
language: en
audience: people who look at maps, shops and news pages every day and have never asked how a page knows what to draw
length: 195s
angle: two shrine gates by one shore, one drawn as a gate and the famous one as a building, followed until we know why
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## The chain

1. **Question.** Two shrine gates stand by the same shore. OpenStreetMap draws the one on a road as a
   gate, and the famous one in the sea as just another building. How does a page know what to draw?
2. **Because** the map has never seen either gate. It only has a list of records: a place, and a label
   for what is there. Nothing in the list says how to draw it.
3. **So** the map has to bring the drawings itself. It keeps a table with two columns: the label, and
   how to draw it. One row for bench draws every bench in the world, even a new one.
4. **But** a label can arrive that has no row. "Ceremonial gate" had none for a year. The map does not
   guess, **so** it skipped that gate and went on with the list.
5. **So** why not let a record bring its own drawing? **Because** anyone may write in the list, and one
   bad drawing could ruin the map for everyone.
6. **So** the list is open and the table is not: only a few people may add a row.
7. **So** when they added one, it did all the work: more than thirteen thousand gates had waited, and
   not one record had to change.
8. **But** not for the famous gate, **because** it had lost that label. It had it for two days, until
   someone noted what kind of building it is.
9. Its record still has the word torii fifteen times, and a link to a photograph. **But** the map does
   not add that up. It looks for a label it knows, **so** it finds building.
10. **And** when it finds none, it does not say so: thirty-six lanterns on the same shore are missing from
    the picture. Fine for a lantern, **but** on a shop page it could be the price. **So** a record that
    matters has to carry its own mark: don't skip me.
11. **So** put the one label back, on our own copy, and the famous gate is drawn as a gate.
12. **Answer.** It never saw two gates. It looked up two labels. Anyone may write a label, **but** the
    page only draws what its table has.

## Intent

One film on the idea behind the article "A Table With Two Columns" (quirq.xyz/page-registries): a page
draws things it has never seen by looking up a name in a table of its own. It is for someone who will
not read the article, so the table is one that everybody has used: a map and its signs. It plays on
qtube and on YouTube.

**The question it opens with:** how does a page like this know what to draw?

**The answer it ends with:** anyone may write a label. But the page only draws what its table has.

**The example that goes all the way:** the two gates. They are on screen in the first frame, the gate on
the road is skipped in 05 and drawn in 08, the famous gate loses its label in 10, and gets it back, on
our own copy, in 14.

Five parts: the open; I, The table; II, Who may write; III, The famous gate, at night; the close at
dawn.

User direction, verbatim, as the lead passed it on: "make sure that the content is well thought
through, high quality and makes sense end to end."

## The picture that returns

An engraved plan of the real shore, seen from above, drawn from the map's own data. Every record on it
is a pin with a paper tag on a string: the label. Beside it stands the map's key, and the key is the
table: labels on the left, drawings on the right, and one empty row that waits. Nothing gets drawn on
the plan until its tag has found its row.

Six plates are made for this film:

- the two gates in their landscape, the first picture (the gates come back in the last one);
- the shore, from above, with its two gates, its trees, its six benches and its thirty-six lanterns;
- the key, with the row that is empty until frame 08, and the sign for a gate drawn stroke by stroke;
  the same key with the rows of a shop page;
- every gate with the label as one dot: 14,028 dots, and the ones in Japan draw Japan by themselves;
- the famous gate from the water, at night, with its tag;
- one paper lantern, for the shop page.

## Assets

- The article: .src/writings/page-registries/, read in full, with its figures.
- The lab: lab/run.sh, output in lab/out.txt. It runs the map's own lookup (its two public files, before
  and after September 2026) on real records, then gives the same records and table to a small page of
  our own in Chrome, and breaks the rules one at a time.
- The map data: lab/data/, © OpenStreetMap contributors, Open Database License. The style and its signs
  are CC0.
- The quality reference: the Git film of this batch.

## Customizations

- Bella at 0.85 and the paper look, as the whole series. The music is the shipped score.
- Night falls on chapter III: the lanterns burn on the shore, and the map laid over it stays empty.
- The HUD counter says how many of our two gates the picture on screen draws as a gate: 1 on today's map
  in 01, 0 from 02 to 07, where the film starts again from the bare list, 1 from 08 on, and 2 only in
  the close, on our own copy. The badge is GATES THE MAP HAS SEEN, 0: the film's answer. It comes in on
  the word "seen" in 02 and stays true to the end.

## Notes

- The words, each shown before it is said: record, label, row, torii. The map's own words are small on
  screen, once: a label is a tag, the table is its style.
- Every picture of the map keeps the credit © OpenStreetMap contributors in its corner. The description
  on YouTube and qtube also needs openstreetmap.org/copyright.
- The famous gate's record can change any day, and a viewer of the film could be the one who changes
  it. Its screens carry the date, 16 DEC 2026. Look it up again before the last render.
- The survey app that took the label off did what it is built to do (one kind for each building). The
  film names no person and no app.
- On the live map the solid black gate sign means a Shinto shrine, not a gate. Crop captures between
  the two gates, where there is none.
- No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory.
