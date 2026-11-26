import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext'
import { featuredProjects, projects, type Project } from '../data/projects'
import ProjectCard from '../components/ProjectCard'
import './AllProjects.css'

const hasTag = (project: Project, pattern: RegExp) => project.tags.some((tag) => pattern.test(tag))

const FILTERS = {
  all: () => true,
  interactive: (p: Project) => Boolean(p.replicaUrl || p.gallery || p.siteUrl || p.demoUrl),
  next: (p: Project) => hasTag(p, /^Next/),
  react: (p: Project) => hasTag(p, /^React|^Next|^Expo/),
  ai: (p: Project) => hasTag(p, /\bIA\b|\bAI\b|Claude|Groq/),
  python: (p: Project) => hasTag(p, /^Python/),
  mobile: (p: Project) => hasTag(p, /Expo|React Native|Android|PWA/),
}
type FilterKey = keyof typeof FILTERS

const normalize = (text: string) => text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()

export default function AllProjects() {
  const { lang, T } = useLanguage()
  const [filter, setFilter] = useState<FilterKey>('all')
  const [query, setQuery] = useState('')

  useEffect(() => window.scrollTo({ top: 0, behavior: 'instant' }), [])

  const term = normalize(query.trim())
  const matches = (p: Project) =>
    FILTERS[filter](p) && (!term || normalize(`${p.title} ${p.tags.join(' ')} ${p.description[lang]}`).includes(term))

  const others = projects.filter((p) => !featuredProjects.includes(p))
  const sections = [
    { title: T.projects.featuredTitle, items: featuredProjects.filter(matches) },
    { title: T.projects.completeApps, items: others.filter((p) => p.category === 'complete' && matches(p)) },
    { title: T.projects.smallProjects, items: others.filter((p) => p.category === 'small' && matches(p)) },
  ].filter((section) => section.items.length)
  const total = sections.reduce((acc, section) => acc + section.items.length, 0)

  return (
    <div className="ap">
      <div className="container">
        <div className="ap__header">
          <Link to="/" className="ap__back">← {T.projects.back}</Link>
          <h1 className="ap__title">{T.projects.pageTitle}</h1>
          <p className="ap__subtitle">{T.projects.pageSubtitle}</p>
        </div>

        <div className="ap__tools">
          <input
            type="search"
            className="ap__search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={T.projects.searchPlaceholder}
            aria-label={T.projects.searchPlaceholder}
          />
          <div className="ap__filters">
            {(Object.keys(FILTERS) as FilterKey[]).map((key) => (
              <button
                key={key}
                type="button"
                className={`ap__chip${filter === key ? ' ap__chip--on' : ''}`}
                aria-pressed={filter === key}
                onClick={() => setFilter(key)}
              >
                {T.projects.filters[key]} <span>{projects.filter(FILTERS[key]).length}</span>
              </button>
            ))}
          </div>
          <p className="ap__count" role="status">
            {total} / {projects.length}
          </p>
        </div>

        {total === 0 && <p className="ap__empty">{T.projects.noResults}</p>}

        {sections.map((section) => (
          <section key={section.title} className="ap__section">
            <h2 className="ap__section-title">{section.title}</h2>
            <div className="ap__grid">
              {section.items.map((p) => (
                <ProjectCard key={p.title} project={p} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
