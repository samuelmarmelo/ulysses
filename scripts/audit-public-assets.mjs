import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const files = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if ([".git", "node_modules", "dist"].includes(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (/\.(html|css|ts|tsx|js|mjs)$/.test(entry.name)) files.push(full);
  }
}
walk(root);
const refs = new Set();
for (const file of files) {
  const text = fs.readFileSync(file, "utf8");
  for (const match of text.matchAll(/(?:src|href|url)=["'`]([^"'`]+)|url\((["']?)([^)"']+)\2\)/g)) {
    const value = match[1] ?? match[3];
    if (value?.startsWith("/")) refs.add(value.split("?")[0].split("#")[0]);
  }
}
const missing = [...refs]
  .filter((ref) => !ref.startsWith("//") && !ref.startsWith("/api/"))
  .filter((ref) => !fs.existsSync(path.join(root, ref.slice(1))))
  .sort();
console.log(JSON.stringify({ checkedFiles: files.length, absoluteReferences: refs.size, missing }, null, 2));
process.exitCode = missing.length ? 1 : 0;
