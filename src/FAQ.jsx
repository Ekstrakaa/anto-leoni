import { useState } from 'react'
import { ArrowUpRight, Plus, Search, X } from 'lucide-react'
import './faq-premium.css'

const normalize = text => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

export default function FAQ({questions, contact}) {
  const [open, setOpen] = useState(null)
  const [query, setQuery] = useState('')
  const term = normalize(query.trim())
  const results = questions.map(([question, answer], index) => ({question, answer, index})).filter(item => normalize(`${item.question} ${item.answer}`).includes(term))
  return <section className="f-section faq-premium" id="preguntas" aria-labelledby="faq-title">
    <div className="faq-premium-intro f-reveal"><span className="f-kicker">ANTES DE EMPEZAR</span><h2 id="faq-title">TUS DUDAS.<br/><em>UN BUEN INICIO.</em></h2><p>No tenés que saberlo todo para empezar. Acá encontrás respuestas para dar el primer paso con tranquilidad.</p><div className="faq-personal"><span>¿PREFERÍS CONVERSAR?</span><p>Estoy para escucharte y ayudarte a encontrar tu camino.</p><a href={contact} target="_blank" rel="noreferrer">HABLÁ CON ANTO <ArrowUpRight size={17} aria-hidden="true"/></a></div></div>
    <div className="faq-premium-main"><div className="faq-premium-heading"><div><span className="f-kicker">LO QUE QUERÉS SABER</span><h3>PREGUNTAS FRECUENTES</h3></div><span aria-hidden="true">✳</span></div>
      <label className="faq-search"><Search size={19} aria-hidden="true"/><span className="faq-search-label">Buscar una pregunta</span><input type="search" value={query} onChange={event => {setQuery(event.target.value); setOpen(null)}} placeholder="Buscá por tema: horarios, precio..."/><span>{query && <button type="button" onClick={() => setQuery('')} aria-label="Borrar búsqueda"><X size={16}/></button>}</span></label>
      <p className="faq-result-count" aria-live="polite">{query ? `${results.length} ${results.length === 1 ? 'respuesta encontrada' : 'respuestas encontradas'}` : 'ELEGÍ UNA PREGUNTA PARA VER LA RESPUESTA'}</p>
      <div className="faq-premium-list">{results.map(({question,answer,index})=><div className={'faq-premium-item' + (open===index?' is-open':'')} key={question}><h4><button type="button" aria-expanded={open===index} aria-controls={'answer-'+index} onClick={()=>setOpen(open===index?null:index)}><span className="faq-item-number">{String(index+1).padStart(2,'0')}</span><span>{question}</span><Plus size={19} aria-hidden="true"/></button></h4><div className={`f-answer ${open===index?'expanded':''}`} id={'answer-'+index} inert={open!==index?'':undefined}><div><p>{answer}</p></div></div></div>)}</div>
      {results.length===0 && <div className="faq-empty"><p>No encontramos esa pregunta. Probá con otra palabra o contame qué necesitás.</p><a href={contact} target="_blank" rel="noreferrer">HABLÁ CON ANTO <ArrowUpRight size={16}/></a></div>}
    </div>
  </section>
}
