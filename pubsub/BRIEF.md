---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "When one listener is slow, somebody has to hold the messages, and somebody has to pay."
destination: embed
aspect: 1920x1080
language: en
audience: people who have met queues, notifications or message servers, and have never asked what sits in the middle
length: ~220s
angle: one shop, one kettle and one report that stopped reading; only the server in the middle changes
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## The chain

Written before any line of the script.

1. **Question.** One message, many listeners. What happens when one of them is slow?
2. **Because** the shop says "kettle sold" once and then gets on with its day, a server in the
   middle has to keep the slow listener's copy until it is read.
3. **But** sales keep coming, so one waiting copy becomes a pile, and no pile can grow for ever.
   Somebody holds it, and somebody pays when it is full.
4. **So** Redis gives each listener a pile in memory. At 32 MB it cuts the slow one off and throws
   the pile away. The listener pays, and the shop sees no error.
5. **But** now the kettle is gone. **So** NATS slows the shop first, to give the listener time.
   Now the shop pays too, and a listener that has really stopped is cut off anyway.
6. **But** a sale must not be lost. **So** Postgres cuts nobody off: one pile on disk for
   everyone, and a message stays until the slowest has read it. When that is full, nobody who
   announces can save anything. Everyone pays.
7. **Because** none of these piles was planned, the bill lands on whoever is nearest. **So** make
   the pile the plan.
8. **So** add one listener whose only job is to write everything down, once, in order: a log. The
   others need only a bookmark, and slow now means a few pages behind. You pay, in disk, on purpose.
9. **But** from the middle, slow and dead look the same. **So** Google's service only lends a
   message: no "done" in time, and it goes out again. Nothing is lost, and the price is that a
   slow listener can hear it twice.
10. **But** this pile ends too: seven days by default, and rent after the first. (The honest limit.)
11. **But** some networks have no middle. Then nobody can hold a pile: each computer keeps a short
    queue for a slow neighbour and drops what does not fit. Fine for a live score, not for a sale.
12. **Answer.** Somebody has to hold the messages, and somebody has to pay. Choose who, before the
    pile does.

Why the frames cannot swap: each system answers what the one before it got wrong, and the bill
moves outward each time: the listener, then the shop, then everyone, then you, on purpose. The last
chapter takes the middle away, and the rule still holds.

## Intent

One of the 42 films of the writings batch, from the five-part series "Publish and subscribe". It
has to stand on its own for someone who will not read the articles. It plays on qtube and on YouTube.

The question it opens with: one message, many listeners, so what happens when one of them is slow?
The answer it ends with: somebody has to hold the messages, and somebody has to pay.

Five parts: the open; I, The pile (Redis, NATS, Postgres); II, The plan (a log, a lease, and their
limit); III, No middle (gossip), at night; the close at dawn.

User direction, verbatim: "just like how we created videos for projects I want to make individual
videos on every topic on "https://github.com/sharmasuraj0123/writings" and then push those videos to
youtube once done, we can make them in parallel but make sure that the content is well thought
through high quality and makes sense end to end"

## The example

A shop sells a kettle and says so once. Three programs asked to hear about sales: one sends the
receipt, one packs the box, one writes the daily report. The report has stopped reading. The shop,
the kettle and the three listeners never change; only the nameplate on the middle does. A bill
("who pays") moves from desk to desk.

The kettle is sale number 5,000 in both labs. Chosen over an order number because it can be drawn,
and because "counted the kettle twice" is a harm anyone can see.

## Assets

- The articles: .src/writings/pubsub/ (the front page and five parts), read in full with their
  figures.
- The lab: `lab/run.sh`, output in `lab/out.txt`. The same shop and the same stopped report three
  times: in Redis 7.4.11, in a log (Redis Streams, same server), and in Postgres 16.2, all with
  their default limits, in throwaway containers with no network, from two images that were already
  on this Mac.
- The sources at today's newest releases, read on the web: see FACTS.md.
- The quality reference: the Innernet field guide film, and git/ for the writings batch.

## Customizations

- Bella at 0.85 and the paper look, as the whole series. The music is the shipped score.
- Night falls on chapter III, when the middle goes dark.

## Notes

- The Redis, log and Postgres numbers are the lab's real output. The NATS numbers are the article's
  and say so on screen (MEASURED FOR THE ARTICLE, DEC 2026). Google's loan and rent come from its
  docs and the gossip from its source, labelled FROM THE SOURCE or EXAMPLE.
- The HUD counter is what is waiting for the report: it goes up, and falls to 0 when a pile is
  thrown away.
- "Pile" is the film's one word for a buffer, a pending list and a queue. "Listener" is its one
  word for a subscriber. JetStream and gossipsub are named on screen only.
- Every limit in the voice is a default, and the screen says so.
- No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory.
