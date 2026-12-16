# Facts

Checked 16 Dec 2026. The newest releases that day: Turborepo 2.11.15 (15 Dec 2026) and Nx 24.1.1 (3 Dec
2026), from the npm registry. Each claim was checked in one of these places:

- **lab**: `lab/run.sh`, on this Mac, which builds one made-up shop of twelve npm packages with both
  tools. It used copies that were already here, Turborepo 2.11.7 and Nx 23.2.1 (the article's own Nx),
  with a scratch HOME, telemetry and cloud off and the network closed. Output: lab/out.txt. The builds
  are counted by the build step itself, not by the tools.
- **source**: both tools' code, docs and release notes at the newest tags, read on the web
  (vercel/turborepo v2.11.15, nrwl/nx 24.1.1). This is how each thing the lab shows with an older copy
  was checked to be true today. The release notes from 2.11.8 to 2.11.15 and from 23.3.0 to 24.1.1 change
  nothing the film says.
- **article**: sharmasuraj0123/writings, turborepo-vs-nx, written 2 Oct 2026 about Turborepo 2.11.6 and
  Nx 23.2.1.

## The thesis

article, section 03: "Turborepo reads it from your package manager. Nx builds its own, from package.json
files plus whatever its plugins find. That one choice drives most of the differences that follow." And
section 01: "Both tools trust the cache key you give them." The film puts the two together: both remember
work; what differs is who vouches for the map. The sentence "Turborepo trusts your lists. Nx goes and
looks" is ours. Turborepo's own migration guide draws the same line: it leans on "your repository as the
source of truth", while Nx uses plugins "to infer information about your repository"
(guides/migrating-from-nx.mdx at v2.11.15).

## Claims, by frame

| Frame | Claim | Where it was checked |
| --- | --- | --- |
| 01 | Both make the same promise: after a change, only what it touches is built again | turborepo.dev, 16 Dec 2026: "Developers, CI, and agents never do the same work twice", "Run only the checks affected by each change". nx.dev, the same day: "Only what the change touches runs and the rest comes from cache" |
| 02 | Twelve parts; most are made from others; the cart needs the price, the price needs the tax | lab/make-shop.mjs: 12 packages, 8 of them import others. A build here copies in the finished code of every part it imports, as a bundler does, so the shop carries its own copy of the tax |
| 02 | Built: turned from code people write into code that runs | the plain meaning of a build step; the lab's is lab/build.mjs, with 0.4 s of made-up work in each |
| 03 | The tax goes from 20 to 21 percent: one number, one part; the lamp from 120 to 121 | lab: `export const TAX = 20;` in packages/tax/src/index.js; a lamp at 100 before tax |
| 05 | Both start the same way: build all twelve, keep a copy of each; nothing changed, nothing built, the copies come from memory | lab 1: 12 built; then, with every finished part thrown away and nothing changed, 0 built, 12 from memory, and the shop still says 120, both tools. The copies are kept in .turbo/cache and .nx/cache |
| 05 | ON SCREEN: the versions that ran, and that the newest source says the same | the top of this page. Everything the film shows was looked up again at v2.11.15 and 24.1.1 |
| 06 | The tax reaches six parts, itself included; the other six never needed it | lab 1, both tools ran exactly: tax, price, product, cart, receipt, shop. Untouched: money, colors, dates, button, calendar, delivery |
| 07 | Both get it right: six built, six from memory, 121 | lab 1, exit 0, "lamp 121.00", both tools |
| 07 | Turborepo is a second or two quicker | lab 7, the middle of seven runs, two builds at a time: 3.3 s and 5.7 s, so 2.3 s apart. The same again while the Mac was full of other work: 4.3 s and 5.8 s, 1.5 s apart. Nx is timed with its background helper, its default on a person's machine; without it, 5.3 s. Nothing changed: 0.01 s and 0.6 s. ON SCREEN: the first run's numbers. The article's Linux container, Oct 2026: 2.5 s and 4.0 s. The voice says what holds in all three |
| 07 | That isn't the difference to choose by | a judgement. The times are the tools' own overhead on parts that take 0.4 s each; article 13 says the same of its own: "They measure tool overhead, not real build speed" |
| 09 | A tool needs a map of which part uses which | Turborepo calls it the package graph (core-concepts/package-and-task-graph.mdx), Nx the project graph (features/explore-graph.mdoc) |
| 10 | Each part carries a list of the parts it uses, written by people | `dependencies` in each package.json |
| 10 | Turborepo draws its map from those lists | core-concepts/package-and-task-graph.mdx: "The Package Graph is the structure of your monorepo created by your package manager". Source, v2.11.15: package_graph/builder.rs:1718-1860 makes the edges from each package.json's dependencies (and the lockfile's workspace links). A part's hash then includes the hashes of the parts its task depends on: turborepo-task-hash/src/lib.rs:652, 798-829. For Rust, Python and Go (experimental) it also reads lists, "their native workspace files" (guides/multi-language.mdx:19) |
| 11 | Nx starts from the lists too | plugins/js/utils/config.ts: `analyzePackageJson: true` in every branch |
| 11 | With its JavaScript plugin it also opens the code and looks | config.ts:15-72 at 24.1.1 (the same file as 23.2.1): it reads source files when the project lists @nx/js (or @nx/react, @nx/next and four more), or sets `analyzeSourceFiles`. features/explore-graph.mdoc:282: "Nx works out most dependencies between projects from source code, installed dependencies, and TypeScript configuration". lab 2 tried it both ways: with the plugin listed, Nx says price uses money and tax; with nx alone, only money. ON SCREEN: with nx alone, it reads only the lists |
| 12 | The tax is missing from the list; the shop still builds and still works | lab 2: exit 0, "lamp 120.00". npm links all twelve parts into one folder, so price finds the tax anyway. ON SCREEN: pnpm does not, and would have stopped here. lab 6: `Cannot find module '@shop/tax'`, and the control builds when the line is there |
| 12 | ON SCREEN: five built, seven from memory | lab 2, Turborepo, the line gone and nothing else changed: price, product, cart, receipt, shop. nx alone gives the same five. The frame does not say in words that a line is now missing from the map: the viewer may find it |
| 13 | Turborepo builds one, takes eleven from memory, reports success; 120 | lab 2: built 1, "Cached: 11 cached, 12 total", exit 0, "lamp 120.00" |
| 13 | ON SCREEN: its own check finds the missing line | lab 2: `turbo boundaries`, exit 1, "cannot import package `@shop/tax` because it is not a dependency". Still marked experimental at v2.11.15 (reference/boundaries.mdx). It is a separate command: `turbo run` does not call it |
| 14 | Nx found the tax in the code: six built, 121 | lab 2, with its JavaScript plugin in the project: built 6, exit 0, "lamp 121.00" |
| 14 | ON SCREEN: its JavaScript plugin is on; looking finds only what the code names | lab 2 (without the plugin Nx ends like 13: 1 built, 11 from memory, 120) and lab 5 |
| 16 | Both tools also believe their settings | lab 3 and 4. Nx: `"inputs": ["src"]`, without its twin `"^src"`. Turborepo: no `"dependsOn": ["^build"]`. Either one gives 1 built, 11 from memory, exit 0, 120. ON SCREEN: Turborepo's twin of this slip |
| 16 | Tell Nx that a part changes only when its own files do, and it skips the price | lab 3. `^` means "and the same for the parts it uses". Left out, the tax is not among the things that count for price. ON SCREEN: what the ^ means, and the setting whole before the word falls out. Not in the film: left alone, the setting is safe (kb/configure-inputs.mdoc:318, and lab 4: 6 built, 121). True today: 24.1.1 plans a task from its declared inputs (native/tasks/hash_planner/), and "Runs outside CI always hash tasks from the `inputs` declared" (kb/ultracache-nx-versions.mdoc:14) |
| 16 | ON SCREEN: Nx's online service can watch instead | Ultracache, 22 Oct 2026: records which files each task reads in CI and uses that in place of the setting. Needs Nx 24 and Nx Cloud's own machines |
| 17 | Same ending: eleven from memory, success, 120 | lab 3: built 1, "11 out of 12 tasks", exit 0, "lamp 120.00". The article found the same in Oct 2026 (section 05: five packages out of date, 92 percent from cache) |
| 17 | The wrong answer comes faster, in less than half the time | lab 7, Nx, the middle of seven: 1.5 s against 5.7 s, 27 percent (on the full Mac 2.2 s against 5.8 s, 39 percent). ON SCREEN: Turborepo's wrong answer in 13, 0.7 s against 3.3 s, 20 percent both times. The article's container: 1.5 s against 4.0 s, 38 percent |
| 18 | A green check speaks for what ran, not for what was skipped | follows from 13 and 17: exit 0 both times |
| 18 | The test: change something at the bottom, see if the top is built again | the article's advice (section 12: "check them with a deliberate leaf edit"), and what the lab does. It is the way to find both slips: each one built 1 where 6 were due |
| 18 | ON SCREEN: the two commands, and where to look if the top stays dark | `turbo run build` and `nx run-many -t build` are what the lab runs (lab/run.mjs). A missing line and a missing setting are the two causes the film has shown, labs 2 to 4. They are not the only ones possible, so the note says "look for" |
| 19 | If your lists tell the whole story, Turborepo is small, quick, and enough | small: 2 npm packages, against 91 for nx alone and 270 with the JavaScript plugin and TypeScript (counted in the npm registry's own records on 16 Dec 2026, for a Mac; the same count gives 126 for 23.2.1, the article's number). quick: lab 7. enough: the article's advice (01, 12) |
| 19 | Half of it is Java, which Turborepo can't read: Nx is the one you need | Turborepo v2.11.15 has nothing for Java: not one path in its source names Gradle, Maven or Java, and its guide says to add a package.json for each project and write its list by hand (guides/multi-language.mdx:17). nx.dev, 16 Dec 2026: "first-class support for JS, .NET, and Java"; @nx/gradle asks Gradle itself for its projects and links (technologies/java/gradle/introduction.mdoc). ON SCREEN: Java in Turborepo: only with a list written by hand. Not in the film: Rust, Python and Go are experimental in Turborepo, community plugins in Nx |
| 19 | ON SCREEN: which six of the twelve are in Java | made up, to draw "half your project", and labelled EXAMPLE. The lab's shop is all JavaScript |
| 19 | But there's more to learn | 91 or 270 packages against 2; plugins, generators, rules, releases. Turborepo's guide and Nx's own comparison both say Nx covers more |
| 20 | Both remember the work. Turborepo trusts your lists. Nx goes and looks | 05, 10, 11 |

