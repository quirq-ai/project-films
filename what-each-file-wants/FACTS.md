# What each file wants: the facts

The single source of truth for the narrator, the plates and every on-screen label. Checked on
16 December 2026. The article (sharmasuraj0123/writings, `what-each-file-wants`, dated 9 October
2026) is the lead. Each claim was then measured in the lab (`lab/run.sh`, output in
`lab/out.txt`) or read at its source.

The thesis is the article's first sentence: "There is no best compressor, only a best match
between what a file is and how it will be read." Every compression is a guess about what the
file is. How it will be read can make a bigger file the right one. And a file that has had its
own compression wants no more.

## The example, and the cut it was measured on

The film's own folder: `words.json`, `cat.jpg`, `film.log`, `film.mp4`, `title.txt`.

- **Final.** The words are this film's recorded voice, 475 words with their times, the list that
  lights the captions. The cat is Chelsea, photographed by Stefan van der Walt, CC0, as shipped
  with scikit-image. The title is the film's.
- **Of the cut before this one.** A film cannot print its own final size. So the film file, its
  log, its master and every picture taken out of the film are those of its first full cut, made
  on 16 December 2026 (3:25.0, 6,150 pictures), and the screen says MEASURED ON THE CUT BEFORE
  THIS ONE. The second cut has the same voice, length, programs and settings.
- **The voice** gives round numbers. They were checked on five finished films of the batch before
  a frame was drawn (`lab/others.sh` and `lab/zip-others.sh`, output beside them), and then on
  this film's own first cut. Every one holds. Two were tried on two films only, this one and
  "What compression keeps": "less than half" (12) and "a little more room" (14).

| Finished film | As dots | File | Smaller | Whole pictures, longest gap | Master | Compressed again |
| --- | --- | --- | --- | --- | --- | --- |
| this one, its first cut | 38.26 GB | 41.07 MB | 931 times | 28 of 6,150, 8.3 s | 9.8 times the file | 4.3% bigger, score 94.3, then 93.0 |
| what-compression-keeps | 39.63 GB | 41.67 MB | 951 | 29 of 6,370, 8.3 s | 9.4 | 6.5%, 94.5, then 93.1 |
| git | 39.26 GB | 39.08 MB | 1,005 | 28 of 6,311, 8.3 s | 9.1 | 5.7%, 94.6, then 93.4 |
| harbor | 41.14 GB | 41.13 MB | 1,000 | 30 of 6,613, 8.3 s | 9.1 | 5.8%, 93.8, then 92.3 |
| blink | 39.49 GB | 50.23 MB | 786 | 27 of 6,348, 8.3 s | 8.3 | 3.5%, 94.4, then 92.8 |
| pubsub | 40.69 GB | 53.95 MB | 754 | 32 of 6,541, 8.3 s | 8.1 | 2.7%, 94.4, then 93.0 |

## The numbers

Measured on this Mac (M4 Max, macOS 15.4.1) with programs already on it: Info-ZIP zip 3.0,
gzip, cjpeg (IJG 9e), and ffmpeg 9.0.2 with x264, SVT-AV1 and VMAF. "The film" is the first
cut. On the pictures, "zip" is zip's method (deflate) at the level zip uses by default; on the
log it is gzip, the same method.

