// @ts-check
import { defineConfig } from 'astro/config';
import externalNofollow from './src/lib/rehype-external-nofollow.mjs';

/**
 * Trailing-slash canonicalisation: Cloudflare's asset handler answers /path/ with a
 * 307. Emit explicit 301 rules for every built page instead, so the canonical form
 * is a permanent redirect and the redirect is not re-evaluated by the asset layer.
 */
function trailingSlash301() {
  return {
    name: 'trailing-slash-301',
    hooks: {
      'astro:build:done': async ({ dir, pages }) => {
        const fs = await import('node:fs');
        const file = new URL('_redirects', dir);
        let existing = '';
        try {
          existing = fs.readFileSync(file, 'utf8');
        } catch {}
        const rules = new Set(
          existing.split('\n').map((l) => l.trim()).filter(Boolean)
        );
        const seen = new Set();
        for (const page of pages) {
          const rawPath = String(page.pathname || "/");
          const pathname = rawPath.startsWith("/") ? rawPath : "/" + rawPath;
          if (/\.(xml|json|txt|pdf|png|webp|svg|ico|jpg)$/i.test(pathname)) continue;
          const clean = pathname.replace(/\/+$/, '') || '/';
          if (clean === '/' || seen.has(clean)) continue;
          seen.add(clean);
          rules.add(`${clean}/ ${clean} 301`);
          rules.add(`${clean}/index.html ${clean} 301`);
        }
        rules.add('/index.html / 301');
        fs.writeFileSync(file, [...rules].join('\n') + '\n');
      },
    },
  };
}


// https://astro.build/config
export default defineConfig({
  // 纯静态输出（SSG）—— Cloudflare Pages 直接托管 dist/
  output: 'static',
  site: 'https://dchemi.com',
  trailingSlash: 'never',
  build: {
    format: 'directory',
    inlineStylesheets: 'auto',
  },
  integrations: [trailingSlash301()],
  markdown: {
    // Outbound citations get rel="nofollow"; internal links and anchor text are untouched.
    rehypePlugins: [[externalNofollow, { allow: [] }]],
  },
  // 全站 119 个产品页 + 静态页，构建时全部预渲染
  compressHTML: true,
});
