import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'

const photos = [
  { src: '/media/anto-portada-sentada.png', alt: 'Anto Leoni sentada junto a sus mancuernas, en un estudio de tonos lavanda' },
  { src: '/media/anto-portada-movimiento.png', alt: 'Anto Leoni con una mancuerna, en un estudio de tonos lavanda' },
  { src: '/media/anto-portada-original.jpg', alt: 'Anto Leoni entrenando con una banda de resistencia, en su fotografía original', portrait: true },
]

export default function HeroGallery() {
  const ref = useRef(null)
  const images = useRef([])
  const animations = useRef([])
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [reduced, setReduced] = useState(true)
  const [visible, setVisible] = useState(false)
  const [loaded, setLoaded] = useState(() => photos.map(() => false))

  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReduced(media.matches)
    sync()
    media.addEventListener('change', sync)
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.1 })
    observer.observe(ref.current)
    return () => { observer.disconnect(); media.removeEventListener('change', sync) }
  }, [])

  const ready = loaded.every(Boolean)
  useEffect(() => {
    if (reduced) {
      animations.current.forEach(animation => animation?.cancel())
      return
    }
    if (!ready) return
    animations.current[active]?.cancel()
    animations.current[active] = images.current[active].animate([
      { transform: 'scale(1.08)' },
      { transform: 'scale(1)' },
    ], { duration: 6500, easing: 'cubic-bezier(.23,1,.32,1)', fill: 'both' })
  }, [active, ready, reduced])

  useEffect(() => {
    const animation = animations.current[active]
    if (!animation) return
    if (paused || !visible || reduced) animation.pause()
    else animation.play()
  }, [active, ready, paused, visible, reduced])

  useEffect(() => () => animations.current.forEach(animation => animation?.cancel()), [])
  useEffect(() => {
    if (paused || reduced || !visible || !ready) return
    const timer = setInterval(() => {
      if (!document.hidden) setActive(i => (i + 1) % photos.length)
    }, 6500)
    return () => clearInterval(timer)
  }, [paused, reduced, visible, ready, active])

  return <div ref={ref} className="f-hero-gallery" role="region" aria-label="Retratos de Anto Leoni" aria-roledescription="carrusel">
    {photos.map((photo, i) => <img
      key={photo.src} ref={element => { images.current[i] = element }} className={`f-hero-visual f-hero-slide ${photo.portrait ? 'f-hero-slide-original' : ''} ${active === i ? 'is-active' : ''}`}
      src={photo.src} alt={photo.alt} aria-hidden={active !== i}
      fetchPriority={i === 0 ? 'high' : 'low'} decoding="async"
      onLoad={() => setLoaded(current => current.map((value, index) => index === i || value))}
    />)}
    <div className="f-hero-gallery-controls">
      <div className="f-hero-gallery-dots">
        {photos.map((photo, i) => <button key={photo.src} aria-label={`Ver retrato ${i + 1} de Anto`} aria-pressed={i === active} disabled={!loaded[i]} onClick={() => { setActive(i); setPaused(true) }}><span /></button>)}
      </div>
      {!reduced && <button className="f-hero-gallery-toggle" aria-label={paused ? 'Reanudar retratos de portada' : 'Pausar retratos de portada'} onClick={() => setPaused(value => !value)}>{paused ? <Play size={15} /> : <Pause size={15} />}</button>}
    </div>
  </div>
}
