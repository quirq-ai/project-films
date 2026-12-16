---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "The click doesn't fetch the page. It only shows a page that was found, made and sent before."
destination: embed
aspect: 1920x1080
language: en
audience: people who click links every day; some of them build sites, and most have never asked what a router does
length: 232s
angle: one page of a small star guide, from the folder it starts in to the click that shows it
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

One film for the Next.js routing article of github.com/sharmasuraj0123/writings. It tells the
article's main idea from start to finish, so it has to stand on its own for someone who will
not read it. It plays on qtube and on YouTube.

The question it opens with: you click a link and the next page is just there; what happens in
between? The answer it ends with: often, only the last step. The page was found and made when
the site was built, and sent when you saw the link. The click only shows it.

Four parts: the open; I, When the site was built (find, make); II, When you saw the link (ask,
send, show); III, What it costs, at night; the close at dawn.

User direction, verbatim: "just like how we created videos for projects I want to make
individual videos on every topic on "https://github.com/sharmasuraj0123/writings" and then
push those videos to youtube once done, we can make them in parallel but make sure that the
content is well thought through high quality and makes sense end to end"

## The chain

1. Question: you click a link, and the next page is just there. What happens in between?
2. Because the page comes from another computer, you would expect five steps after the click:
   ask, find, make, send, show.
3. But on our site one click asked nothing and sent nothing, and the folder that held the page
   had already been deleted. So the steps must have happened earlier. When?
4. Because the folders are the addresses, and folders do not change between visits, one search
   is enough. So the build goes through them once and writes a table. (Find moves.)
5. But one address can fit two rows. So the table is sorted, exact addresses first, and the
   first row that fits is the right one.
6. Because Orion's page is the same for every visitor, making it once is enough too. So the
   build makes all twelve pages and saves them. (Make moves.)
7. So the server has no need of the folders. We deleted them, and every page still opened.
8. But a finished page still has to travel. So the browser does not wait for the click: it
   fetches the page when its link comes into view. (Ask and send move.)
9. So at the click only showing is left: keep what both pages share, replace the rest. That is why
   nothing was asked and nothing was sent.
10. But asking early has a price: twelve pages fetched, one opened. So a site started today
    fetches one shared part early, and Orion's own lines after the click.
11. And a page about this very moment cannot be made early at all, so its click has to wait.
12. Answer: often, only the last step. It feels as if the click fetches the page. The click only
    shows it.

## The picture that returns

One line down the screen, THE CLICK. Five step cards start on its right: ask, find, make, send,
show. Each chapter moves some of them to the left, to the moment they really happen. At the end
four are on the left and one is on the right. The counter counts the cards on the right.

## Assets

- The article: .sources/text/nextjs-routing.txt, read in full, and its 18 figures.
- The lab: lab/site is the whole star guide, lab/run.mjs builds it, deletes its folders, serves
  it and clicks, and lab/out.txt is the output on this Mac. assets/captures has the real pages.
- The star places are real: the Hipparcos catalogue, as kept in github.com/ofrohn/d3-celestial.
- The quality reference: the Innernet field guide film.

## Customizations

- Bella at 0.85 and the paper look, as the whole series. The music is the shipped score.
- Night falls on chapter III.

## Notes

- Counter: STEPS AFTER THE CLICK, the steps a click would still need at that moment of the story.
  A question mark at first, 5 as you would expect, 1 for the click we watch. Then the story goes
  back: 5 before the build, 4 once the table is written, 3 once the pages are made, 1 once the
  link is in view. At night 1, then 3 for a site started today (ask, send, show) and 4 for
  tonight (ask, make, send, show). The close asks again with the question mark, and ends at 1.
- Badge: PAGE FOLDERS THE SERVER READ 0. It is true from the first frame to the last, and the lab
  proves it: a rule that kills any program that reads them never touched the server.
- Everything on screen that looks like a table, a request or a time is the lab's own output.
- "Server" and "build" are said only after they are shown. New names: server, Next.js, build,
  prefetching.
- No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory.
