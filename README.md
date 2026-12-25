[![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/AIPRATE/whitespace-squeezer-fastest/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/leaderboard)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/AIPRATE/whitespace-squeezer-fastest/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)

# Whitespace Squeezer — fastest Node 22 normalizer

Reads the single file in `/input`, writes the normalized text to
`/output/<id>.out`: every run of spaces/tabs becomes one space, runs at line
starts/ends are dropped (blank-only lines become empty), and every LF and
every other byte is preserved exactly. Only space (U+0020) and tab (U+0009)
count as blanks; Unicode spaces, VT/FF and BOM pass through untouched.

## Approach

One byte-level pass over the input `Buffer`, in place (the output is never
longer than the input). UTF-8 multibyte bytes are all `>= 0x80`, so they can
never be mistaken for space, tab or LF, which makes pure byte processing
exact. A blank run is remembered as `pending` and emitted as a single space
only if a content byte follows on the same line — that one rule squeezes
interior runs and trims both line ends. No regular expressions, so long
blank runs (200,000+) stay linear.

Run-skipping, SWAR 32-bit, `indexOf`-chunk and adaptive-dispatch variants
were benchmarked; in a cold single run (how the grader times entries) the
plain loop was fastest overall, so that is what ships.

## Run

```sh
node main.ts   # reads /input/<id>.in, writes /output/<id>.out
```

Node 22, standard library only.
