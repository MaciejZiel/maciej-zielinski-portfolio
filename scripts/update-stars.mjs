// Refreshes src/data/github-stars.json with the current star count of every repository
// listed in openSourceContributions. Run by .github/workflows/update-stars.yml once a week.
import { readFile, writeFile } from 'node:fs/promises'

const dataFile = new URL('../src/data/portfolio.ts', import.meta.url)
const starsFile = new URL('../src/data/github-stars.json', import.meta.url)

const source = await readFile(dataFile, 'utf8')
const block = source.slice(source.indexOf('export const openSourceContributions'))
const repositories = [...new Set([...block.matchAll(/repository: '([^']+)'/g)].map((m) => m[1]))]

const previous = JSON.parse(await readFile(starsFile, 'utf8'))
const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'portfolio-stars' }
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`

const stars = {}
let failures = 0
for (const repository of repositories) {
  const response = await fetch(`https://api.github.com/repos/${repository}`, { headers })
  if (response.ok) {
    stars[repository] = (await response.json()).stargazers_count
  } else {
    // Keep the last known count rather than showing nothing.
    failures++
    console.warn(`${repository}: HTTP ${response.status}, keeping ${previous.stars[repository]}`)
    if (previous.stars[repository] !== undefined) stars[repository] = previous.stars[repository]
  }
}

const changed = JSON.stringify(stars) !== JSON.stringify(previous.stars)
if (changed) {
  const updated = new Date().toISOString().slice(0, 10)
  await writeFile(starsFile, `${JSON.stringify({ updated, stars }, null, 2)}\n`)
}
console.log(`${repositories.length} repositories, ${failures} failed, ${changed ? 'updated' : 'unchanged'}`)
if (failures === repositories.length) process.exit(1)
