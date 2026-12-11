import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { build } from "esbuild";

test("KAN Group app builds", async () => {
  const result = await build({ entryPoints: ["src/App.jsx"], bundle: true, write: false, platform: "browser", loader: { ".css": "empty" } });
  assert.ok(result.outputFiles[0].text.length > 1000);
});

test("contains all sectors, the corporate copy and no old brand", async () => {
  const source = await readFile("src/App.jsx", "utf8");
  for (const text of ["İnşaat", "Gayrimenkul", "Enerji", "Dijital Teknolojiler", "Gastronomi", "Uluslararası Ticaret", "Nakliye · İthalat-İhracat", "KURUMSAL", "Bugünün yatırımları, yarının değerleri.", "© 2027 KAN Group"]) assert.ok(source.includes(text), text);
  assert.ok(!/12YIL/i.test(source));
});

test("contains Turkish, German and English content", async () => {
  const source = await readFile("src/App.jsx", "utf8");
  for (const text of ["Stratejik yatırımlar.", "Strategische Investitionen.", "Strategic investments."]) assert.ok(source.includes(text), text);
  for (const code of ["tr", "de", "en"]) assert.ok(source.includes(`'${code}'`));
});

test("every sector has its own page slug", async () => {
  const source = await readFile("src/App.jsx", "utf8");
  for (const slug of ["insaat", "gayrimenkul", "enerji", "dijital-teknolojiler", "gastronomi", "uluslararasi-ticaret"]) assert.ok(source.includes(`slug: "${slug}"`), slug);
});

test("uses black and silver styling", async () => {
  const css = await readFile("src/group.css", "utf8");
  assert.ok(css.includes("#050505"));
  assert.ok(css.includes("--silver"));
});
