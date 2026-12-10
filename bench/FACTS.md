# quirq bench: the facts

The single source of truth for the narrator, the plates and every on-screen label. Every
claim here was checked on 10 Dec 2026 against the shallow clone of
quirq-ai/llm-benchmark-dashboard in `.src/llm-benchmark-dashboard/` (commit 0325386e, Thu
10 Dec 2026 01:14 UTC, read only) and the live site https://bench.quirq.dev (data built
2026-12-10T01:14:35Z, fetched about 02:30 UTC). Paths below are relative to the clone. Live
numbers were recomputed from the live `data/runs.json`, `data/evals.json` and `data/swe.json`
with the repo's own `src/scoring.js` (scratch tools `live.mjs`, `repo.mjs`, `tests.mjs`,
`metrics.mjs`), and the repo's stored runs give the same totals.

## Numbers at a glance (drifting counts: dated 10 Dec 2026 on screen)

| Fact | Value | Checked in |
| --- | --- | --- |
| Models on the board | 9 | live board stat "9 models"; `node tools/repo.mjs`: `models 9` |
| Runs | 11 | live board stat "11 runs"; repo `runs/` has 11 folders |
| Requests measured | 107,993 | live board stat "107,993 requests measured"; `repo.mjs`: `requests 107993` |
| Latest run | 9 Dec 2026 (run `inkling-2-mini__20261209-212414`, 2026-12-09T21:24:14Z) | live board "9 Dec 2026 latest run"; `runs/inkling-2-mini__20261209-212414/meta.json:3` |
| Requests by test, all 11 runs | many users 98,832; longer prompts 165; long documents 8,996 (sum 107,993) | `node tools/tests.mjs`: `{ users: 98832, context: 165, longdocs: 8996 } 107993`, counted as `completed + failed` like `src/scoring.js` `requestCount` |
| Failed requests | 0 (every run 100% succeeded) | `tests.mjs`: `failed 0`; `live.mjs`: `success 100.00%` for all 11 runs |
| Board on 8 Dec 2026 | 8 models, 10 runs, 94,635 requests, 16,000 graded answers | `README.md:25` |
| Newest run's requests | 13,358 (94,635 + 13,358 = 107,993) | `live.mjs` requests per run: `inkling-2-mini__20261209-212414 13358` |
| Quality: questions per model | 2,000 MMLU-Pro questions, the same for every model | `src/app.js:505,508`; live quality page "2,000 questions per model" |
| Quality: answers graded | 18,000 (9 of 9 models evaluated) | live quality page; `live.mjs`: `answers graded 18000 evals 9` |
| Coding tasks | 50 (25 django/django, 25 sphinx-doc/sphinx) | `swe/tasks.csv` (50 rows; `cut -d, -f2 \| sort \| uniq -c`) |
| Coding difficulty | 19 under 15 min, 23 from 15 min to 1 hour, 7 from 1 to 4 hours, 1 over 4 hours | `swe/tasks.csv` column 3 |
| Coding, best | Qwen4-35B-A3B resolves 35 of 50 (#1); Inkling 2 Mini 21; Qwen3.5-4B, Qwen3.5-9B, Gemma-4-26B-A4B 17 each | `swe/qwen4-35b-a3b__swe-mini__20261209-003133/meta.json:7-8`; live coding page |
| Coding runs | 9 models evaluated | live coding page "9 of 9 models evaluated" |
| Hardware | 1× NVIDIA RTX PRO 6000 Blackwell, 96 GB | `README.md:6`; `runs/*/meta.json:14`; header chip `src/index.html:24` "1× RTX PRO 6000 · 96 GB" |

## What it is

"bench by quirq: an LLM serving and quality leaderboard" (`README.md:3`). "An interactive
leaderboard of open-weight models served with vLLM on one NVIDIA RTX PRO 6000 Blackwell
(96 GB). Every benchmark run is stored in this repo and scored against the best result on the
board." (`README.md:5-7`). The board's question: "Which open model serves best on one GPU?"
(`src/app.js:272`), and "Pick what matters to you and the ranking updates." (`src/app.js:273`).

## How a run is measured

- Served with vLLM (`vllm/vllm-openai` images; engine per run in `runs/*/meta.json:15`, e.g.
  "vLLM 0.34 (vllm/vllm-openai:latest)" for gpt-oss-20b), on the one GPU above.
- One model at a time (the rig plate's "ONE MODEL AT A TIME"): "Each run is one full benchmark
  of one model on this machine." (`src/app.js:727`); evals too: "the eval runs one model at a
  time" (`src/app.js:499`).
- "Runs measured with `vllm bench serve`" (`src/index.html:31`).
- "Every run uses the same tests, steps and random seeds; each step uses brand-new prompts, so
  nothing is served from cache" (`src/app.js:762`).
- Test 1, Many users: "Real ChatGPT conversations (ShareGPT), about 260 tokens in and 200
  out", 1, 2, 4 ... up to 2,048 people at the same moment, each step sends 3× that many
  requests (at least 24) (`src/app.js:764`). Steps per run in `runs/*/users.csv`; nine runs go
  to 2,048, the gpt-oss-120b and Qwen4 runs to 512 (`tests.mjs`).
- Test 2, Longer prompts: one user, prompts of exactly 1K, 8K, 32K, 131K, 262K, 524K and 1M
  tokens or up to the model's limit, 256 tokens written each (`src/app.js:765`); Qwen4 and
  Inkling reach 1,000,000 (`tests.mjs`).
- Test 3, Long documents: 32,768-token prompts, 512 tokens written, at 1, 4, 16 ... 256 users
  (`src/app.js:766`).
- Each run stores summary CSVs: `users.csv`, `context.csv`, `longdocs.csv`, `timeline.csv`
  plus `meta.json` (`README.md:64-69`). `users.csv` columns include `ttft_s_p50`,
  `per_user_tok_s_p50`, `total_output_tok_s`, `peak_kv_cache_pct`, `peak_gpu_power_w`
  (`runs/inkling-2-mini__20261209-212414/users.csv:1`).
- Quality: "The same 2,000 MMLU-Pro questions for every model on the board, served by the same
  vLLM setup as the speed tests, thinking off" (`src/app.js:505`); every question with each
  model's pick on `#/quality/answers` (`README.md:13`).

## One model's numbers (gpt-oss-20b, run `gpt-oss-20b__20261208-050209`)

- Speed each person sees: 255.1 tok/s alone, 9.0 at 2,048 users (`tests.mjs`, users rows);
  chart on `#/model/gpt-oss-20b` shows 255 at 1 and about 9 at 2,048.
- Total output of the server: 13,248.7 tok/s at 2,048 users (`tests.mjs`); the live chart labels
  it "13,249 tok/s".
- Balanced score 88, #1 of 9; categories 80, 100, 87, 93, 81 (live model page and board).
- Requests 13,352, 100.0% succeeded (live model page "This run").

## How the score works

- "Each metric gets a score from 0 to 100 relative to the best run on the board: higher is
  better: value / best; lower is better: best / value; count-like metrics (users, prompt
  length): log2(1+value) / log2(1+best)" (`README.md:47-51`; `src/scoring.js:6-10,107-112`).
- "A category score is the mean of its metrics." "The overall score is the weighted mean of
  the category scores × the share of requests that succeeded." (`README.md:52-55`). On the
  site: "overall = Σ weight × category ÷ Σ weight × success rate" (`src/app.js:67`).
- "Scores are relative: adding a better run lowers everyone else's." (`src/scoring.js:14`;
  `README.md:58-59`).
- Nine metrics in five categories (`src/scoring.js:51-79`; board text "Nine metrics feed five
  categories", `src/app.js:300`): Responsiveness (Speed for one user, First token one user),
  Capacity (Users within target, Peak total output), Long documents (32K documents at once,
  Output with 32K documents), Long context (Longest prompt, Prompt reading speed), Quality
  (MMLU-Pro accuracy) (`src/scoring.js:21-32`).
- Worked example, Speed for one user (balanced, `node tools/metrics.mjs`): best 255.1 tok/s
  (gpt-oss-20b) = 100; PhoneLLM Mini Alpha 2 237.2 = 93; Qwen3.6-35B-A3B 209.8 = 82;
  Qwen4-35B-A3B 194.7 = 76; gpt-oss-120b 184.2 = 72; Inkling 2 Mini 159.5 = 63 (62.5);
  Qwen3.5-4B 145.1 = 57; Gemma-4-26B-A4B 134.5 = 53; Qwen3.5-9B 84.9 = 33.
- First token, one user: best 15 ms (Qwen3.5-4B); gpt-oss-20b 25 ms scores 15 ÷ 25 = 60;
  its Responsiveness is (100 + 60) ÷ 2 = 80 (`metrics.mjs`; live board cell 80).
- Longest prompt: best 1,000,000 tokens; gpt-oss-20b 130,816 scores 85 on the log scale
  (`metrics.mjs`).

## Use-case presets (`src/scoring.js:81-91`)

| Preset | Resp | Cap | Docs | Ctx | Qual | Targets |
| --- | --- | --- | --- | --- | --- | --- |
| Balanced | 20 | 20 | 20 | 20 | 20 | first token within 1 s, 20 tok/s each |
| Voice & live chat | 40 | 45 | 10 | 5 | 15 | 500 ms, 15 tok/s |
| Support with documents | 25 | 25 | 35 | 15 | 25 | 2 s, 20 tok/s |
| Long-context analysis | 10 | 10 | 30 | 50 | 20 | 1 s, 20 tok/s |
| Batch throughput | 5 | 70 | 20 | 5 | 5 | 5 s, 10 tok/s |

Live, 10 Dec 2026 (`live.mjs`, matches the captures `board-bal-adj` and `board-voice-adj`):
Balanced top three gpt-oss-20b 88, Qwen3.5-4B 83, PhoneLLM Mini Alpha 2 82; Voice & live chat
89, 79, 76. Under Voice, Qwen4-35B-A3B falls from 6th to 8th. "Weights are relative; they need
not add up to 100. Targets decide the "users within target" metric in Capacity."
(`src/app.js:235`).

## Coding: SWE-bench Verified Mini

- "50 real GitHub issues (25 Django, 25 Sphinx) from SWE-bench Verified. The model works alone
  in the project's official Docker image with only a shell (mini-SWE-agent, up to 250 steps),
  with no network. Resolved = the official grader applies its patch and every hidden test that
  must start passing does, and every test that passed still passes." (`src/app.js:75`)
- Text mode: one shell command per reply in a fenced block (`src/app.js:77`).
- Real issue titles: "Migrations uses value of enum object instead of its name."
  (django__django-11815, `swe/tasks.csv:3`); "docstring default arg is broken"
  (sphinx-doc__sphinx-8265, `swe/tasks.csv:38`).
- "Coding results are shown on their own and do not count toward the overall score yet."
  (`README.md:89`)

## The run store

- `runs/<model-id>__<YYYYMMDD-HHMMSS>/` with `meta.json`, `users.csv`, `context.csv`,
  `longdocs.csv`, `timeline.csv` (`README.md:64-69`); evals in `evals/`, coding in `swe/`
  (`README.md:73-84`).
- "Runs are never overwritten; a model's best run under the current weights is the one the
  leaderboard shows." (`src/app.js:727`)
- Add a run: copy the summary CSVs and a `meta.json`, then `npm run build`, which "validates
  every `meta.json` and fails on a missing field." "The board, the ranks and the charts update
  by themselves; no page code changes." (`README.md:94-101`)
- The 11 runs by timestamp: qwen4-35b-a3b 20261207-212702, gpt-oss-120b 20261207-230642,
  gpt-oss-120b 20261208-004701, qwen4-35b-a3b 20261208-013034, qwen3.5-9b 20261208-035329,
  gpt-oss-20b 20261208-050209, gemma-4-26b-a4b 20261208-054736, qwen3.6-35b-a3b-fp8
  20261208-070540, phonellm-mini-alpha-2 20261208-081304, qwen3.5-4b 20261208-090214,
  inkling-2-mini 20261209-212414 (`ls runs/`). The newest made the eleventh run: the README
  board of 8 Dec 2026 had ten runs (`README.md:25`).

## The nine models (`runs/*/meta.json`, model block)

Qwen4-35B-A3B (Qwen, BF16, 35B total, 3B active MoE); gpt-oss-120b (OpenAI, MXFP4, 117B
total, 5.1B active); Qwen3.5-9B (Qwen, BF16, 9B dense); gpt-oss-20b (OpenAI, MXFP4, 21B
total, 3.6B active); Gemma-4-26B-A4B (Google, BF16, 25.2B total, 3.8B active);
Qwen3.6-35B-A3B (Qwen, FP8, 35B total, 3B active); PhoneLLM Mini Alpha 2 (pipecat-ai, FP8,
30B total, 3B active); Qwen3.5-4B (Qwen, BF16, 4B dense); Inkling 2 Mini (Thinking Machines,
ModelOpt quantized, 26.4B total, 3.4B active).

## Screens (live captures, 10 Dec 2026, TZ=UTC)

`board` (`#/`), `board-bal-adj` and `board-voice-adj` (`#/` and `#/?p=voice` with "Adjust
weights and targets" opened), `model-gptoss20b` (`#/model/gpt-oss-20b`), `answers`
(`#/quality/answers`), `quality` (`#/quality`), `coding-dark` (`#/quality/coding`, dark
theme). Crops avoid every region that shows an en or em dash (pagers "1 to 8 of 9" drawn with
a dash, the 95% range columns, the coding difficulty headers).

## Illustrative, said plainly

- The GPU card on the plates is an engraved diagram of a graphics card, not a drawing of the
  RTX PRO 6000's real cooler or board.
- The RUNS counter in chapter III replays a real event: the board had ten runs on 8 Dec 2026
  and the Inkling 2 Mini run of 9 Dec 2026 made the eleventh.
- The arrow in fig. 7 ("a better run moves the 100, and every other score falls") draws the
  scoring rule (`src/scoring.js`), not a run that happened.

## Words the narrator must say right

| Written | Said |
| --- | --- |
| quirq | kwirk |
| vLLM | V-L-L-M (respelled in `src/script.mjs`) |
| MMLU-Pro | M M L U Pro |

Dropped from the narration, kept on screen only: "RTX PRO 6000", "Qwen4" and "Inkling" (Kokoro
misread them and the hearing check failed); the lines say "that one card", "the best so far"
and "the newest" instead. Not used in the film: the coding difficulty split, the Voice preset's
rank changes below the top three, and the `quality` capture.
| GitHub | GitHub |
