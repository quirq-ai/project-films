# Facts

Checked 16 Dec 2026. Article paths are in the clone at sharmasuraj0123/writings
(.src/writings/platonic-representations/). Each paper was read at its newest version on the day,
on arxiv.org. Runs are on this Mac (macOS 15.4.1, build 24E263) with two models that ship with
it: `lab/run.sh`, output in `lab/out.txt`. Nothing was downloaded to run it. Apple can change the
models with a release, so the numbers belong to that build.

| Short name | Paper | Version read |
| --- | --- | --- |
| Huh 2024 | Huh, Cheung, Wang, Isola, "The Platonic Representation Hypothesis", arXiv 2405.07987 | v5, 25 July 2024 |
| Koepke 2026 | Koepke, Zverev, Ginosar, Efros, "Back into Plato's Cave", arXiv 2604.18572 | v3, 1 Oct 2026 |
| Gröger 2026 | Gröger, Wen, Brbić, "Revisiting the Platonic Representation Hypothesis: An Aristotelian View", arXiv 2602.14486 | v2, 25 June 2026 |
| Kutlu 2026 | Kutlu, "Platonic Representations under Lossy Observations", arXiv 2611.37526 | v2, 3 Dec 2026 |

## The thesis

Article hub, first paragraph: better language models pick nearest neighbours that overlap more
with a vision model's, far above chance; the idea is that capable models converge on one model
of reality. The film says it as: the same rough outline, and not by luck, but the closer you
look, the less they agree.

## Claims, by frame

