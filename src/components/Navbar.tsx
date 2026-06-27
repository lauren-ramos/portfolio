import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext'
import type { Lang } from '../i18n/translations'
import './Navbar.css'

const LANG_OPTIONS: { value: Lang; label: string; full: string }[] = [
  { value: 'pt', label: 'PT', full: 'Português' },
  { value: 'en', label: 'EN', full: 'English' },
  { value: 'es', label: 'ES', full: 'Español' },
]

export default function Navbar() {
  const { lang, T, setLang } = useLanguage()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [langOpen, setLangOpen] = useState(false)
  const langRef = useRef<HTMLDivElement>(null)
  const location = useLocation()
  const isHome = location.pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false)
      }
    }
    document.addEventListener('mousedown', handleOutside)
    return () => document.removeEventListener('mousedown', handleOutside)
  }, [])

  const links = [
    { href: '/#inicio', label: T.nav.home },
    { href: '/#projetos', label: T.nav.projects },
    { href: '/#habilidades', label: T.nav.skills },
    { href: '/#sobre-mim', label: T.nav.about },
    { href: '/#contatos', label: T.nav.contacts },
  ]

  const currentOption = LANG_OPTIONS.find((o) => o.value === lang)!

  return (
    <nav className={`navbar ${scrolled || !isHome ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner container">
        <Link to="/" className="navbar__logo">
          <span className="navbar__logo-bracket">&lt;</span>
          Lauren
          <span className="navbar__logo-bracket">/&gt;</span>
        </Link>

        <button
          className={`navbar__burger ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <span />
          <span />
          <span />
        </button>

        <ul className={`navbar__links ${menuOpen ? 'navbar__links--open' : ''}`}>
          {links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="navbar__link"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            </li>
          ))}

          <li>
            <div className="lang-selector" ref={langRef}>
              <button
                className={`lang-selector__btn ${langOpen ? 'lang-selector__btn--open' : ''}`}
                onClick={() => setLangOpen((o) => !o)}
                aria-haspopup="listbox"
                aria-expanded={langOpen}
              >
                {currentOption.label}
                <svg
                  className="lang-selector__chevron"
                  width="10"
                  height="10"
                  viewBox="0 0 10 10"
                  fill="currentColor"
                >
                  <path d="M2 3.5L5 6.5L8 3.5" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                </svg>
              </button>

              {langOpen && (
                <ul className="lang-selector__dropdown" role="listbox">
                  {LANG_OPTIONS.map((opt) => (
                    <li key={opt.value} role="option" aria-selected={opt.value === lang}>
                      <button
                        className={`lang-selector__option ${opt.value === lang ? 'lang-selector__option--active' : ''}`}
                        onClick={() => { setLang(opt.value); setLangOpen(false); setMenuOpen(false) }}
                      >
                        <span className="lang-selector__option-code">{opt.label}</span>
                        <span className="lang-selector__option-full">{opt.full}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        </ul>
      </div>
    </nav>
  )
}
