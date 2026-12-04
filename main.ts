// Bitcoin Price Call: One Number, One Case
// Writes the forecast text (baked in at build time, no network at runtime)
// to /output/entry.txt. Target: BTC/USD at 21:00 WIB (14:00 UTC), 5 Dec 2026.
//
// Evidence (researched 2026-12-04 ~03:15 UTC / 10:15 WIB, before build):
// - Live BTC ~$52,300 (CoinGecko), down ~12% in 24h; 24h range $50,730-$59,558.
// - Driver: US quantum-encryption warnings; ~$2.6B liquidations; ~$200B wiped
//   off crypto market cap (news.bacoor.io, 4 Dec 2026).
// - The $50,700 low held and is the lowest since Aug 2024; Dec 3 close $51,956.
// Call logic: capitulation + short-covering retraces part of the -12% move
// toward the $55,000 breakdown level; $54,500 sits just under it. The call
// is void if $50,700 breaks.
import { mkdirSync, writeFileSync } from "node:fs";

const FORECAST =
  "Bitcoin: $54,500 at 21:00 WIB, 5 Dec 2026. BTC fell 12% to ~$52,300 on quantum-fear liquidations ($2.6B), but held the $50,700 low — lowest since Aug 2024. Capitulation plus short-covering should retrace to the $55,000 breakdown level. A break below $50,700 voids the call.";

// Gate guard: the sealed scorer requires 1-280 characters.
const charCount = [...FORECAST].length;
if (charCount < 1 || charCount > 280) {
  throw new Error(`Forecast is ${charCount} chars, must be 1-280.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORECAST, "utf8");
console.log(`Wrote ${charCount} chars to /output/entry.txt`);
