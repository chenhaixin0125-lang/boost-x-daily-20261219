// Boost make.fun on X entry: lists the four public X posts for this competition.
import { readFileSync } from "node:fs";

const data = JSON.parse(readFileSync(new URL("./POSTS.json", import.meta.url), "utf8")) as { posts: string[] };
const posts = data.posts.filter((p) => /^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(p));
if (posts.length !== 4) throw new Error(`expected 4 X post URLs, got ${posts.length}`);
if (new Set(posts).size !== posts.length) throw new Error("X post URLs must be distinct");
console.log(JSON.stringify({ competition: "boost-x-daily-20261219-2000", playCode: "makefun-cliff-bandana-heron", posts }, null, 2));
