import { useEffect, useState } from 'react'
import photoBounds from './client-photo-bounds.json'
import { ArrowUpRight, Star } from 'lucide-react'

// Incorporar únicamente reseñas reales y su enlace público de origen.
const googleReviews = []
const googleProfileUrl = ''

export function ComparisonPhoto({phase,active,originals}){
 const [ready,setReady]=useState(false)
 const key=`${phase}${active+1}`,mask=`/media/clientes/${key}.png`,original=`/${key}.jpg`
 const bounds=photoBounds[key],id=`mask-${key}`
 useEffect(()=>{let cancelled=false;setReady(false);const image=new Image();image.onload=()=>{if(!cancelled)setReady(true)};image.src=mask;return()=>{cancelled=true}},[mask])
 const label=`${phase==='antes'?'Antes':'Después'} del acompañamiento — cliente ${active+1}`
 if(originals||!ready||!bounds)return <img src={original} alt={label} loading="lazy"/>
 const [bx,by,bw,bh]=bounds.box,padX=bw*.35,padY=bh*.1
 const left=Math.max(0,bx-padX),top=Math.max(0,by-padY)
 const contextBox=[left,top,Math.min(bounds.width,bx+bw+padX)-left,Math.min(bounds.height,by+bh+padY)-top]
 // Conservar contexto real alrededor de la persona, con desenfoque sólo en el fondo.
 return <svg className="f-client-context" viewBox={contextBox.join(" ")} preserveAspectRatio="xMidYMid slice" role="img" aria-label={label}><defs><filter id={`${id}-background`} x="-5%" y="-5%" width="110%" height="110%" colorInterpolationFilters="sRGB"><feGaussianBlur stdDeviation="6" edgeMode="duplicate"/></filter><filter id={`${id}-soft-edge`}><feGaussianBlur stdDeviation="1.3"/></filter><mask id={id} maskUnits="userSpaceOnUse" x="0" y="0" width={bounds.width} height={bounds.height} style={{maskType:'alpha'}}><image href={mask} width={bounds.width} height={bounds.height} filter={`url(#${id}-soft-edge)`}/></mask></defs><image href={original} width={bounds.width} height={bounds.height} preserveAspectRatio="xMidYMid meet" filter={`url(#${id}-background)`}/><image href={original} width={bounds.width} height={bounds.height} preserveAspectRatio="xMidYMid meet" mask={`url(#${id})`}/></svg>
}
const demoReviews = [
 {name:'Ejemplo 01',topic:'ENTRENAMIENTO',text:'Me ayuda tener una rutina clara y saber por dónde empezar. Puedo avanzar a mi ritmo y consultar lo que no entiendo.'},
 {name:'Ejemplo 02',topic:'HÁBITOS',text:'Estoy aprendiendo a organizarme sin querer cambiar todo de golpe. Los pequeños pasos hacen que cuidarme sea más sencillo.'},
 {name:'Ejemplo 03',topic:'ACOMPAÑAMIENTO',text:'Valoro poder contar cómo me siento y adaptar el plan a mi semana. Sentirme escuchada marca la diferencia.'},
 {name:'Ejemplo 04',topic:'ALIMENTACIÓN',text:'Me gusta pensar en comidas que encajen con mis gustos y mis horarios. Cuidarme también puede ser algo que disfrute.'},
]
export function Reviews(){
 const demo=googleReviews.length===0
 const reviews=demo?demoReviews:googleReviews
 return <div className="f-reviews f-reviews-showcase" aria-labelledby="reviews-title">
  <div className="f-review-intro"><span className="f-kicker">{demo?'VISTA PREVIA · RESEÑAS SIMULADAS':'EXPERIENCIAS CON ANTO'}</span><h3 id="reviews-title">LA CONFIANZA<br/><span>SE CONSTRUYE.</span></h3><p>Entrenar, cuidarte y sentirte acompañado.<br/>Un espacio para contar cómo se vive el proceso.</p>{demo&&<small>Textos de ejemplo para mostrar el diseño. No son opiniones reales ni valoraciones de Google.</small>}</div>
  <div className="f-review-window" tabIndex={0} aria-label="Reseñas: enfocar o pasar el cursor para pausar"><div className={`f-review-track ${reviews.length>1?'is-moving':''}`}>{[0,...(reviews.length>1?[1]:[])].map(copy=><div className="f-review-group" key={copy} aria-hidden={copy===1?true:undefined} inert={copy===1?'':undefined}>{reviews.map((review,i)=><article className="f-review-card" key={review.url||i}><header><span className="f-review-avatar" aria-hidden="true">{demo?String(i+1).padStart(2,'0'):review.name.slice(0,1)}</span><div><strong>{review.name}</strong><small>{demo?'Reseña simulada':'Reseña en Google'}</small></div></header><div aria-label={demo?'5 estrellas de ejemplo':`${review.rating} de 5 estrellas`} className="f-review-stars">{Array.from({length:5},(_,n)=><Star key={n} size={15} fill={n<(demo?5:review.rating)?'currentColor':'none'} aria-hidden="true"/>)}</div><blockquote>{review.text}</blockquote><footer>{demo?<span>{review.topic}</span>:<a href={review.url} target="_blank" rel="noreferrer" tabIndex={copy===1?-1:undefined}>Ver en Google <ArrowUpRight size={14}/></a>}</footer></article>)}</div>)}</div></div>
  <div className="f-review-bottom"><span>{demo?'Así se verán las futuras opiniones de tus clientes.':'Cada experiencia tiene su propia historia.'}</span></div>
  {!demo&&googleProfileUrl&&<a className="f-text-link" href={googleProfileUrl} target="_blank" rel="noreferrer">Compartí tu experiencia en Google <ArrowUpRight size={16}/></a>}
 </div>
}