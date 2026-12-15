# Facts

Checked 16 Dec 2026. Article paths are in the clone at sharmasuraj0123/writings@ad5445e
(.src/writings/harnesses/). The articles ran ten coding harnesses on 14 and 15 Dec 2026 in a
Linux container, each pointed at one local stand-in ("mock") model. On screen those numbers
say MEASURED FOR THE ARTICLE, DEC 2026.

The film's own run is `lab/run.sh`, output in `lab/out.txt` (LOCAL RUN): a 44-line harness
written for the film (`lab/tiny.py`), and the two of the ten that are installed on this Mac,
Claude Code 2.1.314 and Codex 0.160.1, sent to a stand-in model (`lab/mock.py`) from inside a
sandbox (`lab/lock.sb`) that leaves them no network but this Mac, no keychain, no personal
files, a scratch HOME and a made-up key. They are older than the article's versions, so they
check the shape of a claim, not its exact number.

## The thesis

Articles, Part 1, first paragraph: a coding-agent harness is the program around the model,
"the loop that asks, runs what was asked for and repeats, and everything the model sees and
touches on the way". The film says it as: the model answers; the harness decides what it sees,
what it may do, and what you pay for. ("What you pay for", not "what you pay": the harness
sets how much is sent, the provider sets the price.)

## The ten, at the versions measured

Claude Code 2.1.337, Codex CLI 0.177.4, Gemini CLI 0.73.0, opencode 2.5.1, Pi 1.10.0, pie
(main, 6 Aug 2026), Crush 1.0.0, Goose 1.63.0, Aider 0.86.0, mini-swe-agent 2.4.6. Claude Code
is closed source: it was measured from the outside and read in its public docs.

Newest on 16 Dec 2026 (GitHub releases): Claude Code 2.1.348, Codex 0.178.0 and Gemini CLI
0.74.0, all 15 Dec. Aider's newest is 0.86.2 on PyPI (Feb 2026), as the article says; the other
six have not moved. The defaults the film relies on (frames 07, 10 and 11) were read again at
those newest versions and have not changed. The sizes were not measured again and are dated
on screen.

## Claims, by frame

