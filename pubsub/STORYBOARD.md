---
format: 1920x1080
duration: 218
message: "When one listener is slow, somebody has to hold the messages, and somebody has to pay."
arc: Hook → The shop and the bill → I The pile → II The plan → III No middle (night) → Close (callback to the hook)
audience: people who have met queues, notifications or message servers, and have never asked what sits in the middle
mode: collaborative (a film of the writings batch; the lead reviewed the script before the film was built)
---

# Publish and subscribe · A field guide in plates

**Message.** One message, many listeners: what happens when one of them is slow? Somebody has to
hold the messages, and somebody has to pay. Three servers hold a pile they did not plan, and the
bill lands further out each time. A log is the same pile, planned. Where there is no middle, nobody
can hold much, and the rest is dropped.

**The spine.** One shop, one kettle (sale 5,000), three listeners, one of them stuck: the report.
Only the nameplate on the middle changes. The film has two characters. The kettle is always blue
and can always be found. The bill hangs on one nail at the right, with two questions on it, held by
and paid by; the same slip changes hands from frame to frame, its old names struck through, until
it deals itself out in frame 12 and again, six times, in frame 22. The hands tell who is paying by
their sleeves: plain for the report, striped for the shop, bare for everybody else. The badge says
what stays true all the way: LISTENERS · 1 OF 3 SLOW. The HUD counter is what is held for the
report: 17,298, 32,286, then 0 when the pile is thrown away, up to 1,048,501. When the pile becomes
a plan, its label changes with the question.

**Distance.** The place stays, the distance changes: out to the whole shop (02, 08), in on the
desks (03), in on the tubes (04, 06), along the log and in on one bookmark (15), from one lit
machine to a whole village (20).

**Brand.** The paper theme (warm paper by day, ink at night; Instrument Serif and Newsreader;
JetBrains Mono for labels and cards); the one accent is the paper link blue. It marks the kettle
and the thing the voice is naming now, never decoration. The close carries WRITTEN BY Suraj Sharma
· XO Labs.

**Bans.** No fake output: terminal lines are the lab's. No logos: Redis, NATS, Postgres and Google
are names in type. No queue, buffer or offset in the voice: a pile and a bookmark. No glow, no
gradient text, no dashes.

**Truthfulness.** Real: every count in 04, 06, 07, 10, 11, 12, 15 and 17's last note (lab/run.sh,
16 Dec 2026, this Mac, default limits), drawn to scale in 07 and 15. The dial in 09 is the article's
single run and says so. 17, 18 and 21 come from Google's documents and from the library's source,
and say so. Illustrative: the machine, the lockers, the rack and the 22 houses of frame 20, which is
marked EXAMPLE.

**Seams.** Chromatic spikes by default. A soft cross into 02, 12 and 17; a pan into 03, 15 and 21,
where the next frame is further along the same sheet; a whip into 07 and 11, where the middle acts
on its own. Light leaks into cards I and II, dusk into III, dawn into the close. The captions follow
the batch's shared rule (a sentence always ends its caption), so the question in 12 stands whole,
and the subtitle file is cut by the same lines of src/runtime.js.

## Frame 1: One of them is slow (0:00.0 to 0:06.2)

- scene: plate "horn": a message drops into a speaking horn and goes out over a crowd; one of them does not take it.
- duration: 6.18
- transition_in: cut
- voiceover: "One message, many listeners. What happens when one of them is slow?"
- src: index.html#s01
- status: built

They take it as the wave passes. On "one of them" the crowd dims until one is left, and what that one has not taken starts to pile up over its head; the question mark lands on "slow". That pile is the film.

## Frame 2: A shop says it once (0:06.2 to 0:21.3)

- scene: plate "shop": the shop, the server in the middle, three booths with their tags, and the pipes between them.
- duration: 15.14
- transition_in: cross
- voiceover: "A shop sells a kettle, and says so once, to a server in the middle. The server passes a copy to every program that asked to hear about sales. The shop publishes, the programs subscribe."
- src: index.html#s02
- status: built

