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

test("creator projects are ordered and link to their live websites in new tabs", async () => {
  const html = await readFile(path.join(root, "creator.html"), "utf8");
  const projectStart = html.indexOf('<section class="section" id="projects">');
  const projectEnd = html.indexOf('<section class="section" id="skills">', projectStart);
  const projects = html.slice(projectStart, projectEnd);
  const projectUrls = [
    "https://lagma.online/",
    "https://saharsanews.online/",
    "https://chessnova-lagma.web.app/",
  ];

  assert.ok(projectStart >= 0);
  assert.ok(projectEnd > projectStart);
  let lastProjectIndex = -1;
  for (const url of projectUrls) {
    const link = `href="${url}" target="_blank" rel="noopener noreferrer"`;
    const projectIndex = projects.indexOf(link);
    assert.ok(projectIndex > lastProjectIndex, `${url} should be in project order`);
    assert.ok(projects.includes(`${link}>Visit Website`), `${url} should have a Visit Website button`);
    lastProjectIndex = projectIndex;
  }
  assert.ok(projects.includes('href="#icon-newspaper"'));
  assert.ok(projects.includes('href="#icon-chess-knight"'));
});
