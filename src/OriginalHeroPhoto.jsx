/** The visible woman is the unchanged source JPEG. The matte supplies opacity
 * only. No generated face/body, lighting filter or skin processing is used. */
export default function OriginalHeroPhoto({ photo, index, active, elementRef, onPartLoaded }) {
  const backdrop = `hero-backdrop-${index}`
  const mask = `hero-matte-${index}`
  const edge = `hero-matte-edge-${index}`
  return <svg ref={elementRef}
    className={`f-hero-visual f-hero-slide ${active ? 'is-active' : ''}`}
    viewBox="0 0 1672 941" preserveAspectRatio="xMaxYMid slice"
    role="img" aria-label={photo.alt} aria-hidden={!active}>
    <defs>
      <radialGradient id={backdrop} cx="78%" cy="35%" r="85%">
        <stop offset="0" stopColor="#604966" />
        <stop offset=".48" stopColor="#342837" />
        <stop offset="1" stopColor="#19151e" />
      </radialGradient>
      <filter id={edge} colorInterpolationFilters="sRGB">
        <feMorphology operator="erode" radius={photo.edge} />
        <feGaussianBlur stdDeviation=".25" />
      </filter>
      <mask id={mask} maskUnits="userSpaceOnUse" x="0" y="0" width={photo.width} height={photo.height} style={{ maskType: 'luminance' }}>
        <image href={photo.mask} width={photo.width} height={photo.height} preserveAspectRatio="none" filter={`url(#${edge})`} onLoad={() => onPartLoaded('mask')} />
      </mask>
    </defs>
    <rect width="1672" height="941" fill={`url(#${backdrop})`} />
    <svg x={photo.frame.x} y={photo.frame.y} width={photo.frame.width} height={photo.frame.height} viewBox={photo.crop} preserveAspectRatio="xMidYMid meet">
      <image href={photo.src} width={photo.width} height={photo.height} mask={`url(#${mask})`} onLoad={() => onPartLoaded('photo')} />
    </svg>
  </svg>
}
