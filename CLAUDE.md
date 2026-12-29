# The Quill and the Compass

An original King's Quest-style point-and-click adventure. It ships as ONE self-contained HTML file
(no libraries, no build tools beyond `cat`). Owner: Jon, who has no coding background and relies on
Claude for implementation, so explain changes plainly and keep the build simple.

## Game in one paragraph
Wren, a cartographer's apprentice with a feathered hat, restores the blank map of Thistlewick Vale.
27 screens: 22 on the map in two acts (9 story screens, a 5-screen woods trail, the Glimmer Grotto behind the waterfall, the Apple Orchard, the Reed Marsh, a 4-screen cave system under Fox Hollow, and the Far Shore) plus 5 interiors (Your House, the Loft, the Ink Cellar, Inside the Great Oak, the Oak Crown), a map that fills in when you ink each place, a compass that gives hints, 7 talkable
characters (Hazel the squirrel trader, Magnus the moose, Fennel the fairy, the Owl, Bramwell the otter ferryman, Burdock the beetle clerk, Master Quill), a plain-language HINT button (H key), 120 points, two endings (Act One at the Peak is 61; Act Two brings Master Quill home at 83; the optional side errand is worth 27, the ink cellar 10). A new game starts inside the house.
Tone: subtle, dry, Sierra-style humor. No death scenes. 16-color EGA palette, 320x200, drawn in code
(no image files). Point-and-click with 4 verbs (Look, Hand, Talk, Boot), a pack, and walking off a
screen edge changes screens.

