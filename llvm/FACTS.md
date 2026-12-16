# Facts

Checked 16 Dec 2026. Article paths are in the clone at sharmasuraj0123/writings@ad5445e
(.src/writings/llvm/: the hub and the parts ir, clang, optimizer, isel, machine-code, project).
The articles read LLVM 23.1.4 and ran no LLVM compiler: every listing of `sum` in them is a
reconstruction, and they say so. The film therefore shows one real compile on this Mac instead:
`lab/run.sh`, output in `lab/out.txt` (Apple clang 17.0.0, arm64, Apple M4 Max, macOS 15.4.1;
scratch folder, scratch HOME, made-up data). Nothing from the two is mixed on screen.

The newest release on the day is LLVM 23.1.8 (15 Dec 2026). Claims about how LLVM works were
checked there, in raw files from github.com/llvm/llvm-project at tag llvmorg-23.1.8 ("@23.1.8").

## The thesis

A chip never runs your code. A compiler rewrites it again and again, each time closer to the
chip and never changing the answer, until only bytes are left. The article hub says the first
half ("Between sum.c and sum.o, LLVM 23.1.4 is a chain of data structures"); the rule about the
answer is the film's addition, and the lab tests it on all 33 versions.

## Claims, by frame

| Frame | Claim | Where it was checked |
| --- | --- | --- |
| 01 | Six lines add up a thousand numbers; the answer is 500,500 | lab steps 1 and 6: sum.c is 6 lines, 97 characters; run on the numbers 1 to 1,000 |
| 02 | `48 01 08 0b` means: add two numbers | lab step 9: `add w8, w10, w8` at offset 0x90 of the finished function, and those four bytes in the file. Decoded by hand too: 0x0b080148 is the 32-bit ADD of registers 10 and 8 into 8 |
| 02 | A compiler turns the lines into bytes | `clang -O2 -c sum.c` (lab step 9) |
| 04 | 41 words and signs | lab step 2, `clang -Xclang -dump-tokens`: 7 keywords, 12 names, 2 numbers, 20 signs. The article's paper count is also 41 (clang, section 03) |
| 05 | A tree of 29 parts; the adding hangs under the loop | lab step 3, `-ast-dump`: 5 declarations and 24 statements and expressions; the `+=` node is a child of the `for` node. The article's paper count is also 29 |
| 06 | 33 steps | lab step 4, `-emit-llvm -disable-llvm-passes`: 33 in 6 blocks. Four of them are notes on how long a variable lives. The article's paper count is also 33 |
| 07 | No real chip knows these steps; many languages share them; the list and its tools are LLVM | LangRef.md:11-15 @23.1.8: the language represents "all" high-level languages and is the common form in every phase. README.md:13-16 @23.1.8: the core of the project is itself called LLVM, and holds the tools and libraries that process such a form. Lab step 13: this Mac's swiftc 6.1.2 and rustc 1.98.1 both print the same language, with the same `add <4 x i32>` |
| 09 | Nine trips to memory for every number, one of them for the number | lab step 4: one trip round the loop is 17 steps, and 9 of them load or store: i, n, a, i, the number, s, s, i, i. The unimproved build (`-O0`) has the same nine |
| 09 | Careless on purpose | LangImpl07.rst:169-179 @23.1.8: each variable a stack slot, each read a load, each update a store, left for the optimizer to clean up |
| 10 | More than a hundred passes; most find nothing | lab step 5 and lab/order.txt: 123 runs of 78 different passes; 32 changed sum, 91 did not. Logging them does not change the result (the two objects are identical) |
| 10 | One pass leaves twelve steps, and only the numbers come from memory | lab steps 6 and 7: the pass is SROA, run 8, 31 steps to 12; one load is left, `a[i]` |
| 11 | More than twice as fast | lab step 12, 1,000 numbers: 589 ns with no rewrites (`clang -O0`), 255 ns for the 12-step version: 2.3 times |
| 11 | One number per tick, because each sum waits for the one before | lab step 12: one tick is 0.246 ns, measured with a chain of adds that each need the last; 0.97 numbers a tick. Each `%add` uses the one before it |
| 12 | A later pass makes the list longer: sixteen totals | lab step 6: LoopVectorize, run 95, 16 steps to 57; clean-up brings it to 46. The compiler's own remark in step 8: width 4, interleaved 4. 1,000 numbers are 62 trips of 16 and 8 one by one |
| 12 | Forty-six steps, six times faster | lab step 12: 255 ns to 42 ns, 6.1 times (6.1 to 6.2 in three runs of the lab; 5.8 to 6.0 with an earlier, rougher timer) |
| 13 | Whole numbers add up the same in any order | lab step 12: first to last and last to first both give 500500 |
| 13 | A pass may change anything except the answer | lab step 6: all 33 versions, compiled and run, answer 500500. The rule holds for code that keeps the language's own rules: UndefinedBehavior.rst:89-91 @23.1.8 says a program that breaks them need not keep any of its visible behaviour. InstCombineContributorGuide.md:174-178 @23.1.8 asks for a proof with each new rewrite |
| 14 | Decimals are rounded at every sum, so the order can change the answer | lab step 12, 1/1 to 1/1,000 as `float`: 7.4854784 first to last, 7.4854717 last to first |
| 14 | They go back to waiting in line | lab step 11: the main loop is 16 single adds in a row, each using the last. UsersManual.md:1913-1916 @23.1.8: reordering decimals is off by default. AArch64TargetTransformInfo.h:442 @23.1.8: sums that must stay in order are still kept in order on this kind of chip |
| 14 | More than twelve times as long | lab step 12: 531 ns against 42 ns, 12.7 times (12.7 to 12.8 in three runs; 12.1 to 12.6 with the earlier timer). Told that order does not matter, 54 ns |
| 16 | Each step is swapped for instructions the chip really has | lab step 9: 46 steps become 41 instructions; `add nsw i32` becomes `add w8, w10, w8` |
| 16 | An Intel chip would get different ones | lab step 10, the same file with `-target x86_64-apple-macos13`: 141 bytes; the same add is `addl (%rdi,%rdx,4), %eax`, and it keeps eight totals |
| 17 | Forty named values | lab step 8: 38 results and the two inputs |
| 17 | A few dozen places; fourteen are enough | AArch64RegisterInfo.td:136-166 and 467-498 @23.1.8: 31 for whole numbers and addresses, 32 wide ones. Lab step 9: the code uses x0, x1, x8 to x11 and v0 to v7. The only name left in the file is `_sum` |
| 18 | Each instruction is a number, four bytes long | lab step 9; AArch64InstrFormats.td:85 and 133 @23.1.8: 32 bits, size 4. True for this kind of chip; Intel's vary (lab step 10: 1 to 7 bytes) |
| 18 | 41 instructions, 164 bytes, and the four from the start | lab step 9, read back from the object file |
| 19 | The answer | all of the above |

