import { useId, useState } from 'react'

import githubStars from '../../data/github-stars.json'
import type { OpenSourceContribution } from '../../types/portfolio'
import { MotionReveal } from '../ui/MotionReveal'

interface OpenSourceSectionProps {
  contributions: OpenSourceContribution[]
}

const mergedLabel = (date: string) =>
  new Date(`${date}T12:00:00Z`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    timeZone: 'UTC',
  })

const starCounts: Record<string, number> = githubStars.stars

const starsOf = (c: OpenSourceContribution) => starCounts[c.repository] ?? 0

// 29236 -> "29.2k", 619 -> "619"
const starLabel = (c: OpenSourceContribution) => {
  const n = starsOf(c)
  if (n < 1000) return String(n)
  const k = n / 1000
  return `${k >= 10 ? Math.round(k) : k.toFixed(1).replace(/\.0$/, '')}k`
}

const repositoryUrl = (c: OpenSourceContribution) => `https://github.com/${c.repository}`

// The biggest projects first.
const byStars = (contributions: OpenSourceContribution[]) =>
  [...contributions].sort((a, b) => starsOf(b) - starsOf(a))

const PREVIEW_ROWS = 4

function Disclosure({
  open,
  id,
  children,
}: {
  open: boolean
  id: string
  children: React.ReactNode
}) {
  return (
    <div id={id} className="oss-disclosure" data-open={open} inert={!open}>
      <div className="oss-disclosure__inner">{children}</div>
    </div>
  )
}

function ToggleButton({
  open,
  controls,
  onToggle,
  closedLabel,
}: {
  open: boolean
  controls: string
  onToggle: () => void
  closedLabel: string
}) {
  return (
    <button
      type="button"
      className="oss-toggle"
      aria-expanded={open}
      aria-controls={controls}
      onClick={onToggle}
    >
      <span>{open ? 'Show fewer' : closedLabel}</span>
      <span className="oss-toggle__icon" aria-hidden="true" />
    </button>
  )
}

function Row({ c }: { c: OpenSourceContribution }) {
  return (
    <li className="contribution">
      <a className="contribution__project" href={repositoryUrl(c)} target="_blank" rel="noreferrer">
        {c.project}
        <span className="contribution__stars">{starLabel(c)} stars</span>
      </a>
      <a className="contribution__title" href={c.url} target="_blank" rel="noreferrer">
        {c.title}
      </a>
      <span className="contribution__merged">merged {mergedLabel(c.merged)}</span>
    </li>
  )
}

/* A: the list, first rows shown, the rest unfolds in place. */
function ListVariant({ contributions }: OpenSourceSectionProps) {
  const [open, setOpen] = useState(false)
  const id = useId()
  const rest = contributions.length - PREVIEW_ROWS
  return (
    <>
      <ol className="contribution-list">
        {contributions.slice(0, PREVIEW_ROWS).map((c) => (
          <Row key={c.url} c={c} />
        ))}
      </ol>
      <Disclosure open={open} id={id}>
        <ol className="contribution-list contribution-list--rest" start={PREVIEW_ROWS + 1}>
          {contributions.slice(PREVIEW_ROWS).map((c) => (
            <Row key={c.url} c={c} />
          ))}
        </ol>
      </Disclosure>
      <ToggleButton
        open={open}
        controls={id}
        onToggle={() => setOpen(!open)}
        closedLabel={`Show ${rest} more`}
      />
    </>
  )
}

/* B: a merge log in the style of the query log on the pytest-queryguard card. */
export function OpenSourceSection({ contributions: unsorted }: OpenSourceSectionProps) {
  const contributions = byStars(unsorted)
  return (
    <section id="open-source" className="open-source-section">
      <MotionReveal className="skills-section__intro">
        <div className="section-intro__eyebrow">
          <p className="section-kicker">Open source</p>
        </div>
        <div className="skills-section__intro-grid">
          <h2 className="section-heading">Fixes merged into other people’s projects.</h2>
          <p className="skills-section__intro-note">
            Most started as N+1 queries that pytest-queryguard flagged in the
            project’s own test suite. Each one was reproduced, fixed with a
            test and reviewed by the maintainers.
          </p>
        </div>
      </MotionReveal>

      <MotionReveal delay={0.08}>
        <ListVariant contributions={contributions} />
      </MotionReveal>
    </section>
  )
}
