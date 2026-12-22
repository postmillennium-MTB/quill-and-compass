# The Quill and the Compass (version 0.8)

An original point-and-click adventure in the style of early-1980s/90s graphic adventures: 16 colors,
320 by 200, one self-contained HTML file. You are Wren, a cartographer's apprentice, and the map of
Thistlewick Vale has gone blank.

- **Play:** postmillennium-mtb.github.io/quill-and-compass/ (also postmillenniumrenaissance.com/quill/). Deliberately unlinked from search for now.
- **Size:** two acts and an optional side errand; 22 places on the map plus 4 interiors (your house and loft, the inside of a great oak and its crown); 110 points. No death scenes. Saves automatically; SAVE / LOAD gives a code to move between devices.
- **Stuck?** Press HINT (or H). Each press is more specific, and the second press also nudges the side errand.
- **Side errand:** The First Survey, involving a candle, a sourdough starter, a chisel with a teak handle, a dog whistle and two old maps. It starts under your pillow.

## Changing the game
Edit files in `src/`, then:

    npm install --ignore-scripts   # once
    npm test                       # builds, then plays the whole game automatically
    npm run browser                # real-browser click checks

The build writes `index.html`, which is what goes live. Never edit `index.html` by hand.
How the code is organised: see `CLAUDE.md`.