| Fact | Value | Checked in (`lab/out.txt`) |
| --- | --- | --- |
| The words | 23,231 letters; zip 4,507 (5.2 times smaller); unzipped, `cmp` finds no difference | 1 |
| What zip wrote for them | 1,688 notes that point back, for 22,030 of the letters; 1,201 are written out | 1 |
| The same, with other programs that lose nothing | zstd 5.9 times, xz 6.2, brotli 6.6, bzip2 6.8 | 1 |
| The cat | 451 x 300 dots, 405,900 bytes; `cjpeg -quality 85` 27,852 (14.6 times smaller) | 2 |
| Its dots that changed | 94.8% of 135,300, by 2.4 of 255 on average, 42 at most | 2 |
| The cat with nothing lost | zip 318,400 (1.3 times smaller); as it came, a PNG, 240,512 (1.7) | 2 |
| The same setting on the words | 92.5% of letters wrong, and only 1.9 times smaller. At quality 100: 9.6% wrong, and bigger than it was | 3 |
| The film | 6,150 pictures, 38,257,920,000 bytes as dots; the file 41,074,694 (931 times smaller) | 4 |
| Zip on its pictures | 24 as drawn, spread over the film: 3.7 times smaller, from 2.1 to 9.8 for one picture. 240 out of the master: 4.4 | 5 |
| Programs that look further back | xz 7.4 times, zstd with a long window 7.9 | 5 |
| From one picture to the next | 67% of dots change at all, 1.3% by more than 8 of 255 | 5 |
| Frame 08's eight dots | pictures 990 and 991, dots 436 to 443 of line 568, out of the master: four of the eight moved, each by one or two of 255 | `lab/shown/cut.json` |
| Frame 09's two pictures | 2,136 and 2,137, out of the master: 93.1% of dots change at all, 0.7% by more than 8 of 255 | `lab/shown/cut.json` |
| Whole pictures | 28 of 6,150, 124,549 bytes each on average; one kept as changes 5,291 | 6 |
| Every picture whole | 281,675,449 bytes, 136 times smaller than the dots; ours without the sound 35,950,076, 7.8 times smaller still | 6 |
| Only the first one whole | 32,768,995: ours is 9.7% bigger | 6 |
| To show the middle picture, number 3,075 | 3,075 before it, or 79 since the last whole one | 6 |
| The newer format, AV1 | at crf 38 10,828,608 bytes, VMAF 96.4, against 35,950,076 and 94.3. With the same sound, 38.8% of our file. At a finer setting than it takes to match ours, crf 32: 15,680,647 bytes, VMAF 96.6, 50.7% of our file | 7 |
| The log | 826,946 bytes, 6,150 lines; zipped whole 7.2 times smaller, a hundred lines at a time 6.6 (7.8% bigger, 62 pieces), one line at a time 1.1 | 8 |
| A photo's setting on the log | 92.9% of its letters wrong | 8 |
| To read line 3,075 | unpack 411,956 bytes, or 10,258 | 8 |
| The finished folder, zipped | 41,231,694 bytes, then 41,067,103: 0.40% smaller | 9 |
| The title in that zip | its 20 bytes take 180: 74 in front, the 20, and 86 in the list at the end. Zipped alone, 188 | 9 |
| The film compressed again, same settings | 42,840,145 bytes, 4.3% bigger; VMAF 93.0, where the first copy has 94.3 | 10 |
| The master | 401,477,692 bytes, 9.8 times the file | 10 |

## Frame by frame

| Frame | Claim | Where it was checked |
| --- | --- | --- |
| 01 | More than 35 GB of coloured dots | this film runs 3:25.0 at 30 pictures a second: 6,150 pictures x 1920 x 1080 dots x 3 = 38.3 GB. 35 GB holds down to 3:08 |
| 01 | Hundreds of times smaller | lab 4: 931. The other films in the table: 754 to 1,005. Every finished film of the series is between 229 and 1,549 |
| 02 | A log with a line for every picture | lab 4 and 8: written by ffmpeg itself (`-vstats_file`) while it made the file, 6,150 lines for 6,150 pictures. Made again with the same settings, the film is the same file to the byte |
| 04 | A film's compression drops what your eye won't notice, and so does a photo's | MDN, "Web video codec guide": "Most video codecs are lossy"; MDN, "Image file type and format guide": photographs "can usually tolerate lossy compression, because the discarded detail is harder to see" |
| 04 | One file is fifteen times smaller | lab 2: 14.6 |
| 05 | Nineteen dots in twenty have changed a little | lab 2: 94.8%. I put the two side by side at 812 wide and could not tell |
| 06 | To a computer a letter is a number too: 97 is a, 98 is b, 99 is c | ASCII; lab 3 |
| 06 | Change a dot a little, and it looks the same | `lab/shown/words-before.png` and `words-after.png`: the words laid out as greys. Side by side at four times their size I see no difference |
| 06 | Nine letters in ten come back wrong | lab 3: 92.5% of the letters in that second picture, and the garbled lines on screen are its output |
| 07 | Where the same letters come again, it points back | RFC 1951, section 2: "a combination of the LZ77 algorithm and Huffman coding" |
| 07 | Five times smaller, and nothing lost | lab 1 |
| 08 | It makes the film a few times smaller, not hundreds | lab 5: 3.7 times. The other films in the table: 3.5 to 4.8 (`lab/out-zip-others.txt`) |
| 08 | It needs exact copies, and pictures rarely have them | lab 5. And it looks back only so far: RFC 1951, section 2: the format "limits distances to 32K bytes". One picture is 6.2 million |
| 09 | Each picture is almost the one before | lab 5 |
| 09 | It writes down only what changed | MDN, the same guide: "comparing frames, finding where they differ, and constructing records containing enough information to update the previous frame" |
| 12 | A newer format, less than half the size | lab 7: 38.8% with the same sound, at a score still above ours. The setting matters: crf 32 scores 0.2 higher and takes 50.7%. I put crf 38, ours and the master side by side at two moments and saw no difference that matters. On "What compression keeps" both settings are under half (`lab/out-formats.txt`) |
| 12 | Might not play for one viewer in five; ours plays almost everywhere | caniuse.com data, read 16 December 2026. AV1: 81.04% yes, 15.2% partly (Safari "limited to devices with a hardware decoder"). H.264: 97.54% yes |
| 13 | The player would have to start from the beginning | lab 6; MDN, the same guide: key frames are there "to improve seek time through the video data", and "are full frames" |
| 13 | A little bigger; every few seconds, one is kept whole | lab 6: 9.7% bigger. In all six films the whole ones take 6% to 10% of the pictures' room, so a film without them could be a tenth smaller at most. They are never more than 250 pictures apart, 8.3 seconds. That is x264's own default (`x264 --fullhelp`: keyint 250, and a whole one at a scene cut) |
| 14 | To read one line you unpack every line before it | lab 8. RFC 1951, section 1.1: the format does not attempt to "Allow random access to compressed data" |
| 14 | A hundred lines at a time, and only a little more room | lab 8: 7.8% more, so 6.6 times smaller and not 7.2. Others do the same: zstd's seekable format makes "a series of independent 'frames'", and bgzip "a series of small (less than 64K) 'BGZF' blocks" |
| 16 | Almost nothing shrinks | lab 9: 0.40%. The article, October 2026: "at most 4.66% on any media file", with four programs |
| 16 | The title comes out nine times bigger | lab 9: its 20 bytes take 180, 9.0 times; zipped alone, 188 |
| 16 | Zip puts a label on everything it packs | PKWARE's APPNOTE 4.3.2, 4.3.7 and 4.3.12: each file "MUST be preceded by a 'local file header' record", and has another in the list at the end. Each holds the name, the dates, the sizes, the owner's number and a check |
| 17 | Its own way again: bigger, and a little worse | lab 10, and true of all six films in the table: 2.7% to 6.5% bigger, and 1.2 to 1.5 points lower |
| 17 | A master copy, many times the size | lab 10, and the table of six films: 8.1 to 9.8 times |
| 18 | None, until you know | the article, section 01, its first sentence |

