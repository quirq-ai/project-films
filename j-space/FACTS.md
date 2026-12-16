# Facts

Checked 16 Dec 2026.

- **The paper** (the source for every claim unless another is named): "Verbalizable
  Representations Form a Global Workspace in Language Models", Gurnee, Sofroniew and others,
  Anthropic, 6 July 2026, transformer-circuits.pub/2026/workspace. Also arXiv:2607.15495, v1 of
  16 July 2026, the only version. Section names below are the paper's own.
- **The lab**: `lab/run.sh`, output in `lab/out.txt`. It fetches seven of the data files behind the
  paper's figures and works the film's numbers out again. Text and data agree on every number
  used here.
- **Anthropic's page**: anthropic.com/research/global-workspace, 6 July 2026.
- **The commentary**: the experts' responses Anthropic invited and published with the paper (PDF
  linked from that page): Dehaene and Naccache; Butlin, Shiller, Plunkett and Long; Nanda.
- **The article**: .src/writings/j-space/index.html, dated 1 August 2026. A lead, not a source.

Unless a frame says otherwise, the AI is Claude Sonnet 4.5, the paper's default model.

## The thesis

The paper's idea, in the film's words: before it answers, an AI holds about twenty-five
words at once, in a small space you can read, and even write to. "Read" and "write" are the paper's
own two uses of its lens ("Technical details of J-lens use cases").

## Claims, by frame

| Frame | Claim | Where it was checked |
| --- | --- | --- |
| 01 | The question and the answer | Figure 13's data: `Fact: The number of legs on the animal that spins webs is`, likeliest next word 8 at 85.8% (lab). The model finishes the sentence; the voice says "ask". The screen shows the exact sentence |
| 01 | Nobody said spider | "The J-space mediates internal reasoning": "the word never appears in the prompt or the output". The lab looks for it in the sentence too: no |
| 02 | Layer after layer, rows of numbers | "Methods", first paragraph: at each place in the text the model keeps a vector that every layer reads from and writes to; at the last layer the next word can be read off |
| 04 | Push the numbers a tiny bit, and see which words become more likely | "The Jacobian Lens": the first-order effect of a small perturbation on the model's output, at this place in the text and every later one. It is worked out with calculus (a backward pass), not by trying pushes one at a time. Screen: NOW OR LATER IN THE TEXT |
| 04 | A thousand texts, and the average | "a corpus of one thousand prompts"; "Methodological Details and Ablations": one thousand sequences of 128 tokens. Ten already beat the older lenses |
| 05 | The average washes out what belongs to one text; one pattern stays for each word, ready to be said | "The averaging step is key": it separates what is "poised to be spoken about" from what is merely said in one context. One vector for each token, at each layer. Screen, once: A WORD HERE IS A TOKEN: A WHOLE WORD OR A PIECE OF ONE |
| 06 | Two thirds of the way up, spider comes out on top; higher up legs, then eight | Figure 12, read at the last place in the sentence: L67 spider, L83 legs, L88 eight, L99 8. The figure's code prints the top-ranked token of each layer. Depth is the paper's 0 to 100 scale over 25 layers |
| 07 | Usually about twenty-five at once | "Capacity of the J-space": "a plateau of around 25 (in the median case; the value varies across contexts)" in the middle layers. Figure 30's data, medians by depth: 1 up to depth 33, then 7, 13, 18, 22, 24, 26, 27, 27 at depth 67, and 27 to 30 up to depth 92 (lab). Measured over many texts, not for our sentence, so the voice says "usually" |
| 07 | Words, not ideas | The same section: the count is of active vectors, "but not necessarily the number of concepts or ideas". For lists of unrelated words only the last few stay. The commentary says the same (Dehaene and Naccache: "in the order of six in total") |
| 08 | The J-space, named after the Jacobian | Anthropic's page: "named after the technique we used to find them, involving a mathematical concept called the Jacobian" |
| 08 | Less than a tenth of all the activity | "The excess variance explained is modest, never exceeding 10%". Data: 3.2% at depth 58, 5.0% at 67, 7.3% at 75, 8.6% at 83 and 92 (lab). Activity means variance, beyond what random directions explain |
| 08, 10 | Is it only an echo? If so, changing it changes nothing | The paper's own question ("privileged in doing so"); Anthropic's page puts it as a scoreboard that only records the game |
| 10 | Take out spider, put in ant, leave the rest alone | The two words' coordinates are exchanged at every place in the sentence, "leaving all components of the activation outside the span of those two lens vectors untouched" |
| 11 | It says six | Figure 13's data: 8 falls from 85.8% to 1.7%, 6 rises from 2.1% to 83.4% (lab) |
| 11 | It wasn't an echo; the answer leaned on the unsaid word | "The J-space mediates internal reasoning": the swap redirects the answer, and it takes hold "approximately 17 percent earlier" than swapping the answer itself, so it is not the answer smuggled in. Over ninety questions the small part alone flips 55 (61.1%), the rest alone 25 (27.8%), and the rest with the words held still 5 (5.6%) (lab) |
| 12 | Fifty questions, seven in ten | Figure 15: the new answer came first on 70% for Sonnet 4.5 (35 of 50), 70% for Opus 4.5 and 54% for Haiku 4.5. The screen shows all three. The new word is picked at random from the same category |
| 14 | Blank out the words: still fluent, but questions like ours go from nearly always right to mostly wrong | "J-space ablation leaves most capabilities intact": the ten strongest words removed at every place in the text. At the widest setting (depths 42 to 88) two-step questions fall from 98% to 6% (figure 22, lab). The control was run at the middle setting (depths 54 to 79): removing random directions there leaves 98%, removing the words leaves 26%, so the screen never sets 6% beside the control. Figure 24 scores the same fifty another way and leaves 21% of the untouched score, so the voice says "mostly". Fluent: "the model remains fluent" (same section); Anthropic's page: "Without its J-space, Claude speaks fluently". Screen: TEN STRONGEST WORDS REMOVED, EVERYWHERE |
| 14 | Plain talk gets by without it; working something out in its head doesn't | Same section and figure 24. Nearly unharmed: multiple choice 95% of the untouched score, sentiment 96%, finding a fact in a text 93%. "Gets by", because it is not free: at the widest setting the next word still agrees on 65% of ordinary text, and the paper says wider settings can hurt the coherence of long replies. On screen: ALSO FALLS: SUMMARIES, TRANSLATION, SONNETS (33%, 2%, 0%). "In its head" matters: sums written out step by step keep 74%, sums answered straight off 54% |
| 15 | Only what fits in one word | "Limitations": the lens can name only what has a single-token name. The paper's example: for photosynthesis "the best the J-lens manages is phot" |
| 15 | Not how words join | "Limitations", about this very example: "A readout containing spider, legs, and eight tells us those concepts are present, but not how they are bound together" |
| 16 | Mostly measured by Anthropic, on Claude | The authors are at Anthropic; the models are Claude Haiku, Sonnet and Opus 4.5 and Opus 4.6 |
| 16 | The spider turned up in an open AI too | David Louapre, "J-Space: Yet Another LLM Mind Reader?", Hugging Face, 13 July 2026: on Gemma 3 4B (34 layers), given "FACT: the animal that spins webs has", "Spiders" leads at layers 22 to 24 and "legs" shows at 25. No swap was tried there |
| 16 | Fewer swaps worked | Three checks agree. (1) Nanda's commentary: the core claims held on Qwen 3.6 27B, but swapping the word in the middle was "weak but effective", and swapping the answer did better. (2) Gong, Huang and Wang, Tsinghua University, arXiv:2608.31084 (v2, 28 Sep 2026), table 3, J-lens, full replacement, on five open models: the new answer reached the top ten on 27.6% (Qwen 3.6 27B) to 60.2% (Llama 3.3 70B) of tries. The bar is easier than the paper's first place, and the questions differ, so the screen shows both bars in words and never one chart. (3) The paper leaves smaller models open: they might have "a less reliable one, or none at all" |
| 17 | None of it tells us whether an AI feels anything | Anthropic's page: "None of this tells us whether Claude is conscious in the way people are, or whether it feels anything at all". The paper: "we take no position on this issue" |
| 18 | The answer | Frames 06, 07, 08 and 11 |

