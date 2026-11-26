import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { useLanguage } from '../contexts/LanguageContext'
import './ReplicaButton.css'

export default function GalleryButton({ images, title }: { images: string[]; title: string }) {
  const { T } = useLanguage()
  const [index, setIndex] = useState<number | null>(null)
  const open = index !== null
  const move = (step: number) => setIndex((i) => (i === null ? i : (i + step + images.length) % images.length))

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIndex(null)
      if (e.key === 'ArrowRight') move(1)
      if (e.key === 'ArrowLeft') move(-1)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, images.length])

  return (
    <>
      <button type="button" className="btn btn--demo" onClick={() => setIndex(0)}>
        {T.projects.screens} ▦
      </button>
      {index !== null &&
        createPortal(
          <div className="replica" role="dialog" aria-modal="true" aria-label={title} onClick={() => setIndex(null)}>
            <div className="replica__window" onClick={(e) => e.stopPropagation()}>
              <div className="replica__bar">
                <span>
                  {title} — {T.projects.screensNote} ({index + 1}/{images.length})
                </span>
                <a href={images[index]} target="_blank" rel="noopener noreferrer">{T.projects.fullscreen} ↗</a>
                <button type="button" onClick={() => setIndex(null)} aria-label={T.projects.close}>✕</button>
              </div>
              <div className="gallery">
                <button type="button" onClick={() => move(-1)} aria-label={T.projects.previous}>‹</button>
                <img src={images[index]} alt={`${title} ${index + 1}`} />
                <button type="button" onClick={() => move(1)} aria-label={T.projects.next}>›</button>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  )
}
