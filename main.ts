import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Emoji for Your Wallet Today — u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9
// The wallet today: bleeding. One drop of blood says it all —
// the portfolio is red, the money is leaking, and every trader
// knows exactly what "bleeding" means. No words needed.
// Exactly one emoji, plus a trailing newline, and nothing else.
const emoji = "🩸";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), emoji + "\n", "utf8");
