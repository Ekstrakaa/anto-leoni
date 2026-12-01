import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'

const photos = [
  { src: '/media/anto-portada-sentada.png', alt: 'Anto Leoni sentada junto a sus mancuernas, en un estudio de tonos lavanda' },
  { src: '/media/anto-portada-movimiento.png', alt: 'Anto Leoni con una mancuerna, en un estudio de tonos lavanda' },
  { src: '/media/anto-portada-original.jpg', alt: 'Anto Leoni con una banda de resistencia, conservando su fotografía original', original: true },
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
  const markLoaded = index => setLoaded(current => current.map((value, i) => i === index || value))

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
    {photos.map((photo, i) => photo.original ? <svg
      key={photo.src} ref={element => { images.current[i] = element }}
      className={`f-hero-visual f-hero-slide ${active === i ? 'is-active' : ''}`}
      viewBox="0 0 1672 941" preserveAspectRatio="xMaxYMid slice"
      role="img" aria-label={photo.alt} aria-hidden={active !== i}
    >
      <defs>
        <radialGradient id="hero-original-backdrop" cx="78%" cy="35%" r="85%">
          <stop offset="0" stopColor="#34283e" />
          <stop offset=".48" stopColor="#251d2c" />
          <stop offset="1" stopColor="#19151e" />
        </radialGradient>
        {/* Only the empty sides of the full photograph fade into the backdrop.
            No segmentation mask touches her face, hair, body or resistance band. */}
        <linearGradient id="hero-photo-edge" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#000" />
          <stop offset=".22" stopColor="#fff" />
          <stop offset=".8" stopColor="#fff" />
          <stop offset="1" stopColor="#000" />
        </linearGradient>
        <mask id="hero-original-mask" maskUnits="userSpaceOnUse" x="1040" y="0" width="628" height="941" style={{maskType:'luminance'}}>
          <rect x="1040" width="628" height="941" fill="url(#hero-photo-edge)" />
        </mask>
        <filter id="hero-original-light" colorInterpolationFilters="sRGB">
          <feComponentTransfer>
            <feFuncR type="gamma" amplitude="1.15" exponent=".82" offset="0" />
            <feFuncG type="gamma" amplitude="1.15" exponent=".82" offset="0" />
            <feFuncB type="gamma" amplitude="1.15" exponent=".82" offset="0" />
          </feComponentTransfer>
          <feColorMatrix type="saturate" values=".95" result="natural-photo" />
          {/* Tint only cool background pixels; warm skin does not enter this mask. */}
          <feColorMatrix in="SourceGraphic" type="matrix" result="cool-background" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -2 0 2 0 0" />
          <feFlood floodColor="#9b76bd" floodOpacity=".7" result="lavender-tone" />
          <feComposite in="lavender-tone" in2="cool-background" operator="in" result="background-tone" />
          <feBlend in="natural-photo" in2="background-tone" mode="screen" />
        </filter>
      </defs>
      <rect width="1672" height="941" fill="url(#hero-original-backdrop)" />
      <image href={photo.src} x="1040" y="0" width="628" height="941" preserveAspectRatio="xMidYMid meet" mask="url(#hero-original-mask)" filter="url(#hero-original-light)" onLoad={() => markLoaded(i)} />
    </svg> : <img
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
