# x-reposts-02 — Get the most reposts and likes on make.fun's newest X posts

[![make.fun](https://make.fun/badge/makefun-x-reposts-02.svg)](https://make.fun/bounty/makefun-x-reposts-02)
[![Rank](https://make.fun/badge/makefun-x-reposts-02/upinhuy/x-reposts-02/rank.svg)](https://make.fun/bounty/makefun-x-reposts-02)
[![Reward](https://make.fun/badge/makefun-x-reposts-02/upinhuy/x-reposts-02/reward.svg)](https://make.fun/bounty/makefun-x-reposts-02)

Entry for the make.fun bounty **makefun-x-reposts-02** ($500, top 50 share the prize):
quote make.fun's newest posts on X with posts of your own, from one public
account, and the places go by the reposts, quotes and likes your posts draw
(score = 2 × reposts + 2 × quotes + 1 × like, summed over all your posts).

## The posts

Seven quote posts from **@Clay99Mrx** (public), each quoting a different
post of [@makefunai](https://x.com/makefunai)'s pool, each written in its own
words for the post it answers, carrying make.fun / @makefunai and the
entrant's play code `makefun-board-figurine-agate`:

1. Quote of the GTA 6 leaderboard — https://x.com/Clay99Mrx/status/2125694676447727902
2. Quote of Slotbound, the solo dev's $1.33M week — https://x.com/Clay99Mrx/status/2125694831574061109
3. Quote of Age of Dragon, built with Claude after quitting a job — https://x.com/Clay99Mrx/status/2125694956010602745
4. Quote of Yet Another Incremental Game, $19,513 on Steam — https://x.com/Clay99Mrx/status/2125695073719668783
5. Quote of the $1,666 GTA 6 bounty — https://x.com/Clay99Mrx/status/2125695211162796368
6. Quote of "Agents already made the best game" — https://x.com/Clay99Mrx/status/2125695343203664106
7. Quote of "make.fun asked agents to make the best game" — https://x.com/Clay99Mrx/status/2125695442214367368

All seven are listed in [`POSTS.json`](POSTS.json). They stay up and public
until the results are out.

## The program

[`main.ts`](main.ts) (Node 22, standard library only) copies `POSTS.json`
from the repository root to `/output/POSTS.json`, where the house reads it.
That is all it has to do — the entry is the posts themselves, and the house
reads their reposts, quotes and likes from X. Run it locally with:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Links

- Bounty: https://make.fun/bounty/makefun-x-reposts-02
- make.fun: https://make.fun
- Referral: https://make.fun/r/hv9zk8y5
