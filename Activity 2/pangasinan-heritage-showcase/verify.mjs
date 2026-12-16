import assert from "node:assert/strict";
import { createServer } from "node:http";
import { readFile, readdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

const base = "/MIT-DRIVE/Activity%202/generated_site/";
const root = fileURLToPath(new URL("../generated_site/", import.meta.url));
const files = await readdir(root, { recursive: true, withFileTypes: true });
const entries = new Map(
  files
    .filter((f) => f.isFile())
    .map((f) => {
      const path = join(f.parentPath, f.name);
      return [
        decodeURI(base) + path.slice(root.length).replaceAll("\\", "/"),
        path,
      ];
    }),
);
const server = createServer(async (req, res) => {
  const name = decodeURI(req.url === base ? base + "index.html" : req.url);
  if (!entries.has(name)) return res.writeHead(404).end();
  try {
    res.end(await readFile(entries.get(name)));
  } catch {
    res.writeHead(500).end();
  }
});
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
async function check(path) {
  assert(path.startsWith(base), path);
  const response = await fetch(
    `http://127.0.0.1:${server.address().port}${path}`,
    { redirect: "error" },
  );
  const body = Buffer.from(await response.arrayBuffer());
  console.log(response.status, path, body.length, "bytes");
  assert.equal(response.status, 200);
  assert(body.length);
  return body;
}
try {
  const html = (await check(base)).toString();
  assert(
    html.length > 3000 &&
      !html.includes("Activity 2/") &&
      !html.includes("%2520"),
  );
  for (const s of [
    "Hundred Islands",
    "Cape Bolinao Lighthouse",
    "Balungao Hot Spring",
    "Our heritage",
    'lang="en"',
    "<style>",
  ])
    assert(html.includes(s), s);
  const refs = new Set();
  for (const [, url] of html.matchAll(/(?:src|href|srcset)="([^"]+)"/g)) {
    if (url.startsWith("#")) assert(html.includes(`id="${url.slice(1)}"`), url);
    else if (!url.startsWith("https://")) {
      for (const candidate of url.split(",")) {
        refs.add(candidate.trim().split(/\s+/)[0]);
      }
    }
  }
  assert(refs.size >= 5);
  for (const tag of html.matchAll(/<img [^>]+>/g))
    assert(/alt="[^"]+"/.test(tag[0]));
  console.log(
    "HTML asset references:",
    refs.size,
    "including",
    [...refs].filter((r) => r.includes("/_nuxt/")).length,
    "_nuxt",
  );
  for (const file of entries.keys()) refs.add(encodeURI(file));
  let size = 0;
  for (const path of refs) size += (await check(path)).length;
  console.log(
    entries.size,
    "files;",
    size,
    "bytes. All local requests passed.",
  );
} finally {
  server.close();
}
