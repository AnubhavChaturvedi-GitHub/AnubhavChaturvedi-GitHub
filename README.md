<picture>
  <source media="(min-width: 640px) and (prefers-color-scheme: dark)" srcset="assets/hero-dark.svg">
  <source media="(min-width: 640px) and (prefers-color-scheme: light)" srcset="assets/hero-light.svg">
  <source media="(prefers-color-scheme: dark)" srcset="assets/hero-dark-phone.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/hero-light-phone.svg">
  <img alt="I make still things move. Anubhav Chaturvedi. I teach in Bengaluru and build with AI." src="assets/hero-light.svg" width="100%">
</picture>

**Nobody on that disc is animated.** There are 26 still drawings on the rim. The disc turns in 24 steps, and your eye makes them walk. This is how pictures first learned to move, in 1833, and it still fits in one line of CSS.

## One word does it

<picture>
  <source media="(min-width: 640px) and (prefers-color-scheme: dark)" srcset="assets/one-word-dark.svg">
  <source media="(min-width: 640px) and (prefers-color-scheme: light)" srcset="assets/one-word-light.svg">
  <source media="(prefers-color-scheme: dark)" srcset="assets/one-word-dark-phone.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/one-word-light-phone.svg">
  <img alt="The same disc twice. With linear it is a blur. With steps(12) the person walks." src="assets/one-word-light.svg" width="100%">
</picture>

Same file, same speed. Only that one word is different.

## What is on the disc

| Ring | What you see | What I make |
|:--|:--|:--|
| Rim | A person walks. The legs follow measurements of 24 real people. | Drawn characters that move |
| Pink | A cube jumps and turns. | 3D lessons that run live in the browser |
| Bars | A voice says "Namaste. Look, it moves." | Tools that listen, speak and clean sound |
| Inside | A pointer clicks. | Hands for AI on a computer |

## Every project has its own disc

<p align="center">
<a href="https://github.com/AnubhavChaturvedi-GitHub/jarvis-ai-assistant"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/shelf/jarvis-ai-assistant-dark.svg"><img alt="Jarvis: a voice assistant for Windows, in Python" src="assets/shelf/jarvis-ai-assistant-light.svg" width="165"></picture></a>
<a href="https://github.com/AnubhavChaturvedi-GitHub/PC-Automation"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/shelf/PC-Automation-dark.svg"><img alt="PC Automation: gives an AI agent hands on your Mac" src="assets/shelf/PC-Automation-light.svg" width="165"></picture></a>
<a href="https://github.com/AnubhavChaturvedi-GitHub/enhance-speech"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/shelf/enhance-speech-dark.svg"><img alt="Enhance Speech: cleans a noisy recording on your own computer" src="assets/shelf/enhance-speech-light.svg" width="165"></picture></a>
<a href="https://github.com/AnubhavChaturvedi-GitHub/macbook-pro-threejs"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/shelf/macbook-pro-threejs-dark.svg"><img alt="MacBook Pro: a laptop made of numbers, no 3D file" src="assets/shelf/macbook-pro-threejs-light.svg" width="165"></picture></a>
<a href="https://github.com/AnubhavChaturvedi-GitHub/blink-scroll-extension"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/shelf/blink-scroll-extension-dark.svg"><img alt="Blink Scroll: blink, and the next reel comes" src="assets/shelf/blink-scroll-extension-light.svg" width="165"></picture></a>
<a href="https://github.com/AnubhavChaturvedi-GitHub/videogenpro"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/shelf/videogenpro-dark.svg"><img alt="VideoGenPro: one text file goes in, a video comes out" src="assets/shelf/videogenpro-light.svg" width="165"></picture></a>
<a href="https://github.com/AnubhavChaturvedi-GitHub/telegram-mcp"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/shelf/telegram-mcp-dark.svg"><img alt="Telegram MCP: your Telegram for an AI, a gate before every change" src="assets/shelf/telegram-mcp-light.svg" width="165"></picture></a>
<a href="https://github.com/AnubhavChaturvedi-GitHub/holo-clone"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/shelf/holo-clone-dark.svg"><img alt="Holo: a hologram drawn on a flat canvas" src="assets/shelf/holo-clone-light.svg" width="165"></picture></a>
<a href="https://github.com/AnubhavChaturvedi-GitHub/google-photos-downloader"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/shelf/google-photos-downloader-dark.svg"><img alt="Photos Downloader: a list of links becomes a folder of photos" src="assets/shelf/google-photos-downloader-light.svg" width="165"></picture></a>
<a href="https://github.com/AnubhavChaturvedi-GitHub/Iron-Man-Robot-Hand"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/shelf/Iron-Man-Robot-Hand-dark.svg"><img alt="Robot Arm: five sliders move an arm in the browser" src="assets/shelf/Iron-Man-Robot-Hand-light.svg" width="165"></picture></a>
</p>

