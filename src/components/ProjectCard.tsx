import type { CSSProperties } from 'react'
import type { Project } from '../data/projects'
import { useLanguage } from '../contexts/LanguageContext'
import ReplicaButton from './ReplicaButton'
import GalleryButton from './GalleryButton'
import './ProjectCard.css'

// capa desenhada em CSS para quem ainda não tem imagem: não imita a tela do sistema
function GeneratedCover({ project }: { project: Project }) {
  const seed = [...project.title].reduce((acc, ch) => acc + ch.charCodeAt(0), 0)
  const style = { '--hue': 225 + (seed % 100), '--angle': `${100 + (seed % 80)}deg` } as CSSProperties
  const initials = project.title
    .split(/[\s—-]+/)
    .filter((word) => word.length > 2)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase()

  return (
    <div className="pcard__cover" style={style} aria-hidden="true">
      <span className="pcard__initials">{initials}</span>
      <span className="pcard__stack">{project.tags.slice(0, 3).join(' · ')}</span>
    </div>
  )
}

export default function ProjectCard({ project, wide = false }: { project: Project; wide?: boolean }) {
  const { lang, T } = useLanguage()

  return (
    <article className={`pcard${wide ? ' pcard--wide' : ''}`}>
      <div className="pcard__image">
        {project.image ? (
          <img src={project.image} alt={project.title} loading="lazy" />
        ) : (
          <GeneratedCover project={project} />
        )}
        {project.replicaUrl && <span className="pcard__badge">{T.projects.badgeReplica}</span>}
      </div>

      <div className="pcard__body">
        <h3 className="pcard__title">{project.title}</h3>
        <p className="pcard__desc">{project.description[lang]}</p>
        <ul className="pcard__tags">
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <div className="pcard__actions">
          {project.replicaUrl && <ReplicaButton url={project.replicaUrl} title={project.title} />}
          {project.gallery && <GalleryButton images={project.gallery} title={project.title} />}
          {project.demoUrl && (
            <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="btn btn--demo">
              {T.projects.demo} ↗
            </a>
          )}
          {project.siteUrl && (
            <a href={project.siteUrl} target="_blank" rel="noopener noreferrer" className="btn">
              {T.projects.site} ↗
            </a>
          )}
          {project.repoUrl && (
            <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="btn">
              {T.projects.repo} ↗
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
