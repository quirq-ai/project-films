# Facts

Checked 16 Dec 2026. Article paths are in the clone at sharmasuraj0123/writings@ad5445e
(.src/writings/chromium/sea-of-nodes/, "the explainer", and .src/writings/chromium/sea-of-nodes-paper/,
"the paper article"). Neither article compiled the function they use, so the film shows a real
compile: `lab/run.sh`, output in `lab/out.txt` (Node 24.21.0 with V8 13.6, and Chrome
159.0.8154.59 with V8 15.9, on an Apple M4 Max with macOS 15.4.1; scratch folder, scratch HOME,
no network, made-up data). V8 writes its own trace with `--trace-turbo`, and `lab/read.py` reads it.

Sources, by short name:

- **the paper**: Cliff Click and Michael Paleczny, "A Simple Graph-Based Intermediate
  Representation", IR'95, January 1995, pages 35 to 49
  (oracle.com/technetwork/java/javase/tech/c2-ir95-150110.pdf), read in full.
- **V8's post**: Darius Mercadier, "Land ahoy: leaving the Sea of Nodes", 25 March 2025
  (v8.dev/blog/leaving-the-sea-of-nodes), read in full.
- **V8 @15.9**: files from github.com/v8/v8 at branch-heads/15.9, the V8 in today's Chrome.
- **Java @27**: files from github.com/openjdk/jdk at jdk-27-ga, the newest release.

## The thesis

The explainer, section 06: "A control-flow graph says where every instruction is, and
optimizations work by moving them. A sea of nodes never says where anything is, and
optimizations work by deciding, as late as possible, where it should go." (Its dashes are
commas here.) The film says it as:
keep only what each step needs, and the order becomes something you choose at the end.

## Claims, by frame