<p align="center"><a href="https://github.com/AnubhavChaturvedi-GitHub?tab=repositories">All repositories</a></p>

## Merged into other people's projects

- [OpenJarvis](https://github.com/open-jarvis/OpenJarvis/pull/291): runs its models on NVIDIA NIM, streaming included.
- [Sketch2Motion](https://github.com/leeyeel/Sketch2Motion/pull/2): the colour mode. Before, it could only draw in black and white.

<details>
<summary><b>Make your own disc</b> (2 minutes, nothing to install)</summary>

<br>

<img align="right" alt="A small yellow disc with twelve balls that bounce" src="assets/my-first-disc.svg" width="220">

Save this as `disc.svg` and open it in a browser. Twelve circles, each drawn a little higher or lower than the one before.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="-110 -110 220 220" width="220">
  <style>
    .disc { animation: turn 1s steps(12) infinite }
    @keyframes turn { to { transform: rotate(360deg) } }
  </style>
  <g class="disc" fill="#16110D">
    <circle r="108" fill="#FFB700"/>
    <circle r="36" fill="#E3197A"/>
    <circle cy="-46" r="9" transform="rotate(0)"/>
    <circle cy="-58" r="9" transform="rotate(-30)"/>
    <circle cy="-68" r="9" transform="rotate(-60)"/>
    <circle cy="-76" r="9" transform="rotate(-90)"/>
    <circle cy="-82" r="9" transform="rotate(-120)"/>
    <circle cy="-85" r="9" transform="rotate(-150)"/>
    <circle cy="-86" r="9" transform="rotate(-180)"/>
    <circle cy="-85" r="9" transform="rotate(-210)"/>
    <circle cy="-82" r="9" transform="rotate(-240)"/>
    <circle cy="-76" r="9" transform="rotate(-270)"/>
    <circle cy="-68" r="9" transform="rotate(-300)"/>
    <circle cy="-58" r="9" transform="rotate(-330)"/>
  </g>
</svg>
```

Now play:

1. Change `steps(12)` to `linear`. The balls are gone, only a blur is left.
2. Add a 13th ball and put them 27.7 degrees apart instead of 30. Now the balls travel around the disc. This is why the people above walk forward.
3. Draw anything you like twelve times. GitHub plays it in a README, because it is only a picture.

The programs that draw these discs are in [`src/`](src).

</details>

## Say hello

[YouTube: NetHyTech](https://www.youtube.com/@NetHyTech) · [LinkedIn](https://www.linkedin.com/in/anubhav-chaturvedi-/)

<sub>Every picture here is an SVG file written by code in this repository. Walk: mean curves of 24 adults from <a href="https://doi.org/10.7717/peerj.4640">Fukuchi, Fukuchi and Duarte, 2018</a>, CC BY 4.0. Letters: Passion One, Shrikhand, Rubik and JetBrains Mono, all under the SIL Open Font License.</sub>
