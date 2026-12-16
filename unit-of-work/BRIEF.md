---
workflow: explainer-film
flow: automation
storyboard: yes
message: "What counts the work AI finishes? A unit of work: one owner, one meaning of done, and a check that it's done."
destination: embed
aspect: 1920x1080
language: en
audience: people who use or pay for AI at work and have seen it say "done" too soon; no knowledge of agents, tokens or databases assumed
length: ~205s
angle: one small job, asked three times whether it is finished (the agent, the bill, the record)
voice: kokoro:af_bella@0.85
---

## Intent

One film on the idea behind two articles, What is a unit of work? and the quirq whitepaper
(quirq.xyz): AI is metered by what it uses, and nothing counts what it finishes. The film shows why
that is hard and what the proposal is. It is not a tour of either article.

User direction for the batch, verbatim: "just like how we created videos for projects I want to
make individual videos on every topic on "https://github.com/sharmasuraj0123/writings" and then
push those videos to youtube once done, we can make them in parallel but make sure that the
content is well thought through high quality and makes sense end to end"

## The chain

1. **Question.** AI is metered by every word it reads and writes. What counts the work it finishes?
2. **So** follow one job from a public test: a customer who quit gaming wants to send back a
   keyboard and a mouse.
3. **Ask the agent.** It says done, and the customer says thank you. For one real support tool that
   thank you is the check, and the chat is charged for.
4. **But** the shop's own record says no: the mouse is not coming back, and a camera is. **And** it
   is not only this agent: almost half of newer agents' failures in this shop ended in "done".
5. **So** ask the bill, which cannot be talked round. **But** the same job was tried four times, and
   the try that went wrong cost the most.
6. **Because** four tries prove nothing, count three thousand more. Failing took more than
   finishing for all nine agents, and two thirds of all they used went into failures. The bill
   counts trying, not finishing.
7. **So** look at the record. **But** a record cannot say what was wanted, **so** what done means is
   written down first.
8. **Because** an agent that wrote it would be grading its own work, one owner writes it, and says
   what the job is worth, before the work starts. That makes the job a unit of work.
9. **So** now all four tries can be checked. Four said done, three are. Those three units can be
   counted, because they could be checked.
10. **So** there are two meters: fourteen cents went in, three jobs came out.
11. **But** a check is only as good as what somebody wrote. The bank's once failed agents for
    double-checking. Repaired, it graded the same work again: 37 in a hundred became 46.
    **And** some work, like advice, leaves no record that says it was good.
12. **So** it is a proposal, from quirq, whose quirq is a dollar's worth of checked work.
    **Answer:** a unit of work: one owner, one meaning of done, and a check that it's done.

Chapters: the question and the job, Said, Spent (night), Done, the answer.

## Assets

- The articles: .src/writings/what-is-quirq/ and .src/writings/whitepaper/, read in full.
- The example: task 14 of the shop jobs in tau2-bench, a public test of AI agents by Sierra (MIT
  licence), in its published result file of 5 June 2025.
- The lab: lab/run.sh replays the four tries on this Mac and checks them; lab/out.txt is its output.
  lab/bills.txt is our count of what finished and failed tries used, from the test's public files.
- The quality reference: the Innernet field guide film, and the Git film in this series.

## Customizations

- Bella at 0.85 and the paper look, as the whole series. The music is the shipped score.
- Night falls on chapter II, the bill.
- The two meters of the first line stay on screen. The HUD counter is FINISHED AND CHECKED: 0 until
  the check has run (frame 14), then 3. The badge is what the same four tries used, 14.03¢.

## Notes

- Say "proposal". The long article says itself that nothing on its page has been measured.
- Every number on screen says whose it is: LOCAL RUN for the replay, OUR COUNT for the bills, the
  study's or the test's own name for the rest. The job's price ($4.00) is marked EXAMPLE.
- The shop and the customer are simulated, and the screen says so.
- "The record" always means the shop's own database. "Done" in the voice is our short word for what
  each agent wrote ("has been submitted"), and the screen shows the agent's words.
- What surrounds a model is the harnesses film's subject, and is not explained here.
- No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory.
