import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { ComparisonPhoto } from './ClientStories'
import './client-stories.css'

export default function StoryFeature() {
  const [active, setActive] = useState(0)
  const [originals, setOriginals] = useState(false)
  const [paused, setPaused] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [interacting, setInteracting] = useState(false)
  const [visible, setVisible] = useState(false)
  const [pageVisible, setPageVisible] = useState(!document.hidden)
  const sectionRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    if (!('IntersectionObserver' in window)) { setVisible(true); return }
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.15 })
    observer.observe(section)
    return () => observer.disconnect()
  }, [])
  useEffect(() => {
    const update = () => setPageVisible(!document.hidden)
    document.addEventListener('visibilitychange', update)
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const reduce = event => { if (event.matches) setPaused(true) }
    motion.addEventListener('change', reduce)
    return () => { document.removeEventListener('visibilitychange', update); motion.removeEventListener('change', reduce) }
  }, [])
  const running = visible && pageVisible && !paused && !interacting
  useEffect(() => {
    if (!running) return
    const timer = window.setTimeout(() => setActive(i => (i + 1) % 4), 9000)
    return () => window.clearTimeout(timer)
  }, [active, running])
  const choose = index => setActive((index + 4) % 4)

  return <section ref={sectionRef} className="story-feature" id="historias" aria-labelledby="stories-title">
    <div className="story-feature-inner">
      <header className="story-editorial-heading f-reveal">
        <div><span className="f-kicker">PERSONAS QUE CONFIARON EN ANTO</span><h2 id="stories-title">CADA PERSONA.<br/><span>SU PROCESO.</span></h2></div>
        <p>Cuatro historias, cuatro puntos de partida. Un camino propio para cada persona.</p>
      </header>
      <div className="story-experience" role="region" aria-roledescription="carrusel" aria-label="Historias de clientes" onMouseEnter={() => setInteracting(true)} onMouseLeave={() => setInteracting(false)} onFocusCapture={() => setInteracting(true)} onBlurCapture={e => { if (!e.currentTarget.contains(e.relatedTarget)) setInteracting(false) }}>
        <div className="story-frame" id="client-comparison" aria-label={'Antes y después, caso ' + (active + 1)}>
          <div className="story-frame-top"><span>UNA HISTORIA REAL <i>✳</i></span><span>ANTO LEONI · FEEL &amp; MOVE</span></div>
          <div className="story-photographs" key={active + '-' + originals}>
            {['antes','despues'].map((phase) => <figure key={phase} className="story-photo"><div className="story-photo-image"><ComparisonPhoto phase={phase} active={active} originals={originals}/></div><figcaption><span>{phase==='antes'?'ANTES':'DESPUÉS'}</span><span aria-hidden="true">{phase==='antes'?'01':'02'}</span></figcaption></figure>)}
          </div>
          <div className="story-frame-bottom"><span>EL CAMBIO SE CONSTRUYE PASO A PASO</span><span>0{active + 1} <i>/</i> 04</span></div>
        </div>
        <aside className="story-details">
          <span className="story-overline">HISTORIAS DE CAMBIO <i>✳</i></span>
          <div className="story-number" aria-hidden="true">0{active + 1}<span> / 04</span></div>
          <h3>CADA CAMINO<br/><em>ES ÚNICO.</em></h3>
          <p>Detrás de cada cambio hay tiempo, constancia y una historia personal.</p>
          <div className="story-progress" role="group" aria-label="Elegir historia">{[0,1,2,3].map(i => <button key={i} onClick={() => choose(i)} aria-label={'Ver historia ' + (i+1)} aria-pressed={active===i}><span>0{i+1}</span><i className={active===i?'is-active':''}><b key={active===i ? active + '-' + running : i} className={active===i&&running?'is-running':''}/></i></button>)}</div>
          <div className="story-controls"><div className="story-arrows"><button onClick={() => choose(active-1)} aria-label="Historia anterior"><ChevronLeft size={19}/></button><button onClick={() => choose(active+1)} aria-label="Historia siguiente"><ChevronRight size={19}/></button></div><button className="story-pause" onClick={() => setPaused(p => !p)} aria-label={paused?'Reanudar cambio automático':'Pausar cambio automático'}>{paused?'REANUDAR':'PAUSAR'} <span aria-hidden="true">{paused?'▶':'Ⅱ'}</span></button></div>
          <button className="story-originals" onClick={() => setOriginals(p => !p)} aria-pressed={originals}>{originals?'Suavizar fondo':'Ver sin desenfoque'} <span aria-hidden="true">↗</span></button>
          <p className="story-disclaimer">Cada proceso es individual. Las fotografías muestran momentos distintos y no garantizan un resultado concreto.</p>
        </aside>
      </div>
    </div>
  </section>
}
