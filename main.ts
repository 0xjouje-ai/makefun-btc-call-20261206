// Bitcoin Price Tomorrow: One Number, One Reason
// One exact Bitcoin price call for the Binance BTC/USDT daily close at
// 00:00 UTC on 2026-12-07 (the day after the entry deadline), plus one
// sentence of reasoning. The call is baked in: the program runs with no
// network, so it writes the price decided at build time from the live
// market on 2026-12-05.

import { mkdirSync, writeFileSync } from "node:fs";

// Live market at build time (2026-12-05 ~19:10 UTC, CoinGecko):
// BTC $43,348, down 12.4% in 24h; daily closes $59,632 (Dec 2) ->
// $58,890 (Dec 3) -> $52,885 (Dec 4) -> $45,365 (Dec 5).
// A three-day liquidation cascade from $59,600 to $43,300.
const ENTRY =
  "$41,900 — Bitcoin's three-day slide from $59,600 stalls at the $40,000 round-number floor, and weekend short-covering lifts the close back toward the $42,000 breakdown level.";

// The gate requires 1 to 280 characters of UTF-8 text; refuse to write
// anything outside it rather than submit an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 280 || ENTRY.trim().length === 0) {
  throw new Error(`Entry is ${ENTRY.length} characters; the gate needs 1-280.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
console.log(ENTRY);
