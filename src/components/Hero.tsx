import { useLanguage } from '../contexts/LanguageContext'
import './Hero.css'

export default function Hero() {
  const { T } = useLanguage()

  return (
    <section id="inicio" className="hero">
      <div className="hero__grid-bg" aria-hidden="true" />

      <div className="container hero__inner">
        <div className="hero__left">
          <span className="hero__sparkle" aria-hidden="true">✦</span>
          <p className="hero__desc">{T.hero.desc}</p>
          <a href="#contatos" className="btn btn-primary hero__cta">
            {T.hero.cta}
          </a>
        </div>

        <div className="hero__right">
          <div className="hero__plus-grid" aria-hidden="true">
            {Array.from({ length: 20 }).map((_, i) => (
              <span key={i} className="hero__plus">+</span>
            ))}
          </div>
          <div className="hero__title">
            <span className="hero__title-purple">Full Stack</span>
            <br />
            <span className="hero__title-white">Developer</span>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="hero__badge">
          <span className="hero__badge-dot" />
          {T.hero.badge}
        </div>
      </div>
    </section>
  )
}
