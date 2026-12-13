[![Test][test-shield]][test-url]
[![Pages][pages-shield]][pages-url]
[![Play in your browser][play-shield]][play]

# `prumada`

> a mystery in seven chapters for headphones and a dark room

> **prumada** /pɾuˈma.dɐ/ &nbsp;*noun*
> A vertical run of pipes connecting the floors of a building.
> In Edifício Véspera, a voice can travel the same way as water.

[![Prumada — Edifício Véspera at dusk](docs/images/cover.png)][play]

São Paulo, 1978. At six in the morning, the demolition crew arrives.
You have until then to certify that all twenty floors are empty.
On the roof, someone knocks three times on the lid of the water tank.

> **You are standing on it.**

**[Play Prumada][play]** · English and Brazilian Portuguese · [Jogar em português][play]

[test-shield]: https://img.shields.io/github/actions/workflow/status/c3-oss/prumada/test.yml?label=test&logo=github&style=flat-square
[test-url]: https://github.com/c3-oss/prumada/actions/workflows/test.yml
[pages-shield]: https://img.shields.io/github/actions/workflow/status/c3-oss/prumada/pages.yml?label=pages&logo=github&style=flat-square
[pages-url]: https://github.com/c3-oss/prumada/actions/workflows/pages.yml
[play-shield]: https://img.shields.io/badge/play-in_browser-b64b32?style=flat-square
[play]: https://c3-oss.github.io/prumada/


## Your first night

Choose **Begin**. For Brazilian Portuguese, select **PT-BR** on the cover
and then **Começar**. You can switch languages in the index at any time.

Scroll slowly. A sentence might turn a corner, run down a wall or lead you
back to a room you remember differently. Stop on the landing and listen.
Some clues live in the time between two sounds.

Headphones help you place each voice. **Read the sounds and voices** in the
index gives you the same clues in words. Muting the game turns this on
automatically.


## Controls

| Action | How |
| --- | --- |
| Walk through the text | Scroll or drag along the page |
| Move to the next room | Right arrow, down arrow or Page Down |
| Return to the previous room | Left arrow, up arrow or Page Up |
| Revisit a room | Choose a dot along the bottom edge |
| Open the index | Press Esc or select the location at the top left |
| Open the notebook | Press N or select the book |
| Keep a passage | Select text and use the scissors, or clip the whole scene |
| Keep a sound | When ∿ appears beside the scissors, clip the whole scene |
| Ask for a hint | Select Hint at a puzzle to reveal one clue at a time |


## Take your notebook with you

Your browser saves your place, puzzle progress and notebook on this device.
Open the index and choose **Export save** to download a `.prumada` file.
On another device, open the index from the cover and choose **Import save**.

The notebook lets you write, replay a clipped sound and follow a slip back
to its source. Each passage keeps the words you clipped, even if you switch
languages later.


## Build from source

Use Node.js 24 and npm.

```sh
git clone https://github.com/c3-oss/prumada.git
cd prumada
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). For a local production server,
run `npm run build` followed by `npm start`.

To reproduce the GitHub Pages build locally, run the following from the
repository root.

```sh
export NEXT_PUBLIC_BASE_PATH=/prumada
npm run lint
npm run build
node scripts/check-pages.mjs
```

The [Test workflow][test-url] verifies the static export in `out/`, including
both sets of recordings. After a successful push to `master`, the
[Pages workflow][pages-url] publishes that same artifact.


## Inside the building

The source files below contain spoilers.

| Path | What lives there |
| --- | --- |
| [app/page.tsx](app/page.tsx) | The map, notebook and endings |
| [lib/edition.ts](lib/edition.ts) | Both editions of the text, room routes and hints |
| [components/act.tsx](components/act.tsx) | The objects and puzzles in each room |
| [components/verse.tsx](components/verse.tsx) | Calligrams and the late radio broadcast |
| [lib/motion.ts](lib/motion.ts) | The walk from one sentence to the next |
| [lib/audio.ts](lib/audio.ts) | Footsteps, pipes, porcelain and spatial sound |
| [lib/score.ts](lib/score.ts) | Playback, captions and rests |
| [lib/save.ts](lib/save.ts) | Local storage and save validation |

The repository includes the recordings in [public/sound](public/sound).
To regenerate them on macOS, install FFmpeg and run
`node scripts/voices.mjs` with the English (US) and Portuguese (Brazil)
voices listed in [the recording script](scripts/voices.mjs).


## License

[Caian Ertl][me] dedicates the original code and documentation to the
public domain under [CC0 1.0 Universal](LICENSE).

[NOTICE](NOTICE) lists recording credits and the font licenses for
Bitter, Bodoni Moda and IBM Plex Mono.

[![License][cc-shield]][cc-url]

[me]: https://github.com/upsetbit
[cc-shield]: .github/assets/cc-0.svg
[cc-url]: https://creativecommons.org/publicdomain/zero/1.0/
