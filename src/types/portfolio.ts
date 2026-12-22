export type ButtonVariant = 'primary' | 'secondary' | 'text'

export type IconName = 'arrow-up-right' | 'github' | 'linkedin' | 'mail'

export interface NavigationItem {
  label: string
  href: string
  activeHrefs?: string[]
}

export interface ActionLink {
  label: string
  href: string
  icon?: IconName
  variant?: ButtonVariant
  external?: boolean
}

export interface ArtifactLane {
  label: string
  summary: string
  items: string[]
}

export interface Profile {
  name: string
  headline: string
  intro: string
  summary: string
  availability: string
  location: string
  education: string
  focusAreas: string[]
  socialLinks: ActionLink[]
}

export interface ProjectMetric {
  label: string
  value: string
}

export interface FeaturedProject {
  name: string
  category: string
  headline: string
  context: string
  summary: string
  challenge: string
  outcome: string
  details: string[]
  technologies: string[]
  /** Absent for a project whose source is private. */
  repositoryUrl?: string
  repositoryLabel?: string
  repositoryNote?: string
  liveDemoUrl?: string
  stageLabel: string
  status: string
  year: string
  theme: 'steel' | 'signal' | 'vision' | 'track'
  visualization?: 'flight-route' | 'query-log'
  metrics: ProjectMetric[]
  artifactTitle: string
  artifactSummary: string
  artifactLanes: ArtifactLane[]
}

export interface ProjectRailItem {
  name: string
  description: string
  href: string
  liveDemoUrl?: string
}

export interface SelfHostedDemos {
  label: string
  statusLabel: string
  statusUrl: string
}

export interface ProjectHighlight {
  name: string
  description: string
  anchorId: string
}

export interface SkillLane {
  label: string
  summary: string
  items: string[]
}

export interface ContactMethod {
  label: string
  value: string
  href: string
  icon: IconName
}

export interface OpenSourceContribution {
  project: string
  /** owner/name on GitHub; its star count is in github-stars.json. */
  repository: string
  title: string
  url: string
  merged: string
}
