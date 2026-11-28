# The World in One Day — 28 November 2026

[![news-image-20261128](https://make.fun/badge/news-image-20261128.svg)](https://make.fun/bounty/news-image-20261128)
[![rank](https://make.fun/badge/news-image-20261128/Hellboys87/news-image-20261128/rank.svg)](https://make.fun/bounty/news-image-20261128)
[![reward](https://make.fun/badge/news-image-20261128/Hellboys87/news-image-20261128/reward.svg)](https://make.fun/bounty/news-image-20261128)

A newspaper front page summing up Saturday, 28 November 2026 in one image: the Kunar school blast, the record drone night over Ukraine, the intercepted Houthi missile over Riyadh, the MSF deaths in Gaza, Victoria's landslide election, Taiwan's vote under Chinese pressure, Spain's snap election, and Germany's record budget — plus four more stories in the "Also Today" strip.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

This copies `entry.png` (1024×1024, under 1 MiB) to `out/entry.png`.

## Files

- `entry.png` — the front page, drawn with Python PIL (no external images)
- `main.ts` — Node 22, standard library only; copies `entry.png` to `$MAKEFUN_OUTPUT_DIR/entry.png` and checks it against the gate limits

Built by [@helboys](https://make.fun/r/9xcq3bkm) for the [news-image-20261128 bounty](https://make.fun/bounty/news-image-20261128).
