import assert from "node:assert/strict";

const base = process.env.TEST_BASE_URL ?? "http://localhost:3100";

async function get(path, expectedType) {
  const response = await fetch(new URL(path, base));
  assert.equal(response.status, 200, path);
  assert.ok(response.headers.get("content-type")?.includes(expectedType), path);
  console.log("OK", path);
  return response;
}

const homepage = await (await get("/", "text/html")).text();
assert.match(homepage, /I build software that/);
assert.match(homepage, /Seeking a 2027 UK placement/);
assert.match(homepage, /property="og:image"/);
assert.match(homepage, /application\/ld\+json/);
assert.doesNotMatch(homepage, /href="#"|yourhandle|A short description of this project/);
const projectPaths = [
  "task-manager",
  "cafe-finder",
  "danai-motors",
  "cityride-lite",
  "opswatch",
  "solarbright",
];
for (const slug of projectPaths) {
  assert.ok(homepage.includes(`href="/projects/${slug}"`), slug);
  const project = await (await get(`/projects/${slug}`, "text/html")).text();
  assert.match(project, /The problem/);
  assert.match(project, /My contribution/);
  assert.match(project, /Project status/);
}
for (const section of ["start", "work", "skills", "about", "lab", "contact"]) {
  assert.ok(homepage.includes(`id="${section}"`), section);
}
const robots = await (await get("/robots.txt", "text/plain")).text();
assert.match(robots, /Sitemap:/);
const sitemap = await (await get("/sitemap.xml", "xml")).text();
for (const slug of projectPaths) assert.ok(sitemap.includes(`/projects/${slug}`));
await get("/opengraph-image", "image/png");
assert.match(homepage, /href="\/Eugene_Mahaso_CV.pdf"/);
const cv = await get("/Eugene_Mahaso_CV.pdf", "application/pdf");
assert.equal(Buffer.from(await cv.arrayBuffer()).subarray(0, 4).toString(), "%PDF");
for (const file of ["avatar-still", "avatar-wave", "task-manager", "solarbright", "danai-motors"]) {
  await get(`/${file}.webp`, "image/webp");
}
console.log("All portfolio smoke checks passed.");
