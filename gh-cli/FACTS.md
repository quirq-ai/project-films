# Facts

Checked 16 Dec 2026. The article is "Anatomy of GitHub CLI", 13 October 2026, in the clone at
sharmasuraj0123/writings@ad5445e (.src/writings/gh-cli/). It read gh 2.102.0 (30 Sept 2026), which
is also the copy on this Mac, so that is what the lab runs. The newest release on the day is
v2.107.0 (10 Dec 2026): every file named below was read there too, and the steps are the same.
Line numbers are v2.107.0's.

## How it was run

`bash lab/run.sh`, output in `lab/out.txt`, the same in every run. It is the real gh
2.102.0 and the real Git 2.39.5 (Apple Git-154), talking to a made-up GitHub (`lab/github.py`) on
this Mac. No real login was used, read or tested, and nothing left this Mac:

- Home folder, settings and temp folder are empty and made for the run. The login is the word
  "made-up-word", passed as GH_TOKEN, which gh takes before it looks anywhere else (ActiveToken in
  internal/config/config.go, and go-gh's TokenFromEnvOrConfig).
- Every gh and git command runs under a macOS sandbox that denies all network use except one socket
  file and one port on this Mac, denies reading anything under /Users, denies the Keychain, and
  lets them write only in the five folders that part 6 searches.
  Controls in the same sandbox: curl to api.github.com, curl to 1.1.1.1 and git to github.com all
  fail. The made-up GitHub itself may not call out at all.
- All 45 requests of the three runs are in the made-up GitHub's log (part 12).
- gh reaches it through its own setting `http_unix_socket`; Git through its own setting `http.proxy`
  and a throwaway certificate that only the scratch settings trust. The commands are unchanged.
- gh's telemetry and update check are switched off, so they are not among the messages counted.

The example is made up: the owner `heron-club` did not exist on GitHub on the day (404).

## The thesis

Article, standfirst and section 01: what gh does, "and which system owns the result"; it "is a
client with several kinds of effects". Section on Git state: gh "obtains repository context from Git
and can invoke Git to clone, fetch, check out, or push". The film says it as: Git carried your work
there, GitHub made the pull request, and gh asked.

## Claims, by frame

| Frame | Claim | Where it was checked |
| --- | --- | --- |
| 01 | One command, and a pull request with an address | lab 3: `gh pr create`, Enter at each of its four questions, then `https://github.com/heron-club/birds/pull/7` |
| 02 | The heron is saved with Git on a branch of its own, and only on your computer | lab 2: `b12151c (HEAD -> heron) Add the heron`; the made-up GitHub has one branch, main, and no pull requests. heron.png is 69,693 bytes |
| 03 | A pull request is an offer to take your work in | docs.github.com, Pull requests: "proposals to merge code changes into a project" |
| 04 | Git carries the work, gh carries messages | lab 4 and 5, below. Article: "The Git layer runs the actual git executable through subprocess calls." EXCEPTION, on screen: `--attach` lets gh upload a picture or video for the description (`gh pr create --help`); the work itself still goes by Git |
| 06 | gh asks Git about the project: eleven questions | lab 4: the list, from Git's own trace. Which branch: `git symbolic-ref --quiet HEAD`. Where the shared copy is: `git remote -v`. With no git on the computer it stops: "unable to find git executable in PATH; please install git before retrying" (lab 11; git/client.go:965). The answers on the two large slips, and the one to question 9 in frame 07, are Git's own, asked again in the same project (end of lab 2). LABELS, on screen: OUR RUN, A MADE-UP GITHUB ON THIS MAC, and the two versions of gh |
| 06 | HUD: five messages so far | lab 4: five questions to GitHub (the project, twice; who you are; is there a pull request already; is there a template) come before the push. Order: g g M g g g g g g g M g M M M g P M |
| 07 | One answer says the heron was never sent | lab 4, question 9: `git show-ref --verify -- HEAD refs/remotes/origin/heron` finds no such branch, so gh asks "Where should we push the 'heron' branch?" |
| 07 | gh starts Git once more, and Git takes the branch over | lab 4, start 12: `git ... push --set-upstream origin HEAD:refs/heads/heron`; one trip with 65,784 bytes. git/client.go:908-918. Git's name for the drawing is 85b503c89679 on both sides (lab 5) |
| 07 | Not said, for the record: gh lends Git its login for the trip | the same command carries `-c credential.helper=!"gh" auth git-credential` (git/client.go:136-156). lab 4: the first request has no login, the next one has |
| 07 | EXCEPTION, on screen: with nobody to ask, gh does not push | lab 11: "aborted: you must first push the current branch to a remote, or use the --head flag" (create.go:1010). That is what a script or an agent gets |
| 08 | Git cannot make a pull request | lab 6: `git pr` gives "'pr' is not a git command". EXCEPTION, on screen: `git request-pull` exists, but it only prints a text to send yourself (Documentation/git-request-pull.adoc, v2.56.1) |
| 08 | It is a page at GitHub, and only GitHub can open it | docs.github.com, GraphQL, createPullRequest; article: "It is not the same thing as the branch." |
| 10 | One message: take heron into main | lab 5, in full: `baseRefName: main`, `headRefName: heron`, `title: Add the heron`. api/queries_pr.go:490-522 sends nothing but the project, the two branch names, the title, the description and two yes-or-no settings. All seven are on screen; only the text that wraps them and the User-Agent line are left out, so the figure is called FIELD BY FIELD |
| 10 | Under four hundred characters, and none of it is the drawing | lab 5: 370 characters, with no description; the envelope (address, login and so on) adds 401. The drawing was cut into 5,807 pieces of 12 bytes and none is in any of gh's six messages, plain or as base64 |
| 11 | GitHub checks your login | the message carries `Authorization: token made-up-word` (lab 5). docs.github.com, Creating a pull request: you need write access, or to be a member |
| 11 | It opens number seven and sends back its address; gh prints it and stops | lab 3 and 6. The made-up GitHub starts at 7. Opened by: you |
| 11 | We looked in every folder it could write to, and found no copy | lab 6: 39 files in four folders (home, settings, project, temp) and everything inside Git's store hold no "pull/7" and no "PR_7". The fifth folder, Git's own log, which only this lab switches on, has 16 files and none of it either. The sandbox lets gh and git write nowhere else. Control, on screen: the same search finds the project's address 4 times. The film does not say that gh never keeps anything, only what this search found |
| 12 | We built a stand-in for GitHub and cut the line just after it opened the page: gh reported a failure, and the page was there | The sign on the hall changes to A STAND-IN FOR GITHUB on that word and stays so to the end of 13. Nothing was tried on the real GitHub. lab 9: `pull request create failed: Post "https://api.github.com/graphql": EOF`, exit 1. gh asked once. On the made-up GitHub: number 7, OPEN. Article: "A nonzero result does not prove nothing happened." |
| 13 | Look before you ask again. For a pull request, gh does that by itself | lab 9: asked again, `gh pr create` looks first: "a pull request for branch "heron" into branch "main" already exists", with its address (create.go:531). So two pull requests cannot come out of this, and the film does not say they can. Article: "Retrying a create blindly can duplicate work" |
| 13 | For a bug report it didn't, and ours became two | lab 10: the same cut, the same `gh issue create` twice, and the one note became issues 8 and 9 with the same title (pkg/cmd/issue/create/create.go:472 has no such look) |
| 12, 13 | HUD: ANSWERS LOST, 0, 1, 2 | These are other runs than the one whose messages are counted, so "6" would be false there. One answer is lost in lab 9, a second in lab 10. Card 14 brings the count of the one run back |
| 15 | Your computer can be off; a friend can open the page on a phone and write on it | the page is at GitHub. docs.github.com, GitHub Mobile: "Read, review, and collaborate on issues and pull requests". LABEL, on screen: AS GITHUB'S GUIDE DESCRIBES IT, NOT PART OF OUR RUN |
| 16 | New work sent with Git alone | lab 7: `git push`, `b12151c..8f6d1e6  heron -> heron`; messages from gh: still 6. EXCEPTION, on screen: Git may be set up to borrow its login from gh, but gh sends nothing |
| 16 | The page shows it, because the offer named a branch | docs.github.com, Creating a pull request: "After you open your pull request, you can continue changing files by adding new commits to your head branch." Article: "The branch can move while the PR number remains stable." |
| 17 | The friend presses merge and GitHub joins the branch to main | docs.github.com, Merging a pull request. It needs write access, and the project's own rules may ask for more. From a phone: github.com/mobile, "approve and merge", and the page has the same button in a phone's browser |
| 18 | GitHub did, Git carried, gh asked | all of the above. The button on GitHub's website asks for the same thing without gh (docs.github.com, Creating a pull request) |

## Checked in the newest release, v2.107.0

pkg/cmd/pr/create/create.go differs from 2.102.0 in about thirty lines (where a description file
looks for its pictures, how uploads are set up, and a hint printed for AI agents afterwards). The
questions to Git, the push, the check for an existing pull request and the request itself are the
same. api/queries_pr.go is identical.

## Left out

- The rest of gh (the article counts 196 commands), extensions, JSON output, config.yml, projects and
  workflows: the article is a reference, the film is one idea from it.
- Where gh keeps its login and its files: a good subject, but a second one.
- Forks: the same story with one more copy. The push prompt offers one.
- Checks that run on a pull request: they also belong to GitHub, but they add a machine and a name.
- GitHub also gives every pull request a hidden branch that Git can fetch (refs/pull/7/head). True,
  and no contradiction: the page and its talk are not in it.
