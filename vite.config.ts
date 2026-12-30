import { fileURLToPath } from 'node:url'

import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

import { contactMethods, featuredProjects, openSourceContributions, profile, projectRail } from './src/data/portfolio'
import githubStars from './src/data/github-stars.json'

// Every project the site links as live, published as /live.json. The status page
// (status.maciejzielinski.dev) reads it and checks any site it does not know yet,
// so adding a live demo here is enough to have it monitored.
function liveServices(): Plugin {
  const slug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
  const services = [
    { id: 'portfolio', name: 'Portfolio', description: 'maciejzielinski.dev', url: 'https://maciejzielinski.dev/' },
    ...featuredProjects
      .filter((p) => p.liveDemoUrl)
      .map((p) => ({ id: slug(p.name), name: p.name, description: p.headline, url: p.liveDemoUrl! })),
    ...projectRail
      .filter((p) => p.liveDemoUrl)
      .map((p) => ({ id: slug(p.name), name: p.name, description: p.description, url: p.liveDemoUrl! })),
  ].filter((s, i, all) => s.url?.startsWith('https://') && all.findIndex((o) => o.url === s.url) === i)

  return {
    name: 'live-services',
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'live.json', source: `${JSON.stringify({ services }, null, 2)}\n` })
    },
  }
}

// What crawlers, link previews and readers without JavaScript get: the same content as the app, written into
// index.html at build time from the data the app renders, so it can never fall behind the site.
function staticShell(): Plugin {
  const esc = (text: string) =>
    text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
  const link = (href: string, text: string) => `<a href="${esc(href)}">${esc(text)}</a>`
  const stars: Record<string, number> = githubStars.stars
  const contributions = [...openSourceContributions].sort(
    (a, b) => (stars[b.repository] ?? 0) - (stars[a.repository] ?? 0),
  )
  const html = [
    '<div class="static-shell"><main>',
    `<h1>${esc(profile.name)}, Python backend developer</h1>`,
    `<p>${esc(profile.summary)}</p>`,
    `<p>${esc(profile.availability)}</p>`,
    '<h2>Projects</h2><ul>',
    ...featuredProjects.map(
      (p) =>
        `<li>${link(p.repositoryUrl ?? p.liveDemoUrl ?? 'https://maciejzielinski.dev', p.name)}: ${esc(p.headline)}${p.liveDemoUrl ? ` ${link(p.liveDemoUrl, 'Live demo')}.` : ''}</li>`,
    ),
    '</ul><h2>Open source: fixes merged into other projects</h2><ul>',
    ...contributions.map((c) => `<li>${esc(c.project)}: ${link(c.url, c.title)}</li>`),
    '</ul><h2>More projects</h2><ul>',
    ...projectRail.map(
      (p) => `<li>${link(p.href, p.name)}: ${esc(p.description)}${p.liveDemoUrl ? ` ${link(p.liveDemoUrl, 'Live demo')}.` : ''}</li>`,
    ),
    // email_off: Cloudflare would otherwise obfuscate the address and inject a render-blocking decoder script.
    '</ul><h2>Contact</h2><!--email_off--><ul>',
    ...contactMethods.map((m) => `<li>${link(m.href, `${m.label}: ${m.value}`)}</li>`),
    `<li>${link('https://dev.to/maciejziel', 'dev.to')}</li>`,
    `<li>${link('https://pypi.org/user/MaciejZiel/', 'PyPI')}</li>`,
    `<li>${link('/pl/', 'Wersja polska')}</li>`,
    '</ul><!--/email_off--></main></div>',
  ].join('\n')

  const md = (text: string) => text.replace(/([\\[\]])/g, '\\$1')
  const llms = [
    `# ${profile.name}`,
    '',
    `> ${profile.summary}`,
    '',
    profile.availability,
    '',
    '## Projects',
    '',
    ...featuredProjects.map(
      (p) => `- [${md(p.name)}](${p.repositoryUrl ?? p.liveDemoUrl ?? 'https://maciejzielinski.dev'}): ${p.headline}${p.liveDemoUrl ? ` Live: ${p.liveDemoUrl}` : ''}`,
    ),
    '',
    '## Open source: fixes merged into other projects',
    '',
    ...contributions.map((c) => `- [${md(c.project)}: ${md(c.title)}](${c.url})`),
    '',
    '## Contact',
    '',
    ...contactMethods.map((m) => `- [${md(m.label)}](${m.href}): ${m.value}`),
    '',
    '## Optional',
    '',
    ...projectRail.map((p) => `- [${md(p.name)}](${p.href}): ${p.description}`),
    '',
  ].join('\n')

  return {
    name: 'static-shell',
    generateBundle() {
      // The same summary in Markdown for language models (https://llmstxt.org).
      this.emitFile({ type: 'asset', fileName: 'llms.txt', source: llms })
    },
    transformIndexHtml(source, { path }) {
      if (path.startsWith('/pl/')) {
        const rows = contributions.map((c) => `<li><span>${esc(c.project)}</span><span lang="en">${link(c.url, c.title)}</span></li>`)
        const contact = contactMethods.map((m) => `<li><span>${esc(m.label)}</span>${link(m.href, m.value)}</li>`)
        return source
          .replace('<!-- contributions -->', rows.join('\n        '))
          .replace('<!-- contact -->', `<!--email_off-->${contact.join('\n        ')}<!--/email_off-->`)
      }
      if (!source.includes('<!-- static-shell -->')) throw new Error('index.html lost its <!-- static-shell --> marker')
      return source.replace('<!-- static-shell -->', html)
    },
  }
}

// sitemap.xml with the build date, so Google sees when the page last changed.
function sitemap(): Plugin {
  return {
    name: 'sitemap',
    generateBundle() {
      const today = new Date().toISOString().slice(0, 10)
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://maciejzielinski.dev/</loc>
    <lastmod>${today}</lastmod>
  </url>
  <url>
    <loc>https://maciejzielinski.dev/pl/</loc>
    <lastmod>${today}</lastmod>
  </url>
</urlset>
`,
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), liveServices(), staticShell(), sitemap()],
  build: {
    rollupOptions: {
      input: ['index.html', 'pl/index.html'].map((page) => fileURLToPath(new URL(page, import.meta.url))),
    },
  },
})
