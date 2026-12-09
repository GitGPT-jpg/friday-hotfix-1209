import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

// Friday 5 PM hotfix commit subject: name what broke, say it is fixed,
// keep it short enough to read at a glance in the log. Sharpened twice:
// "stop" reads like a wish, so use the action actually taken at 5pm --
// revert the deploy -- and let the hour carry the wit.
const line = "fix(checkout): revert the 5pm deploy that double-charged cards";

if (line.length > 100) {
  throw new Error(`Entry too long: ${line.length} chars (limit 100)`);
}

writeFileSync(join(outDir, "entry.txt"), line, "utf8");
