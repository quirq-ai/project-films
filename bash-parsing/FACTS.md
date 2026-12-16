# Facts

Checked 16 Dec 2026. The article is in the clone at sharmasuraj0123/writings
(.src/writings/bash-parsing/index.html). It reads GNU bash 5.3 patch 20, which is still the newest
bash on the day (ftp.gnu.org/gnu/bash: 5.3 of 30 July 2025, its patches 001 to 020, nothing after).

- **Runs** are on this Mac: macOS 15.4.1, bash 3.2.57, and dash, ksh and zsh 5.9, in a scratch
  folder with a scratch HOME and a made-up file. `lab/run.sh` writes `lab/out.txt` ("lab" below)
  and `lab/typed.txt`; `lab/small.sh` writes `lab/small.txt`; `lab/split.sh` writes `lab/split.txt`;
  `lab/extra.sh` writes `lab/extra.txt` ("extra" below), three sessions added for the drawings.
- **A newer bash**: the same steps in bash 5.2.37 (Debian 13), in a container with no network, from
  an image that was already here.
- **5.3 was read, not run** (no copy is on this Mac): the source at patch 15 from
  sources.debian.org (bash 5.3-4), and patches 16 to 20 from ftp.gnu.org. Those five change pipe
  sizes, the drawing of the prompt, and variable names next to bytes above 127: nothing here.
- **The manual** is the one in the 5.3 source (doc/bashref.texi).

## The thesis

The manual's own list (Shell Operation, bashref.texi:363-402): the shell breaks the input into words
and operators, obeying the quoting rules; parses them into commands; then performs the expansions,
breaking the words into arguments; then executes. POSIX.1-2024, XCU 2.1, says the same. The film
says it as: your line, twice. Once for its shape, and again, word by word, just before it runs.

"Twice" is the line's own words, read by the shell you typed into. The text inside `$( )` is read
more often (three times in 5.2 and later: for its shape, to find its end, and by the copy of
bash that runs it). Frame 11 says the part that matters, in small print: THE COMMAND INSIDE GETS TWO
READINGS TOO, IN A COPY OF BASH.

## Claims, by frame

