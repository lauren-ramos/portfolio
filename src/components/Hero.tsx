import { Link } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext'
import { projects } from '../data/projects'
import './Hero.css'

const SHOTS = [
  '/prints/capas/programacao-industrial.jpg',
  '/prints/erp/01-painel.jpg',
  '/prints/capas/cargoflow.jpg',
]

export default function Hero() {
  const { T } = useLanguage()
  const stats = [
    { value: projects.length, label: T.hero.stats.projects },
    { value: projects.filter((p) => p.replicaUrl).length, label: T.hero.stats.replicas },
    { value: projects.filter((p) => p.category === 'complete').length, label: T.hero.stats.complete },
  ]

  return (
    <section id="inicio" className="hero">
      <div className="hero__grid-bg" aria-hidden="true" />

      <div className="container hero__inner">
        <div className="hero__left">
          <div className="hero__badge">
            <span className="hero__badge-dot" />
            {T.hero.badge}
          </div>
          <p className="hero__name">Lauren D'Oliveira Ramos</p>
          <h1 className="hero__title">
            <span className="hero__title-purple">Full Stack</span> Developer
          </h1>
          <p className="hero__desc">{T.hero.desc}</p>
          <div className="hero__actions">
            <Link to="/projects" className="btn hero__cta hero__cta--main">
              {T.hero.ctaProjects} →
            </Link>
            <a href="#contatos" className="btn btn-primary hero__cta">
              {T.hero.cta}
            </a>
          </div>
          <dl className="hero__stats">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt>{stat.label}</dt>
                <dd>{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="hero__shots" aria-hidden="true">
          {SHOTS.map((src, i) => (
            <div key={src} className={`hero__shot hero__shot--${i + 1}`}>
              <div className="hero__shot-bar"><i /><i /><i /></div>
              <img src={src} alt="" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
