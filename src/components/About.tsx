import { useLanguage } from '../contexts/LanguageContext'
import './About.css'

export default function About() {
  const { T } = useLanguage()
  const { experiences, bio, sectionTitle } = T.about

  return (
    <section id="sobre-mim" className="about">
      <div className="container">
        <h2 className="section-title">{sectionTitle}</h2>

        <div className="about__inner">
          <div className="about__timeline">
            {experiences.map((exp, i) => (
              <div key={i} className="timeline-item">
                <div className="timeline-item__connector">
                  <div className="timeline-item__dot" />
                  {i < experiences.length - 1 && <div className="timeline-item__line" />}
                </div>
                <div className="timeline-item__content">
                  <span className="timeline-item__period">{exp.period}</span>
                  <strong className="timeline-item__role">{exp.role}</strong>
                  <span className="timeline-item__company">{exp.company}</span>
                  <ul className="timeline-item__bullets">
                    {exp.bullets.map((b, j) => (
                      <li key={j}>{b}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <div className="about__bio">
            {bio.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
