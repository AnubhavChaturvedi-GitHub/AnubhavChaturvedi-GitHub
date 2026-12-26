# How the discs are drawn

```bash
cd src && npm install
npm run build
```

This writes every picture of the profile into `../assets` again.

| File | What it does |
|:--|:--|
| `lib.mjs` | Small drawing kit: limbs, smooth lines, text as outlines, and `turnCSS`, the one line that turns a disc in steps |
| `walker.mjs` | The person who walks, from `walk.json` |
| `top3.mjs` | The top of the profile: Jarvis in the middle, one small disc for each copy |
| `disc.mjs` | The first disc of the profile, with walkers, cubes, a voice and pointers |
| `discs.mjs` | One disc for every project. Each drawing is a function of `t`, from 0 to 1 |
| `family.mjs` | Tile, banner and the "how it works" strip |

To make a new disc, add one entry to `discs.mjs`: a colour, a number of steps and a function that draws one picture for a given `t`.

`walk.json`: Fukuchi, Fukuchi and Duarte (2018), PeerJ 6:e4640, CC BY 4.0. The fonts are under the SIL Open Font License, see `fonts/`.