| Frame | Claim | Where it was checked |
| --- | --- | --- |
| 01 | The line and its error | lab 1, typed into a real interactive bash: `cp: 16 Dec my notes.txt is not a directory`; `ls` then shows only `my notes.txt` |
| 01 | BASH 3.2 AND 5.2, THE SAME RESULT, LOCAL RUN | lab 5 and 14: in both, cp is given `my`, `notes.txt` and `16 Dec my notes.txt`, and fails. The words of the error are cp's, not bash's: the container's GNU cp words it differently, and frame 13 says so |
| 01 | "a directory is a folder" | the plain meaning; the voice says "directory" once, because the error does |
| 02 | It reads your line twice | the manual's list above. In the code: the reader builds a command whose words are still text (parse.y), and `execute_simple_command` calls `expand_words` on them just before it starts the command (execute_cmd.c:4617) |
| 04 | Letter by letter, and a space ends a word | a word ends at an unquoted space, tab, line end or one of `; & \| < > ( )` (bashref.texi:248-253; parse.y:5688). The film names only the space |
| 04 | Bash does not look up what `$file` stands for yet | lab 2: a function made of our line is printed back by bash with `$file` still in it |
| 05 | Inside double quotes a space is just another character | bashref.texi:461-464. `$` still works there; in single quotes nothing is filled in (lab small D) |
| 06 | The next quote mark belongs to the command in the brackets | lab small G: `"$(date "+%d %b") $file"` is one word of 24 characters, 3 of them spaces. POSIX XCU 2.2.3 |
| 06 | Bash steps inside and works out the shape of that command | since 5.2 (26 Sept 2022): on `$(` the reader saves its place and calls itself, `r = yyparse ()` (parse.y:4451, 4549). The Mac's bash 3.2 (2006, patch 57 of 2014) only looks for the matching bracket here (`parse_matched_pair`, bash-3.2/parse.y:2975 and 3545 at apple-oss-distributions/bash). The result for our line is the same. Seen in the act in lab 14: three of the 10,000 typed names have a malformed command inside `$( )`; 5.2 refuses the line on the first reading, 3.2 does not notice and runs what follows. Those three names are not on screen |
| 06 | SINCE BASH 5.2. THE MAC'S BASH 3.2 ONLY LOOKS FOR THE CLOSING BRACKET | the row above, and the release notes of 5.2 (NEWS, item c: the command substitution code now calls the parser recursively); parse.y of 5.1 has no such call. Small print, because the voice describes 5.2 and later, and frame 01 names both versions |
| 07 | Two commands, the second only if the first one works | `&&`: bashref.texi:891. "Works" is exit status 0 |
| 07 | Nothing has run yet | lab 3: with one stray word at the end of the line, not even the `echo first` at its start runs, in 3.2 and in 5.2. lab 4: with the last quote mark missing, bash shows `>` and waits, and nothing has run |
| 07 | `$file` is five characters | counted |
| 09 | Just before starting cp, bash reads each word again to fill it in | execute_cmd.c:4617; subst.c:13219-13279 (it works on a copy, so the words as typed are kept for the next time round: lab 13, a loop) |
| 09 | cp has no idea what a dollar sign means | extra 1, a real session: in single quotes bash fills nothing in, so cp is given the dollar sign itself. `cp '$file' copy.txt` gives `cp: $file: No such file or directory` |
| 09 | WHY IT WAITS UNTIL NOW: A COMMAND BEFORE IT CAN STILL CHANGE THE VALUE | a command before it can still change a value: lab small I, `file="new name" && echo "$file"` on one line prints `new name` |
| 10 | A bare value is cut at its space | bashref.texi:2993-3004 (word splitting). Lab 6: cp is given `my`, `notes.txt` and `16 Dec my notes.txt`. Same in dash, ksh and bash 5.2 (lab 8, 14). Not in zsh: there our line prints `saved` (lab 8), unless told to cut (`setopt shwordsplit`). zsh is the default for every account made since macOS 10.15 (support.apple.com/en-us/102360). On screen at 02 and 10: IN ZSH, WHICH NEW MACS OPEN WITH, THIS LINE WORKS |
| 10 | What it cuts at, and what else happens to a bare value | spaces, tabs and line ends, unless IFS says otherwise; and a `*` in the value is matched with file names (lab small C) |
| 11 | date runs before the copy starts | lab 6: date starts and ends, then cp starts. Order of the words: subst.c:13062 fills in and cuts one word before it looks at the next; lab small F shows it in 5.2, and 3.2's source does the same (subst.c:8051-8146). The manual lists the steps as if each was done for the whole line; for our line the result is the same |
| 12 | The same value in quotes stays one word | lab 6: the third name is `16 Dec my notes.txt` |
| 13 | cp gets three names, and never sees the quote marks | lab 5, bash's own `set -x`: `+ cp my notes.txt '16 Dec my notes.txt'`. Quote removal comes last (bashref.texi:3273) |
| 13 | Given three, cp wants the last to be a folder | POSIX cp, second form; `man cp` on this Mac. Linux's cp words the error differently: `cp: target '16 Dec my notes.txt': No such file or directory` (GNU 9.1, 9.4 and 9.7, lab small). On screen: LINUX WORDS THIS ERROR DIFFERENTLY |
| 13 | `echo saved` never runs, and its words are never read again | lab small H |
| 15 | Ten thousand names, each with a command hidden in it: typed in, about half ran (5,110 in bash 3.2.57, 5,107 in 5.2.37); as a value, 0 in both | lab 10 and 14. Names from `lab/names.py` (seed 20261216): one to three plain words and one to four of thirty hiding places (after a semicolon, in brackets, in backquotes, behind a closing quote mark, on a line of its own ...). As a value the line is the film's line, unchanged. Typed in, each name has a folder of its own. "About half" depends on the hiding places I chose; the zero does not, and the screen says both |
| 15 | The one name shown, `my; boom` | extra 3: name 6,196 of the 10,000 (names are separated by a zero byte, so a line end inside a name is part of it). Typed into the line, its hidden command ran, so its tick is lit. `boom` is a function of ours that leaves a mark |
| 15 | Typed in, why not all | lab split, bash 3.2.57: of the 4,890 that did not run, 3,506 were on lines bash could not read to the end, and 1,384 sat inside quote marks or behind a command that failed. 5,110 + 3,506 + 1,384 = 10,000 |
| 15 | "Typed into the line" is also what a program does when it pastes a name into a command and hands it to a shell | the name is there before the first reading. Lab 11 and 14: `bash -c "echo $file"` runs the hidden command. Not on screen |
| 15 | What a value could do | it changed how many names cp got for 9,024 of the 10,000 (lab 10 and 14, the same in both). cp started exactly once every time, and the folder was left as it was |
| 16 | The shape is settled before any value is looked at, so a semicolon in a value is a character | the order above; nothing that comes out of an expansion goes back to the reader. Lab small B: a value holding `$HOME` and quote marks comes out as it went in. Lab small E: a file really called `my notes; boom` is copied by the fixed line, and nothing else runs |
| 16 | The same characters in two places | extra 3: typed in, `cp my; boom ...` is two commands and the hidden one ran. As a value in the film's line, bash's own trace is `+ cp 'my;' boom '16 Dec my; boom'`: the semicolon is part of a name, the space still cuts, and nothing hidden runs |
| 16 | The exceptions | `eval`, `bash -c` and sums read a value as code: lab 11, 14 (`eval "echo $file"` and `$((file))` both ran the hidden command). With `eval` you ask for it; with a sum you may not know. On screen: EXCEPT IN eval, bash -c AND SUMS |
| 17 | Bash can check a line without running it, and ours passes | `bash -n` (bashref.texi:5986): nothing printed, exit 0, in 3.2 and 5.2 (lab 9, 14). It does catch a missing quote mark (lab 9). The card is extra 2, one session: `bash -n line.sh` prints nothing (`$?` is 0), `file=notes.txt bash line.sh` gives `saved`, `file="my notes.txt" bash line.sh` gives the error. `line.sh` holds the film's line and nothing else |
| 17 | It works until a name has a space in it | lab small A: the same line with `file=notes.txt` prints `saved` |
| 17, 18 | Bash can't warn you | it has no check for this. A separate free tool, ShellCheck, does warn about bare values: SC2086, "Double quote to prevent globbing and word splitting" (its wiki, read 16 Dec 2026; not run here). On screen at 17: A SEPARATE FREE TOOL, SHELLCHECK, DOES WARN ABOUT THIS |
| 18 | Two more quote marks, two names, saved | lab 7: `+ cp 'my notes.txt' '16 Dec my notes.txt'`, then `saved`; `ls` shows both files |