| Frame | Claim | Where it was checked |
| --- | --- | --- |
| 01 | One AI only looks at pictures, another only reads | In the lab: Vision's image feature print, revision 1, and NLEmbedding's English sentence model. The system header calls revision 1 "the feature print produced by the VNClassifyImageRequestRevision1 classifier" (macOS 10.15, 2019). Apple writes that until macOS Ventura its picture model was trained by classification, and that the newer one learned from a few hundred million pairs of images and text (machinelearning.apple.com/research/on-device-scene-analysis). Revision 1 is older than that, so the lab uses it: by those dates (our inference, Apple does not name the revision) it learned from labels, not from sentences |
| 02 | The two rows of numbers differ in length | lab 1: 2,048 numbers and 512. The film shows the first six of each |
| 04 | A thousand emoji; one model gets the pictures, the other the names | lab: the first 1,024 single-character colour emoji in code point order, drawn at 260 pt on white, and their Unicode names. There is one violin among them |
| 05 | The one that sees picks a guitar, a boot, a pushpin | lab 1: guitar, woman's boots, trumpet, saxophone, pushpin, electric plug, man's shoe, ski and ski boot, lipstick, bow and arrow. "Shaped a little like a violin" is our reading of the list, not something the model says |
| 06 | The one that reads picks a microphone, a musical keyboard, a necktie | lab 1: saxophone, trumpet, musical keyboard, microphone, postal horn, necktie, guitar, syringe, Gemini, Libra. "The same kind of story" is our reading too |
| 07 | Three on both lists; most things do worse | lab 1: guitar, trumpet, saxophone. lab 2: 793 of 1,024 things share fewer than three; the average is 1.6 of 10 |
| 08 | Right names match more than five times as often as shuffled ones | lab 3, the strict score: 0.0570 against 0.0103 (200 shuffles, highest 0.0131), 5.6 times. Strict means names that share a word can't match, so a clock matching a clock does not count. The paper's plain score on the same things is 0.1604 against 0.0098 (1,000 shuffles, highest 0.0132), 16 times, but families of emoji carry much of it. The voice uses the harder one |
| 09 | The test is the 2024 paper's, on Wikipedia images and captions | Huh 2024, section 2.3 and appendix C.2: mutual nearest neighbours, k = 10, 1,024 pairs from WIT. Code: platonic-rep main, metrics.py, mutual_knn: an item is never its own neighbour; shared neighbours divided by k, averaged. The lab computes the same |
| 09 | The better at words, the more it tended to agree | Huh 2024, section 2.3: "the better an LLM is at language modeling, the more it tends to aligns with vision models" |
| 09 | The twelve dots, and the line through them | Read off Huh 2024, figure 3, the panel for DINOv2: one dot for each language model, from BLOOM 0.56B (10.4 in a hundred) to LLaMA 65B (16.5). Across: 1 minus bits per byte on the OpenWebText set, "better with words" on screen. The line is our least-squares fit to the twelve. The three cards are examples of a picture with its caption, not pairs from the paper's set |
| 09 | At best, sixteen in a hundred | Huh 2024, section 6: the score "only reaches" 0.16 of a possible 1. That is the panel for a picture-only model (DINOv2). CLIP, which learned from captions, reaches about 0.20 in the same figure (read off by the article). On screen. Luck is 10/1023 = 0.0098 |
| 09 | Not luck for images either | Gröger 2026, section 6.3 and appendix E.8: all 204 vision and language model pairs beat shuffled pairs (p < 0.05, 500 shuffles), 1,024 pairs, k = 10 |
| 11 | Prisoners who see only shadows; a picture and a sentence are two shadows of one thing | Plato, Republic VII. Huh 2024, section 1: "The training data for our algorithms are shadows on the cave wall", and figure 1, where images and text are projections of one underlying reality |
| 12 | With enough shadows, every good model ends at the same picture; the name | Huh 2024, figure 1 and section 4: representations "converging" with scale, data and tasks; it names the end point "a shared statistical model of reality". The shadows added in 12 ("fiddle", "four strings", three more views) are ours |
| 12 | Not proven, and they say so | Phillip Isola, 21 May 2024, github.com/minyoungg/platonic-rep issue 3: "our paper does not prove convergence in the real world. Instead we are just stating a hypothesis." On screen, the last six words, with the name and the month |
| 14 | The same picture would mean the same details | Koepke 2026, section 3.2.1: convergence "additionally requires agreement on fine-grained structure" |
| 14, 15 | Fifteen million; thirteen in a hundred to less than one | Koepke 2026, section 3.2.1: 0.135 on 1,024 and 0.008 on 15 million, ten nearest, DINOv2-base and OpenLLaMA-3B, the same 1,024 queries. On screen as 13.5 and 0.8 in a hundred. (With one nearest the text says 0.058 to 0.001, but figure 4 plots about 0.008 at the end, so the film does not show that pair.) The field of frame 14 is drawn to scale: 14,648 tiles of 1,024. The crowd grows by changing the set it is drawn from (Wikipedia, then LAION); the drop is there on a million Wikipedia pairs too |
| 15 | Two reading models barely changed | Koepke 2026, appendix A.1 and figure S1: OpenLLaMA 3B and 13B, one nearest: 0.62 on 1,024 and 0.59 on a million Wikipedia pairs. The text gives 0.59 to 0.62 for every size; read off the figure, it dips to about 0.56 on the way (at 100,000). The text of section 3.2.1 says the same for 15 million, but figure S1 stops at a million, so the film claims no more than that. The two halves of the frame differ in more than the models (ten nearest against one, 15 million against a million), and the labels say so. The like-for-like numbers are on screen too, ten nearest and the same million pairs for both, read off figures S1 and 4: 13.5 to 2.4 for one of each kind, 72 to 61 for the two that read. The two are the same family. Picture models hold less well (0.35 to 0.45), still far better than across kinds |
| 16 | In a huge crowd each model finds its own violin | EXAMPLE. Koepke 2026, introduction and figure 1, tells it with a car: the vision model finds a car in the same pose, the language model a caption of the same car. How many violins are in LAION was not counted. "One violin" and "both settle for the guitar" are the lab's: the guitar is the only one of the eleven other things on the small sheet that is on both lists. The captions on the big sheet are ours |
| 17 | Keep the nearest one in a hundred, and it holds steady | Koepke 2026, section 3.2.1 and figure 4: with k = n/100 alignment "remains stable across scales". Read off the figure: 0.135 on 1,024, about 0.120 on a million and on 15 million of LAION (0.131 on a million of Wikipedia); on screen as 13.5, about 12 and about 12. 10 of 1,024 is about that share. The dots and the ring are a drawing of the idea, and say so |
| 17 | The rough outline, not the details | Koepke 2026: the two kinds share "coarse semantic structure", without fine-grained alignment. Gröger 2026 calls what survives local neighbourhoods, at 10 of 1,024, the same scale |
| 18 | One caption leaves out a lot; five nearly double the match | Kutlu 2026, section 5.5: ten nearest, Pythia-6.9B and DINOv2-giant, 3,200 COCO photos: 0.118 with one caption, 0.211 with the average of five, 1.8 times. It rose for all 16 language models tried |
| 19 | For the newest models, the climb seems to level off | Koepke 2026, section 3.2.3 and appendix F.2: the 2024 trend, fitted on 19 models and tried on 36 newer ones, fails on 4 of 6 language tests (ARC, GSM8K, MMLU, LogiQA2) and partly holds on 2 (HellaSwag, Wikitext). Scores "seem to saturate or decrease"; the abstract says the increase "saturates for recent models". The chart is read off figure S13, the Wikitext panel (one of the two kinder ones): 18 of the 19 older models and 35 of the 36 newer ones could be told apart and are plotted. The best of each group is the same, 16.7 in a hundred. The dotted line carries the old trend on past the last model; the question mark is the film's |
| 20 | Both put the violin near the guitar | lab 1: first on one list, seventh on the other. It is on the list of all five models the lab tried. The two maps are a drawing: one coast and other streets. What stands next to the violin under each glass comes from its own list in 05 and 06, not from a plot |

