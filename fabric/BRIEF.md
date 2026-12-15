---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "They agree on who must sign. The ledger is the easy part."
destination: embed
aspect: 1920x1080
language: en
audience: people who have heard that companies share a ledger, and wonder why they would believe it
length: 223s
angle: one container of coffee, sold twice by one of three companies that keep one record
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

One film of the writings batch: one film for each topic of github.com/sharmasuraj0123/writings.
It tells the main idea of the five-part series "Hyperledger Fabric, taken apart" from start to
finish, for someone who will not read the articles. It plays on qtube and on YouTube.

The question it opens with: how do companies that don't trust each other keep one record? The
answer it ends with: they agree on who must sign; the ledger is the easy part.

The example: container 7, 320 bags of coffee. The grower sells it to the roaster, then sells it
again to the importer. The three companies share one record, and the usual rule: two of the
three must sign. Everything in the film happens to that container, its price, or that rule.

Five parts: the open; I, Signed (how one sale gets in); II, Seen (what the others can find out),
at night; III, Agreed (who sets the rule, and where it stops working); the close at dawn.

### The chain

1. **Question.** How do companies that don't trust each other keep one record?
2. **Because** whoever keeps the only copy can write what it likes, every company keeps a full
   copy of its own.
3. **But** copies drift apart unless everyone agrees which changes count, **so** a rule comes
   first: two of the three must sign.
4. **So** a sale starts as a question to two companies. Each runs the same check on its own copy
   and signs. Nothing is written yet.
5. **But** because nothing is written yet, the same container can be sold again, with two good
   signatures as well. **So** a separate service puts the sales in order. It cannot approve one.
6. **So** each company checks the same ordered list for itself. The first sale counts, the second
   is kept and marked invalid, and three copies give one answer.
7. **But** what everyone checks, everyone sees, price included. **So** the price can go privately
   between two companies. The record gets only its hash, and that is what everyone then checks.
8. **But** a price is easy to guess: ours came back from its hash in four seconds (the surprise).
   **So** the companies must mix in a salt, because the software won't.
9. **And** the rule is theirs to set too. It sits in the same record, **so** it takes two
   signatures to change. No company can leave alone, and two can vote the third out.
10. **But** two can also cheat: a signature says who signed, not what they ran (the limit).
    **So** everything hangs on who must sign.
11. **Because** the software was never the slow part (a first transaction in 31 seconds), what
    stopped the networks that closed was agreeing, in their operators' own words.
12. **Answer.** They agree on who must sign. The ledger is the easy part.

User direction, verbatim: "just like how we created videos for projects I want to make
individual videos on every topic on "https://github.com/sharmasuraj0123/writings" and then
push those videos to youtube once done, we can make them in parallel but make sure that the
content is well thought through high quality and makes sense end to end"

## Assets

- The articles: .src/writings/fabric/ (the hub and five parts), read in full, with their figures.
- The lab: lab/run.sh and lab/container.py. Fabric is not on this Mac and may not be installed
  for the film, so the lab runs only the arithmetic of one Fabric transaction, written again from
  the source at v3.1.5, and says so. Output in lab/out.txt and lab/out-ten.txt.
- The sources: Fabric's code and docs at v3.1.5, read on the web and compared with main on the
  day; the two operators' statements.
- The quality reference: the git film.

## Customizations

- Bella at 0.85 and the paper look, as the whole series. The music is the shipped score.
- Night falls on chapter II, where the price is meant to be a secret.

## Notes

- Roles, not names: grower, roaster, importer. The companies, the container, the price and the
  cheating are made up, and the open says EXAMPLE.
- Four things are named in the voice, each after it is shown: ledger, block, hash, salt. Fabric's
  own words (proposal, endorsement, ordering service, private data collection) are labels on
  screen only.
- Two kinds of number, never mixed: LOCAL RUN (our lab's arithmetic, without Fabric) and MEASURED
  FOR THE ARTICLE, DEC 2026 (runs on Fabric v3.1.5). The one case nobody ran, the two that cheat,
  says FROM FABRIC'S DOCUMENTATION, NOT A TEST.
- The two closed networks speak in their own words, with the source and the date on screen.
- Two other films already show a chat app on Fabric (three made-up companies, different names).
  This one shares no names, example or drawings with them.
- No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory.
