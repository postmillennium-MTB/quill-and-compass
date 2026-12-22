# The Quill and the Compass (version 0.9)

An original point-and-click adventure in the style of early-1980s/90s graphic adventures: 16 colors,
320 by 200, one self-contained HTML file. You are Wren, a cartographer's apprentice, and the map of
Thistlewick Vale has gone blank.

- **Play:** postmillennium-mtb.github.io/quill-and-compass/ (also postmillenniumrenaissance.com/quill/). Deliberately unlinked from search for now.
- **Size:** two acts and an optional side errand; 22 places on the map plus 5 interiors (your house, its loft and the ink cellar under it, the inside of a great oak and its crown); 120 points. No death scenes. Saves automatically; SAVE / LOAD gives a code to move between devices.
- **Stuck?** Press HINT (or H). Each press is more specific, and the second press also nudges the side errand.
- **Side errand:** The First Survey, involving a candle, a sourdough starter, a chisel with a teak handle, a dog whistle and two old maps. It starts under your pillow.
- **The ink cellar:** move the rug. Three flasks, three potions, and a mouse who keeps maps.

## Changing the game
Edit files in `src/`, then:

    npm install --ignore-scripts   # once
    npm test                       # builds, then plays the whole game automatically
    npm run browser                # real-browser click checks

The build writes `index.html`, which is what goes live. Never edit `index.html` by hand.
How the code is organised: see `CLAUDE.md`.

## License

Copyright (c) 2026 Post Millennium Renaissance (https://www.postmillenniumrenaissance.com).

Released under the [PolyForm Noncommercial License 1.0.0](LICENSE). In short: free to use, copy, modify and share for any noncommercial purpose, including personal use, research, education, and use by charities, environmental-protection organizations and government institutions. Commercial use needs a separate license; ask through postmillenniumrenaissance.com. Copies must keep the `Required Notice:` line in `LICENSE`. The license text controls over this summary.

Facts, figures and quotations taken from third-party studies and sources remain the property of their authors. This license covers only this project's own code, selection and arrangement of material, and original text. Third-party components keep their own licenses.
