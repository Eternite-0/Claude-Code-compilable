import fs from 'fs';
import path from 'path';

const exts = ['', '.ts', '.tsx', '.js', '.jsx', '.mjs', '.cjs', '.md', '.json'];
const missing = [];

function existsTarget(base) {
  for (const ext of exts) {
    const file = `${base}${ext}`;
    if (fs.existsSync(file) && fs.statSync(file).isFile()) return true;
  }
  for (const ext of exts) {
    const file = path.join(base, `index${ext}`);
    if (fs.existsSync(file) && fs.statSync(file).isFile()) return true;
  }
  return false;
}

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (
      entry.name === '.git' ||
      entry.name === 'node_modules' ||
      entry.name === '.codex' ||
      entry.name.startsWith('.')
    ) {
      continue;
    }
    const fullPath = path.join(dir, entry.name);
    if (entry.isSymbolicLink()) continue;
    if (entry.isDirectory()) {
      walk(fullPath);
      continue;
    }
    if (!/\.(ts|tsx|js|jsx|mjs|cjs)$/.test(entry.name)) continue;
    const source = fs.readFileSync(fullPath, 'utf8');
    for (const re of [
      /from\s+['"]([^'"]+)['"]/g,
      /import\s+['"]([^'"]+)['"]/g,
      /require\(\s*['"]([^'"]+)['"]\s*\)/g,
    ]) {
      for (const match of source.matchAll(re)) {
        const spec = match[1];
        if (!spec.startsWith('.')) continue;
        const base = path.resolve(path.dirname(fullPath), spec);
        if (!existsTarget(base)) {
          missing.push(`${fullPath} -> ${spec}`);
        }
      }
    }
  }
}

for (const dir of [
  'assistant',
  'bootstrap',
  'bridge',
  'buddy',
  'cli',
  'commands',
  'components',
  'constants',
  'context',
  'coordinator',
  'entrypoints',
  'hooks',
  'ink',
  'keybindings',
  'memdir',
  'migrations',
  'native-ts',
  'outputStyles',
  'plugins',
  'query',
  'remote',
  'schemas',
  'screens',
  'server',
  'services',
  'skills',
  'state',
  'tasks',
  'tools',
  'types',
  'upstreamproxy',
  'utils',
  'vim',
  'voice',
  '.',
]) {
  if (fs.existsSync(dir)) walk(dir);
}

for (const item of [...new Set(missing)].sort()) {
  console.log(item);
}
