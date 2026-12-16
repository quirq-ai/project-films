---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "Your JSON should live somewhere that answers what you'll ask, keeps what you can't lose, and can't be taken away."
destination: embed
aspect: 1920x1080
language: en
audience: people whose programs save things, in a file or in a database, and who were never told how to choose
length: 228s
angle: a lost property office, one blue umbrella, and the three questions its record has to survive
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

One film of the writings batch: one film for each topic of
github.com/sharmasuraj0123/writings. It tells the main idea of "Where the JSON Lives" to
someone who will not read the article. It plays on qtube and on YouTube.

The question it opens with: an umbrella's record is JSON; where should it live? The answer it
ends with: somewhere that answers what you'll ask, keeps what you can't lose, and can't be
taken away. Each clause of the answer is one chapter, and each chapter's name is the question
its clause answers.

Five parts: the open; I, What will you ask? (finding the umbrella again); II, What can't you
lose? (changing its record safely); III, Who can take it away? (whose program you now depend
on), at night, when the office is closed; the close at dawn.

User direction, verbatim: "just like how we created videos for projects I want to make
individual videos on every topic on "https://github.com/sharmasuraj0123/writings" and then
push those videos to youtube once done, we can make them in parallel but make sure that the
content is well thought through high quality and makes sense end to end"

## The chain

1. Question: somebody left a blue umbrella on a tram. The lost property office writes down
   what it knows, as plain text with a name for every fact. That is JSON. Where should it live?
2. The umbrella has a tag, so the simplest home is a file named after the tag. If the tag is
   all you will ever ask by, that is enough, and you are done.
3. But nobody who loses an umbrella knows its tag. The owner asks for a blue one. A folder
   knows only the names of its files, so the program has to open all 20,000.
4. So move the records into a database, which answers questions about what is inside. It is
   forty times faster, but it still reads every record, because it cannot know what you will
   ask.
5. So tell it. It writes a second list, sorted by what you will ask, and goes straight to the
   blue umbrellas. But only that question got faster. So first: know what you will ask.
6. Now the owner takes the umbrella home, so its record has to change. In a file, a program
   reads the whole text, adds "claimed", and saves the whole text again.
7. But another program holds its own copy of that text, and saves over the top. The claim is
   gone, and nothing says so. At full speed, almost half of 2,000 changes vanish.
8. So tell a database only what to change, and it makes the two take turns: all 2,000 are
   kept. A counter on the door can lose one. Her umbrella cannot. So second: know what a lost
   change would cost you.
9. But now you need one program to read your own text. So who owns it? It can matter: in 2024
   the company behind one database changed the terms for every new version.
10. Nobody owns SQLite's code: its authors signed it away, and the papers are in a fireproof
    safe. And you can leave: all 20,000 files came back out, the same to the letter. So third:
    know who could take it away.
11. But SQLite is one computer, and one change at a time. Many computers need a database on a
    server, and the same three questions choose that one too.
12. Answer: somewhere that answers what you'll ask, keeps what you can't lose, and can't be
    taken away.

## Assets

- The article: .src/writings/where-the-json-lives/ (one page), read in full, with its figures.
- The lab: lab/run.sh makes the office, asks its two questions of the folder and of the
  database, races two programs on one record, and takes everything back out. lab/server.sh
  repeats the first two lessons on PostgreSQL. Their output on this Mac is in lab/out.txt and
  lab/out-server.txt. Every measured number in the film is there.
- The quality reference: the Innernet field guide film.

## Customizations

- Bella at 0.85 and the paper look, as the whole series. The music is the shipped score.
- Night falls on chapter III: the office is closed, and the question is who has the keys.

## Notes

- The example is a made-up office with real times, and the screen says so: MADE-UP RECORDS,
  REALLY TIMED. One record carries the film: tag 1042, a blue umbrella left on tram 4.
- The umbrella is blue because the paper look has one strong colour, and it is blue. Only the
  umbrella, and what is asked about it, has that colour.
- The trombone (tag 1043) is never spoken. It stands beside the umbrella in the open, with a
  broken latch where the umbrella has a handle: that is why the office writes JSON, and does
  not fill in a form.
- The voice names four things: JSON, database, SQLite, index. Redis and PostgreSQL are on
  screen only.
- The HUD counter is each chapter's own score: RECORDS READ in I, CHANGES LOST in II, FILES
  BACK OUT in III. The badge says TAG 1042 all the way.
- The last picture is the first one: the umbrella, left on tram 4 again.
- No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory.
