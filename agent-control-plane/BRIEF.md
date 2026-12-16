---
workflow: explainer-film
flow: automation
storyboard: yes
message: "How can one app talk to four agents? It doesn't. It knows one door, and behind it, every agent has its own translator."
destination: embed
aspect: 1920x1080
language: en
audience: people who use an AI agent or two and wonder how one app can work with all of them; no code knowledge assumed
length: ~215s
angle: one small question sent through one door to four agents, then to a calculator
voice: kokoro:af_bella@0.85
---

## Intent

One film on the idea behind the article Anatomy of an Agent Control Plane (quirq.xyz/xo-space): how
an app can work with many agents and have none of them built in. The film shows why that is hard and
the one rule that makes it work. It is not a tour of the article, or of XO Space.

User direction for the batch, verbatim: "just like how we created videos for projects I want to
make individual videos on every topic on "https://github.com/sharmasuraj0123/writings" and then
push those videos to youtube once done, we can make them in parallel but make sure that the
content is well thought through high quality and makes sense end to end"

## The chain

1. **Question.** You can ask four AI agents the same thing, but an app has to ask each in its own
   way. How can one app talk to all four?
2. **So** send all four one small question: what is 17 times 23? **But** two are programs the app has
   to start, and two are already running behind a web address.
3. **So** the obvious way is to write that into the app: if it's this one, do that. **But** the app
   also needs each one's history, costs and sign-in. In XO Space that comes to 54 places, and a fifth
   agent could mean changing them all.
4. **So** XO Space turns it round: its main part, the core, may not contain any agent's name.
5. **But** it still has to find each agent. **So** each one has a card, with plain facts.
6. **But** a card can't hold a conversation. **So** each one also has a translator.
7. **But** the core may not name a translator either. **So** the name travels with the question, as a
   label, and one door opens on the translator that fits.
8. **So** the same question can go out four times with only the label changed, and each translator
   puts it the way its agent needs.
9. **But** the answers come back just as different. **So** each translator picks out what the app
   needs, and the app shows the same 391, four times.
10. **But** is it true? **If** the core doesn't know who's there, anything should fit. A calculator,
    plugged in with 26 lines, answers 391, and none of the 54 places has changed.
11. **But** that holds only while everyone keeps the rule. **So** a test reads the core and fails if
    it finds a name.
12. **But** the differences haven't gone, they've moved: the door is about a hundred lines, the four
    translators over twenty thousand. **Answer:** one app doesn't talk to four agents. It knows one
    door, and behind it, every agent has its own translator.

Chapters: the question, No names, There and back, The fifth (night), the answer.

## Assets

- The article: .src/writings/xo-space/, read in full.
- The code: XO Space 2.3.0 (github.com/quirq-ai/xo-space, MIT), its newest release.
- The lab: lab/run.sh runs a copy of it on this Mac and sends the question to four agents, then to a
  calculator (lab/calculator/). lab/out.txt is its output.
- The quality reference: the Innernet field guide film, and the Git film in this series.

## Customizations

- Bella at 0.85 and the paper look, as the whole series. The music is the shipped score.
- Night falls on chapter III, when something that isn't an agent is plugged in.
- The question slip, WHAT IS 17 TIMES 23?, is on screen from the first frame to the last.
- The HUD counter is ANSWERS: 0, then 4 from frame 11, then 5 from frame 14, as in the lab. The badge
  is the one question they all got, 17 × 23.

## Notes

- Four words are new, each shown before it is named: core, card, translator, door. The code calls
  them core, manifest, adapter and capability loader; the screen says so once, small.
- The model behind Claude Code and Codex, and the Hermes and OpenClaw gateways, are stand-ins that
  always answer 391. The screen says so: the lab tests the way there and back, not the sum. Only the
  calculator works it out.
- Hermes and OpenClaw take almost the same web request. Never say four formats or four languages.
- The app still listens for two kinds of stream. The line says "what you see is the same".
- Do not explain what surrounds a model (harnesses), what XO Space shows (xo-space) or how it keeps
  its files (xo-space-architecture): they are films of their own.
- No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory.
