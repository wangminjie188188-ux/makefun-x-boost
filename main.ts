// Prints the four X post URLs entered for the make.fun boost bounty.
// POSTS.json sits next to this file in the repository root.
import { readFileSync } from "node:fs";

const posts: string[] = JSON.parse(
  readFileSync(new URL("./POSTS.json", import.meta.url), "utf8"),
);

for (const url of posts) console.log(url);
