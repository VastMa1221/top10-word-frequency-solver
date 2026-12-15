# Fastest Top-10 Word Frequency solver

[![make.fun](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636.svg)](https://make.fun/bounty/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636)
[![rank](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636/VastMa1221/top10-word-frequency-solver/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636)
[![reward](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636/VastMa1221/top10-word-frequency-solver/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636)

Exact top-10 word-frequency counter in Node.js, built-in modules only.
Entry for the make.fun Fastest Top-10 Word Frequency Sprint bounty.

## Run

Grading (file mode): reads every file in `/input/<id>.in`, writes
`/output/<id>.out`. Local check (stdin mode): `node main.ts < input.txt`

## Input / output

ASCII text of lowercase words (`a-z`) separated by whitespace runs.
Output is the 10 most frequent words, one `word count` per line,
highest count first, ties in ascending lexicographic order.

## Method

- Read the whole file once as a latin1 string (words can straddle any
  chunk offset, so no streaming).
- Single manual scan over character codes to find word boundaries;
  count with a `Map` (safe for words like `constructor`, and words are
  compared as strings, never by hash alone).
- Top-10 selection by count threshold: only words at or above the
  10th-highest count are sorted, instead of every distinct word.
