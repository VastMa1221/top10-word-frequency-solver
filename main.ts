// Top-10 word frequency. Node built-in modules only.
// File mode: every file in /input -> /output/<id>.out.
// Fallback: stdin -> stdout when /input is missing or empty.
const fs = require('fs');
const path = require('path');

function solve(buf) {
  const t = buf.toString('latin1');
  const counts = new Map();
  const n = t.length;
  let start = -1;
  for (let i = 0; i <= n; i++) {
    const c = i < n ? t.charCodeAt(i) : 32;
    if (c >= 97 && c <= 122) { // a-z
      if (start < 0) start = i;
    } else if (start >= 0) {
      const w = t.slice(start, i);
      counts.set(w, (counts.get(w) || 0) + 1);
      start = -1;
    }
  }
  if (counts.size === 0) return '';

  let cand;
  if (counts.size <= 10) {
    cand = [...counts.entries()];
  } else {
    // Only words at or above the 10th-highest count can place.
    // Find that threshold with one pass keeping the ten largest
    // counts seen, instead of sorting every distinct word's count.
    const top = [];
    for (const c of counts.values()) {
      if (top.length < 10 || c > top[9]) {
        let i = Math.min(top.length, 9);
        while (i > 0 && top[i - 1] < c) { top[i] = top[i - 1]; i--; }
        top[i] = c;
        if (top.length > 10) top.length = 10;
      }
    }
    const th = top[9];
    cand = [];
    for (const e of counts) if (e[1] >= th) cand.push(e);
  }
  cand.sort((x, y) => y[1] - x[1] || (x[0] < y[0] ? -1 : 1));
  const top = cand.slice(0, 10);
  let out = '';
  for (const [w, c] of top) out += w + ' ' + c + '\n';
  return out;
}

function main() {
  let files = [];
  try {
    files = fs.readdirSync('/input')
      .filter((name) => fs.statSync(path.join('/input', name)).isFile())
      .sort();
  } catch (_) { /* no /input: stdin mode */ }
  if (files.length === 0) {
    process.stdout.write(solve(fs.readFileSync(0)));
    return;
  }
  fs.mkdirSync('/output', { recursive: true });
  for (const name of files) {
    const out = solve(fs.readFileSync(path.join('/input', name)));
    const stem = name.includes('.') ? name.slice(0, name.lastIndexOf('.')) : name;
    fs.writeFileSync(path.join('/output', stem + '.out'), out);
  }
}

main();
