# Facts

Checked 16 Dec 2026. Article paths are in the clone at sharmasuraj0123/writings@ad5445e
(.src/writings/fabric/). The articles read Hyperledger Fabric v3.1.5 (86c1172b) and Fabric CA
v1.5.22 (991439f8). On the day v3.1.5 and v2.5.16 (both June 2026) are still Fabric's newest
releases (its release feed). Fabric CA has moved on: v1.5.23 on 7 Dec 2026 and v1.5.24 on 10 Dec,
one more than in-production section 08 knows; no claim here uses it. Every code and doc file named
below was read in raw files from github.com/hyperledger/fabric at v3.1.5 and compared with main at
5c190c6c. Most of the code differs only in generated getters and error wrapping. Main also has a few
unreleased fixes (a configuration change must be alone in its block and in one exact form; sales
waiting on a rejected one are released). The docs differ in two links. None of it changes a claim
here, so each holds on both.

**What could be run here.** No Fabric program or image is on this Mac, and the film may not install
one. So `lab/run.sh` (output in `lab/out.txt` and `lab/out-ten.txt`) runs only the parts of one
Fabric transaction that are plain arithmetic, written again from the source, with throwaway keys, a
scratch HOME and made-up data. The screen calls these LOCAL RUN and never says they are Fabric.
Numbers from a real Fabric network are the article's: MEASURED FOR THE ARTICLE, DEC 2026.

**Made up, and labelled EXAMPLE:** the three companies, container 7, its 320 bags at $402.00, the
price of $128,640.00, the second sale, and the two that cheat.

## The thesis

in-production, section 06: "When Fabric networks closed, their operators talked about money,
ownership and usage. None blamed the ledger." private-networks, section 05: every change to the
network is a decision a majority of admins sign. The film says it as: they agree on who must sign;
the ledger is the easy part.

## Claims, by frame

