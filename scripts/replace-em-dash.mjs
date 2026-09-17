import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const exts = new Set([".ts", ".tsx", ".js", ".mjs", ".css", ".html", ".svg"]);
const skipDirs = new Set(["node_modules", "dist", ".git", ".claude", "public/img", "public/media"]);

const shouldSkip = (filePath) => {
  const rel = path.relative(root, filePath);
  return [...skipDirs].some((dir) => rel.startsWith(dir + path.sep) || rel === dir);
};

const walk = (dir, out = []) => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith(".")) continue;
    const full = path.join(dir, entry.name);
    if (shouldSkip(full)) continue;
    if (entry.isDirectory()) walk(full, out);
    else if (exts.has(path.extname(entry.name))) out.push(full);
  }
  return out;
};

const replacements = [
  { from: " – ", to: " – " },
  { from: "-", to: "-" },
];

const apply = (text) => {
  let updated = text;
  for (const rule of replacements) updated = updated.split(rule.from).join(rule.to);
  return updated;
};

const files = walk(root);
let touched = 0;
let totalReplacements = 0;
for (const file of files) {
  const original = fs.readFileSync(file, "utf8");
  const updated = apply(original);
  if (updated !== original) {
    const count = (original.match(/-/g) || []).length;
    fs.writeFileSync(file, updated);
    touched += 1;
    totalReplacements += count;
    console.log(`- ${path.relative(root, file)}: ${count} em-dash(es)`);
  }
}
console.log(`\nProcessed ${files.length} files. Updated ${touched}, replaced ${totalReplacements} em-dashes.`);