## Numbers

| What | Value | Where |
| --- | --- | --- |
| The line | 47 characters | lab 0 |
| The quoted word | 24 characters, 3 spaces, one word | lab small G |
| Names tried | 10,000, all different, all allowed as file names, longest 67 bytes | lab/names.py |
| Which of them ran when typed in | lab/typed.txt, one mark a name: the ticks of frame 15 are drawn from it, 250 columns of 40 | lab 10 |
| The mended line | 49 characters | counted; run in lab 7 |

## Words the narrator must say right

- `cp` is said as two letters, "C P" (SAY in src/script.mjs).
- `$file` is "dollar file"; `my notes.txt` is "my notes".

## Left out

- Aliases, history (`!`), here-documents, `case`, and the grammar and its tables: real work for the
  reader, but none of it happens to this line.
- The article's six other readers of bash, and its table of 148 inputs (79 of them unanimous): a
  second subject, about programs that check a command without running it.
- Shellshock, speed and memory: each needs its own minute.
- What "Enter" does before bash (the keyboard, the terminal) and how a program is started after it:
  the docker film shows a program starting.
- A name that starts with a dash is still read by cp as an option, quotes or not. True, and worth
  knowing, but it is cp's rule, not the shell's.
- Found on the way, and not used: in bash 3.2, `${IFS:=x}` inside a command leaves the next words of
  that command cut at random places, different from run to run. Nothing in our line touches IFS.
