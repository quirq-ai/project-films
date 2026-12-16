# Facts

Checked 16 Dec 2026. The article is "What is a TOML file?" (4 Oct 2026), in the clone at
`.src/writings/toml-files/index.html`.

Everything the film shows happening is a **LOCAL RUN**: `lab/run.py`, ten programs that were already
on this Mac, each in an empty folder, inside `lab/lock.sb` (no network, a made-up home folder, nothing
else under /Users can be read). Nothing was installed. `lab/out.txt` is one run; a second run was the
same to the byte. "Lab 4" below is the part with that number in `lab/out.txt`.

The programs here are older than today's: Black 24.8.0 (2 Aug 2024), isort 5.13.2, mypy 1.11.2, pylint
2.16.2, pytest 7.4.4, yapf 0.40.2, autopep8 2.0.4, pydocstyle 6.3.0, coverage 7.2.3, uv 0.6.14. So the
source or docs of each newest release were read too, at its tag on raw.githubusercontent.com, and not
run: Black 26.12.0 (6 Dec 2026), isort 9.0.2, mypy 2.4.1, pylint 4.2.0, pytest 9.2.0, yapf 0.43.0,
autopep8 2.3.2, pydocstyle 6.3.0, coverage 7.18.0, uv 0.13.16 (16 Dec 2026). Every one of them still
looks under its own heading and nowhere else. Every phrase quoted below was matched against its file
by a script.

| Lab file | What it holds |
| --- | --- |
| `lab/pyproject.toml`, `lab/week.py` | the example: six lines of settings, one line of code |
| `lab/run.py`, `lab/lock.sb` | the run, and the lock every program runs in |
| `lab/ask/sitecustomize.py` | writes down every name a Python program asks the parsed file for |
| `lab/names.py` | counts which settings Black asks for, and which get an answer |
| `lab/out.txt` | what the run printed |

## The thesis

TOML 1.1.0: "TOML is designed to map unambiguously to a hash table." It says nothing about who reads
that table. The article: "Successful parsing proves only that the input fits the parser's supported
TOML language. It does not prove that a program read that file or accepted the resulting settings."

## Numbers at a glance

| Fact | Value | Checked in |
| --- | --- | --- |
| The setting | `line-length = 40`, under `[tool.balck]` | lab/pyproject.toml |
| The long line | 85 characters | Lab 1 and 2 |
| Black's default | 88 | Lab 2; `src/black/const.py` at 26.12.0: `DEFAULT_LINE_LENGTH = 88` |
| Names Black asked the file for, heading wrong | 4: `tool` yes, `tool.black` no, `project` yes, `project.requires-python` no | Lab 2 |
| Settings Black knows by name | 28, and it asks the file for 25 of them. `config`, `stdin_filename` and `version` are settled before it opens the file | Lab 2 and 8 |
| Times it asked for the line length | 0 with the heading wrong, 1 with it right | Lab 2 and 8 |
| Programs that read the file | 10 | Lab 4: nine are seen opening it; uv copied the project's name out of it |
| Programs whose words change when your two lines are taken out | 0 of 10 | Lab 4 |
| Banana, two letters of the heading changed round | 10 of 10 say not a word | Lab 6 |
| Banana, the heading right | 10 of 10 complain | Lab 6 |
| The line once the forty is asked for | 9 lines, the longest 16 characters | Lab 8 |

## Claims, by frame

