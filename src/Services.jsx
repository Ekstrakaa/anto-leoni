import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ArrowUpRight, Check, X, Target, Heart, Salad, Dumbbell, CalendarDays, MessageCircle, Globe, Home, ClipboardList, Clock, UtensilsCrossed, ShoppingBasket } from 'lucide-react'
import './services.css'

const services = [
  {
    id: '01', posterLine: 'TU GUÍA, DONDE ESTÉS', tag: 'DESDE DONDE ESTÉS', title: 'COACHING', accent: 'ONLINE', image: '/media/anto-barra.jpg', position: '54% 40%',
    description: 'Un acompañamiento personal que se adapta a tu vida, estés donde estés.',
    intro: 'No importa dónde estés: encontremos una forma de entrenar y cuidarte que tenga sentido para vos.',
    audience: 'Para vos si querés una guía cercana a distancia y un camino pensado para tu rutina.',
    points: ['Una conversación sobre tus objetivos y tu experiencia', 'Entrenamiento pensado para tu rutina y tu espacio', 'Contacto y seguimiento a conversar con Anto'],
    focus: 'Avanzar con una guía que se adapte a tu vida, incluso cuando tus semanas cambian.',
    message: 'Hola Anto, quiero consultar por el coaching online. Estoy en… y mis objetivos son…',
  },
  {
    id: '02', posterLine: 'MOVIMIENTO EN TU ESPACIO', tag: 'ENTRENÁ EN TU ESPACIO', title: 'COACHING', accent: 'EN CASA', image: '/media/anto-plan-casa.jpg', position: '50% 40%',
    description: 'Hacé espacio para vos con movimiento adaptado a tu casa y a tu ritmo.',
    intro: 'Tu casa también puede ser el lugar para empezar. Conversemos sobre tu espacio y lo que necesitás.',
    audience: 'Para vos si preferís entrenar en casa y querés consultar la opción presencial.',
    points: ['Tu espacio y el material que tengas disponible', 'Opciones para tu nivel y tus horarios', 'Zona, disponibilidad y condiciones a confirmar'],
    focus: 'Hacer del movimiento una parte posible de tu día, desde la comodidad de tu casa.',
    message: 'Hola Anto, quiero consultar por el coaching en casa. Vivo en… y me gustaría saber cómo funciona.',
  },
  {
    id: '03', posterLine: 'UN PASO A LA VEZ', tag: 'UN OBJETIVO A TU RITMO', title: 'TUS PRIMEROS', accent: '5 KILOS', image: '/media/servicio-objetivo.jpg', position: '50% 34%',
    description: 'Un primer objetivo, con una mirada personal y hábitos que puedas sostener.',
    intro: 'Si querés bajar de peso, conversemos sobre un camino que tenga sentido para vos y tu vida.',
    audience: 'Para vos si querés comenzar con un objetivo claro y sentirte acompañada o acompañado.',
    points: ['Tu historia, tu punto de partida y tus objetivos', 'Movimiento y hábitos adaptados a tu vida', 'Un proceso y unos tiempos para conversar con Anto'],
    focus: 'Dar pasos posibles hacia tu objetivo, respetando tu cuerpo y tu propio proceso.',
    message: 'Hola Anto, quiero consultar por un acompañamiento para bajar de peso y saber cómo empezar.',
  },
  {
    id: '04', posterLine: 'COMER BIEN, A TU MANERA', tag: 'COMER BIEN EN TU DÍA A DÍA', title: 'ALIMENTACIÓN', accent: 'A TU MEDIDA', image: '/media/anto-alimentacion-editorial.png', detailImage: '/media/portada-alimentacion-bodegon.png', position: '52% 45%',
    description: 'Organizá tus comidas con opciones que te gusten y se adapten a tu vida.',
    intro: 'Comer bien también puede ser disfrutar. Hablemos de tus gustos, tus horarios y tu día a día.',
    audience: 'Para vos si querés ordenar tu alimentación con ideas que encajen en tu rutina.',
    points: ['Tus gustos y tus hábitos actuales', 'Ideas para organizar tus comidas cotidianas', 'Alcance de la propuesta a definir con Anto'],
    focus: 'Encontrar una manera de cuidarte que deje espacio para disfrutar la comida.',
    message: 'Hola Anto, quiero consultar por los planes y la orientación de alimentación.',
  },
  {
    id: '05', posterLine: 'CUIDARTE A TU MANERA', tag: 'FUERZA · HÁBITOS · BIENESTAR', title: 'ADIÓS', accent: 'CELULITIS', image: '/media/anto-playa-sombrero.jpg', position: '50% 50%',
    description: 'Una propuesta para conocer tu piel y sumar hábitos de bienestar a tu ritmo.',
    message: 'Hola Anto, quiero consultar por el plan Adiós celulitis, su contenido y cómo funciona.',
  },
  {
    id: '06', posterLine: 'ESCUCHÁ TU CUERPO', tag: 'BIENESTAR DIGESTIVO', title: 'BYE BYE', accent: 'INFLAMACIÓN', image: '/media/anto-bienestar-foto-fondo.png', position: '50% 25%',
    description: 'Un espacio para conversar sobre bienestar digestivo y hábitos que encajen en tu día a día.',
    message: 'Hola Anto, quiero consultar por el plan Bye bye inflamación, su contenido y cómo funciona.',
  },
]
const whatsapp = message => `https://wa.me/34610939223?text=${encodeURIComponent(message)}`