| Frame | Claim | Where it was checked |
| --- | --- | --- |
| 01 | Typed: multiply, then test. Run: the test first | lab step 2, decimals: `fcmp d2, #0.0` and `b.gt` at ac and b0, `fmul` at e0, `fadd` at e8. The same order in Chrome 159 (lab step 6) and, checked the same day outside the lab, in Node 22.13.1, Node 23.3.0 and Chrome 127, 151 and 153 |
| 01 | Sometimes it doesn't multiply at all | the same code: when x is not above zero the jump is not taken, and the function leaves at dc, before the `fmul`. f(-1.5, 2.5) gives 0. (A chip may start work early and throw it away; what counts is what the code asks for) |
| 02 | A paper from 1995: not a list, but steps and what each one needs | the paper, section 1: "a single-tiered structure instead of a two-tiered Control-Flow Graph (CFG) containing basic blocks (tier 1) of instructions (tier 2)"; its edges "represent use-def chains". The paper says it is close in spirit to the earlier program dependence graph, so the film says "in a paper from 1995", not "invented in 1995" |
| 04 | The add needs the multiply; the test doesn't; when the test fails, nothing does | read off the four lines. V8 agrees: in its graph the only step that needs `Float64Mul #17` is `Float64Add #36` (lab step 2) |
| 04 | The list you typed, as V8 first reads it | lab step 1: V8's first, slower code keeps the typed order: `Mul` at place 2, `TestGreaterThan` at 7, `AddSmi` at 14 |
| 05 | Most compilers keep the list, in boxes with arrows | V8's post: V8's compiler is "famously one of the few large-scale production compilers to use Sea of Nodes"; the "more traditional" form is boxes of instructions in order, with arrows for the jumps |
| 05 | ...until something moves it | the explainer, section 06: the box form needs "an analysis and a transformation to move it". On screen: a later pass can move it, once it has checked that this is safe |
| 07 | Every step becomes a node, with a line to each thing it needs | the paper, 2.1: "The vertices will be called nodes". Its edges run from a step to its inputs |
| 08 | Some steps must wait though no answer passes: no return before the test has decided | V8's post says so of the same case: without such lines "nothing would prevent the `return`s from being executed before the `branch`". lab step 2: the two `Return` nodes hang on `IfTrue` and `IfFalse` |
| 08 | A second kind of line, a thick one | the paper: data edges are "shown as light arrows", control edges "with thick arrows". V8 has two kinds of thick line, control and effect (reads, writes and calls); that goes on screen |
| 09 | The multiply has no thick line, so it floats | the paper: the control edge "is not always required. Removing it enables a number of global optimizations". In V8 @15.9, machine-operator.cc:670, `Float64Mul` takes 2 values and 0 control inputs. lab step 2: floating, 4 (multiply, compare, add, and making the answer a JavaScript number); pinned, 7. The film's drawing has fewer steps: its test stands for the compare and the jump together, and the jump is on a thick line, so 2 float, the multiply and the add. The counter follows that: 5 steps with no place when the list goes (07), 2 once the thick lines are in (08), 1 when the add has landed (10) |
| 09 | It is called a sea of nodes | the name V8's post, V8's 2015 post and both articles use. The 1995 paper itself never says it (searched), so the film does not say the paper named it |
| 09 | On screen: a real one, 142 steps, 50 of them afloat | `skipSpace`, one function of Prettier 3.9.9 formatting GSAP 3.14.2, in Node 24 (lab/sea.py, lab/one-sea.json): 92 pinned, 50 floating, counted as in 15. Every barrel is a step, and every line joins two steps that V8 joined, straight or through a joint where paths meet. Thick lines that only repeat what others already say are left out, and where a barrel lies on the water is our drawing. It comes from one more run of that program (118 functions, 13,250 steps, 73.6% pinned) |
| 10 | The last job is to write a list: after what it needs, as late as it can | the paper: leaving the edge out "requires a more complex serialization operation for output". V8 @15.9, scheduler.cc:1546-1590: each step goes to the latest block that comes before all its uses |
| 10 | On screen: but never into a loop it can stay out of | the same code hoists a step out of loops when it can. lab step 5: with the multiply wanted only inside a loop, V8 put it in the box before the loop. Java does the same: gcm.cpp:1545-1549 @27, "as LATE as possible", in the "block with the least loop nesting depth" |
| 11 | The multiply lands after the test, beside the add | lab step 2, the order V8 wrote: one box holds the test, the next `Float64Mul, Float64Add, ..., Return` |
| 13 | V8 has worked this way for over ten years | V8's blog, 13 July 2015 ("Digging into the TurboFan JIT"): TurboFan is turned on for some JavaScript, and its centerpiece is a "sea-of-nodes internal representation"; for all hot JavaScript since Chrome 59 (V8's blog, 15 May 2017). V8's post: "more than a decade". Still the default in Chrome 159 (lab step 6; flag-definitions.h @15.9) |
| 13 | The order at the start was V8's own, for decimals | lab step 2: the calls were f(3.5, 2.25), f(-1.5, 2.5) and f(7.25, 0.5) |
| 13 | On screen: V8's checks stay put | V8 first makes the multiply one pinned step that also checks its inputs (`SpeculativeNumberMultiply`). Having seen only decimals, it splits off three checks, which stay pinned, and the bare multiply floats. So "nobody moved it" is the idea in full, and V8's case once it lets go |
| 13 | With whole numbers the multiply goes back to the top | lab step 3: `smull` at 40, the test (`cmp`, `b.gt`) at 4c and 50. The same in Chrome 159 (lab step 6) and in the older builds listed under 01 |
| 14 | A small space, and the answer might not fit | lab step 3: the step is `CheckedInt32Mul`: 32 bits, up to 2,147,483,647. Straight after the multiply come `cmp x3, w3, sxtw` and `b.ne`: does it fit? |
| 14 | Then V8 falls back to slower code, at that exact step | lab step 3: f(50000, 50000) is 2,500,000,001, which doesn't fit. V8 reports "bailout, reason: overflow" and goes on from place 2 of its first list, which is the multiply. The answer is still right. The ship and its berth are drawn to scale: 50,000 x 50,000 = 2,500,000,000 against 2,147,483,647, so 352,516,353 too long |
| 14 | So a step that can fail must keep its place | everything typed before it must be done, and nothing after it. V8 @15.9, simplified-operator.cc:1235-1242: the step takes 2 values, 1 effect input and 1 control input |
| 15 | So must one that reads or writes memory | V8's post: such steps "cannot run in a random order" (its example: `a[0] += 42; x = a[0]`), and in JavaScript "in a lot of cases, most instructions end up being on the effect or control chain" |
| 15 | About three steps out of four had no choice | lab step 7: Prettier 3.9.9 formatting the 28 files of GSAP 3.14.2, in Node 24. In the last graph before an order is chosen, 10,772 of 14,488 steps are pinned: 74.4%, over 124 finished functions. Why, for the screen: read or write memory 30.1%, test or return 18.6%, can fail 18.0%, call 6.8%, V8's own stack check 0.9%. Which functions V8 gets to varies from run to run: five more runs gave 73.6 to 74.4%. Three smaller programs (css-tree, fontkit, source-map-js), run twice each, gave 60 to 73% over 10 to 24 functions. Counted as steps: not constants, inputs, V8's notes for going back to slower code, or the joints where paths meet. Pinned: a control or effect line leads in |
| 16 | Twenty visits to a node for each change | V8's post: "We measured this effect on typical JavaScript programs a while ago, and realized that, on average, nodes are changed only once every 20 visits!" The boat's route on screen is made up and says so (EXAMPLE ROUTE): twenty stops along real lines of the graph of frame 09 |
| 17 | V8 is going back to boxes | V8's post. The back half of the compiler has used boxes since before March 2025. The front half has a replacement, Turbolev: off by default in all 22 release branches read, from 13.6 to 16.1, and on in V8's main since commit 77a0656d, 15 Dec 2026, 16:20 UTC, "Enable Turbolev by default". Still on when checked on 16 Dec. A trial switch in September was taken back as planned (93ae729a, 17 Sep) |
| 17 | Its team says compiling takes half as long | V8's post: "compile time got divided by 2 compared to SoN". On screen as theirs, March 2025. A rough check on this busy Mac pointed the same way (Prettier in Node 24: best of seven runs 1.45 ms a function by default, 0.85 ms with `--turbolev`) and is not shown |
| 17 | In the new version the multiply comes first again | lab step 4, decimals with `--turbolev`: `fmul` at 6c, the test at 70 and 74. The same in Chrome 159 with that flag (lab step 6). On screen: V8 13.6 with its new compiler switched on |
| 18 | Java still uses the sea of nodes | Java @27: C2, the compiler HotSpot uses for its hottest code, still builds this graph. mulnode.hpp:44 makes a multiply with no control input, `Node(nullptr,in1,in2)`; the add (addnode.hpp:90) and the compare (subnode.hpp:42) are the same. Read, not run: there is no Java on this Mac |
| 18 | A whole-number multiply can't fail there: it wraps around | The Java Language Specification, SE 27, 15.17.1: "evaluation of a multiplication operator * never throws a run-time exception", and on overflow the result is "the low-order bits". The dial's 50,000 x 50,000 = -1,794,967,296 is worked out from that rule (2,500,000,000 less 2 to the power 32), not run |
| 18 | It pays off when most steps are free to move | both sides say it. V8's post: steps on the chains defeat "the purpose of Sea of Nodes". Cliff Click's reply (github.com/SeaOfNodes/Simple, ASimpleReply.md): languages with types known in advance have "very sparse and clean effects" chains |
| 19 | The answer | all of the above |
| 19 | On screen: one order, and another, as good | the test first (lab step 2) and the multiply first (lab step 4, the new compiler) both keep every line of the drawing, and for decimals both give the same answers |