It opens close, with the shop in the middle of the frame, and moves out before the server is named. One card goes up the pipe on "once", three come out on "copy". SALES lights on the three booths on "asked". The film's two words land over the two ends of the drawing.

## Frame 3: Two keep up, one stops (0:21.3 to 0:31.5)

- scene: plate "desks": the three booths, close: an envelope, a box, a daily report under a lamp.
- duration: 10.15
- transition_in: pan
- voiceover: "One emails the receipt. One gets the box packed. The third writes the daily report, and today it has stopped reading."
- src: index.html#s03
- status: built

Each desk does its job on its own words. On "it has stopped" the lamp goes out with the pen in the air, the kettle's card comes up the pipe, and nobody reads it. The counter takes its first 1.

## Frame 4: The copies pile up (0:31.5 to 0:40.5)

- scene: plate "tubes": the machine in the middle, close, with a tube for each listener. At the right the bill drops onto its nail.
- duration: 9.01
- transition_in: chroma
- voiceover: "Sales keep coming, so its copies pile up in the middle. Who holds that pile, and who pays when it's full?"
- src: index.html#s04
- status: built

The camera goes in from the whole shop until the machine fills the frame. Cards fall straight through two tubes and stay in the third, with the kettle at the bottom. The bill asks the film's two questions in order, HELD BY on "holds" and PAID BY on "pays", and has no answers.

## Frame 5: The pile (0:40.5 to 0:43.1)

- scene: chapter card. I, The pile: a copy for every listener
- duration: 2.60
- transition_in: leak
- src: index.html#s05
- status: built

A silent card on a light leak, under the rising swell.

## Frame 6: Redis cuts it off (0:43.1 to 0:54.9)

- scene: the same machine with a name, the 32 MB mark on the report's tube, and the line of redis.conf that sets it.
- duration: 11.79
- transition_in: chroma
- voiceover: "Say the middle is Redis. It keeps a pile in memory for each listener. At thirty-two megabytes, it cuts the slow one off, and its pile is thrown away."
- src: index.html#s06
- status: built

The tube fills to the mark on the number. On "cuts" the report's pipe comes off at the joint; on "thrown away" the floor of the tube opens and the pile goes, the kettle with it. Small, under the number: or 8 MB for 60 seconds.

## Frame 7: Thirty-two thousand sales, gone (0:54.9 to 1:05.7)

- scene: the run on this Mac, drawn to scale: what Redis answered the shop for each of 50,000 sales, and what each listener got.
- duration: 10.84
- transition_in: whip
- voiceover: "When we tried it, that was thirty-two thousand sales, the kettle among them. And for each one, Redis had told the shop it went to all three."
- src: index.html#s07
- status: built

The report's bar stops at once and the hatched part grows to 32,286. The kettle stands at 5,000 and a line drops through the three bars: got it, got it, crossed out. On "told" the strip of answers lights: 3, 3, 3. The report's hand takes the bill.

## Frame 8: NATS slows the shop (1:05.7 to 1:15.3)

- scene: the machine takes its second name, then the whole place: a valve on the long pipe, and sales queueing back to the shop door.
- duration: 9.57
- transition_in: chroma
- voiceover: "Put NATS in the middle, and it slows the shop instead. Once the pile is three-quarters full, every new sale has to wait."
- src: index.html#s08
- status: built

The nameplate turns on "NATS" and the report's name is struck off the bill. The tube reaches 48 of 64 MB on "three-quarters"; the valve closes and the cards wait in line, a few milliseconds, every time. Right after "instead", a note says that this is the default, and what happens when it is turned off.

## Frame 9: Twenty times slower, for one listener (1:15.3 to 1:25.3)

- scene: plate "gauge": the shop's speed on a dial; then a stopwatch, and the report's cut pipe.
- duration: 10.03
- transition_in: chroma
- voiceover: "In one test, one stuck listener made the shop twenty times slower. After ten seconds, NATS cut the listener off anyway."
- src: index.html#s09
- status: built

