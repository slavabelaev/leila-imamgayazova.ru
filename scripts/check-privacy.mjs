import { readdir, readFile } from "node:fs/promises";
import { join, extname } from "node:path";
import { execFileSync } from "node:child_process";

const root = new URL("..", import.meta.url).pathname;
const textExt = new Set([".md", ".html", ".js", ".mjs", ".cjs", ".css", ".json", ".yml", ".yaml", ".txt", ".svg", ".xml"]);

function tracked() {
  try {
    return execFileSync("git", ["ls-files", "-z"], { cwd: root, encoding: "buffer" })
      .toString("utf8")
      .split("\0")
      .filter(Boolean);
  } catch {
    return [];
  }
}

async function walk(dir, acc = []) {
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.name === ".git" || entry.name === "node_modules") continue;
    const path = join(dir, entry.name);
    if (entry.isDirectory()) await walk(path, acc);
    else acc.push(path.slice(root.length));
  }
  return acc;
}

const failures = [];
const files = tracked().length ? tracked() : await walk(root);

const banned = [
  /дата рождения/i,
  /\bснилс\b/i,
  /\bинн\b/i,
  /паспорт/i,
  /13 января 2026/i,
  /hero-portrait_6aba/,
  /slit-lamp_b983/
];

for (const file of files) {
  if (file.startsWith("private/") || file.endsWith(".env")) {
    failures.push(`${file}: private file is tracked`);
  }
  if (/\.(pdf)$/i.test(file)) failures.push(`${file}: PDF is not allowed`);
  let buf;
  try {
    buf = await readFile(join(root, file));
  } catch {
    continue;
  }
  if (!textExt.has(extname(file))) continue;
  if (file === "scripts/check-privacy.mjs") continue;
  const text = buf.toString("utf8");
  for (const pattern of banned) {
    if (pattern.test(text)) failures.push(`${file}: forbidden content ${pattern}`);
  }
}

if (failures.length) {
  console.error(failures.join("\n"));
  process.exit(1);
}
console.log(`privacy check ok (${files.length} files)`);
