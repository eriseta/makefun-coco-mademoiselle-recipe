// Writes the DIY perfume recipe entry text for the make.fun judge.
import { mkdirSync, writeFileSync } from "node:fs";

const part1 = `Mademoiselle at Home (30 ml, inspired-by)
Need: 24 ml perfumer's alcohol or 95% vodka, 3 ml distilled water, dropper, glass spray bottle, fragrance oils.
1) Base first in bottle: 20 drops patchouli, 8 vetiver, 10 vanilla, 14 white musk. Swirl 1 minute; this dark, clean anchor is the signature.
2) Heart: 18 drops May rose, 14 jasmine, 6 lychee. Swirl; rose leads, jasmine softens, lychee sparkles.
`;

const part2 = `3) Top last: 16 drops Sicilian orange, 12 bergamot. Add alcohol, then water, cap, shake 30 seconds.
4) Rest dark 7 days, shaking daily; 14 is smoother. Strain only if cloudy.
Wear 2 sprays on pulse points. Patch-test; keep off broken skin, away from flame. Too earthy? +4 orange. Too sweet? +3 vetiver.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", part1 + part2, "utf8");