## Limits that go on screen

- One small made-up shop, on one Mac, on one day. Real builds take longer than 0.4 s, and then the
  tools' own time matters less.
- Looking finds only what the code names. lab 5: when price puts the name together while it runs
  (`"@shop/" + half`), Nx does not see it either.
- Both tools were run in slightly older copies; the newest source says the same.

## Left out

- Keeping copies for a whole team (remote cache), prices, self-hosting, and how a copy is found again: a
  neighbour film, chromium-deps, is about that.
- Spreading one build over many machines, generators, upgrades that rewrite code, rules on who may use
  what: one line on screen in 19, because they are reasons to pick Nx that the voice does not need.
- `turbo trace` (experimental since 17 Nov 2026): it follows imports to choose tests, and does not change
  `turbo run`. The release note is in the folder's records.
- The 2025 theft of Nx's publishing key, download counts and stars: true, and not this question.

## Wrong or out of date in the article

Its pages were read on 2 October 2026, so most of this is only time passing.

- 01: both home pages "make the same claim". Nx's has new words since; the promise is still the same.
- 01, 05, 11: 126 npm packages for nx. It is 91 in 24.1.1; 126 was right for 23.2.1.
- 03: "an undeclared import still becomes an edge" in Nx. Only with the JavaScript plugin. Its own
  benchmark (`_bench/make-ws.sh`) installs nx alone, where the same import is missed (lab 2).
- 03: `nx affected` picks whole projects. Since Nx 24 it picks tasks, unless `affected.legacy` is set.
- 07: "Nx Agents" are called workers since Nx 24, and `.nx/ci-config.yaml` gave way to
  `.nx/pipelines/ci.yaml` in 24.1.
- 09, 11: Conformance and Owners are sold with the Enterprise plan. They are free since 24.1.
- 12: it waits for an event on 22 October. That was Ultracache: in CI on Nx Cloud, Nx now records what a
  task reads, so the trap of section 05 is gone there. Everywhere else it is as the article says.
- Turborepo has `turbo trace` since (experimental).

## Words

Turborepo is "turbo repo", Nx is "N X". The number 120 is "a hundred and twenty".
