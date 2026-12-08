import { readFileSync } from "node:fs";

const layout = readFileSync("src/app/layout.tsx", "utf8");
const banner = readFileSync("src/components/CookieBanner.tsx", "utf8");
const gaId = "G-CQ9QTNBS0C";

if (!layout.includes(gaId)) {
  console.error(`[ga-guard] FAIL: missing ${gaId}`);
  process.exit(1);
}

if (!/analytics_storage\s*:\s*_c\s*===\s*'rejected'\s*\?\s*'denied'\s*:\s*'granted'/.test(layout)) {
  console.error("[ga-guard] FAIL: Analytics must be granted by default (opt-out rule).");
  process.exit(1);
}

if (!banner.includes('window.gtag?.("consent", "update"')) {
  console.error("[ga-guard] FAIL: Cookie banner must update Google consent after the visitor chooses.");
  process.exit(1);
}

console.log(`[ga-guard] OK — ${gaId} uses opt-out consent default.`);