function Poster({service, large = false}) {
  return <div className={'plan-poster' + (large ? ' plan-poster-large' : '') + (service.featured ? ' plan-poster-featured' : '') + (service.id === '04' && large ? ' plan-poster-nutrition' : '') + (service.id === '05' && large ? ' plan-poster-skin' : '') + (service.id === '06' && large ? ' plan-poster-digestion' : '')}>
    <img src={large && service.detailImage ? service.detailImage : service.image} alt="" style={{objectPosition: large && service.detailImage ? "center center" : service.position}}/>
    <div className="plan-poster-top"><span>ANTO LEONI <i>✳</i> FEEL &amp; MOVE</span><span>{service.id} / 06</span></div>
    <div className="plan-poster-copy"><span>{service.tag}</span><strong>{service.title}<br/><em>{service.accent}</em></strong>{service.id === '06' && large ? <p className="plan-poster-message">¿Te sentís hinchada? Dale espacio a tu bienestar con un plan para vos.</p> : <small>{service.posterLine} <ArrowUpRight size={15}/></small>}</div>
  </div>
}

const goalTopics = [
  {Icon: Target, title: 'TU OBJETIVO', text: 'Contame qué querés lograr y desde dónde empezás.'},
  {Icon: Heart, title: 'TU BIENESTAR', text: 'Un camino que tenga en cuenta cómo te sentís.'},
  {Icon: Salad, title: 'TUS HÁBITOS', text: 'Hablemos de tu alimentación y tu día a día.'},
  {Icon: Dumbbell, title: 'MOVIMIENTO', text: 'Opciones para moverte según tu experiencia.'},
  {Icon: CalendarDays, title: 'TU RITMO', text: 'Tu rutina, tus tiempos y lo que podés sostener.'},
  {Icon: MessageCircle, title: 'ACOMPAÑAMIENTO', text: 'Conversemos sobre el plan y sus condiciones.'},
]

