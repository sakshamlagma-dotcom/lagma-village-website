import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

test("creator page links to the Instagram profile in its structured data", async () => {
  const html = await readFile(path.join(root, "creator.html"), "utf8");
  const instagramUrl = "https://www.instagram.com/saksham_6174/";
  const jsonLd = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);

  assert.ok(jsonLd);
  assert.ok(JSON.parse(jsonLd[1]).mainEntity.sameAs.includes(instagramUrl));
  assert.ok(html.includes(`href="${instagramUrl}"`));
  assert.match(html, /@saksham_6174/);
  assert.doesNotMatch(html, /saksham_6147/);
});
