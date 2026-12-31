import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const isDraft = args.includes("--draft");
const title = args.filter(a => a !== "--draft").join(" ").trim();

if (!title) {
  console.error('Usage: npm run new -- "Post Title" [--draft]');
  process.exit(1);
}

const slug = title
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, "-")
  .replace(/^-|-$/g, "");

const filePath = path.join("src/content/posts", `${slug}.md`);

if (fs.existsSync(filePath)) {
  console.error(`Error: ${filePath} already exists.`);
  process.exit(1);
}

const now = new Date().toISOString();
const content = `---
title: "${title.replace(/"/g, '\\"')}"
pubDatetime: ${now}
description: ""
tags:
  - "music"
${isDraft ? "draft: true\n" : ""}---

`;

fs.writeFileSync(filePath, content, "utf8");
console.log(`Created ${filePath}`);
