import { useLanguage } from '../contexts/LanguageContext'
import './Skills.css'

export default function Skills() {
  const { T } = useLanguage()
  const { categories, spokenLanguages } = T.skills

  const skillCategories = [
    { title: categories.languages, items: spokenLanguages },
    { title: categories.databases, items: ['supabase', 'neon', 'sql', 'postgresql', 'sqlite', 'prisma'] },
    { title: categories.devLanguages, items: ['typescript', 'javascript', 'python', 'kotlin', 'java', 'html', 'css'] },
    { title: categories.tools, items: ['vscode', 'figma', 'canva', 'vercel', 'git', 'github'] },
    { title: categories.frameworks, items: ['react', 'next.js', 'vite', 'node.js', 'express', 'react native / expo'] },
  ]

  return (
    <section id="habilidades" className="skills">
      <div className="container skills__inner">
        <div className="skills__deco" aria-hidden="true">
          <span className="skills__star skills__star--1">✦</span>
          <span className="skills__star skills__star--2">✦</span>
          <span className="skills__star skills__star--3">✦</span>
          <div className="skills__glow" />
        </div>

        <div className="skills__content">
          <h2 className="section-title">{T.skills.sectionTitle}</h2>
          <div className="skills__grid">
            {skillCategories.map((cat) => (
              <div key={cat.title} className="skill-box">
                <h3 className="skill-box__title">{cat.title}</h3>
                <ul className="skill-box__list">
                  {cat.items.map((item) => (
                    <li key={item} className="skill-box__item">
                      <span className="skill-box__dot">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
