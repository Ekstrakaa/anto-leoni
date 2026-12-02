import { useEffect, useRef, useState } from 'react'
import { ComparisonPhoto } from './ClientStories'
import './client-stories.css'

export default function StoryFeature() {
  const [active, setActive] = useState(0)
  const [reduced, setReduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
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
    const reduce = event => setReduced(event.matches)
    motion.addEventListener('change', reduce)
    return () => { document.removeEventListener('visibilitychange', update); motion.removeEventListener('change', reduce) }
  }, [])
  const running = visible && pageVisible && !reduced
  useEffect(() => {
    if (!running) return
    const timer = window.setTimeout(() => setActive(i => (i + 1) % 4), 9000)
    return () => window.clearTimeout(timer)
  }, [active, running])

  return <section ref={sectionRef} className="story-feature" id="historias" aria-labelledby="stories-title">
    <div className="story-feature-inner">
      <header className="story-editorial-heading f-reveal">
        <div><span className="f-kicker">PERSONAS QUE CONFIARON EN ANTO</span><h2 id="stories-title">CADA PERSONA.<br/><span>SU PROCESO.</span></h2></div>
        <p>Cuatro historias, cuatro puntos de partida. Un camino propio para cada persona.</p>
      </header>
      <div className="story-experience" role="region" aria-roledescription="carrusel" aria-label="Historias de clientes">
        <div className="story-frame" id="client-comparison" aria-label={'Antes y después, caso ' + (active + 1)}>
          <div className="story-frame-top"><span>UNA HISTORIA REAL <i>✳</i></span><span>ANTO LEONI · FEEL &amp; MOVE</span></div>
          <div className="story-photographs" key={active}>
            {['antes','despues'].map((phase) => <figure key={phase} className="story-photo"><div className="story-photo-image"><ComparisonPhoto phase={phase} active={active} originals={false}/></div><figcaption><span>{phase==='antes'?'ANTES':'DESPUÉS'}</span><span aria-hidden="true">{phase==='antes'?'01':'02'}</span></figcaption></figure>)}
          </div>
          <div className="story-frame-bottom"><span>EL CAMBIO SE CONSTRUYE PASO A PASO</span><span>0{active + 1} <i>/</i> 04</span></div>
        </div>
        <aside className="story-details">
          <span className="story-overline">HISTORIAS DE CAMBIO <i>✳</i></span>

          <h3>CADA CAMINO<br/><em>ES ÚNICO.</em></h3>
          <p>Detrás de cada cambio hay tiempo, constancia y una historia personal.</p>

        </aside>
      </div>
    </div>
  </section>
}
