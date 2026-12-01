import { ArrowUpRight, Check, Globe2, Home, MoveUpRight, Utensils } from 'lucide-react'
import './services.css'

const services = [
  {
    id: '01', tag: 'DESDE DONDE ESTÉS', title: 'COACHING', accent: 'ONLINE', icon: Globe2,
    image: '/media/anto-fuerza.jpg', imageAlt: 'Anto entrenando con una mancuerna en el estudio', position: 'center 32%',
    description: 'Un acompañamiento personal que se adapta a tus horarios, tu experiencia y tu forma de vivir.',
    points: ['Entrenamiento según tu punto de partida', 'Contacto directo con Anto', 'Propuesta a conversar según tus objetivos'],
    message: 'Hola Anto, quiero consultar por el coaching online. Estoy en… y mis objetivos son…',
  },
  {
    id: '02', tag: 'ENTRENÁ EN TU ESPACIO', title: 'COACHING', accent: 'EN CASA', icon: Home,
    image: '/media/anto-barra.jpg', imageAlt: 'Anto entrenando al aire libre', position: '55% center',
    description: 'Entrenamiento en tu casa, con una propuesta adaptada a tu espacio y al material que tengas.',
    points: ['Coaching presencial a domicilio', 'Opciones para tu nivel y disponibilidad', 'Consultá cobertura y condiciones'],
    message: 'Hola Anto, quiero consultar por el coaching en casa. Vivo en… y me gustaría saber cómo funciona.',
  },
  {
    id: '03', tag: 'UN OBJETIVO A TU RITMO', title: 'TUS PRIMEROS', accent: '5 KILOS', icon: MoveUpRight,
    image: '/media/anto-sonrisa.jpg', imageAlt: 'Anto sonriendo en una sesión de estudio', position: 'center 28%',
    description: 'Si querés bajar de peso, conversá con Anto sobre un camino que tenga sentido para vos.',
    points: ['Objetivos y punto de partida personales', 'Hábitos que puedas sostener', 'Plazos y propuesta a conversar'],
    message: 'Hola Anto, quiero consultar por un acompañamiento para bajar de peso y saber cómo empezar.',
  },
  {
    id: '04', tag: 'COMER BIEN EN TU DÍA A DÍA', title: 'ALIMENTACIÓN', accent: 'A TU MEDIDA', icon: Utensils,
    image: '/media/comida-real.jpg', imageAlt: 'Una comida preparada por Anto', position: 'center center',
    description: 'Ordená tus comidas y encontrá opciones que encajen con tus gustos, horarios y rutina.',
    points: ['Conversación sobre tus hábitos y preferencias', 'Ideas para organizar tus comidas', 'Alcance del plan a definir con Anto'],
    message: 'Hola Anto, quiero consultar por los planes y la orientación de alimentación.',
  },
]

const whatsapp = message => `https://wa.me/34610939223?text=${encodeURIComponent(message)}`

export default function Services() {
  return <section className="f-services" id="acompanamiento" aria-labelledby="services-title">
    <div className="f-services-inner">
      <header className="f-services-heading f-reveal">
        <div><span className="f-kicker">EL PRIMER PASO ES ELEGIRTE</span><h2 id="services-title">TU CAMINO.<br/><span>TU PLAN.</span></h2></div>
        <p>Elegí lo que querés trabajar. Después lo conversás con Anto para encontrar una propuesta que encaje con vos.</p>
      </header>
      <div className="f-services-note"><span>PRECIOS DE EJEMPLO</span><p>Los 35 € son una referencia visual, no una tarifa confirmada. Anto te informa el precio, la duración y lo que incluye cada propuesta antes de contratar.</p></div>
      <div className="f-services-grid">
        {services.map(service => {
          const Icon = service.icon
          return <article className="f-service-card f-reveal" key={service.id}>
            <div className="f-service-cover">
              <div className="f-service-top"><span>FEEL &amp; MOVE <i>✳</i> {service.tag}</span><span>{service.id} / 04</span></div>
              <div className="f-service-art" aria-hidden="true"><div className="f-service-orbit f-service-orbit-a"/><div className="f-service-orbit f-service-orbit-b"/><div className="f-service-art-core"><Icon size={34} strokeWidth={1.35}/></div><i className="f-service-spark f-service-spark-a">✳</i><i className="f-service-spark f-service-spark-b">✦</i></div>
              <div className="f-service-cover-title"><span>UNA PROPUESTA PARA VOS</span><h3>{service.title}<br/><em>{service.accent}</em></h3></div>
            </div>
            <div className="f-service-details">
              <div className="f-service-price"><div><span>PRECIO DE EJEMPLO</span><strong>35 €</strong></div><small>Importe y condiciones<br/>a confirmar con Anto</small></div>
              <p>{service.description}</p>
              <ul>{service.points.map(point => <li key={point}><Check size={15} aria-hidden="true"/><span>{point}</span></li>)}</ul>
              <a className="f-service-cta" href={whatsapp(service.message)} target="_blank" rel="noreferrer">CONSULTAR POR WHATSAPP <ArrowUpRight size={17} aria-hidden="true"/><span className="f-sr-only">: {service.title} {service.accent}</span></a>
            </div>
          </article>
        })}
      </div>
      <p className="f-services-footnote">Cada proceso es diferente. Los resultados y tiempos dependen de cada persona; conversá con Anto sobre lo que necesitás.</p>
    </div>
  </section>
}