const skinTopics = [
  {Icon: Target, title: 'CONOCÉ TU PIEL', text: 'Una charla sobre la celulitis y tus dudas.'},
  {Icon: Salad, title: 'ALIMENTACIÓN', text: 'Ideas para tus hábitos cotidianos.'},
  {Icon: Dumbbell, title: 'ENTRENAMIENTO', text: 'Opciones de movimiento a tu medida.'},
  {Icon: Heart, title: 'BIENESTAR', text: 'Cuidarte respetando tu cuerpo.'},
  {Icon: CalendarDays, title: 'TU RUTINA', text: 'Hábitos posibles para tu día a día.'},
  {Icon: MessageCircle, title: 'ACOMPAÑAMIENTO', text: 'Conversá con Anto sobre el plan.'},
]
const digestionTopics = [
  {Icon: Salad, title: 'ALIMENTACIÓN', text: 'Conversá sobre tus comidas y preferencias.'},
  {Icon: Target, title: 'TU PUNTO DE PARTIDA', text: 'Contale a Anto cómo te sentís.'},
  {Icon: Heart, title: 'HÁBITOS', text: 'Explorá cambios posibles en tu día a día.'},
  {Icon: CalendarDays, title: 'DESCANSO Y RUTINA', text: 'Tu descanso y tus horarios también importan.'},
  {Icon: Dumbbell, title: 'MOVIMIENTO', text: 'Encontrá una forma de moverte a tu ritmo.'},
  {Icon: MessageCircle, title: 'ACOMPAÑAMIENTO', text: 'Consultá el alcance del plan con Anto.'},
]
const individualDetails = {
  '01': {
    intro: 'Una guía cercana para entrenar y cuidarte desde donde estés.',
    mark: '1:1',
    overview: 'Contame tus objetivos, tu experiencia y cómo es tu semana.',
    topics: [
      {Icon: Globe, title: 'A DISTANCIA', text: 'Una propuesta online, estés donde estés.'},
      {Icon: Target, title: 'TUS OBJETIVOS', text: 'Conversemos sobre tu punto de partida.'},
      {Icon: Dumbbell, title: 'TU ENTRENAMIENTO', text: 'Opciones para tu nivel y tu espacio.'},
      {Icon: CalendarDays, title: 'TU SEMANA', text: 'Movimiento pensado para tus horarios.'},
      {Icon: MessageCircle, title: 'CONTACTO CON ANTO', text: 'Consultá cómo será la comunicación.'},
      {Icon: ClipboardList, title: 'SEGUIMIENTO', text: 'Conversemos sobre revisiones y ajustes.'},
    ],
  },
  '02': {
    intro: 'Hacé lugar para moverte en casa, con una propuesta a tu ritmo.',
    mark: 'CASA',
    overview: 'Contame dónde vivís, qué espacio tenés y cómo te gusta entrenar.',
    topics: [
      {Icon: Home, title: 'TU ESPACIO', text: 'Hablemos del lugar donde querés moverte.'},
      {Icon: Dumbbell, title: 'TU MATERIAL', text: 'Revisemos qué equipo tenés disponible.'},
      {Icon: Target, title: 'TU NIVEL', text: 'Opciones según tu experiencia y objetivos.'},
      {Icon: Clock, title: 'TUS HORARIOS', text: 'Una rutina que encaje en tu semana.'},
      {Icon: Globe, title: 'DISPONIBILIDAD', text: 'Consultá la zona y la opción presencial.'},
      {Icon: MessageCircle, title: 'CON ANTO', text: 'Acordá el formato y las condiciones.'},
    ],
  },
  '04': {
    intro: 'Comer bien también puede ser disfrutar lo que hay en tu plato.',
    mark: 'VOS',
    overview: 'Hablemos de tus gustos, tus horarios y la forma en que comés hoy.',
    topics: [
      {Icon: Heart, title: 'TUS GUSTOS', text: 'La comida que disfrutás también cuenta.'},
      {Icon: Salad, title: 'TUS HÁBITOS', text: 'Conversemos sobre tu punto de partida.'},
      {Icon: CalendarDays, title: 'TU SEMANA', text: 'Ideas para organizar tus comidas.'},
      {Icon: ShoppingBasket, title: 'TU DÍA A DÍA', text: 'Opciones para tus compras y horarios.'},
      {Icon: UtensilsCrossed, title: 'A TU MANERA', text: 'Buscá variedad que encaje en tu rutina.'},
      {Icon: MessageCircle, title: 'CON ANTO', text: 'Consultá el alcance de la propuesta.'},
    ],
  },
}
function GoalPlanDetails({service}) {
  const isSkin = service.id === '05'
  const isDigestion = service.id === '06'
  const individual = individualDetails[service.id]
  const topics = individual?.topics ?? (isDigestion ? digestionTopics : isSkin ? skinTopics : goalTopics)
  const detailsRef = useRef(null)
  useEffect(() => {
    const root = detailsRef.current?.closest('dialog')
    const topics = detailsRef.current?.querySelectorAll('.goal-plan-topic')
    if (!root || !topics?.length || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('goal-topic-visible'); observer.unobserve(entry.target) }
    }), { root, threshold: 0.1 })
    topics.forEach(topic => { topic.classList.add('goal-topic-pending'); observer.observe(topic) })
    return () => observer.disconnect()
  }, [])
  return <div className="goal-plan" ref={detailsRef}>
    <div className="goal-plan-brand">ANTO LEONI <span>✳</span> FEEL &amp; MOVE <span>{service.id} / 06</span></div>
    <div className="goal-plan-header"><span>{service.tag}</span><h2 id="plan-dialog-title">{service.title} <strong>{service.accent}</strong></h2><p>{individual?.intro ?? (isDigestion ? "Escuchá tu cuerpo y descubrí hábitos que se adapten a tu vida." : isSkin ? "Cuidá tu piel y sentite bien con hábitos pensados para tu vida." : "Un camino para cuidarte, con hábitos que puedan acompañarte en tu vida real.")}</p></div>
    <div className="goal-plan-main"><div className={"goal-plan-number" + (isSkin || isDigestion || individual ? " goal-plan-skin-mark" : "") + (individual ? " goal-plan-word-mark" : "")} aria-hidden="true">{individual ? <strong>{individual.mark}</strong> : isSkin || isDigestion ? <strong>✳</strong> : <><strong>5</strong><span>KILOS</span></>}</div><div className="goal-plan-overview"><span>UNA PROPUESTA PERSONAL</span><p>{individual?.overview ?? (isDigestion ? "Cada cuerpo es distinto. Conversemos sobre tus hábitos y lo que necesitás." : isSkin ? "La celulitis es natural. Conversemos sobre tus objetivos y cómo acompañarte." : "Cada punto de partida es diferente. Vamos a conversar sobre el tuyo.")}</p></div></div>
    <div className="goal-plan-topics"><h3>¿QUÉ VAMOS A CONVERSAR?</h3><div className="goal-plan-grid">{topics.map(({Icon,title,text}, index)=><div className="goal-plan-topic" key={title} style={{'--goal-delay':`${1100+index*180}ms`}}><span className="goal-plan-icon"><Icon size={18} aria-hidden="true"/></span><div><h4>{title}</h4><p>{text}</p></div></div>)}</div></div>
    <p className="goal-plan-clarity">El contenido, la duración y el seguimiento se conversan con Anto antes de contratar.</p>
    <div className="goal-plan-bottom"><div><span>PRECIO DEL PLAN</span><strong>35 €</strong></div><a href={whatsapp(service.message)} target="_blank" rel="noreferrer" aria-label="Consultar con Anto por WhatsApp; el mensaje no se envía automáticamente">CONSULTAR CON ANTO <ArrowUpRight size={17} aria-hidden="true"/></a></div>
  </div>
}

