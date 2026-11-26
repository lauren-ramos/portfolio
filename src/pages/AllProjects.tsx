import { Link } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext'
import ReplicaButton from '../components/ReplicaButton'
import GalleryButton from '../components/GalleryButton'
import { projects } from '../data/projects'
import './AllProjects.css'

function ProjectCard({ project }: { project: typeof projects[number] }) {
  const { lang, T } = useLanguage()

  return (
    <article className="ap-card">
      <div className="ap-card__image">
        {project.image ? (
          <img src={project.image} alt={project.title} />
        ) : (
          <div className="ap-card__placeholder">
            <span>{'{ }'}</span>
          </div>
        )}
      </div>
      <div className="ap-card__body">
        <div className="ap-card__tags">
          {project.tags.map((tag) => (
            <span key={tag} className="ap-card__tag">{tag}</span>
          ))}
        </div>
        <h3 className="ap-card__title">{project.title}</h3>
        <p className="ap-card__desc">{project.description[lang]}</p>
        <div className="ap-card__actions">
          {project.gallery && (
            <GalleryButton images={project.gallery} title={project.title} />
          )}
          {project.replicaUrl && (
            <ReplicaButton url={project.replicaUrl} title={project.title} />
          )}
          {project.siteUrl && (
            <a href={project.siteUrl} target="_blank" rel="noopener noreferrer" className="btn">
              {T.projects.site} ↔
            </a>
          )}
          {project.repoUrl && (
            <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="btn">
              {T.projects.repo} ≥
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

export default function AllProjects() {
  const { T } = useLanguage()

  const completeApps = projects.filter((p) => p.category === 'complete')
  const smallProjects = projects.filter((p) => p.category === 'small')

  return (
    <div className="ap">
      <div className="container">
        <div className="ap__header">
          <Link to="/" className="ap__back">← back</Link>
          <h1 className="ap__title">{T.projects.pageTitle}</h1>
          <p className="ap__subtitle">{T.projects.pageSubtitle}</p>
        </div>

        <section className="ap__section">
          <h2 className="ap__section-title">{T.projects.completeApps}</h2>
          <div className="ap__grid">
            {completeApps.map((p, i) => (
              <ProjectCard key={i} project={p} />
            ))}
          </div>
        </section>

        <section className="ap__section">
          <h2 className="ap__section-title">{T.projects.smallProjects}</h2>
          <div className="ap__grid">
            {smallProjects.map((p, i) => (
              <ProjectCard key={i} project={p} />
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