## What the paper reports, and what the article adds

The article says it is "a close reading" followed by "a step-by-step guide to building one". Its
own steps are marked "reconstruction". The film uses none of them: every claim above is the
paper's, or an outsider's named above.

## Where the article is wrong or out of date

1. **88% against 5%** (sections 05 and 15, and the figure beside them). The article gives 88% to the
   small J-space part of a concept. In the paper 88% belongs to the plain lens vectors; the J-space
   part managed 59%, and the rest 5%, and success there means reaching the top five ("The J-space
   supports verbal report"). The paper's own figure data gives slightly different numbers again
   (54.7% and 9.4%), so the film uses the ninety-question test instead, where text and data agree.
2. **"The compute route the paper leaves unstated"**, "the step the paper does not describe". The
   paper's appendix has pseudocode and its settings, and links Anthropic's public code
   (github.com/anthropics/jacobian-lens). Both were already in the arXiv copy of 16 July, before
   the article.
3. **"Roughly twenty-five concepts at a time."** The paper counts words (vectors) and says this is
   not necessarily the number of concepts.
4. **"The battery reported in the paper uses L38 to 79"** (the ablation row). Figure 22 gives three
   bands: 62 to 71, 54 to 79 and 42 to 88.
5. Smaller: the article takes the last layer as the target and imagines prompts of about 500
   tokens. The paper's default is the last layer but one, and 128 tokens.
6. Since the article: an improved lens, the J++ lens (Circuits Updates, October 2026), and the open
   model studies above.

## The local run

A run of the film's example needs a language model's weights. Claude's are not public, none came
with the tools this film may use, and downloading one is outside its limits. So the lab recounts
the paper's published data, and the screens say FROM THE PAPER, JULY 2026, never LOCAL RUN.

## Left out

- What else stood beside spider: the paper's figure prints only the top word of each layer for
  this sentence, so the other places stay blank on screen.
- The global workspace theory of the brain, the idea behind the paper's title. It would need its
  own minute, and it pulls toward claims about consciousness that the film does not make.
- Asking a model to report or hold a thought, the Spanish and French test, hidden motives and
  safety audits, and training through the J-space: all good, none happens to our spider.
- How the lens compares with older ones, the sparse decomposition, steering, and the maths beyond
  one small push.
- A post of 28 Sep 2026 on swaps in two open models: seen only in summary, not checked at its
  source, so not used.
