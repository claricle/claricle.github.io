import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import { afterAll, describe, expect, it } from 'vitest';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

function run(cmd: string, args: string[], opts: { cwd: string }) {
  try {
    const stdout = execFileSync(cmd, args, {
      cwd: opts.cwd,
      encoding: 'utf-8',
      stdio: ['ignore', 'pipe', 'pipe'],
      timeout: 180_000,
    });
    return { ok: true as const, stdout, stderr: '' };
  } catch (err) {
    const e = err as { stdout?: string; stderr?: string; message: string };
    return {
      ok: false as const,
      stdout: e.stdout ?? '',
      stderr: e.stderr ?? e.message,
    };
  }
}

describe('astro build', () => {
  const result = run('npm', ['run', 'build'], { cwd: root });

  it('exits successfully', () => {
    if (!result.ok) {
      console.error('--- stdout ---\n' + result.stdout);
      console.error('--- stderr ---\n' + result.stderr);
    }
    expect(result.ok).toBe(true);
  });

  it('emits dist/index.html', () => {
    expect(existsSync(resolve(root, 'dist', 'index.html'))).toBe(true);
  });

  it('emits the projects page', () => {
    expect(existsSync(resolve(root, 'dist', 'projects', 'index.html'))).toBe(true);
  });

  it('emits the about page', () => {
    expect(existsSync(resolve(root, 'dist', 'about', 'index.html'))).toBe(true);
  });

  it('emits the blog index', () => {
    expect(existsSync(resolve(root, 'dist', 'blog', 'index.html'))).toBe(true);
  });

  it('emits BlogPosting and BreadcrumbList JSON-LD on every blog article', () => {
    const slugs = [
      '2026-10-13-rendering-diagrams-with-sirena',
      '2027-01-01-year-in-review',
    ];
    for (const slug of slugs) {
      const html = readFileSync(
        resolve(root, 'dist', 'blog', slug, 'index.html'),
        'utf-8'
      );
      const scripts = [
        ...html.matchAll(
          /<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/g
        ),
      ];
      expect(scripts.length, `${slug}: ld+json script count`).toBe(1);
      const data = JSON.parse(scripts[0][1]) as Record<string, unknown>[];
      expect(Array.isArray(data)).toBe(true);
      const article = data.find((item) => item['@type'] === 'BlogPosting');
      const breadcrumb = data.find((item) => item['@type'] === 'BreadcrumbList');
      expect(article, `${slug}: BlogPosting`).toBeTruthy();
      expect(breadcrumb, `${slug}: BreadcrumbList`).toBeTruthy();
      expect(article?.datePublished).toMatch(
        /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/
      );
      expect(article?.author).toBeTruthy();
      expect(article?.publisher).toBeTruthy();
      expect(article?.image).toBeTruthy();
      expect(article?.mainEntityOfPage).toBeTruthy();
      expect(article?.headline).toBeTruthy();
      expect(article?.description).toBeTruthy();
      const items = (breadcrumb as { itemListElement: unknown[] }).itemListElement;
      expect(items.length).toBeGreaterThanOrEqual(3);
    }
  });

  it('addresses the reader in the flagged New Year post', () => {
    const html = readFileSync(
      resolve(root, 'dist', 'blog', '2027-01-01-year-in-review', 'index.html'),
      'utf-8'
    );
    expect(html).toMatch(/\b(you|your|we|our)\b/i);
  });

  it('copies the OG logo PNG to dist', () => {
    expect(
      existsSync(resolve(root, 'dist', 'logo-claricle_icon-light.png'))
    ).toBe(true);
  });

  afterAll(() => {
    // Free up the dist folder between test runs in watch mode if needed.
  });
});
