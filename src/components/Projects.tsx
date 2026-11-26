import { Link } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext'
import { featuredProjects, projects } from '../data/projects'
import ProjectCard from './ProjectCard'
import './Projects.css'

export default function Projects() {
  const { T } = useLanguage()

  return (
    <section id="projetos" className="projects">
      <div className="container">
        <div className="projects__header">
          <h2 className="section-title">{T.projects.featuredTitle}</h2>
          <Link to="/projects" className="projects__see-all">
            {T.projects.seeAll} <span>——→</span>
          </Link>
        </div>
        <p className="projects__lead">{T.projects.featuredSubtitle}</p>

        <div className="projects__grid">
          {featuredProjects.map((project, i) => (
            <ProjectCard key={project.title} project={project} wide={i < 2} />
          ))}
        </div>

        <div className="projects__more">
          <Link to="/projects" className="btn btn-primary">
            {T.projects.seeAll} ({projects.length}) →
          </Link>
        </div>
      </div>
    </section>
  )
}