| Frame | Claim | Where it was checked |
| --- | --- | --- |
| 01 | "All done", and nothing has changed | Lab 2: `All done!`, `1 file left unchanged.`, exit 0, week.py still 1 line |
| 02 | TOML is a format, Black tidies your code | ON SCREEN: a format for settings, and a formatter for Python code |
| 04 | A heading in brackets makes a branch | TOML: tables "are defined by headers, with square brackets on a line by themselves" |
| 04 | A name, an equal sign and a value go on it | TOML: "Under that, and until the next header or EOF, are the key/values of that table." The same words in 1.0.0 |
| 04 | The dot in `[tool.balck]`: a branch on a branch | TOML: "You don't need to specify all the super-tables if you don't want to." There are other ways to write a branch, so the voice never says "only a heading" |
| 05 | Only one way to read it | The thesis. Lab 1 is the tree Python's own reader makes |
| 05 | This branch is for tools, this one is meant for Black | PyPA: tools may keep settings there "as long as they use a sub-table within `[tool]`" |
| 06 | TOML knows it is a number, and nothing is wrong | Lab 1: 40 is a number, "1.0" in quote marks is a word. No error |
| 06 | Its work ends here | The thesis |
| 08 | Black asks by name: first its own branch, then each setting | Lab 2 and 8: `tool`, then `tool.black`, then 25 names. In 26.12.0: `tool.get("black", {})` |
| 08 | The 25 names ON SCREEN | Black 24.8.0's own list of options, in its order, written as in the file (hyphens, where Black itself puts underscores), without the three it settles before it opens the file: `config`, `stdin_filename`, `version` (Lab 8) |
| 08 | It never looks around | Lab 2: it never lists what else is in the file |
| 09 | Tools, yes. Black, no. Two letters | Lab 2, and the file. ON SCREEN all four questions; the last two, small, are about the project's Python version |
| 10 | The default is 88, the line is 85, so "All done" was true | Lab 2 |
| 11 | A wrong value stops it | Lab 3: `Error: Invalid value for '-l' / '--line-length': 'forty' is not a valid integer.`, exit 2 |
| 11 | A wrong name makes it warn | Lab 3: `Invalid config keys detected: 'line_lenght'`, then All done. ON SCREEN: it warns about a wrong name since 24.1.0, January 2024 |
| 11 | It only checks its own branch | Lab 3: the wrong heading, not a word |
| 12 | The tree is shared, so the branch may be somebody else's | PyPA: "a project can use the subtable `tool.$NAME` if, and only if, they own the entry for `$NAME`" on PyPI. Nobody owns balck there today, but anybody could |
| 12 | Nine more read the same file and left it alone, without a word | Lab 4: with your two lines and without them, the same words from all ten. The ones we can listen to ask for `tool`, then for their own names |
| 12 | "Other programs keep their settings here too", ON SCREEN | The same PyPA page, and Lab 4 |
| 12 | "uv does complain in a file of its own", ON SCREEN | Lab 5: uv says nothing about `[tool.vu]` in the shared file, and refuses `[ppi]` in a file of its own: unknown field `ppi`. So the silence comes from sharing |
| 14 | A simple way to find out if anyone is asking | Lab 6. It is not the only one, so ON SCREEN: or ask Black itself, `black --verbose`. It lists what it took, and here that line is missing (Lab 11) |
| 14 | Banana in quote marks: TOML doesn't mind, Black says all done | Lab 6. ON SCREEN: without the quote marks TOML itself refuses (`Invalid value (at line 6, column 15)`), and that complaint proves nothing |
| 15 | The heading right: "banana is not a number" | Lab 6: `'banana' is not a valid integer.` The voice puts it in plain words |
| 15 | A complaint means somebody asked | Lab 6. ON SCREEN: wrong heading, 10 of 10 silent; right heading, 10 of 10 complain |
| 16 | It asks, it checks, the line folds, seven days one under the other | Lab 8 |
| 17 | Banana can't tell you why | Lab 9. ON SCREEN: or nobody has asked yet, pytest asks for some only when a test needs them. In the lab that one is `xfail_strict` (Lab 7) |
| 17 | Black never opens the one at home if your project has its own | Lab 9, and the docs: "that file takes precedence even if it has no `[tool.black]` section". ON SCREEN: in a Git project, the file at its top wins, even if it says nothing to Black. The file at home in the lab is `~/.config/black`, with the two lines the screen shows |
| 18 | No orders, it waits to be asked | Everything above |

## True in one version only

- The warning about a wrong name came with Black 24.1.0 (26 Jan 2024): "Print warning when
  configuration in `pyproject.toml` contains an invalid key (#4165)". Older ones say nothing.
- Black 24.8.0 takes 0 and minus 5 for a line length (Lab 10). Black 26.12.0, of 6 Dec 2026, does
  not: "Reject non-positive `--line-length` values on the command line and in `pyproject.toml` instead
  of silently formatting with them (#5664)". This stays off the screen: it answers a question nobody
  has in frame 11.
- In 26.12.0 the complaint ends "is not a valid integer range." The screen shows the local run's words.
- In a folder inside a bigger Git project, a file without Black's heading is passed over, and the one
  at home is used (Lab 9). So the voice's "if your project has its own" needs its small print.
- uv 0.6.14 refuses its own file over a wrong name. uv 0.13.16 warns ("Ignoring unknown setting") and
  goes on. Either way it speaks up there, and looks only at `[tool.uv]` in the shared file.
- Both rules of TOML in frame 04 are the same in 1.0.0 and 1.1.0.

## Good to know, not said

- Black turns your forty back into text and checks that, as if you had typed it after the command. So
  `"40"` in quote marks, `4_0` and `0x28` all work (Lab 10). TOML tells a number from a word. Black
  doesn't care.
- What you type after the command beats the file: "options provided by the user on the command line
  override both."

## Words the narrator must say right

- TOML is "tom-ull". The hearing check writes it as Tamil, tomal or tomil, and that is right.
- "read" in frames 05 and 12 is "reed".
- B, A, L, C, K is spelled out, letter by letter.

## Left out

- Dates, the four kinds of text, lists, the duplicate key, comments: a tour of the format.
- JSON, YAML and INI, and a line at the bottom landing under the wrong heading: the sibling film.
- How a parser is built, and editing a file without losing its comments: films of their own.
- TOML 1.0 against 1.1: the six lines of the example mean the same in both.
- Cargo's and Codex's files, and the plan for a session system: other files, other programs.
