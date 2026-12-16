# Facts

Checked 16 Dec 2026. The article is in the clone at sharmasuraj0123/writings
(.src/writings/what-the-parser-hears/index.html). Its runs are of 9 Oct 2026.

- **Runs** are on this Mac: macOS 15.4.1, in a scratch folder with a scratch HOME, on one made-up
  settings file, with no network. `lab/run.sh` writes `lab/out.txt` ("lab" below). Every parser was
  already here; nothing was installed.
- **Newest releases were read, not run**, where the copy here is older: the source of each, at its
  release, from raw.githubusercontent.com, the npm and PyPI mirrors, or docs.rs.
- **The rules** are the published ones: yaml.org/type/bool.html and YAML 1.1 (18 Jan 2005), YAML 1.2
  (21 July 2009; today's text is 1.2.2, 1 Oct 2021), RFC 8259 for JSON, TOML 1.0.0 and 1.1.0
  (18 Dec 2025).

## The thesis

A program does not act on your file. It acts on what its parser returned. Two parsers may return
different things for the same bytes, each within its rules (YAML's two lists of booleans, JSON's
open question about numbers); and where the rules are strict and every parser agrees (TOML's
headings), the writer can still read the file differently from all of them. The film says it as: a
settings file has two readers, and they don't always hear the same thing.

## Claims, by frame

| Frame | Claim | Where it was checked |
| --- | --- | --- |
| 01 | The line, and the board | lab 1: `flies_to: [DK, NO, SE]`, read by PyYAML 6.0.3 in a small program (lab/board.py), prints `DK`, `False`, `SE`. The film's board has capital letters only, as split-flap boards do. On screen: A MADE-UP AIRPORT, A REAL PARSER, LOCAL RUN |
| 01 | DK, NO, SE are Denmark, Norway, Sweden | ISO 3166-1, two-letter codes |
| 02 | The board shows what the parser wrote down | lab/board.py prints what `yaml.safe_load` returns and never sees the text |
| 04 | YAML is easy on the eyes: words don't need quote marks | its first goal is "easily readable by humans" (YAML 1.2.2, 1.1). A plain word needs no quotes; some characters and a few words do |
| 04 | So the parser has to guess what a word is | a bare word gets its kind from its spelling (YAML 1.2.2, 10.3.2, tag resolution) |
| 05 | By spelling, from a list of ways to say yes and no; NO is on it | yaml.org/type/bool.html: 22 spellings, NO among them; its own example is `answer: NO`. PyYAML's copy of the list has 18, without y and n: lib/yaml/resolver.py:171-175. Small print: PYTHON'S LIST LEAVES OUT y AND n |
| 05 | A program's word for no is false | the boolean false; lab 1 |
| 06 | That list is from 2005 | yaml.org/type/bool.html is dated 18 Jan 2005, the day on YAML 1.1's title page |
| 06 | Four years later it was cut to true and false | YAML 1.2, 21 July 2009; yaml.org/spec/1.2.2/ext/changes: only true and false strings are parsed as booleans; y, yes, on and their negatives are strings. Six spellings are left (true, True, TRUE and the same for false) |
| 06 | The old list never went away | it is still the default in PyYAML 6.0.5 (on PyPI 15 Dec 2026, read), Ruby's psych 5.5.4 (12 Dec 2026, scalar_scanner.rb:27-36, read: the old list is kept "for backward compatibility"), and Rust's serde-saphyr 3.1.0 (13 Dec 2026, docs.rs: strict_booleans is off by default). On screen: STILL THE DEFAULT IN PYYAML 6.0.5, 15 DEC 2026 |
| 07 | Ten programs: seven heard Norway, two heard false, one heard both | lab 2. NO: ruamel.yaml 0.18.6, js-yaml 4.1.1, yaml 2.8.1, YAML::XS 0.82, YAML::PP 0.026, YAML.pm 1.30, Docker Compose 2.34.0. false: PyYAML 6.0.3, Ruby's Psych 3.1.0. Both: kubectl 1.32.2. On screen: EIGHT LIBRARIES AND TWO TOOLS ON ONE MAC, LOCAL RUN |
| 07 | One heard both: it has two parsers inside | lab 2: the same command, `kubectl label --local`, given the file (`-f`) writes `false`, given its folder (`-k`) writes `"NO"`. `-f` goes through sigs.k8s.io/yaml and a copy of go-yaml v2 (the old list: resolve.go:37-40); `-k` goes through kustomize, go-yaml v3. kustomize's own source says so: "yaml 1.2 uses different keywords than yaml 1.1", and 1.1 "is what is used by the Kubernetes apiserver" (kyaml/yaml/compatibility.go). Nothing was sent to a cluster |
| 07 | Not one gave a warning | lab 2: every program ended well and wrote nothing to its error stream |
| 07 | Still so in the newest releases | read, not run: PyYAML 6.0.5, psych 5.5.4 and Kubernetes 1.37.4 (go.mod: sigs.k8s.io/yaml v1.6.0, kyaml v0.21.1) hear false in the same places; js-yaml 5.6.0 (default CORE_SCHEMA), yaml 2.9.1 (default version 1.2), YAML::XS 0.910, YAML::PP 0.43 (default version 1.2), YAML.pm 1.321 (it never turns a word into a yes or no) and the go-yaml v4.0.0 of Compose 5.8.1 hear NO. The article ran ruamel.yaml 0.19.1: NO |
| 07 | The article's own count | 4 of its 12 YAML loaders heard false: PyYAML twice, sigs.k8s.io/yaml v1.6.0, serde-saphyr 1.3.0 (Oct 2026). Not on screen, so that there is one count |
| 07 | Nothing in the file says which list you meant | there is a line for it, `%YAML 1.2`. Lab 4: with it on top PyYAML still hears false, and four of the ten (these versions of Psych, YAML.pm, Compose and kubectl) refuse the file. Small print: A FIRST LINE CAN NAME THE EDITION. PYTHON'S PARSER STILL HEARD false |
| 09 | In quote marks, all ten hear Norway | lab 3: ten of ten, kubectl both ways |
| 09 | JSON won't let you forget: leave them out and the parser stops | RFC 8259, 3: no bare words but true, false and null. Lab 5: 12 of 13 JSON parsers refuse. The 13th, jsonc-parser (made for editors), lists six complaints and returns an empty list. On screen: 12 OF 13 STOP. ONE, MADE FOR EDITORS, COMPLAINS AND CARRIES ON |
| 10 | JSON asks for quote marks around words, not numbers | RFC 8259: a string "begins and ends with quotation marks" (7); a number is written bare (6); the only bare words are true, false and null (3). Lab 5 and 6: the same parsers stop at `DK` and take the account |
| 10 | Seventeen digits, ending in seven | `12345678901234567`, made up |
| 11 | On the website, numbers this big only come in twos | JavaScript keeps a number as a 64-bit float. Each whole number has a place of its own up to 9,007,199,254,740,991; from there to twice that, only the even ones. Lab 7: ...566 and ...568 exist, ...567 becomes ...568. On screen: JAVASCRIPT'S NUMBERS |
| 11 | So the seven becomes an eight | lab 6 and 13: Node 23.3, JavaScriptCore, jsonc-parser, and jq 1.6 too. Nine of the 13 keep the seven |
| 11 | JSON allows that | RFC 8259, 6: "This specification allows implementations to set limits on the range and precision of numbers accepted" |
| 11 | Nothing warns you | lab 6: no error, nothing on the error stream |
| 13 | TOML is a format made for settings | TOML 1.1.0, Objectives: a "minimal configuration file format" |
| 13 | A number that won't fit must be an error | TOML 1.0.0 and 1.1.0, Integer: if an integer cannot be represented losslessly, an error must be thrown |
| 13 | So the website's parser stops, and points at the account | lab 9: smol-toml 1.5.2, `integer value cannot be represented losslessly`, with a caret under the account. Still the default in 1.9.1 (dist/extract.js:214-217, read). The other five keep the number whole |
| 13 | In quote marks, every parser we tried hears the same file | lab 10: six of six (tomllib, tomli 2.2.1, toml 0.10.2, tomlkit 0.11.1, smol-toml 1.5.2, Cargo 1.98.1) |
| 13 | Words need quote marks here too | lab 8: without them all six refuse. On screen only |
| 14 | One line at the bottom, and the planes keep leaving | lab 11: `closed = true` after the cafe. The board: DK, NO, SE on time, cafe closed |
| 15 | A line belongs to the last heading above it | TOML 1.1.0, Table: under the header, "until the next header or EOF, are the key/values of that table". A blank line changes nothing, and no line leads back to the top |
| 16 | Every parser agrees, and is right | lab 11: six of six put it under the cafe. The article found the same in all ten of its TOML configurations |
| 16 | The same line above the heading closes the airport | lab 11, meant.toml: all three flights cancelled. On screen as the way to mend it |
| 17 | The program can refuse what it does not expect | lab 12, lab/check.py with pydantic 2.11.7: `flies_to.1 Input should be a valid string [input_value=False]`; `cafe.closed Extra inputs are not permitted`. Refusing unknown names has to be asked for (`extra="forbid"`). On screen: ONLY IF THE PROGRAM ASKS FOR IT |
| 18 | An account ending in eight is still an account | lab 13, lab/website.cjs with zod 4.1.11: the same kind of check lets ...568 through. A stricter check, for numbers too big to be sure of, refuses it (lab 13, second run); no check knows which digits you meant. On screen: A STRICTER CHECK CAN REFUSE ANY NUMBER THIS BIG |
| 18 | A control tower has its numbers read back | FAA, Aeronautical Information Manual, 4-4-7: pilots should read back altitudes, vectors and runways; it "serves as a double check between pilots and controllers" and cuts the errors made when a number is "misheard" |
| 18 | Have the file read back | lab 13: the website prints what it heard, `account 12345678901234568`, and the eight is there to be seen. Real programs that do it: `docker compose config`, `kubectl ... --dry-run=client -o yaml` |
| 19 | The answer | the thesis above |

## Numbers

| What | Value | Where |
| --- | --- | --- |
| Programs that read the YAML file | 10: 8 libraries, 2 tools; 7 heard NO, 2 false, 1 both; warnings 0 | lab 2 |
| With NO in quote marks | 10 of 10 | lab 3 |
| JSON parsers that stop at bare words | 12 of 13 | lab 5 |
| JSON parsers that keep the seven | 9 of 13 | lab 6 |
| TOML parsers that hear the finished file alike | 6 of 6 | lab 10 |
| TOML parsers that close the cafe, not the airport | 6 of 6 | lab 11 |
| Spellings in the 2005 list, and in the 2009 one | 22, 6 | counted in the two pages |

How the ten were chosen: the YAML parsers found on this Mac that can be handed a file and asked what
they read, one version of each, and two well-known tools with parsers of their own. One more was
tried and left out, after its answer was seen: Perl's YAML::Tiny does not read a list in brackets, and
hears the whole list as one long word (lab 2). "Seven of ten" is what this Mac holds, not a share of
the world's parsers, and the film says ONE MAC.

Three of the tools read only their own kind of file, so the airport goes inside one: under a name
Compose leaves alone (`x-airport`), under the key Cargo keeps for others
(`[package.metadata.airport]`), and for kubectl with the three lines every Kubernetes file starts
with. The lines of the airport are the same.

## True in one version only

- JavaScript can keep the seven if it is asked to (`BigInt`, or the source text given to
  `JSON.parse`'s second argument; tried here in Node 23.3). It is not what it does by default.
- jq 1.7 and later print a number they were given as it was written; jq 1.6 does not (lab 6).
- `%YAML 1.2` at the top: the C library under Ruby's parser takes it in its newest release (0.2.5,
  src/parser.c:1263), where this Mac's older copy refuses. Go's parser, which Compose uses, still
  refuses it (go-yaml v4.0.0, parser.go:733). PyYAML takes it and changes nothing.
- In YAML, `closed: true` at the bottom with no spaces in front closes the airport. The trap of
  frame 14 is TOML's.

## Words the narrator must say right

- NO is said "no": that is the story. YAML is "yammel", TOML "tommel", JSON "jay-son": the voice's
  own sounds, checked with scripts/sounds.mjs.
- "Have it read back": the "red" kind of read (SAY in src/script.mjs).

## Left out

- Two settings with the same name, comments, the invisible mark some editors put first, 0755, 3.10,
  22:22 and dates: more words and numbers heard two ways. One of each is enough.
- Files built to make a parser use up its memory: a different subject, about trust in the writer.
- What is lost when a program writes a settings file back, and how fast parsers are.
- TOML 1.1's changes: none of them touches this file.
- How TOML's headings nest: that is the toml-files film.
