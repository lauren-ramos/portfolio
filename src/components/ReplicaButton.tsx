import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { useLanguage } from '../contexts/LanguageContext'
import './ReplicaButton.css'

export default function ReplicaButton({ url, title }: { url: string; title: string }) {
  const { T } = useLanguage()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <button type="button" className="btn btn--demo" onClick={() => setOpen(true)}>
        {T.projects.replica} ▶
      </button>
      {open &&
        createPortal(
          <div className="replica" role="dialog" aria-modal="true" aria-label={title} onClick={() => setOpen(false)}>
            <div className="replica__window" onClick={(e) => e.stopPropagation()}>
              <div className="replica__bar">
                <span>{title} — {T.projects.replicaNote}</span>
                <a href={url} target="_blank" rel="noopener noreferrer">{T.projects.fullscreen} ↗</a>
                <button type="button" onClick={() => setOpen(false)} aria-label={T.projects.close}>✕</button>
              </div>
              <iframe src={url} title={title} />
            </div>
          </div>,
          document.body,
        )}
    </>
  )
}
