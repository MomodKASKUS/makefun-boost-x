// Entry for make.fun boost-x-daily-20261213-2000, entered as @0xzan.
// The four quote posts live in POSTS.json; this program validates them and
// writes them to the grader output folder.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const postsPath = new URL("./POSTS.json", import.meta.url);
const data = JSON.parse(readFileSync(postsPath, "utf8"));
const posts: string[] = data.posts;

if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  throw new Error("POSTS.json must list 1 to 4 posts");
}
const pattern = /^https:\/\/(x\.com|twitter\.com)\/([A-Za-z0-9_]+)\/status\/(\d+)$/;
const handles = new Set<string>();
for (const post of posts) {
  const match = pattern.exec(post);
  if (!match) throw new Error(`not an X post URL: ${post}`);
  handles.add(match[2].toLowerCase());
}
if (handles.size !== 1) {
  throw new Error("all posts must be by one X account");
}
if (new Set(posts).size !== posts.length) {
  throw new Error("posts must be distinct");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, JSON.stringify({ posts }, null, 2) + "\n");
console.log(`wrote ${posts.length} posts`);