The needle falls from 98,000 to 4,500 sales a second on "twenty times slower", and the striped sleeve takes the bill. The watch runs its ten seconds in two, and says so ("shown 5 times faster"), and the line is cut: then the report, too. The fig line says MEASURED FOR THE ARTICLE, one run, and a note says how much slower depends on the test.

## Frame 10: Postgres cuts nobody off (1:25.3 to 1:35.9)

- scene: plate "tank": the machine's third name; the glass between the tubes goes up and there is one pile for all three.
- duration: 10.60
- transition_in: chroma
- voiceover: "Postgres cuts nobody off. All its listeners share one pile, up to eight gigabytes, and a message stays until the slowest has read it."
- src: index.html#s10
- status: built

The shop's name comes off the bill. Two readers ride up at the top of the pile; the report stays at the bottom, on the kettle, and everything above it is kept for it. Small: one pile for the whole server, and a restart empties it.

## Frame 11: The sale it would not save (1:35.9 to 1:49.0)

- scene: plate "brim": the one pile from the side, full to the brim, and the next sale coming in from the left. Under it the real lines from the run.
- duration: 13.09
- transition_in: whip
- voiceover: "With the report stuck, we filled the pile. The next sale was a lamp. Here, saving a sale and announcing it are one step, so Postgres refused to save it."
- src: index.html#s11
- status: built

The pile fills to the 8 GB line, "filled in 56 seconds". A window called THE NEXT SALE opens on those words and waits, empty, while the lamp is drawn. With the lamp comes the note, early enough to be read: filled on purpose, with 7.9 KB announcements, and the manual's own opinion of 8 GB. Save and announce are two halves of one block. The second half meets the full pile and stops, so the first cannot go in either. The error lands on "refused"; the count of the lamp is 0. Then every hand takes the bill.

## Frame 12: The bill keeps moving (1:49.0 to 2:02.4)

- scene: another program in another database, refused; then the slip dealt out as three; then the pile on its side.
- duration: 13.40
- transition_in: cross
- voiceover: "It refused everyone on that server with news to announce. So each time, the bill just moved: to the report, to the shop, to everyone. What if the pile were the plan?"
- src: index.html#s12
- status: built

A library's program, in its own database, meets the same error: one pile for every database on the server. Then the hinge. One slip slides out from under the other, and each takes its name, its price and its hand on its "to". On "What" the bills and the cabinet go, and only then does the question come, into the place they left. The pile tips over and lies down under it as a strip of numbered cells.

## Frame 13: The plan (2:02.4 to 2:05.0)

- scene: chapter card. II, The plan: write it down once
- duration: 2.60
- transition_in: leak
- src: index.html#s13
- status: built

A silent card on a light leak, under a lighter swell.

## Frame 14: Write it down once (2:05.0 to 2:16.3)

- scene: plate "log": the same pipe and the same three listeners, and at its end one more: a machine that writes each sale on one strip of paper.
- duration: 11.28
- transition_in: chroma
- voiceover: "Add one more listener, whose only job is to write every message down, once, in order. That's a log, and Redis and NATS both have one."
- src: index.html#s14
- status: built

One cell a sale, in order, 4,996 to 5,002. The kettle is written on "once". The thing gets its name on "log", and the two real ones theirs.

## Frame 15: A bookmark, not a pile (2:16.3 to 2:26.5)

- scene: the whole log to scale, 50,000 sales, with a ribbon for each listener; under it the cells where the report's ribbon lies.
- duration: 10.26
- transition_in: pan
- voiceover: "Now each listener needs a bookmark, not a pile. The report isn't cut off, just a long way behind, and the kettle is still there."
- src: index.html#s15
- status: built

The log lies across the middle of the frame and gets its ribbons: two at the end, one near the start. On "The report" it moves up, and the place where that ribbon lies opens under it, close up, with its label, "next for the report". On "just" the log turns blue from there to the end: 45,001 behind. On "kettle" the camera goes in until only the ribbon and the next cell are left: it is still there. The bill says you, on purpose.

