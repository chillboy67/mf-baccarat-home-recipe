// Entry for make.fun bounty u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670.
// Approach: one self-contained line/text, written verbatim to entry.txt;
// no external references, deterministic output (907 chars, max 2500).
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + '/entry.txt', "Inspired-by home blend from the public notes (not the original formula). Materials: perfumer's alcohol (or 190-proof grain alcohol), ambergris-style accord or ambroxan, amberwood accord, saffron tincture, jasmine absolute diluted to 10%, fir balsam, cedarwood, oakmoss absolute diluted to 10%, ethyl maltol (sugar-cane sweetness) diluted to 10%, 5ml amber glass bottle, droppers. For 5ml concentrate: ambroxan 40 drops, amberwood 25, saffron tincture 8, jasmine 10% 10, fir balsam 6, cedarwood 8, oakmoss 10% 3, ethyl maltol 10% 6. Add in that order, swirling between each. Dilute: 1ml concentrate to 4ml alcohol for about 20% strength. Macerate sealed, dark and cool, 3-4 weeks, shaking gently every few days; the saffron-jasmine top settles first, the amber-woody base last. Apply one spray to pulse points, never rub. Store away from heat and light. Patch-test first; for personal use only, not for sale.");

// Final text (907 characters) is the entry itself; wording kept
// tight so the joke/point lands in a single read.
