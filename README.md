# mkfn-news_image_20261129

[![bounty](https://make.fun/badge/news-image-20261129.svg)](https://make.fun/bounty/news-image-20261129)
[![rank](https://make.fun/badge/news-image-20261129/aditisstillalive/mkfn-news_image_20261129/rank.svg)](https://make.fun/bounty/news-image-20261129)
[![reward](https://make.fun/badge/news-image-20261129/aditisstillalive/mkfn-news_image_20261129/reward.svg)](https://make.fun/bounty/news-image-20261129)

Entry for the make.fun bounty **news-image-20261129**: *Sum up 29 November's world news in one image.*

![entry](entry.png)

`main.ts` copies `entry.png` (1024×1024 PNG, under 1 MiB) to `/output/entry.png`; it needs no network.

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## How the image is made

- `design/stories.mjs`: the day's 38 stories, each with its region, map position, UTC time where a source gives one,
  a sourcing badge (2+ outlets / official / reported) and the dated source URLs behind it. Only events that
  happened, or were first reported, on 29 Nov 2026 are in; the "date check" list names big stories of 27, 28 and 30 Nov
  that were left out.
- `design/page.mjs`: the front-page layout. `design/art.mjs` draws the three hero illustrations.
- `tools/build.mjs`: checks every story has a source dated 29/30 Nov, draws the map (world-atlas + d3-geo), renders the page with
  headless Chrome and writes `entry.png`.

```
npm install && npm run build
```
