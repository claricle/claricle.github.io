import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { validateOutput } from 'newsmlg2';
import { parse } from 'yaml';
import { describe, expect, it } from 'vitest';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const spoke = parse(readFileSync(resolve(root, 'spoke.yaml'), 'utf8')) as {
  base: string;
  contentDir: string;
  outDir: string;
};
const outDir = resolve(root, spoke.outDir);
const contentDir = resolve(root, spoke.contentDir);

function snapshotTree(dir: string, prefix = ''): Map<string, Buffer> {
  const files = new Map<string, Buffer>();
  for (const entry of readdirSync(dir, { withFileTypes: true }).sort((a, b) =>
    a.name.localeCompare(b.name)
  )) {
    const rel = prefix ? `${prefix}/${entry.name}` : entry.name;
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      for (const [k, v] of snapshotTree(full, rel)) files.set(k, v);
    } else {
      files.set(rel, readFileSync(full));
    }
  }
  return files;
}

describe('newsmlg2 spoke feed', () => {
  execFileSync('npm', ['run', 'build'], {
    cwd: root,
    encoding: 'utf-8',
    stdio: ['ignore', 'pipe', 'pipe'],
    timeout: 180_000,
  });

  const datedPosts = readdirSync(contentDir)
    .filter((f) => /^\d{4}-\d{2}-\d{2}-.*\.md$/.test(f))
    .map((f) => f.replace(/\.md$/, ''))
    .sort();

  it('passes validateOutput with no errors', () => {
    expect(validateOutput(outDir)).toEqual([]);
  });

  it('emits one article package and one <newsItem> per dated post', () => {
    expect(datedPosts.length).toBeGreaterThan(0);

    const indexXml = readFileSync(join(outDir, 'newsml.xml'), 'utf-8');
    const items = indexXml.match(/<newsItem\b/g) ?? [];
    expect(items).toHaveLength(datedPosts.length);

    for (const id of datedPosts) {
      expect(existsSync(join(outDir, 'articles', id, 'newsml.xml'))).toBe(true);
      expect(existsSync(join(outDir, 'articles', id, 'body.md'))).toBe(true);
    }
  });

  it('emits canonicals matching https://www.claricle.org/blog/<date>-<slug>/ and built pages', () => {
    const indexXml = readFileSync(join(outDir, 'newsml.xml'), 'utf-8');
    const canonicals = Array.from(
      indexXml.matchAll(/<link\s+rel="irel:canonical"\s+href="([^"]+)"/g),
      (m) => m[1]
    );
    expect(canonicals).toHaveLength(datedPosts.length);

    for (const id of datedPosts) {
      const expectedCanonical = `${spoke.base}/blog/${id}/`;
      expect(canonicals).toContain(expectedCanonical);
      expect(
        existsSync(resolve(root, 'dist', 'blog', id, 'index.html'))
      ).toBe(true);
    }
  });

  it('preserves redirects for old undated /blog/<slug> URLs', () => {
    for (const id of datedPosts) {
      const slug = id.slice(11);
      const redirectHtml = resolve(root, 'dist', 'blog', slug, 'index.html');
      expect(existsSync(redirectHtml)).toBe(true);
      const html = readFileSync(redirectHtml, 'utf-8');
      expect(html).toContain(`/blog/${id}/`);
    }
  });

  it('produces byte-identical output on re-emit', () => {
    const first = snapshotTree(outDir);
    execFileSync('node', ['scripts/emit-newsml.mjs'], {
      cwd: root,
      encoding: 'utf-8',
      stdio: ['ignore', 'pipe', 'pipe'],
      timeout: 60_000,
    });
    const second = snapshotTree(outDir);

    expect(Array.from(second.keys())).toEqual(Array.from(first.keys()));
    for (const [path, bytes] of first) {
      expect(second.get(path)?.equals(bytes), `${path} changed on re-emit`).toBe(
        true
      );
    }
  });
});
