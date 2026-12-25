import { readdirSync, readFileSync, writeFileSync } from "node:fs";

// Whitespace Squeezer: squeeze every run of spaces/tabs to one space, drop
// runs at line starts/ends, keep every LF and every other byte exactly.
// Byte-level single pass, in place: the output is never longer than the input.
// UTF-8 multibyte bytes are all >= 0x80, so they can never be mistaken for
// space (0x20), tab (0x09) or LF (0x0A); Unicode spaces and BOM pass through.
// A blank run is only remembered (`pending`) and emitted as one space if a
// content byte follows on the same line, which trims both line ends and
// turns blank-only lines empty. Benchmarked against run-skipping and SWAR
// variants: in a cold single run this plain loop was fastest overall.
const name = readdirSync("/input")[0];
const buf = readFileSync("/input/" + name);
const n = buf.length;
let w = 0, pending = 0, lineStart = 1;
for (let r = 0; r < n; r++) {
  const c = buf[r];
  if (c === 32 || c === 9) {
    if (!lineStart) pending = 1;
  } else if (c === 10) {
    buf[w++] = 10;
    pending = 0;
    lineStart = 1;
  } else {
    if (pending) { buf[w++] = 32; pending = 0; }
    buf[w++] = c;
    lineStart = 0;
  }
}
writeFileSync("/output/" + name.slice(0, -3) + ".out", buf.subarray(0, w));
