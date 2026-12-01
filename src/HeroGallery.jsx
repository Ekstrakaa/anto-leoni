import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import OriginalHeroPhoto from './OriginalHeroPhoto'
const photos = [
  { src: '/media/anto-home-sentada-original.jpeg', mask: '/media/anto-home-sentada-mask.png', alt: 'Anto Leoni sentada junto a sus mancuernas, en su foto original con fondo lavanda', original: true, width: 1024, height: 682, edge: 1.1, crop: '320 140 370 500', frame: { x: 1040, y: 120, width: 580, height: 700 } },
  { src: '/media/anto-portada-movimiento.png', alt: 'Anto Leoni con una mancuerna, en un estudio de tonos lavanda' },
  { src: '/media/anto-home-banda-original.jpeg', mask: '/media/anto-home-banda-mask.png', alt: 'Anto Leoni con banda de resistencia, en su foto original con fondo lavanda', original: true, width: 472, height: 1024, edge: .8, crop: '110 340 250 610', frame: { x: 1140, y: 90, width: 500, height: 790 } },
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
  const loadedParts = useRef({})
  const markLoaded = (index, part = 'photo') => {
    const parts = loadedParts.current[index] ||= {}
    parts[part] = true
    if (parts.photo && (!photos[index].original || parts.mask)) {
      setLoaded(current => current.map((value, i) => i === index || value))
    }
  }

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
    {photos.map((photo, i) => photo.original ? <OriginalHeroPhoto key={photo.src} photo={photo} index={i} active={active === i} elementRef={element => { images.current[i] = element }} onPartLoaded={part => markLoaded(i, part)} /> : <img
      key={photo.src} ref={element => { images.current[i] = element }} className={`f-hero-visual f-hero-slide ${active === i ? 'is-active' : ''}`}
      src={photo.src} alt={photo.alt} aria-hidden={active !== i}
      fetchPriority={i === 0 ? 'high' : 'low'} decoding="async"
      onLoad={() => markLoaded(i)}
    />)}
    <div className="f-hero-gallery-controls">
      <div className="f-hero-gallery-dots">
        {photos.map((photo, i) => <button key={photo.src} aria-label={`Ver retrato ${i + 1} de Anto`} aria-pressed={i === active} disabled={!loaded[i]} onClick={() => { setActive(i); setPaused(true) }}><span /></button>)}
      </div>
      {!reduced && <button className="f-hero-gallery-toggle" aria-label={paused ? 'Reanudar retratos de portada' : 'Pausar retratos de portada'} onClick={() => setPaused(value => !value)}>{paused ? <Play size={15} /> : <Pause size={15} />}</button>}
    </div>
  </div>
}