| Frame | Claim | Where it was checked |
| --- | --- | --- |
| 02 | Each company keeps a full copy, called a ledger | docs network/network.md:25 ("All of these nodes will contain a copy of the ledger"), peers/peers.md:175 and 313. A company that runs no peer keeps none; the three in the film each run one |
| 02 | Hyperledger Fabric is software | README, main: an open source project under the Hyperledger umbrella, Apache-2.0 |
| 03 | The rule: two of three must sign | The default when a program names no rule of its own: sampleconfig/configtx.yaml:228-230 (`MAJORITY Endorsement`) and common/policies/implicitmeta.go:51-52 (n / 2 + 1, so 2 of 3). docs endorsement-policies.rst:114-118. The companies can choose another rule, and the screen says so. Before Fabric 2.0 the default was one signature from any member (release-1.4 docs, endorsement-policies.rst:88-90), so old write-ups can disagree |
| 05 | A sale starts as a question to the companies that must sign | docs txflow.rst, step 1: a transaction proposal goes to the peers the policy names |
| 06 | Each runs the program on its own copy and signs; nothing is written yet | docs txflow.rst, step 2, line 61: "No updates are made to the ledger at this point". What is signed is the result and the signer's identity: core/handlers/endorsement/builtin/default_endorsement.go:46-51. lab step 1 makes both signatures (P-256 with SHA-256, Fabric's default) and shows both fail when the buyer is changed |
| 07 | The same container can be sold twice, each time with two signatures | Both programs read the copy as it stands, and neither sale is written (txflow.rst:61). lab step 2 |
| 08 | A separate service orders the sales, packs them into blocks, sends everyone the same ones | docs txflow.rst, steps 4 and 5; orderer/ordering_service.md:90-124. The order is the service's decision, not always the order of arrival (lines 115-120), so the voice says "somebody has to say which came first" |
| 08 | It can't approve a sale | The orderer's checks are four: not empty, not too large, certificate not expired, the sender may write (orderer/common/msgprocessor/standardchannel.go:65-79). It does not look at the companies' signatures; each peer does (txflow.rst:87). On screen under the machine: "It can hold one up, but not fake one" (security, section 01) and "One company can run it, or several together" (ordering_service.md:302) |
| 09 | Each company checks for itself; the first counts; the second is kept, marked invalid | docs ordering_service.md:153-159: "still retained in the immutable block", "marked as invalid by the peer". The code's name for it is MVCC_READ_CONFLICT: core/ledger/kvledger/txmgmt/validation/validator.go:136-200. It compares the version that was read with the version now; "not already sold" is that check in plain words. lab step 2 |
| 09 | Three copies, one answer | Every copy names the block the same way: protoutil/blockutils.go:40-79. lab step 2: block 8 is cc71c5f1fc8179b5... for all three, and 4dfcbb33a841108e... with one word changed |
| 11 | What everyone checks, everyone sees: by default all three and the service hold the sale in clear, price included | docs Fabric-FAQ.rst:56-68 (what orderers receive), network.md:25 (the service's copy is the blocks, without the state database). The line is not "to check a sale you must see it": with a private price, every company still checks the sale, by the hash (private-data.md:144-149). Measured for the article: the orderer's and a peer's block held the same bytes, key, value and arguments in clear (privacy, "The disks"). On screen: "The service's file matched a company's, byte for byte, every value readable" |
| 12 | The price can go straight from grower to roaster; the record gets its hash | Private data collections: docs private-data/private-data.md:28-42 and 138-149, "peer-to-peer" and "The ordering service is not involved here". The hash is plain SHA-256 of the value: core/ledger/kvledger/txmgmt/rwsetutil/rwset_proto_util.go:353-363, core/ledger/util/util.go:88-90. It has to be set up, and only the value is hidden: who signed, when, and the collection's name stay visible (privacy, figure 3). Both go on screen |
| 13 | Our price came back in four seconds | lab step 3: $128,640.00 from its hash after 12,864,000 guesses, 4.37 s, one Python loop on one laptop (M4 Max). Three more runs took 3.83 to 4.27 s. It works because the importer knows how the price is written: it runs the same program. That condition is on screen. The counter in the film runs for the same 4.37 s, and the page computes every hash it draws from the number beside it |
| 13 | Ten digits, in a test on Fabric, under four minutes | Measured for the article: a ten-digit value from its on-chain hash in 216.64 s, two threads on a 2-vCPU box, about 14.7 million guesses a second; its verifier got 214.27 s (privacy, section 04 and figure 4). That is about 3.2 billion guesses, a third of the space: the whole space would take about 11 minutes. The film says "in a test", not "any". Cross-check on this Mac, not on screen (lab/out-ten.txt): another ten-digit number came back from its hash after about 3.85 billion guesses in 850 s, in plain Python, four processes at the lowest priority on a busy machine |
| 14 | A long random number, called salt: now the right price doesn't match, and Fabric won't add it | docs private-data-arch.rst:288-301, where Fabric's own example is a "transaction dollar amount"; the secured asset transfer tutorial, lines 29 and 234, salts the price. No salt in the code above. lab step 4: no match in every price up to $1,000,000.00 (100,000,000 guesses). The grower has to pass the salt to the roaster |
| 16 | The rule sits in the record, beside the member list; changing either takes two signatures | docs network/network.md:35 (the configuration block holds the organizations and the policies) and 143; config_update.md:897; sampleconfig/configtx.yaml:237-239 (`MAJORITY Admins`) |
| 17 | Alone, a company can't add a fourth or take its own name off; two can vote the third out | docs channel_update_tutorial.rst:353. Measured for the article on Fabric: adding a company with one signature was rejected (one of the two it needed), and with both it went in; of three companies, one signature was refused when Org1 alone removed Org3, and when Org3 signed its own removal; Org1 and Org2 together removed it (private-networks, sections 05 and "Removing an organisation"). On screen: "Tried on Fabric itself: one signature was refused, two were enough". It can switch its computer off; its name stays |
| 18 | A signature says who signed, not what they ran | default_endorsement.go:46-51 signs the result, not the program. Nobody runs the program again: docs peers/peers.md:404 ("phase 3 does not require running chaincode"). The companies' programs need not be the same, and the documentation offers it as a feature: chaincode_lifecycle.md:447-461, "Organizations install different chaincode packages" |
| 18 | Two with an altered program can sign the container away, and the grower's copy accepts it | Read in the code that decides it: every copy checks "the endorsement signatures against an endorsement policy" (core/handlers/validation/builtin/v20/validation_logic.go:88-91) and the versions read; the dispatcher compares the program's name and asks only that its version is not empty (core/committer/txvalidator/v20/plugindispatcher/dispatcher.go:137-155); nothing in that path runs or compares the program. Tested for the article with a rule of one: one altered program, one signature, marked VALID, and the others read the wrong value back (security, section 06, D87). That test had a rule of one, so the screen does not use it: the case of two is labelled FROM FABRIC'S DOCUMENTATION, NOT A TEST. The way out, also on screen: a rule can sit on one record, so the owner must sign (endorsement-policies.rst:207-232). Both cheats' signatures stay in every copy, so who did it is on the record |
| 19 | A test network, from nothing, recorded its first transaction in 31 seconds | Measured for the article: first transaction read back after about 31 s, everything up in 40.15 s, by script, on one shared 2-vCPU machine, two companies and an ordering service (private-networks, section 04, figure 4). The four rows on screen are its phases added up: identities 6.0 + 6.0 + 0.9 = 12.9 s, the companies and the service join 0.5 + 0.2 + 2.2 + 4.5 = 7.4 s, the program goes in 7.9 s, the first transaction 2.5 s; 30.7 s in all. The watch runs 8 times faster than the clock, and says so |
| 20 | we.trade closed when it couldn't agree with its owners on funding | gtreview.com, 6 June 2022, from the company's memo of 26 May 2022: it was "forced to discontinue", and had been "unable to reach an agreement with its joint venture shareholders on the financing of these investments" (GTR's words for the memo). On screen, from the memo as GTR quotes it: "additional investments are not just important but a necessity". The same page: "powered by Hyperledger Fabric" |
| 20 | TradeLens had a viable platform, Maersk said, but not the full industry collaboration it needed | maersk.com, 29 Nov 2022, Rotem Hershko: "while we successfully developed a viable platform, the need for full global industry collaboration has not been achieved. As a result, TradeLens has not reached the level of commercial viability necessary to continue work and meet the financial expectations as an independent business." Offline "by end of quarter one, 2023". On Fabric: Maersk's TradeLens solution brief, "Powered by Hyperledger Fabric blockchain technology and IBM Cloud" |

## Left out

- Lygon, eTradeConnect, Contour, Marco Polo, B3i: two networks in their operators' own words make
  the point. eTradeConnect's reason rests on a weak source, as the article says.
- Channels, certificate authorities, gossip, Raft and SmartBFT, discovery, Idemix, purge: each would
  need its own minute, and none of them happens to container 7.
- "Nothing can be changed" and "immutable" are not said. The film shows a change that is refused.
- That the hash stays for good, even after the private value is purged (privacy): true and strong,
  but the line was already full.
- The project's health. Its maintainers plan no significant new features (in-production, section
  08), and it still had commits on 12 Dec 2026. It does not change the answer.

## Next to the other films

`fabric-chat` touches four of the same ideas in passing: a full copy for each company (its frame
05), signed, endorsed, ordered and checked (12), blocks chained by hash (14), and a private channel
that leaves a hash (15). Nothing here conflicts with it: it uses the same majority rule, and its app
adds a random salt itself, which is what frame 14 here says the companies have to do. The chain of
hashes is left to that film. `fabric-chat-node` shares only the setting.
