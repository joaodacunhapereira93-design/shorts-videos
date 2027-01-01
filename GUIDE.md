# How to make a Short
1. Pick a theme and an idea that is not in `log.json`. Rotate: ocean, space, human body, money, animals.
   When it is a theme's turn, take a "to do" topic of that theme from `ideas.md` first, if it is safe and can be checked. Make it look and move unlike the video that prompted it, then set its status to the new slug.
2. Check every number and claim in at least one reliable source. Leave out what you cannot confirm.
3. Write `src/<slug>.js` (`DUR`, `draw(t)`) with the helpers in `kit/kit.js`, and `src/<slug>_sound.py` with `kit/sfx.py`. `src/jupiter.js` is a full example.
4. `python3 kit/render.py still <slug> <times>` and look at `build/<slug>_sheet.jpg`. Fix cut, overlapping or unreadable text.
5. Write the narration, `src/<slug>_voice.json`: `[[start in seconds, "sentence"], ...]`. `src/trillion_stack_voice.json` is a full example.
6. `python3 src/<slug>_sound.py`, then `python3 kit/voice.py <slug>` (installs the voice by itself the first time, about 1 minute), then `python3 kit/render.py film <slug>`. It must print `AUDIO: voice + music`. Look at `build/<slug>_film.jpg`.

## Narration
- Every new video is narrated in English by the free Kokoro voice `af_heart` (Apache-2.0, commercial use allowed). Always this voice.
- One short sentence per scene, starting 0.1 to 0.3 s after the scene does. The first one asks the hook question, the last one asks the viewer.
- About 3 words per second. Leave at least half a second of music alone between most sentences.
- Write it as it is spoken: numbers, units and symbols in words ("twenty-seven centuries", "one trillion dollars"). No emojis.
- Say only what was checked in step 2, and nothing that contradicts the text on screen. The video must still make sense without sound.
- The music dips by itself while the voice speaks. `voice is N dB above the music` must be 9 or more; if not, make the `g` of the music lower.
- `line N is too long`: shorten that sentence and run it again. This is not a broken voice.
- Any other `VOICE FAILED`: run it once more. If it fails again, film without it: the video comes out with music only (`AUDIO: MUSIC ONLY`). Say so clearly in the report, with the error.

## What a good one has
- 1080x1920, 25 to 35 s, English, narrated, with music and effects under the voice.
- A question in the first frame, readable at once, with something moving.
- One idea that builds up, a new surprise every 3 s, the best one near the end, and a question to finish.
- Its own look: new drawings, colours, structure and rhythm. Never the last video with other words.
- Text inside x 70-930 and y 220-1560 (YouTube's buttons cover the rest). At most 2 big lines and 1 small one, on screen for 2.5 s or more.
- Everything drawn in code. No known characters, logos, real people's likeness, or music and pictures of others.
