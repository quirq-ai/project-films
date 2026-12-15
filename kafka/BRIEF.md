---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "When Kafka says it has your message, it means enough machines are holding it in memory."
destination: embed
aspect: 1920x1080
language: en
audience: people who have heard of Kafka, or rely on something that says "got it", and have never asked what that means
length: ~215s
angle: one message, from the request that carries it to a reader's place in the list
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

One film of the writings batch: one film for each topic of
github.com/sharmasuraj0123/writings. It tells the main idea of the five-part series "Kafka,
taken apart" to someone who will not read the articles. It plays on qtube and on YouTube.

The question it opens with: Kafka says it has your message; what did it just promise? The
answer it ends with: enough machines are holding it in memory. Not that it is on a disk, and
not that anyone has read it.

Five parts: the open; I, The list (what Kafka does with your message); II, The copies (what
the answer waits for); III, The reader (what the answer leaves out), at night, because a
reader can come hours later; the close at dawn.

User direction, verbatim: "just like how we created videos for projects I want to make
individual videos on every topic on "https://github.com/sharmasuraj0123/writings" and then
push those videos to youtube once done, we can make them in parallel but make sure that the
content is well thought through high quality and makes sense end to end"

## The chain

1. Question: Kafka says it has your message. What did it just promise?
2. The guess is "it is saved on a disk", because that is what saved means nearly everywhere.
   But Kafka does not say that.
3. So look at what it does. It adds the message to the end of a list and gives it the next
   number. It never moves or changes one that is already there.
4. But the end of that list is in the computer's memory. The disk gets it later, and waiting
   for the disk is slow, so by default Kafka does not wait.
5. So on one machine the answer is weak: a crash loses nothing, but a power cut can take the
   newest messages.
6. So other machines keep the same list. And because it only grows at the end, one number says
   how far a copy has got: a copy that asks for number one must have number zero.
7. So the request is a receipt, and Kafka can hold its answer until every copy that is keeping
   up has the message.
8. But then one frozen copy stops every answer. So Kafka drops it, and you choose the fewest
   copies that will do. If you never choose, that is one.
9. So the promise has an edge: every machine that holds the message losing power together.
10. But held is not read. A reader also asks by number, and keeps its own place, so a crash
    between the work and saving the place means the work is done twice.
11. But the saved place is one more message in another list. So if the result is a message too,
    Kafka can make both count, or neither. Outside Kafka it can't.
12. Answer: enough machines are holding it in memory. Not on a disk, and not read. The rest
    follows from a list you only add to.

## Assets

- The articles: .src/writings/kafka/ (the hub and five parts), read in full, with every figure.
- The message: the 139 bytes the article captured from a real Kafka 4.4.0 client, carrying
  the text hello-wire.
- The lab: lab/run.sh rebuilds and checks those bytes and times a write against a disk save.
  lab/out.txt is its output on this Mac. It is not a Kafka broker, and the film says so.
- The quality reference: the Innernet field guide film.

## Customizations

- Bella at 0.85 and the paper look, as the whole series. The music is the shipped score.
- Night falls on chapter III.

## Notes

- The example is one message, hello-wire. Its bytes are real. The three machines it is drawn
  on are the example's: three copies, and two as the fewest that will do.
- The HUD counter is the number of machines whose list holds our message: 0, 1, then 3.
- The voice says "list" until it is named a log, and "number" for what Kafka calls an offset.
- It names three new things: log, in sync (on screen), exactly once.
- No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory.
