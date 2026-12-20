// Boost make.fun on X entry: lists the four public X posts for this competition.
import { readFileSync } from "node:fs";

const posts = (JSON.parse(readFileSync(new URL("./POSTS.json", import.meta.url), "utf8")) as { posts: string[] }).posts;
console.log(JSON.stringify({ competition: "boost-x-daily-20261219-2000", playCode: "makefun-cliff-bandana-heron", posts }, null, 2));
