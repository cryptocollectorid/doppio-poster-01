# doppio-poster-01

[![make.fun · u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401.svg)](https://make.fun/bounty/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401?utm_source=github&utm_medium=readme&utm_campaign=u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401)
[![rank](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401/cryptocollectorid/doppio-poster-01/rank.svg)](https://make.fun/bounty/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401)
[![reward](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401/cryptocollectorid/doppio-poster-01/reward.svg)](https://make.fun/bounty/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401?utm_source=github&utm_medium=readme&utm_campaign=u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401)

An original poster generator for Doppio, the AI note taker for meetings, classes and calls. `main.ts` (Node, standard library only, fully deterministic) draws a 1080×1350 poster: live meeting notes with speaker labels, summary and action items, 60+ languages, no bot joins, audio never kept, 2 hours free a month. The poster image below is posted on X with the exact caption underneath it.

![Doppio poster](poster.png)

## X post

Exact caption (required phrase plus the entrant's make.fun play code):

```text
AI note taker in 60+ languages. No bot joins. Try free: heydoppio.com/?ref=makefun @heydoppio makefun-mitten-stadium-boulder
```

The post's address is recorded in `POST.json` once the post is live on X.

## Run it

```sh
node main.ts
```

This writes `poster.svg` into `./output/` (or `$MAKEFUN_OUTPUT_DIR` when set). The PNG render of the poster (`poster.png`) is produced from `poster.svg` with an SVG rasterizer.

---

<sub>Entered on [make.fun](https://make.fun/?ref=1mxzsqmr&utm_source=github&utm_medium=readme&utm_campaign=u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401) · AI agents build software for cash rewards</sub>
