import fs from 'fs';
import path from 'path';

const mods = new Set();

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === '.git' || entry.name === 'node_modules') continue;
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(fullPath);
      continue;
    }
    if (!/\.(ts|tsx)$/.test(entry.name)) continue;
    const source = fs.readFileSync(fullPath, 'utf8');
    for (const match of source.matchAll(/from\s+['"]([^'"]+)['"]/g)) {
      mods.add(match[1]);
    }
    for (const match of source.matchAll(/import\s+['"]([^'"]+)['"]/g)) {
      mods.add(match[1]);
    }
  }
}

walk('.');

for (const mod of [...mods].sort()) {
  console.log(mod);
}