## Drawn, not taken

- Every engraving is made for this film: the things on the lists, the machines, the cave, the
  room, the map. No emoji is shown as a picture, because emoji drawings belong to whoever drew
  them; frame 05 says "Our drawings. The model itself was shown the emoji."
- On the wall of 1,024 in frame 04 the nine marks under the glass are ours; the rest are plain
  signs. When the wall turns to names, the bars are as long as the real names.
- The maps in 01, 12, 14, 17 and 20 are one drawing. The first sheets are empty; 12 and 14 show
  the same map twice, which is what "the same picture" would be; 17 and 20 keep the coast and
  change the streets, which is what was measured.
- The room in frame 18 and its five captions are an example. It is labelled on screen.

## Checked to see if it would break

- **The example.** A guitar, a lemon and a banana were tried first, in scratch runs that were not
  kept, and dropped: the guitar's list was noisy, with one pick not fit to show; two of the
  lemon's picks went when it was drawn at another size; the banana's were near-ties. The violin
  was picked after the run, so it is not a typical case. It was drawn 18 ways (3 sizes, 3 angles, 2
  backgrounds): the guitar and the trumpet come back in all 18, the pushpin in 17, the saxophone
  in 15, the boot in 13. The other five on the list come and go (2 to 10 of 18), so the voice
  does not name them. Three things are shared in 14 of the 18, two in 3 and four in 1. (lab 5)
- **The score.** 0.1526 to 0.1604 over the 18 drawings. Other pairs of models that ship with
  macOS: 4.0 to 12.5 times the shuffled score, strict. (lab 4, 5)
- **The ruler, on this Mac.** With only 64 of the things, the same two models score 0.28; with all
  1,024, 0.16. Not in the film: luck moves with the size too. (lab 6)
- **The lab was run twice**, with the same output both times.

## The articles, and what is newer

- Every number the film takes from the articles matches its source.
- "About 0.16 to 0.20" on the hub and in part 1 is where the best models end up, not the range of
  results: part 1 itself reads the picture-only panel as about 0.10 to 0.165, and only a model
  that learned from captions near 0.20. The film says sixteen in a hundred.
- Newer than the articles, and not in them: Kutlu 2026 (above), which the film uses, and Shi et
  al., "From Plato to Aristotle", arXiv 2610.20286 v1, 14 Oct 2026, whose abstract says the rival
  views differ because they test agreement at different levels. That fits the film.

## Left out

- How the paper searches pairs of layers for the best score, the 95th percentile clamp, and the
  other rulers (CKA and its inflation): true, and each needs its own minute.
- Our own score on photos. The paper's images are not on this Mac.
- Video, where more frames and more captions bring the score close to 0.4 (Dynamic Reflections,
  arXiv 2511.02767 v2; the number is the article's, not checked again here): the five captions
  make the same point with photos.
- Translating between two text models without a dictionary (mini-vec2vec), brains, biology and
  robots: the violin goes to none of them.
- "Aristotelian", the 2026 name for the agreement that survives: the film needs one name only.

## Words the narrator must say right

2024 and 2026 are said "twenty twenty-four" and "twenty twenty-six". "Close the gap" was dropped
from line 19 because the voice reads "close" as in "near".
