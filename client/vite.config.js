import { defineConfig } from 'vite';
import fs from 'node:fs';
import path from 'node:path';
import react from '@vitejs/plugin-react';
import { fallbackProjects } from './src/data/fallback.js';

// Public address of the site. Vercel provides VERCEL_PROJECT_PRODUCTION_URL during the build,
// so canonical links, the share image and the sitemap always match the real domain.
// Set SITE_URL (e.g. https://hassan.dev) to override it.
const host = process.env.SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL || '';
const siteUrl = host ? `https://${host.replace(/^https?:\/\//, '').replace(/\/+$/, '')}` : '';

const owner = 'Hassan Ahmed Siddiqui';
const pages = {
  '/': null,
  '/projects': ['Projects', 'Full-stack platforms, business software and websites, with live demos, source code and case studies.'],
  '/experience': ['Experience and education', 'Work history, responsibilities and studies.'],
  '/skills': ['Skills', 'React, Node.js, PHP, C# .NET, MongoDB and MySQL, with the projects that use them.'],
  '/about': ['About', 'Full-stack web developer in Karachi: background, services and how I work.'],
  '/contact': ['Contact', 'Email, phone, WhatsApp or a message form. Available immediately.'],
  '/cv': ['CV', 'One-page CV, also available as a PDF.'],
  ...Object.fromEntries(fallbackProjects.map((p) => [`/projects/${p.slug}`, [p.title, p.description]])),
};

const escapeHtml = (t) => t.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function seo() {
  let outDir;
  return {
    name: 'portfolio-seo',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    transformIndexHtml() {
      if (!siteUrl) return [];
      return [
        { tag: 'meta', attrs: { property: 'og:url', content: `${siteUrl}/` }, injectTo: 'head' },
        { tag: 'meta', attrs: { property: 'og:image', content: `${siteUrl}/og.jpg` }, injectTo: 'head' },
        { tag: 'meta', attrs: { name: 'twitter:image', content: `${siteUrl}/og.jpg` }, injectTo: 'head' },
      ];
    },
    generateBundle() {
      const robots = ['User-agent: *', 'Allow: /', 'Disallow: /admin'];
      if (siteUrl) {
        robots.push('', `Sitemap: ${siteUrl}/sitemap.xml`);
        const urls = Object.keys(pages).map((p) => `  <url><loc>${siteUrl}${p}</loc></url>`).join('\n');
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
        });
      }
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots.join('\n') + '\n' });
    },
    // Link previews (LinkedIn, WhatsApp) and search engines read the HTML without running the app,
    // so every page gets its own copy of index.html with its own title and description.
    writeBundle() {
      const html = fs.readFileSync(path.join(outDir, 'index.html'), 'utf8');
      for (const [route, meta] of Object.entries(pages)) {
        if (!meta) continue;
        const [title, description] = meta.map(escapeHtml);
        const page = html
          .replace(/<title>.*?<\/title>/, () => `<title>${title} | ${owner}</title>`)
          .replace(/(<meta name="description" content=")[^"]*/, (_, tag) => tag + description)
          .replace(/(<meta property="og:title" content=")[^"]*/, (_, tag) => `${tag}${title} | ${owner}`)
          .replace(/(<meta property="og:description" content=")[^"]*/, (_, tag) => tag + description)
          .replace(/(<meta property="og:url" content=")[^"]*/, (_, tag) => tag + siteUrl + route);
        fs.mkdirSync(path.join(outDir, route), { recursive: true });
        fs.writeFileSync(path.join(outDir, route, 'index.html'), page);
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), seo()],
  server: {
    port: 5173,
    proxy: {
      '/api': 'http://localhost:5000',
      '/uploads': 'http://localhost:5000',
    },
  },
});