function PlanDialog({service, onClose}) {
  const dialog = useRef(null)
  useEffect(() => { if (service && !dialog.current?.open) dialog.current?.showModal() }, [service])
  if (!service) return null
  return <dialog ref={dialog} className="plan-dialog plan-dialog-goal" aria-labelledby="plan-dialog-title" onClose={onClose} onClick={e => { if (e.target === e.currentTarget) e.currentTarget.close() }}>
    <div className="plan-dialog-shell">
      <button className="plan-close" type="button" onClick={() => dialog.current.close()} aria-label="Cerrar detalle del plan"><X size={21}/></button>
      <div className="plan-gallery"><div className="plan-gallery-frame"><Poster service={service} large/></div></div>
      {['01', '02', '03', '04', '05', '06'].includes(service.id) ? <GoalPlanDetails service={service}/> : <div className="plan-dialog-content">
        <span className="plan-dialog-kicker">FEEL &amp; MOVE / {service.tag}</span>
        <h2 id="plan-dialog-title">{service.title} <em>{service.accent}</em></h2>
        <p className="plan-dialog-intro">{service.intro}</p>
        <div className="plan-dialog-line"/>
        <span className="plan-detail-label">EL PUNTO DE PARTIDA</span>
        <h3>¿ES PARA VOS?</h3>
        <p>{service.audience}</p>
        <span className="plan-detail-label plan-detail-label-list">LO QUE VAMOS A CONVERSAR</span>
        <ul>{service.points.map(point => <li key={point}><Check size={16} aria-hidden="true"/>{point}</li>)}</ul>
        <div className="plan-focus"><span>LA IDEA</span><p>{service.focus}</p></div>
        <div className="plan-dialog-price"><div><span>{service.featured ? 'PRECIO ESPECIAL' : 'PRECIO DEL PLAN'}</span><strong>{service.featured ? 'A consultar' : '35 €'}</strong></div><small>{service.featured ? <>Consultá con Anto el precio<br/>y las condiciones especiales.</> : <>Duración y contenido<br/>a conversar con Anto.</>}</small></div>
        <a className="plan-dialog-cta" href={whatsapp(service.message)} target="_blank" rel="noreferrer">{service.featured ? 'CONSULTAR EL PLAN COMPLETO' : 'CONSULTAR ESTE PLAN'} <ArrowUpRight size={18}/></a>
        <p className="plan-dialog-note">Se abre WhatsApp con un mensaje preparado. Vos decidís si enviarlo.</p>
      </div>}
    </div>
  </dialog>
}

