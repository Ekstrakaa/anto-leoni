import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ArrowUpRight, Check, X } from 'lucide-react'
import './services.css'

const services = [
  {
    id: '01', tag: 'DESDE DONDE ESTÉS', title: 'COACHING', accent: 'ONLINE', image: '/media/anto-barra.jpg', position: '54% 40%',
    description: 'Entrená con una propuesta pensada para vos, estés donde estés.',
    intro: 'Una forma cercana de trabajar con Anto, adaptada a tus objetivos, horarios y experiencia.',
    audience: 'Para vos si buscás acompañamiento personal desde cualquier lugar.',
    points: ['Tu punto de partida y tus objetivos', 'Entrenamiento adaptado a tu rutina', 'Contacto directo y ajustes a conversar'],
    message: 'Hola Anto, quiero consultar por el coaching online. Estoy en… y mis objetivos son…',
  },
  {
    id: '02', tag: 'ENTRENÁ EN TU ESPACIO', title: 'COACHING', accent: 'EN CASA', image: '/media/anto-plan-casa.jpg', position: '50% 40%',
    description: 'Dale espacio al movimiento en tu casa, desde tu propio nivel.',
    intro: 'Una propuesta para entrenar en tu espacio y encontrar una rutina que encaje con tu día a día.',
    audience: 'Para vos si preferís entrenar en casa y querés consultar la opción presencial.',
    points: ['Tu espacio y el material disponible', 'Opciones para tu nivel y horarios', 'Cobertura y condiciones a confirmar'],
    message: 'Hola Anto, quiero consultar por el coaching en casa. Vivo en… y me gustaría saber cómo funciona.',
  },
  {
    id: '03', tag: 'UN OBJETIVO A TU RITMO', title: 'TUS PRIMEROS', accent: '5 KILOS', image: '/media/servicio-objetivo.jpg', position: '50% 34%',
    description: 'Un primer objetivo, con una mirada personal y hábitos que puedas sostener.',
    intro: 'Si querés bajar de peso, podés conversar con Anto sobre un camino que tenga sentido para vos.',
    audience: 'Para vos si querés empezar con un objetivo claro y acompañamiento cercano.',
    points: ['Tu historia y punto de partida', 'Hábitos y movimiento para tu rutina', 'Objetivos y tiempos a conversar'],
    message: 'Hola Anto, quiero consultar por un acompañamiento para bajar de peso y saber cómo empezar.',
  },
  {
    id: '04', tag: 'COMER BIEN EN TU DÍA A DÍA', title: 'ALIMENTACIÓN', accent: 'A TU MEDIDA', image: '/media/anto-plan-alimentacion.jpg', position: '52% 45%',
    description: 'Organizá tus comidas con opciones que te gusten y se adapten a tu vida.',
    intro: 'Conversá con Anto sobre tus gustos, horarios y la forma de organizar tu alimentación cotidiana.',
    audience: 'Para vos si querés ordenar tu alimentación sin dejar de disfrutarla.',
    points: ['Tus gustos y hábitos actuales', 'Ideas para organizar tus comidas', 'Propuesta y alcance a definir con Anto'],
    message: 'Hola Anto, quiero consultar por los planes y la orientación de alimentación.',
  },
]
const whatsapp = message => `https://wa.me/34610939223?text=${encodeURIComponent(message)}`

function Poster({service, large = false}) {
  return <div className={'plan-poster' + (large ? ' plan-poster-large' : '')}>
    <img src={service.image} alt="" style={{objectPosition: service.position}}/>
    <div className="plan-poster-top"><span>ANTO LEONI <i>✳</i> FEEL &amp; MOVE</span><span>{service.id} / 04</span></div>
    <div className="plan-poster-copy"><span>{service.tag}</span><strong>{service.title}<br/><em>{service.accent}</em></strong><small>UN PLAN PENSADO PARA VOS <ArrowUpRight size={15}/></small></div>
  </div>
}