## What is wrong or out of date in the articles

Nothing was changed there.

- **The number is the wrong way round, in both.** The explainer (section 09 and Figure 7) and the
  paper article say nodes are *revisited* about once every twenty visits. V8's post says they are
  *changed* only once every 20 visits: nineteen visits in twenty do nothing.
- **Out of date since yesterday.** The explainer says the two parts of V8 that still use the sea
  "are being replaced". For ordinary JavaScript the replacement became V8's default on 15 Dec
  2026. No released Chrome has that default yet. Chromium's test configuration lists an
  experiment, V8Turbolev, so some users may already have it.
- **Figure 2 hides an exception.** It draws the JavaScript multiply with no order line. In V8 it
  starts with both kinds, loses them only when it has seen decimals, and keeps them for whole
  numbers (lab steps 2 and 3).
- **The cache numbers need their other half.** Both give three times the cache misses, and seven
  in places. V8 puts the cost of that at up to 5% of compile time, and calls even that "a bit
  handwavy". The film leaves it out.

## Left out

- The paper's second half (how to write the nodes in C++) and its 1995 measurements.
- Memory as a value, so that reads and writes get lines of their own; and the cleaning up the
  graph makes easy (the same sum done once, dead steps dropped). Good ideas, but nothing in our
  four lines shows them.
- The paper article's eight other uses of the idea (build tools, spreadsheets, agents).
- GraalVM and Firm, which the paper article names: not checked, so not said.
