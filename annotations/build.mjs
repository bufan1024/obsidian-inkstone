import { readFile, writeFile, mkdir, copyFile } from 'node:fs/promises';

const themePath = new URL('../theme.css', import.meta.url);
const theme = await readFile(themePath, 'utf8');
const start = '/* INKSTONE_ANNOTATIONS_START */';
const end = '/* INKSTONE_ANNOTATIONS_END */';
if (theme.split(start).length !== 2 || theme.split(end).length !== 2 || theme.indexOf(start) > theme.indexOf(end)) {
  throw new Error('Expected one paired Inkstone annotation style block in theme.css');
}

await import('./bundle.mjs');
const markings = await readFile(new URL('./src/markings.css', import.meta.url), 'utf8');
await writeFile(themePath, theme.slice(0, theme.indexOf(start)) + start + '\n' + markings + '\n' + theme.slice(theme.indexOf(end)));
await mkdir(new URL('./examples/', import.meta.url), { recursive: true });
for (const name of ['划线与备注示例.md', 'annotating-a-note.md']) {
  await copyFile(new URL('../examples/' + name, import.meta.url), new URL('./examples/' + name, import.meta.url));
}
console.log('Built the dependency-free plugin and shared annotation styles.');
