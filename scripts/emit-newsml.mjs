import console from 'node:console';
import { readFileSync } from 'node:fs';
import process from 'node:process';
import { marked } from 'marked';
import { parse } from 'yaml';
import { emitNewsml, loadMarkdownPosts, validateOutput } from 'newsmlg2';

const spoke = parse(readFileSync('spoke.yaml', 'utf8'));
const posts = loadMarkdownPosts({ contentDir: spoke.contentDir }).map((post) => ({
  ...post,
  canonical: `${spoke.base.replace(/\/$/, '')}/${spoke.postsPath ?? 'blog'}/${post.date}-${post.slug}/`,
}));
const count = emitNewsml({
  spoke,
  posts,
  outDir: spoke.outDir,
  renderBody: (md) => marked.parse(md, { async: false }),
});

const errors = validateOutput(spoke.outDir);
if (errors.length > 0) {
  for (const err of errors) console.error(err);
  process.exit(1);
}

console.log(`Emitted ${count} NewsML-G2 item(s) to ${spoke.outDir}`);