## What ran, as each FIG line says it

Every line starts LOCAL RUN · APPLE CLANG 17 · ARM64 and ends with the flag that made that screen.

| Frame | Flag on screen | Lab step |
| --- | --- | --- |
| 02, 12, 16, 17, 18 | `-O2` (16 adds `-target x86_64` at the Intel chip) | 8, 9, 10 |
| 04 | `-dump-tokens` | 2 |
| 05 | `-ast-dump` | 3 |
| 06, 09 | `-O2 -disable-llvm-passes` | 4 |
| 07 | APPLE CLANG 17, SWIFTC 6.1.2, RUSTC 1.98.1 · ARM64 · OPTIMIZED | 8, 13 |
| 10 | `-O2 -mllvm -print-changed` | 5 |
| 11 | `-O2`, STOPPED AFTER SROA | 7, 12 |
| 13 | `-O2`, STOPPED AFTER EVERY CHANGE | 6 |
| 14 | `-O2`, float | 11, 12 |

## On screen, beyond the voice

- 02: 10 + 5 = 15 is an EXAMPLE, and says so. It is the sum of frame 09 too: the fifth number, 5,
  on the total of the first four, 10.
- 05: 29 parts are 23 words of the file and 6 reads that clang adds itself (ImplicitCastExpr, lab
  step 3). The other 18 words and signs get no part of their own.
- 07: the same line in all three lists is `add <4 x i32>`; the three lines shown for each language
  are cut from its loop (C: steps 10, 14 and 18 of it; Swift: 6, 8 and 10; Rust: 11, 15 and 19).
  The six tools are passes of this run (lab/order.txt). Their short notes come from docs/Passes.md
  @23.1.8: SROA 780-786, SimplifyCFG 805-813, InstCombine 437-440, GVN 384-387, ADCE 273-278;
  LoopVectorize from the compiler's remark (lab step 8).