function PlanDialog({service, onClose}) {
  const dialog = useRef(null)
  const [slide, setSlide] = useState(0)
  useEffect(() => { if (service && !dialog.current?.open) dialog.current?.showModal() }, [service])
  useEffect(() => { setSlide(0) }, [service])
  if (!service) return null
  return <dialog ref={dialog} className="plan-dialog" aria-labelledby="plan-dialog-title" onClose={onClose} onClick={e => { if (e.target === e.currentTarget) e.currentTarget.close() }}>
    <div className="plan-dialog-shell">
      <button className="plan-close" type="button" onClick={() => dialog.current.close()} aria-label="Cerrar detalle del plan"><X size={21}/></button>
      <div className="plan-gallery">
        <div className="plan-gallery-frame" aria-live="polite">
          {slide === 0 ? <Poster service={service} large/> : <div className="plan-info-poster">
            <div className="plan-info-overline">ANTO LEONI <span>✳</span> FEEL &amp; MOVE</div>
            <span className="plan-info-label">UNA PROPUESTA PARA VOS</span>
            <h3>EL PLAN,<br/><em>A TU MANERA.</em></h3>
            <p>{service.audience}</p>
            <div className="plan-info-points">{service.points.map((point,i) => <div key={point}><span>0{i+1}</span><p>{point}</p></div>)}</div>
            <small>LOS DETALLES SE CONVERSAN CON ANTO</small>
          </div>}
        </div>
        <div className="plan-gallery-nav" aria-label="Presentación del plan">
          <button type="button" aria-pressed={slide === 0} onClick={() => setSlide(0)}><span>01</span> PORTADA</button>
          <button type="button" aria-pressed={slide === 1} onClick={() => setSlide(1)}><span>02</span> CONOCÉ EL PLAN</button>
          <button type="button" className="plan-next" onClick={() => setSlide(slide === 0 ? 1 : 0)} aria-label={slide === 0 ? 'Ver información del plan' : 'Volver a la portada'}><ArrowRight size={19}/></button>
        </div>
      </div>
      <div className="plan-dialog-content">
        <span className="plan-dialog-kicker">FEEL &amp; MOVE / {service.tag}</span>
        <h2 id="plan-dialog-title">{service.title} <em>{service.accent}</em></h2>
        <p className="plan-dialog-intro">{service.intro}</p>
        <div className="plan-dialog-line"/>
        <h3>UN PLAN PARA VOS</h3>
        <p>{service.audience}</p>
        <ul>{service.points.map(point => <li key={point}><Check size={16} aria-hidden="true"/>{point}</li>)}</ul>
        <div className="plan-dialog-price"><div><span>PRECIO DE EJEMPLO</span><strong>35 €</strong></div><small>Importe, duración y contenido<br/>a confirmar con Anto.</small></div>
        <a className="plan-dialog-cta" href={whatsapp(service.message)} target="_blank" rel="noreferrer">CONSULTAR ESTE PLAN <ArrowUpRight size={18}/></a>
        <p className="plan-dialog-note">El botón abre WhatsApp. Conversá con Anto antes de contratar.</p>
      </div>
    </div>
  </dialog>
}

export default function Services() {
  const [selected, setSelected] = useState(null)
  return <section className="f-services" id="acompanamiento" aria-labelledby="services-title">
    <div className="f-services-inner">
      <header className="f-services-heading f-reveal"><div><span className="f-kicker">EL PRIMER PASO ES ELEGIRTE</span><h2 id="services-title">TU CAMINO.<br/><span>TU PLAN.</span></h2></div><p>Elegí lo que querés trabajar. Explorá cada plan y conversemos para encontrar la propuesta que encaje con vos.</p></header>
      <div className="f-services-note"><span>PRECIOS DE EJEMPLO</span><p>Los 35 € son una referencia visual, no una tarifa confirmada. Anto te informa el precio, la duración y lo que incluye cada propuesta antes de contratar.</p></div>
      <div className="f-services-grid">{services.map(service => <article className="f-service-card f-reveal" key={service.id}>
        <button type="button" className="plan-card-button" onClick={() => setSelected(service)} aria-label={`Conocer el plan ${service.title} ${service.accent}`}><Poster service={service}/><span className="plan-card-view">VER EL PLAN <ArrowUpRight size={17}/></span></button>
        <div className="plan-card-summary"><h3>{service.title} {service.accent}</h3><p>{service.description}</p><div><span>PRECIO DE EJEMPLO</span><strong>35 €</strong></div><button type="button" onClick={() => setSelected(service)}>EXPLORAR PLAN <ArrowRight size={16}/></button></div>
      </article>)}</div>
      <p className="f-services-footnote">La imagen del plan de 5 kilos es una ilustración creada con IA. Cada proceso es diferente: los resultados y tiempos dependen de cada persona.</p>
    </div>
    <PlanDialog service={selected} onClose={() => setSelected(null)}/>
  </section>
}

