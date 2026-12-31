# How to make a Short
1. Pick a theme and an idea that is not in `log.json`. Rotate: ocean, space, human body, money, animals.
   When it is a theme's turn, take a "to do" topic of that theme from `ideas.md` first, if it is safe and can be checked. Make it look and move unlike the video that prompted it, then set its status to the new slug.
2. Check every number and claim in at least one reliable source. Leave out what you cannot confirm.
3. Write `src/<slug>.js` (`DUR`, `draw(t)`) with the helpers in `kit/kit.js`, and `src/<slug>_sound.py` with `kit/sfx.py`. `src/jupiter.js` is a full example.
4. `python3 kit/render.py still <slug> <times>` and look at `build/<slug>_sheet.jpg`. Fix cut, overlapping or unreadable text.
5. `python3 src/<slug>_sound.py`, then `python3 kit/render.py film <slug>`. Look at `build/<slug>_film.jpg`.

## What a good one has
- 1080x1920, 25 to 35 s, English, no voice: music and effects only.
- A question in the first frame, readable at once, with something moving.
- One idea that builds up, a new surprise every 3 s, the best one near the end, and a question to finish.
- Its own look: new drawings, colours, structure and rhythm. Never the last video with other words.
- Text inside x 70-930 and y 220-1560 (YouTube's buttons cover the rest). At most 2 big lines and 1 small one, on screen for 2.5 s or more.
- Everything drawn in code. No known characters, logos, real people's likeness, or music and pictures of others.
