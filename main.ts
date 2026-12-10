import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `BR540 TRAVEL SPRAY — 10 ml, 20% EDP. Buy all pre-diluted from an online perfumery supplier; 20 drops = 1 ml. STEP 1 — HEART: amberwood 10%, 8 drops (0.40 ml); ambergris accord 10%, 6 drops (0.30 ml). STEP 2 — BASE: fir balsam 10%, 6 drops (0.30 ml); cedarwood 10%, 6 drops (0.30 ml); ambroxan 10%, 4 drops (0.20 ml); oakmoss 10%, 2 drops (0.10 ml). STEP 3 — TOP: saffron infusion 3%, 4 drops (0.20 ml); jasmine absolute 10%, 2 drops (0.10 ml); ethyl maltol 10%, 2 drops (0.10 ml) — the burnt-sugar glow. Concentrate = 2.00 ml. Add 8.00 ml perfumer's alcohol; shake 30 seconds. Macerate 21–28 days dark, shaking daily. Filter into a dark glass spray bottle; rest 2 days. WEAR: patch-test once, then max 2 sprays. FIX: too sweet, add 1 drop ambroxan 10%, rest 3 days; too sharp, add 1 drop ethyl maltol 10%; too faint, add 2 drops amberwood 10%. SETTLED when a strip smells smooth amber-saffron after 1 hour, no alcohol sting. Store cool and dark; alcohol is flammable.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf-8");
