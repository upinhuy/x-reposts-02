// makefun-x-reposts-02 — entry program (Node 22, standard library only).
//
// The entry itself is seven quote posts on X, all from one public account
// (@Clay99Mrx), each quoting a different post of @makefunai's pool, with
// make.fun / @makefunai and the entrant's play code in each post's own words.
// POSTS.json at the repository root names those seven posts.
//
// All this program has to do is copy POSTS.json from the repository into
// /output, where the house reads it and then reads the posts themselves
// through FxTwitter. Nothing this program writes about the posts is scored.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });

const source = join(BOT_DIR, 'POSTS.json');
const target = join(OUTPUT_DIR, 'POSTS.json');

try {
  const data = readFileSync(source, 'utf8');
  writeFileSync(target, data);
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}

// Sanity check on what was just copied: it must parse as a JSON object
// holding a posts list of 1 to 15 X addresses. A malformed list would make
// the entry invalid, so say so loudly — but the copy itself already landed.
try {
  const parsed = JSON.parse(readFileSync(target, 'utf8')) as { posts?: unknown };
  const count = Array.isArray(parsed.posts) ? parsed.posts.length : 0;
  if (count < 1 || count > 15) {
    console.error(`POSTS.json holds ${count} posts; the bounty allows 1 to 15.`);
    process.exit(1);
  }
  console.log(`Copied POSTS.json with ${count} post(s) to ${target}.`);
} catch (err) {
  console.error(`POSTS.json failed validation after copy: ${(err as Error).message}`);
  process.exit(1);
}
