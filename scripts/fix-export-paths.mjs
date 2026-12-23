// Runs after "next build".
// On Windows, Next.js saves its page prefetch files inside folders:
//   out/about/__next.about/__PAGE__.txt
// but the browser asks for dots instead of folders:
//   out/about/__next.about.__PAGE__.txt
// This moves them to the right name. On Linux there is nothing to move.
import { existsSync, readdirSync, renameSync, rmSync } from "node:fs";
import path from "node:path";

const outDir = "out";

function flatten(folder, targetPrefix) {
  for (const entry of readdirSync(folder, { withFileTypes: true })) {
    const from = path.join(folder, entry.name);
    const to = `${targetPrefix}.${entry.name}`;
    if (entry.isDirectory()) flatten(from, to);
    else renameSync(from, to);
  }
  rmSync(folder, { recursive: true });
}

function fixFolder(folder) {
  for (const entry of readdirSync(folder, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const fullPath = path.join(folder, entry.name);
    if (entry.name.startsWith("__next.")) flatten(fullPath, fullPath);
    else fixFolder(fullPath);
  }
}

if (existsSync(outDir)) fixFolder(outDir);
