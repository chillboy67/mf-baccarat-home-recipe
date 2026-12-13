// Entry for make.fun bounty u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670.
// A home perfumery recipe in the Baccarat Rouge 540 style: saffron and
// jasmine over amberwood, ambergris-style warmth and a whisper of
// spun sugar. Written verbatim to entry.txt; deterministic, no
// external references.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });

const recipe = [
  'Baccarat Rouge 540, home version (inspired-by, not the original formula).',
  'You need: perfumer\u2019s alcohol (or 190-proof grain alcohol), ambroxan or an ambergris-style accord, amberwood accord, saffron tincture, jasmine absolute diluted to 10%, fir balsam, cedarwood, oakmoss absolute diluted to 10%, ethyl maltol (the spun-sugar note) diluted to 10%, a 5 ml amber glass bottle, droppers, and patience.',
  'For 5 ml of concentrate, add in this order, swirling between each: ambroxan 40 drops, amberwood 25, saffron tincture 8, jasmine 10% 10, fir balsam 6, cedarwood 8, oakmoss 10% 3, ethyl maltol 10% 6. The saffron-jasmine top should smell bright and slightly medicinal at first; the amber-woody base arrives underneath it like warm glass.',
  'Dilute 1 ml of concentrate into 4 ml of alcohol for roughly 20% strength. Seal it, keep it dark and cool for 3-4 weeks, and shake gently every few days. Week one is all saffron; by week three the sugar and amberwood fuse into that airy, expensive sweetness.',
  'Label the bottle with the date you mixed it, so the waiting is honest. Wear one spray on pulse points, never rub it in, and give it ten minutes before judging \u2014 this style of scent blooms off skin, not off the bottle. Store away from heat and light. Patch-test first, keep it for personal use only, and do not sell it \u2014 the name belongs to someone else; the evening it makes is yours.',
].join(' ');

writeFileSync(outDir + '/entry.txt', recipe);

// Under the 2500-character limit, single literal, byte-identical runs.
