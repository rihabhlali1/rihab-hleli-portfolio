import { readFile, writeFile, mkdir, copyFile } from 'node:fs/promises';
import { stripTypeScriptTypes } from 'node:module';
await mkdir('dist/assets', { recursive: true });
for (const file of ['index.html','styles.css']) await copyFile(file, 'dist/'+file);
for (const file of ['portrait.webp','favicon.svg']) await copyFile(file, 'dist/assets/'+file);
const source = await readFile('app.ts', 'utf8');
await writeFile('dist/app.js', stripTypeScriptTypes(source, {mode:'strip'}));
console.log('Built static portfolio in dist/');
