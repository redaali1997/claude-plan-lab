// Prints a short fingerprint of the lab so you can see what /rewind restored.
// Usage: npm run state
import { execSync } from "node:child_process";
import { existsSync } from "node:fs";

const sh = (cmd) => {
  try {
    return execSync(cmd, { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
  } catch (e) {
    return (e.stdout ?? "") + (e.stderr ?? "");
  }
};

const changed = sh("git status --porcelain")
  .split("\n")
  .filter((l) => l.trim() && !l.endsWith("PROMPTS.md"));

const tests = sh("npx vitest run").match(/Tests\s+(.+?)\n/)?.[1]?.trim() ?? "could not run";

const rows = [
  ["REQUEST.md in root", existsSync("REQUEST.md") ? "yes" : "NO"],
  ["FEATURE.md in root", existsSync("FEATURE.md") ? "yes" : "NO"],
  ["npm test", tests],
  ["changed files", changed.length ? String(changed.length) : "0"],
];
for (const [k, v] of rows) console.log(k.padEnd(20) + v);
for (const l of changed) console.log("  " + l);
console.log(changed.length === 0 ? "\nCLEAN: same as the last commit" : "\nDIRTY: not the same as the last commit");
