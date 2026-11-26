import { Link } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext'
import ReplicaButton from './ReplicaButton'
import GalleryButton from './GalleryButton'
import { projects } from '../data/projects'
import './Projects.css'

export default function Projects() {
  const { lang, T } = useLanguage()
  const featured = projects.filter((p) => p.featured)

  return (
    <section id="projetos" className="projects">
      <div className="container">
        <div className="projects__header">
          <h2 className="section-title">{T.projects.sectionTitle}</h2>
          <Link to="/projects" className="projects__see-all">
            {T.projects.seeAll} <span>——→</span>
          </Link>
        </div>

        <div className="projects__grid">
          {featured.map((project, i) => (
            <article key={i} className="project-card">
              <div className="project-card__image">
                {project.image ? (
                  <img src={project.image} alt={project.title} />
                ) : (
                  <div className="project-card__placeholder">
                    <span>{'{ }'}</span>
                  </div>
                )}
              </div>

              <div className="project-card__body">
                <div className="project-card__tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="project-card__tag">{tag}</span>
                  ))}
                </div>

                <h3 className="project-card__title">{project.title}</h3>
                <p className="project-card__desc">{project.description[lang]}</p>

                <div className="project-card__actions">
                  {project.demoUrl && (
                    <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="btn btn--demo">
                      {T.projects.demo} ↗
                    </a>
                  )}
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
          ))}
        </div>
      </div>
    </section>
  )
}