- 09: the values are those of the fifth trip round the loop on the numbers 1 to 1,000: i goes from 4
  to 5, s from 10 to 15, n is 1000.
- 10: the strip is lab/order.txt, all 123 runs in order, tall where the run changed sum. Run 7,
  SimplifyCFG, takes out two idle jumps (33 to 31, lab/after7.txt); run 8, SROA, takes out 21 steps
  and writes two new ones (31 to 12, lab step 7).
- 11, 12, 14: one watch, one speed: 60 ns of the chip for each second of film, 17 million times
  slower. The field is 1,000 cells, one for each number.
- 12: lab/before95.txt and lab/after95.txt are the list on both sides of run 95. The sixteen totals
  are worked out from the numbers 1 to 992: 30,318 to 31,248 in steps of 62, together 492,528; the
  last eight numbers make 7,972. How the 42 ns divide between the wide trips and the last eight was
  not measured; the film gives the last eight 5 ns.
- 13: first to last and last to first were run (lab step 12). "Total by total" is worked out: the
  sixteen totals of frame 12 one after another, then the last eight. The 33 columns are lab step 6.
- 14: the sum at number 100 is lab/decimals.py, the same thousand sums in exact arithmetic:
  5.1773777008 + 0.0099999998 is 5.1873777006, and 32 bits keep 5.1873779297. Its two ends equal the
  C program's. A decimal sum takes about two ticks: 0.46 numbers a tick (1000 x 0.246 / 531.4).
- 16: which steps became which instructions was read from the two listings by hand: the two `phi`
  need none; address and load are `ldr`; the add is `add`; count and test are `subs`; the jump is
  `b.ne`. "The other loop: 16 totals here, 8 there" is the compiler's remark in lab steps 8 and 10.
- 17: 63 places are 31 x and 32 v. Which name lives in which place was read by hand from the 41
  instructions: 27 names share the 14 places, and 13 (tests, addresses, counters) end up inside an
  instruction. x8 holds %9, %s.05.ph, %s.05 and %add, in the order the running code writes them.
- 18: 185,073,992 is 0x0b080148. Its fields: 11 bits for "add", 5 for the second number's place (8),
  6 for a shift (0), 5 for the first number's place (10), 5 for where the answer goes (8). The file
  keeps the lowest byte first, so the number 0b 08 01 48 lies there as 48 01 08 0b.

## Exceptions, and where they are said

- 04, 05: clang cuts and builds at the same time, a word at a time; it never holds all 41. On
  screen in 05.
- 09: careless on purpose. On screen. 11: "no rewrites" is `clang -O0`, with the same nine trips.
- 12: the last eight numbers go one by one. On screen. Under 16 numbers only that loop runs.
- 13: for code that keeps C's rules. On screen.
- 06, 17: clang normally numbers the values; the lab keeps their names so they can be read. On
  screen in 06. The finished bytes are identical either way (lab step 5).
- 16: eight totals on Intel, sixteen here. On screen: the longer list was already made with this
  chip in mind.
- 14: clang can be told that any order will do (`-fassociative-math -fno-signed-zeros
  -fno-trapping-math`, all three): 54 ns, and the last digits may differ. On screen.
- 11, 12, 14: best of many runs on this Mac, 1,000 numbers. Not on screen.

## True today, and true here

The idea holds in LLVM 23.1.8. The counts belong to this Mac's compiler, so every screen with a
number says LOCAL RUN, APPLE CLANG 17. What should differ (read, not run): LLVM 23 also adds the
leftover numbers four at a time, so its finished list for this chip should be longer than 46. The
recorded test of a plain sum, PhaseOrdering/AArch64/hoist-runtime-checks.ll:30-75 @23.1.8, shows
that extra loop, and the same sixteen totals.

## Left out

- The articles' 127 bytes, 128 pass runs and 36 final steps: reconstructions for an x86-64
  chip with LLVM 23.1.4. Not wrong, but never printed by a compiler.
- Sizes in memory, bitcode, use lists, the driver's jobs, inlining, link-time optimization, the
  selection tables, unwind data, the linker: each would need its own minute.
- The project itself (its size, tests, releases and people): a story about people, not about
  what happens to these six lines.
- "Ten times faster" and "sixteen numbers are faster than fifteen": early lab results that came
  from calls overlapping inside the chip. Fixed in lab/time.c, and dropped.