export default function Services() {
  const [selected, setSelected] = useState(null)
  return <section className="f-services" id="acompanamiento" aria-labelledby="services-title">
    <div className="f-services-inner">
      <header className="f-services-heading f-reveal"><div><span className="f-kicker">EL PRIMER PASO ES ELEGIRTE</span><h2 id="services-title">TU CAMINO.<br/><span>TU PLAN.</span></h2></div><p>Elegí el plan que más te resuene. Explorá cada propuesta y conversemos para encontrar el camino que encaje con vos.</p></header>
      <div className="f-services-note"><span>UNA PROPUESTA PARA VOS</span><p>Cada plan cuesta 35 €. Elegí el que más conecte con lo que necesitás y conversá con Anto.</p></div>
      <div className="f-services-grid">{services.filter(service => !service.featured).map(service => <article className="f-service-card f-reveal" key={service.id}>
        <button type="button" className="plan-card-button" onClick={() => setSelected(service)} aria-label={`Conocer el plan ${service.title} ${service.accent}`}><Poster service={service}/></button>
        <div className="plan-card-summary"><h3>{service.title} {service.accent}</h3><p>{service.description}</p><div><span>PRECIO DEL PLAN</span><strong>35 €</strong></div><button type="button" aria-label={`Explorar plan ${service.title} ${service.accent}`} onClick={() => setSelected(service)}>EXPLORAR PLAN <ArrowRight size={16}/></button></div>
      </article>)}</div>
      <p className="f-services-footnote">Las imágenes de los planes de 5 kilos, alimentación y bienestar digestivo incluyen ediciones o composiciones creadas con IA. Cada proceso es diferente: los resultados y tiempos dependen de cada persona.</p>
    </div>
    <PlanDialog service={selected} onClose={() => setSelected(null)}/>
  </section>
}
