import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { build } from "esbuild";

test("12YIL Group app builds", async () => {
  const result = await build({ entryPoints: ["src/App.jsx"], bundle: true, write: false, platform: "browser", loader: { ".css": "empty" } });
  assert.ok(result.outputFiles[0].text.length > 1000);
});

test("contains all business fields and no top navigation", async () => {
  const source = await readFile("src/App.jsx", "utf8");
  for (const text of ["Nakliye", "Web · Digital", "Yatırım", "Gayrimenkul", "İnşaat", "Gıda Sanayii", "REFERANSLAR"]) assert.ok(source.includes(text));
  assert.ok(!source.includes("primary-navigation"));
});

test("contains Turkish, German and English content", async () => {
  const source = await readFile("src/App.jsx", "utf8");
  for (const text of ["Birlikte", "Gemeinsam", "Together,"]) assert.ok(source.includes(text));
  for (const code of ["tr", "de", "en"]) assert.ok(source.includes(`'${code}'`));
});

test("uses black and silver styling", async () => {
  const css = await readFile("src/group.css", "utf8");
  assert.ok(css.includes("#050505"));
  assert.ok(css.includes("--silver"));
});