## Layout
- `src/page.html`  the page shell (CSS, markup). Ends right before the `<script>` body.
- `src/NN-*.js`    the game, concatenated in filename order into ONE script inside an IIFE
                   (so they share scope; `01-core.js` opens it and `14-main.js` closes it).
  `11c-details.js` holds the optional extras (ambient birds/butterflies/fireflies in `AMBIENT`, five discoveries, Master Quill's answers, after-ending reactions). None score points.
  `11b-act2.js` holds all of Act Two (rooms, art, puzzles, dialogue). It loads after the dialogue file and before the engine.
- `build.sh`       builds `build/quill-and-compass.html` (this is the file you publish or open).
- `tests/`         `playthrough.js` (headless full game through both acts and the errand: 61 at the Peak, 83 at the second ending, 110 with the errand, 120 with the cellar; errand and cellar are also run from a fresh game), `exits.js` (every doorway in all 27 rooms works with sloppy clicks, no bounce-back, boot marks), `saving.js` (save/load safety),
                   `screenshots.js` (node-canvas renders of the scenes), `browser.js` and `browser2.js` (real Chromium clicks and keys; browser2 walks the woods loop and checks the boot ring; browser3 checks the waterfall walk-in and HINT button/H key; browser4 walks the orchard/marsh/cave doorways with real clicks and checks the map; browser5 plays the interiors, the rug and cellar, the doors, the hatch and the paper pop-up with real clicks).
- Run: `npm test`.

## Where it lives and how it is published
- Own repo: `postmillennium-MTB/quill-and-compass`. The playable game is `index.html` at the repo root, served by GitHub Pages at postmillennium-mtb.github.io/quill-and-compass/ and shown at postmillenniumrenaissance.com/quill/ through a small iframe wrapper in the `pmr-website` repo (`quill/index.html`, same pattern as the Atlas wrappers).
- `./build.sh` writes `build/quill-and-compass.html` AND copies it to `index.html`. To ship a change: edit `src/`, run `npm test` (and `npm run browser`), run `./build.sh`, commit both `src/` and `index.html`. Never hand-edit `index.html`; the next build overwrites it.
- Deliberately unlinked: `src/page.html` carries `<meta name="robots" content="noindex,nofollow">`, the wrapper in `pmr-website` does too, and the page is not in `sitemap.xml`. Remove those and add a sitemap entry when it goes public.
- The repo is public, so the source is public too.
- Saves are in the browser's `localStorage` (`qc-save-v1`), per browser and per device. The game runs inside the wrapper's iframe, so its storage origin is github.io: playing at the github.io URL directly or through postmillenniumrenaissance.com/quill/ shares one save. A save made before the move (when the game was served from postmillenniumrenaissance.com itself) is not carried over; the SAVE / LOAD code moves it.
- `src/page.html` is a complete standalone document (doctype, viewport). It was written for Claude chat's preview, which supplied that wrapper; the `window.claude.hot` hook at the end of `14-main.js` is a no-op outside chat and can stay. Its favicon links point at the site root (`/favicon.ico`), which on github.io resolves to nothing; harmless.
- Setup once: `npm install --ignore-scripts` (the `canvas` package only serves `screenshots.js` and often can't compile; the other tests don't need it).

## Source map
01 core: palette, drawing helpers (R rect, D dither rect, E ellipse, ED dithered ellipse, P polygon, PD dithered polygon, EF see-through ellipse, Ln line), icons.
02-03 character art: Wren, gnome, Hazel, Magnus, Fennel. 04-05, 08, 09, 09b (woods), 09c (grotto), 09d (orchard, marsh, burrow, cavern, lake, mine) scene art: `SC.<room> = {bg(), props(t), fg()}`; 09e has the house, loft and oak interiors and `drawPaper`; 09f has the ink cellar art, its two documents and Wren's potion looks (`heroDraw`).
06 state (`S`), items, helpers (`say`, `pts`, `take`, `has`, `add`, `del`), default verb replies.
07, 10, 10b, 10c, 10d rooms (10d uses the `hsp()` helper for hotspots): `ROOMS.<id>` = name, map position (mx,my), walk area, exits, hotspots.
11 dialogue data (`DLG`): nodes with say/opts/enter; options can have `if`, `do`, `go`.
12 engine: dialogue runner, compass hints (BFS), plain HINT (`plainStages`, `plainHint`, `showHint`: three escalating levels from the story state), inking, map overlay, inventory.
13 saving. 14 main loop, input, boot, `window.QC` test hooks.

## Conventions
- Pixel art is drawn procedurally onto a 320x200 canvas. Backgrounds render once into `bgC`; props redraw each frame, y-sorted.
- Do not paint a rectangular `D()` over a polygon `P()` (it leaves gray boxes). Use `PD()` for dithering inside a polygon.
- A room is registered in `ROOMS` AND `ROOM_IDS` (`ROOM_IDS` is created at the end of 10-rooms-wild.js; later files push onto it, as 10b-rooms-woods.js does; it must be complete before 12-engine.js runs). It needs a matching `SC.<id>` and map coordinates `mx,my` (the map grid grows to fit).
  Exits must be paired (A to B and B to A); `tests/playthrough.js` checks this. Each new outdoor room is inkable for 1 point, so MAXS goes up by 1 per room (interiors are not); also update 'of N' in `src/page.html` and the tests.
- Doorways are forgiving on purpose: `EXPAD` (12 px sideways), `EXM` (6 px from the edge counts as through), `EXBAND` (18 px click zone) in 12-engine.js. A click in a doorway always walks Wren through it unless an item is selected. Exit options: `soft:true` (the doorway is scenery too, so Look just describes it; used for the waterfall into the grotto) and `land:[x,y]` (place Wren exactly on arrival).
- Boot verb: clicking anywhere draws a ring (`addMark`, `drawMarks`) and clicking bare ground says what is near and the x,y clicked (`kickMsg`). Remove the `(You aimed at ...)` part of `kickMsg` if you want it less technical.
- `ROOMS.x.arrive()` may have side effects (the garden counts visits). Never call it when restoring a save.
- Messages shown in the message window go through `say()`. Points go through `pts(n,key)` (each key scores once). MAXS is 120; keep it in sync with the points that exist.
- Test in a real browser after UI changes: the first version looked fine in headless tests but a hidden overlay blocked all clicks.

## Act Two (opens when `S.inked.peak` is set)
- Chain: Boot the mine cave-in, take the Camp sock (Hand), put it on the Owl Tree lantern (night), talk to the owl, read the heron's score and cue the frogs with Hand (soloist, latecomer, soloist, alto), talk to Bramwell at Lantern Lake, answer Master Quill's three map questions, walk home.
- The Far Shore has no walking exits (boat only), so it is not in the compass's path graph; `hint()` special-cases it.
- `patch(room,hotspot,'v'|'u',key,fn)` overrides one reply on an existing hotspot; returning undefined keeps the old reply.
- A dialogue can be closed at any moment (Esc, reload). Never consume an item or set half a flag without a way to resume; Fennel had exactly that soft lock before 0.7.

## Writing
- Avoid repeated joke shapes. Before adding a "You greet the X" or "You consider kicking the X" line, find another way in: a consequence, a fact about the world, a clue, reported speech.
- Hand/Talk/Boot on a painted `path*` hotspot walks it (`PATHDIR` in 12-engine.js), so paths need only a `look` line.

## Interiors and the side errand (`11d-home-oak.js`)
- A room with `inside:'<outdoor room>'` is indoors: it has no mx/my, is left off the map and the ink counts (`mapped()`), refuses inking, and the map marks its parent as "you are here".
- Exits may carry `zone:[x,y,w,h]` (a door-shaped click area instead of the whole screen edge) and `show:function()` (a shut door or stuck hatch does not exist until it returns true). Two exits may face the same way.
- The First Survey: pillow note, candle lit at the hearth, door in the Grove oak, survey found by candlelight in the nook, lemon-juice writing read over the flame, Mildred (starter) + mill flour, baked at the hearth, duck fed then apologised to, dog whistle, fox gives up the teak chisel, finish the W in the Tall Pines. Also: oak hatch (chisel), telescope, season lever, candle in the window.
- Only bread, flour, the unlit candle and the starter are ever consumed, and each only by its own step, so the errand cannot be soft-locked. Keep it that way: check the other items before adding a use that removes one.
- The dog whistle has a reply in every room (`blowWhistle`). `openPaper(kind)` shows a drawn document; it reuses `S.mapOpen` so Esc/close work.

## The ink cellar (`11e-cellar.js`)
- Hand on the house rug reveals a trapdoor. Its exit uses `go:[x,y]`: taken only by clicking it (Wren walks there, then enters), never by wandering across it.
- Flasks set bits in `S.f.brew` (1 Cinder, 2 Tide, 4 Noon). 3 = small, 5 = float, 6 = frog, 7 = Sepia (poured away). The stillroom book gives the recipes as riddles.
- `S.potion={k,left}` is deliberately not in `fresh()` or saves: effects last 60 seconds and end on reload. They only change how Wren is drawn and a few replies.
- Floating reaches the gold ink; being small opens the mouse hole (the mouse's map); gold + map gilds the map's border. Flasks never run out and nothing is consumed, so nothing here can be locked out.
- Gate any new potion use on `effect()`.

## Saving
- Autosave to `localStorage` key `qc-save-v1` (about every 1.5 s after something changes, and on page hide).
- Save code = `QC1.` + base64 of JSON. Loading goes through `sanitize()`, which only copies known fields and clamps values.
- If you ADD a persistent field to `fresh()` in 06-state.js, also copy it in `sanitize()` (13-saving.js).
  If you change the shape of existing fields, bump `SAVEV` so old saves are rejected instead of breaking.
- Transient fields (dialogue, selected item, compass animation, last message) are intentionally not saved.

## Known rough edges / ideas
- The Glimmer Grotto (map position mx 2, my -1) is entered by walking into the waterfall. The pool takes an acorn for a wish (+1 point, acorn returned) and its advice line reuses the plain hint. 10c also patches the falls, mill and duck hotspots (the mill is scenery; the duck rejects the acorn).
- 0.6 map: Apple Orchard (3,2) joins Cottage E, Birch Trail S and Camp W. Reed Marsh (0,3) is south of Mill Pond. The caves are entered by walking into Fox Hollow's den door (a soft exit, `land:[268,144]` on the way back out): Fox's Burrow (4,-1) -> Glowcap Cavern (3,-1) -> Lantern Lake (3,-2, custom walk area, shore only) -> Old Quartz Mine (4,-2) -> back to the Burrow, a loop. Hooks planted, no puzzles yet: lake rowboat has no oars and the ferryman is out; the mine's cave-in has chalk marks from M.Q. (4 DAYS, OOPS) and a sign from Mulch & Sons (the gnome from the trowel); the scarecrow wears a hat like Wren's. The six rooms are scenery plus a point each for inking.
- The map grid shrinks cell height when there are more than 5 rows (`--asp` in 12-engine.js).
- Art is prototype quality: Hazel's stump area is cluttered; Fennel looks gray when drained; the peak is plain.
- The woods (Birch Trail, Tall Pines, Fox Hollow, Owl Tree, the Camp) are scenery only for now: Look/Hand/Talk/Boot replies, no puzzles or items. Hooks planted: the trail register in Tall Pines says M. Quill went to the Peak, and the Camp has a cup left 'FOR MASTER'. Fox Hollow has a sleeping fox; the owl at Owl Tree is asleep (office hours: night).
- No sound. No text input by design (not a parser game).
- Selling the tea tin to Hazel forfeits Magnus's 2 points; selling the trowel before arguing provenance forfeits 1. Both are deliberate trade-offs.
- The scarecrow hat, camp cup, register and cave-in are explained by Master Quill after the second ending.
- Possible next steps: music, an in-game hint log.

## License and notice (do not remove)

This repo is all rights reserved (`LICENSE`; Jon switched from PolyForm Noncommercial in December 2026). The notice, word for word: "© 2026 Post Millennium Renaissance. All rights reserved. Patent documents and third-party images are not covered." The © comment, the `.pmr-license` style and the visible footer live in **`src/page.html`**; `index.html` is generated by `./build.sh`, so never hand-edit it and never drop the notice from `src/page.html`. Keep the notice at the top of `LICENSE`. Jon holds the copyright and decides any license change.
