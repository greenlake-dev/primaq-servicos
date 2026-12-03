import { cp, mkdir, readdir, rm, stat, writeFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
process.chdir(root);

// Validate the browser modules before replacing the previous build.
await stat('index.html');
for (const file of await readdir('assets')) {
  if (file.endsWith('.js')) execFileSync(process.execPath, ['--check', `assets/${file}`], { stdio: 'inherit' });
}

await rm('dist', { recursive: true, force: true });
await mkdir('dist/assets', { recursive: true });
await cp('index.html', 'dist/index.html');
await cp('assets', 'dist/assets', {
  recursive: true,
  filter: source => !source.endsWith('tailwind.css'),
});
// Review evidence (screenshots and recordings) stays in the repository, not in the published site.
await cp('docs', 'dist/docs', { recursive: true, filter: source => !/(^|[\\/])docs[\\/]ux[\\/]evidencias/.test(source) }).catch(error => {
  if (error.code !== 'ENOENT') throw error;
});
execFileSync(process.execPath, [
  'node_modules/@tailwindcss/cli/dist/index.mjs',
  '-i', 'assets/tailwind.css',
  '-o', 'dist/assets/tailwind.css',
  '--minify',
], { stdio: 'inherit' });
await writeFile('dist/.nojekyll', '');
console.log('Build concluído em dist/.');
