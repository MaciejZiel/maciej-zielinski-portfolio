import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

import { featuredProjects, projectRail } from './src/data/portfolio'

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

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), liveServices()],
})
