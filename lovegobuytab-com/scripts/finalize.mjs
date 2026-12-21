import { build } from "esbuild";
import { mkdir } from "node:fs/promises";
await build({
  entryPoints: ["dist/server/entry.mjs"],
  outfile: "dist/server/index.js",
  bundle: true,
  format: "esm",
  platform: "neutral",
  mainFields: ["module", "main"],
  conditions: ["worker", "browser"],
  target: "es2022",
  external: ["node:*"],
  minify: true,
});
await mkdir("dist/client", { recursive: true });

// Wrap only the server entry point. Keep all original application routes intact.
const fieldFiles = await import('node:fs/promises');
await fieldFiles.rename('dist/server/index.js','dist/server/application.mjs');
await fieldFiles.copyFile('scripts/field-notes.mjs','dist/server/field-notes.mjs');
await fieldFiles.writeFile('dist/server/index.js', [
  'import application from "./application.mjs";',
  'import { withFieldNotes } from "./field-notes.mjs";',
  'export * from "./application.mjs";',
  'export default withFieldNotes(application);',
].join('\n'));
