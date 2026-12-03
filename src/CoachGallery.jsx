import { useEffect, useRef, useState } from 'react'
const photos=[
 {src:'/media/anto-sonrisa-estudio.png',alt:'Anto Leoni sonriendo en el estudio',position:'center 29%'},
 {src:'/media/anto-fuerza-estudio.png',alt:'Anto Leoni entrenando con una mancuerna',position:'center 35%'},
 {src:'/media/anto-barra.jpg',alt:'Anto Leoni con una barra en el gimnasio al aire libre',position:'55% center'},
 {src:'/media/anto-calma.jpg',alt:'Anto Leoni en un momento de calma al aire libre',position:'center center'},
]
export default function CoachGallery(){
 const ref=useRef(null)
 const [active,setActive]=useState(0),[visible,setVisible]=useState(false),[reduced,setReduced]=useState(false)
 useEffect(()=>{const media=matchMedia('(prefers-reduced-motion: reduce)');const sync=()=>setReduced(media.matches);sync();media.addEventListener('change',sync);const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting),{threshold:.1});observer.observe(ref.current);return()=>{media.removeEventListener('change',sync);observer.disconnect()}},[])
 useEffect(()=>{if(reduced||!visible)return;const timer=setInterval(()=>{if(!document.hidden)setActive(i=>(i+1)%photos.length)},5000);return()=>clearInterval(timer)},[reduced,visible])
 return <div ref={ref} className="f-coach-photo f-coach-gallery" role="region" aria-label="Fotos de Anto Leoni">{photos.map((photo,i)=><img key={photo.src} src={photo.src} alt={photo.alt} aria-hidden={i!==active} className={i===active?'is-active':''} style={{objectPosition:photo.position}} loading="lazy"/>)}</div>
}