| Frame | Claim | Where it was checked |
| --- | --- | --- |
| 01, 02 | The job: "In hello.py, change greet so it returns an f-string." 52 bytes. Line 2 goes from `return "Hello, " + name` to `return f"Hello, {name}"` | side-by-side §03; lab, "the job" |
| 02, 11 | Run as one command, at default settings, with nobody to answer: six change the line, four do not | Changed: Pi, pie, opencode, Crush, Goose, Aider. Not: Codex, Claude Code, Gemini CLI (side-by-side §03, measured) and mini-swe-agent (its source, see 11). The article's §03 counts mini-swe-agent as the seventh, but its lab passed `--yolo` (the-field §05); its Figure 8 says confirm |
| 03 | A real model can answer differently each time; the stand-in asked for the same change in all ten | side-by-side §01 and §03: the mock was "scripted to make each harness's own edit call with the same old and new text" |
| 05 | A model reads what it is sent and nothing else; the request holds the sentence, the harness's instructions and a list of tools | side-by-side Figure 1. LOCAL RUN: the first letter of `lab/tiny.py` is 635 bytes: one instruction, the sentence, two tools |
| 05 | Exception on screen: Aider sends no tool list. It pastes the file into the letter | the-field §04, Figure 4; aider/coders/chat_chunks.py (v0.86.0) |
| 06 | First letter, in bytes: mini-swe-agent 3,362; Aider 3,623; Pi 5,914; Goose 17,917; opencode 20,739; pie 21,711; Gemini CLI 40,957; Codex 41,721; Claude Code 50,134; Crush 54,213 | side-by-side §01 (digest) and Figure 1, 15 Dec 2026 |
| 06 | About one page, and eighteen | 1 page = 3,000 bytes, the film's own unit, written on screen: 3,362 is 1.1 pages, 54,213 is 18.1 |
| 06 | The sizes were taken with a sister sentence, "Read README.md and summarize it." (32 bytes), in the same folder | side-by-side §01. LOCAL RUN: swapping that sentence for the film's adds exactly 20 bytes, the difference in length, in both agents: Claude Code 47,162 to 47,182, Codex 38,508 to 38,528 |
| 06 | Most of it is directions | instructions plus tool descriptions are the bulk of all ten (Figure 1; mini-swe-agent's sit in the first user message) |
| 06 | One describes 27 tools, another none | Crush 27 tools, 29,925 bytes; Aider 0 (side-by-side §01, Figure 1) |
| 06 | Exception on screen: the model's name changes the letter | side-by-side §01: called claude-sonnet-4-5, Claude Code's first letter goes from 50,134 to 88,715 bytes; called gpt-5.5, Codex's goes from 41,721 to 36,564. LOCAL RUN: Claude Code 2.1.314, 47,182 to 85,974 |
| 07 | Many projects keep notes for agents in AGENTS.md | agents.md, 16 Dec 2026: "used by over 60k open-source projects" |
| 07 | Four files in the folder (AGENTS.md, CLAUDE.md, GEMINI.md, CONVENTIONS.md), five selections, three sent none | side-by-side §02: AGENTS.md only: Pi, Codex, opencode, Goose. CLAUDE.md only: Claude Code. GEMINI.md only: Gemini CLI. The first three together: Crush. None: pie, Aider, mini-swe-agent. LOCAL RUN: Claude Code sent CLAUDE.md, Codex sent AGENTS.md |
| 07 | Still so in the newest versions | Pi resource-loader.ts:215; codex-rs/core/src/agents_md.rs:49 (0.178.0); opencode instruction-discovery.ts:127-130; goose load_hints.rs:10-24; Gemini CLI memoryTool.ts:11 (0.74.0); crush config.go:34-51; code.claude.com/docs/en/memory: with both files present, "Your `CLAUDE.md` files only" |
| 07 | Exception on screen: at default settings. Most can be told to read others | Gemini CLI context.fileName, Aider `--read` (landscape Figure 6) |
| 09 | The model cannot touch the file; its answer is a request: first to see the file, then to change it | LOCAL RUN, `lab/tiny.py`: `read {"path": "hello.py"}`, then `edit {"path": "hello.py", "old": ..., "new": ...}`, the same answers in both runs. With the gate shut line 2 stays; with it open line 2 changes. Read first, then edit: seven of the ten, scripted that way (side-by-side §03). Codex and mini-swe-agent wrote without reading, Aider had the file pasted in (screen note) |
| 10 | Most want the old line and the new line; one wants a typed command; one wants the whole file | side-by-side Figure 3. Old and new text: Pi, pie, opencode, Crush, Claude Code, Gemini CLI, Goose, and Codex as the minus and plus lines of a patch. mini-swe-agent: a `sed` command. Aider: the whole file in a fenced block |
| 10 | No two of the ten spell it quite the same way | Figure 3, and each shape at its source: Pi `edit {path, edits: [{oldText, newText}]}` (edit.ts:20-32); pie `edit {path, old_string, new_string}` (edit.rs:131-137); opencode `edit {path, oldString, newString}` (tool/plugin/edit.ts:19-26); Crush `edit {file_path, old_string, new_string}` (edit.go:25-44); Claude Code `Edit` with the same three fields (tools-reference); Gemini CLI `replace {file_path, instruction, old_string, new_string}` (base-declarations.ts:65-68, 0.74.0); Goose `edit {path, before, after}` (edit.rs:17-20); Codex `apply_patch`, free text (apply_patch.lark, 0.178.0); mini-swe-agent `bash {command}`; Aider plain text. The closest pair, Crush and Claude Code, differ by one capital letter. The article says "eight": it counts argument shapes, so it leaves out Aider and joins that pair |
| 10 | Exception on screen: the form can change with the model | Aider asks for the whole file from a model it does not know (models.py:112) and for a diff from most it knows; opencode and Codex give GPT models a patch tool (side-by-side §03) |
| 11 | One offers no editing tool when nobody is there | Gemini CLI `-p`: 8 tools, none that writes (side-by-side §03). Its policy file denies `replace` when not interactive (write.toml:96-108, 0.74.0). As run only: its docs say an unattended run may enter plan mode and, on leaving it, switches to YOLO mode, with every tool (docs/cli/plan-mode.md:486-498, 0.74.0). The stand-in asked for the edit directly, so this did not come up. Screen says AS RUN |
| 11 | One keeps the folder read only | Codex: "By default, `codex exec` runs in a read-only sandbox" (developers.openai.com/codex/noninteractive). LOCAL RUN: "patch rejected: writing is blocked by read-only sandbox; rejected by user approval settings". In the article's container Codex's own sandbox could not start: its default run was refused too, with another message, and its allowed run needed `-s danger-full-access` (side-by-side §03, §06) |
| 11 | On screen under the four: the one switch that lets each make the change | Claude Code `--permission-mode acceptEdits` and Gemini CLI `--approval-mode auto_edit` (side-by-side §03, measured; LOCAL RUN for Claude Code). Codex `--sandbox workspace-write`: "Allow edits" in its docs (learn.chatgpt.com/docs/non-interactive-mode, where developers.openai.com/codex/noninteractive now leads, 16 Dec 2026), so the screen says (docs); in the article's container its sandbox could not start and it needed another switch. mini-swe-agent `--yolo`: its source, and the screen says so |
| 11 | Two want a person to say yes | Claude Code `-p`: "Calls needing approval are denied unless you approve them" (code.claude.com/docs/en/permission-modes). LOCAL RUN: "Claude requested permissions to write to .../hello.py, but you haven't granted it yet." mini-swe-agent: `mode: confirm` (config/mini.yaml:103, agents/interactive.py:25) |
| 11 | The six, at their sources | Pi security.md:3 "does not ask for approval before every tool call"; pie permission.rs:116-123 (checks only the shell); opencode agent.ts:56 (allow all); crush run.go:303-307; goose_mode.rs:23 (Auto); Aider base_coder.py:2198 (a file in the chat is edited without a question; the lab named it on the command line) |
| 11 | Exceptions on screen: all four edit with one switch. In their own windows it differs: Crush asks, Codex edits inside the project, Claude Code starts in auto mode | side-by-side §03 and `--yolo`; LOCAL RUN for Claude Code and Codex; crush permission.go:298-337; Codex agent-approvals-security, Defaults; Claude Code permission-modes (auto from 2.1.283) |
| 11 | On screen in small print: a rule on the edit tool does not stop a shell command; only a sandbox does | side-by-side §06: "Every control except an OS sandbox is a rule about names", and "Only an OS sandbox checks effects" |
| 13 | Between steps the model remembers nothing, so it has to be given everything again | side-by-side §04: "Every agent step resends the whole prefix", which is what the stand-in saw from every harness that took more than one step. platform.claude.com, working with messages: "By default, the Messages API is stateless, so you send the full conversation history with each request". LOCAL RUN: 47,182, then 47,585, then 48,137 bytes; the small harness 635, 971, 1,306 |
| 13 | Exception on screen: a service can keep the earlier letters, so the harness sends only the new part, and you still pay for them all. This is why the voice says "has to be given", not "the harness sends" | Codex on OpenAI's own service does this over a WebSocket: "subsequent calls can reuse incremental websocket request payloads" (codex-rs/core/src/client.rs:397-398, 0.178.0, read, not run; a custom provider such as the stand-in gets plain HTTP and the whole letter). OpenAI, conversation state: "Even when using `previous_response_id`, all previous input tokens for responses in the chain are billed as input tokens in the API" |
| 14 | In all, for the one-line edit, with editing allowed: Aider 3.6 kB (one letter), mini-swe-agent 7.2, Pi 18.8, Goose 54.8, Codex 73.6, Gemini CLI 141.8, Claude Code 151.9, Crush 163.9 kB | side-by-side §04, agent requests only. opencode's 133.2 kB was not a clean run (extra skills from the test machine) and pie's is not given, so the chart shows eight and says so. Neither changes the two ends: opencode's is below Crush's even so, and pie's three letters start at 21.7 kB and grow by under 1.2 kB, so they total between 65 and 69 kB |
| 14 | On screen: KB and pages for each, 1, 51, 25, 55, 47, 18, 2 and 6 | the kB above divided by 3, rounded. These totals are for the edit itself, not for the sister sentence of frame 06, so the FIG line says ALL LETTERS FOR THE EDIT, EDITING ALLOWED |
| 14 | About one page, once; eighteen pages three times, a little longer each time, fifty-five in all | 3.6 kB is 1.2 pages; 163.9 kB is 54.6. Three letters: side-by-side §03 gives Crush four requests counting its title call. The conversation itself grew by under 1.2 kB in every harness |
| 14 | Exception on screen: give the stand-in a real model's name and the heaviest changes | LOCAL RUN: Claude Code 2.1.314, called claude-sonnet-4-5, 259,602 bytes for the same edit, 86.5 pages. So 55 is this test's number, not a ceiling or a ranking |
| 14 | You pay for what the model reads; repeats are cheaper, not free | Cached input is billed at 0.1 times the base price at Anthropic, up to 95% off at OpenAI and 90 to 95% off for Gemini 2.5 and later, when the text matches exactly (the three prompt caching pages, 16 Dec 2026). What the model writes is paid for too; here it is a few lines |
| 15 | A stand-in cannot show whose work is good | side-by-side §01: "answer quality is not" measured |
| 15 | Swapping the harness moved one model's score by seventeen points | Terminal-Bench 2.0, arXiv 2601.11868v1 (17 Jan 2026, still the only version), Table 2: Gemini 2.5 Pro 32.6% (±3.0) under Terminus 2, 15.7% (±2.6) under OpenHands. Neither harness is one of the ten |
| 15 | The choice of model usually mattered more | the same paper, §4.1: "implying that model selection is usually more important than agent scaffold" (quoted on screen from "model selection" on). In one harness, Codex CLI, GPT-5.2 scored 62.9% (±3.0) and GPT-5-Nano 11.5% (±2.3). The caption: "Resolution rates are reported with 95% confidence intervals", so the screen says GIVE OR TAKE ABOUT 3 POINTS for all four (read again 16 Dec 2026) |
| 03, 07 | Invented for the film, and marked EXAMPLE on screen | the three different answers of a real model (03), and the three notes in the AGENTS.md card (07) |
| 16 | The answer | the claims above |

## Words the narrator must say right

- AGENTS.md is said "agents dot M D". "Harness", "stand-in" and "f-string" (on screen only) need no respelling.

## Left out

- A rule is not a wall: most of these gates check a tool's name, and a shell command can write
  a file too; only an operating system sandbox stops that (side-by-side §06). True and useful,
  but it needs two new words and names one project for it. It goes on frame 11 as small print.
- Cache breakpoints, compaction, sub-agents, MCP, start-up times, hosts contacted, the
  family tree of forks, stars and licences: each is its own film.
- Token counts: the article's are stand-ins. The film uses bytes and pages.
- The register's open findings, and the three it withholds.
