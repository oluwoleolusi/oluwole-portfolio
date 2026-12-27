/**
 * Images are referenced by base path without extension, e.g. '/images/projects/kora/primary'.
 * Desktop shots ship as {base}.webp (1600w), {base}-960.webp and {base}.jpg (fallback).
 * Mobile shots ship as {base}.webp (780w) and {base}.jpg.
 */
export interface Shot {
  base: string
  alt: string
  kind: 'desktop' | 'mobile'
  caption?: string
}

export type StatusLabel = 'Live' | 'In development' | 'Private build' | 'Concept'

export interface ProjectStatus {
  label: StatusLabel
  /** One honest sentence on what that status covers. */
  note: string
}

/** A real screenshot with design decisions pinned to the parts of the interface they shaped. */
export interface PinnedShot {
  shot: Shot
  pins: { x: number; y: number; note: string }[]
}

export interface Decision {
  title: string
  body: string
}

export interface FeaturedProject {
  kind: 'featured'
  slug: string
  title: string
  /** One sentence: what it is and who it serves. */
  tagline: string
  /** Card summary on home/work. */
  summary: string
  category: string
  role: string
  platform: string
  period: string
  status: ProjectStatus
  stack: string[]
  liveUrl?: string
  layout: 'lead' | 'phones' | 'split' | 'dark'
  /** The project's own environment: background and text treatment for its chapter and case study. */
  theme: 'agoyin' | 'cal' | 'orenia' | 'wolei'
  pinned: PinnedShot
  cover: Shot
  previews: Shot[]
  context: string[]
  challenge: string[]
  decisions: Decision[]
  built: string[]
  design: string[]
  engineering: string[]
  ai: { assisted: string; owned: string; verified: string }
  outcome: string[]
  gallery: Shot[]
}

export interface ConceptProject {
  kind: 'concept'
  slug: string
  title: string
  category: string
  description: string
  objective: string
  whatWasBuilt: string
  /** What the demo does not do, stated plainly. */
  limits: string
  capabilities: string[]
  technologies: string[]
  shots: { primary: Shot; secondary: Shot; interaction: Shot; mobile: Shot }
  demoPath: string
  githubUrl: string
}

export type Project = FeaturedProject | ConceptProject

export interface ContactFormData {
  name: string
  email: string
  projectType: string
  message: string
}