## Exceptions the screen carries

- 01: as dots means every picture written out, 1920 x 1080 dots, three numbers each. The file
  holds the sound as well. "The file we made", because YouTube gives its viewers a copy of its own.
- 04, 05: both cats reach you through this film's own compression. The most any dot changed is
  42 of 255: look eight times closer and you can find it.
- 06: we laid the words out as a grey picture, one dot a letter. Spaces count as letters.
- 07: other programs do the same job better, 5.9 to 6.8 times. Zip is the one everybody can open.
- 08: programs that look further back reach 8 times, not hundreds. A photo can keep every dot
  too, as a PNG does with zip's own method: the cat, 1.7 times smaller.
- 10: real ones combine these guesses. The film's own makes the last two at once.
- 12: browsers, in December 2026. A site can offer both and let the player choose. Another film
  may gain less from the newer format: 35% on one animated clip, MEASURED FOR THE ARTICLE, OCT
  2026.
- 12: the score is VMAF, how close a film looks to its master, out of 100: 96.4 for the newer
  one, 94.3 for ours. The newer one smooths the grain of the paper, and the score hardly minds.
- 13, 14: whole pictures cost 9.7% more room, and a hundred lines at a time 7.8%.
- 17: the same settings as before, true of all six films we tried. Other footage may come out
  smaller. What was dropped is gone all the same.
- 17: the master is compressed too, but lightly: 9.8 times our file, and still 95 times
  smaller than the dots.

## True, and not on the screen

- 08: how far zip gets depends on the picture. Flat dark ones shrink 8 to 10 times, paper with
  its grain 3 to 4, the two cats 2.
- 09: with every picture whole the film would still be 136 times smaller than its dots. Its
  hundreds come from both guesses: what the eye forgives, and pictures that hardly change.
- 14: a program can keep bookmarks into one long zip, 32 KB each (zlib's `examples/zran.c`,
  1.3.1). It is rare, and it costs room as well.
- 16: zip can be told to write a shorter label (`-X`). The title alone is then 136 bytes, still
  almost seven times bigger.
- 16: a photo or an old zip can be unpacked and packed better: six JPEGs, 18.6% smaller as
  JPEG XL, and they can be turned back (the article, section 09). That is a better guess, not a
  second one on top.

## Words the narrator must say right

- "Read" is "red" in 12 and 18, and "reed" in 14. `scripts/sounds.mjs` shows all three right.
- "A photograph of a cat", not "a photo": the hearing check heard "phone".
- "b becomes c" is heard as written. "They're b and c" was not.

## Where the article has aged (nothing here changes the film)

- Section 08 has PostgreSQL 19 at Beta 4. It was released on 19 November 2026.
- It used zstd 1.5.7, SVT-AV1 4.2.0, FFmpeg 9.0.2 and libjxl 0.12.0. The newest are 1.6.0 (23
  November), 4.3.0 (1 November), 9.1 (20 November) and 0.13.0 (11 November).
- Figure 15: Firefox 158 did ship JPEG XL, and Edge still has none. Both were open questions.
- Figure 19 has "browsers not checked" for H.264. It is 97.54% (caniuse), and MDN lists every
  version of Chrome, Edge, Firefox, Opera and Safari.
- Nothing was found wrong.

## Left out

- Tables, small messages and dictionaries, binary encodings, config files and audio. Each needs
  an example of its own, and gives the same answer.
- Levels, speeds and licences: how hard to squeeze comes after which way.
- The newer photo formats. They would repeat frame 12.
