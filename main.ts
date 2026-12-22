import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const root = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const postsPath = join(root, "POSTS.json");

const parsed = JSON.parse(readFileSync(postsPath, "utf8"));
if (!Array.isArray(parsed.posts) || parsed.posts.length < 1 || parsed.posts.length > 4) {
  throw new Error("POSTS.json must list between 1 and 4 posts");
}
for (const post of parsed.posts) {
  if (!/^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(post)) {
    throw new Error(`Bad post address: ${post}`);
  }
}

if (new Set(parsed.posts).size !== parsed.posts.length) {
  throw new Error("POSTS.json lists a post twice");
}

mkdirSync(outDir, { recursive: true });
copyFileSync(postsPath, join(outDir, "POSTS.json"));
console.log(`Wrote ${parsed.posts.length} posts to POSTS.json`);