## Frame 16: Slow, or crashed? (2:26.5 to 2:35.9)

- scene: plate "shut": the report's desk behind a shutter. We may look behind it, twice; the middle may not.
- duration: 9.31
- transition_in: chroma
- voiceover: "But say the report takes the kettle and goes quiet. Is it slow, or has it crashed? From the middle, they look the same."
- src: index.html#s16
- status: built

The shutter goes see-through on "slow", and the desk is still writing; the camera slides over on "or", and the next desk has fallen over. Then both are shut again, and on "look" the same sign drops on each: no answer. The equals sign comes on "same". The music closes in for this one frame.

## Frame 17: Lent, not given (2:35.9 to 2:48.5)

- scene: a library slip for the kettle: lent to, due back, done? Beside it the daily report's page.
- duration: 12.69
- transition_in: cross
- voiceover: "So Google's service only lends a message. If no one says done in time, it goes out again. Nothing is lost, but a slow report may count the kettle twice."
- src: index.html#s17
- status: built

The ten seconds run out along a line under "in 10 s" (a note says they are shown 4 times faster); the first line is stamped overdue and a second one is written. The same kettle, 5,000, lands on the page twice, and the count goes from 1 to 2: but the shop sold one. Notes give the 10 second default, the renewals, and the same rule run here in Redis Streams.

## Frame 18: Seven days, and rent (2:48.5 to 3:00.9)

- scene: plate "lockers": seven lockers for seven days, and the kettle moving along them.
- duration: 12.38
- transition_in: chroma
- voiceover: "Even a planned pile has an end. Google keeps an unread message for seven days, unless you ask for longer. After the first day, it charges rent."
- src: index.html#s18
- status: built

The honest limit. It opens on the last locker, pulls back to all seven, and the kettle goes from day to day until it drops out of the chute. A dashed locker says "or up to 31". Then the first day is marked free, and every other day takes a coin. The bill comes over from 17 as it was, in the same hands, and the rent is added under the sale that was counted twice.

## Frame 19: No middle (3:00.9 to 3:03.5)

- scene: chapter card. III, No middle: nobody to hold it
- duration: 2.60
- transition_in: dusk
- src: index.html#s19
- status: built

A silent card while dusk falls.

## Frame 20: Neighbours telling neighbours (3:03.5 to 3:14.3)

- scene: plate "village", at night: the machine is the only light; it goes out, and 22 houses stand where it was.
- duration: 10.78
- transition_in: chroma
- voiceover: "So far, the middle has held the pile. Some networks have no middle. Each computer tells a few neighbours, and they tell theirs, like gossip."
- src: index.html#s20
- status: built

Another world. The camera backs away on "some networks", the light goes on "no", and one house has the news of the kettle. The windows light from house to house, one hop at a time, until all 22 have it.

## Frame 21: A small pile, then drop the rest (3:14.3 to 3:23.8)

- scene: plate "rack": one house, close, and its 32 places for one slow neighbour.
- duration: 9.54
- transition_in: pan
- voiceover: "For a slow neighbour, each one keeps a small pile, then drops the rest. Fine for a live score, not for a sale."
- src: index.html#s21
- status: built

The rack fills, and what comes after it falls in the grass, the kettle too. The score ticks over: the next one puts it right. The kettle is crossed out: nothing puts a sale right. The bill is back in the hand that took it in frame 07.

## Frame 22: Somebody has to pay (3:23.8 to 3:38.0)

- scene: all six bills side by side; then the answer between the kettle and a pile, where to read more, and the writer's credit.
- duration: 14.17
- transition_in: dawn
- voiceover: "So when one of them is slow, somebody has to hold the messages, and somebody has to pay. Choose who, before the pile does."
- src: index.html#s22
- status: built

The slips drop onto their nails one by one until "slow". The holders are underlined on "hold"; every payer turns blue, with a hand on each slip, on "pay". They let go, the row moves up, and the answer stands under it. Then stillness.
