import { useState } from 'react'

export function ImageOrFallback({ src, alt, position, fallback }) {
  const [failed, setFailed] = useState('')
  return src && failed !== src ? <img className="size-full object-cover" src={src} alt={alt} style={{objectPosition: position}} onError={() => setFailed(src)} /> : fallback
}

export function TechnicalGraphic() {
  return <svg className="block w-full" viewBox="0 0 600 465" aria-hidden="true">
    <defs>
      <pattern id="grid" width="29" height="29" patternUnits="userSpaceOnUse"><path d="M29 0H0V29" fill="none" stroke="#353535" strokeWidth=".65"/></pattern>
      <pattern id="dots" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".9" fill="#171717" opacity=".45"/></pattern>
      <clipPath id="disc"><circle cx="315" cy="233" r="181"/></clipPath>
    </defs>
    <path d="M48 38H551V424H48Z" fill="url(#grid)" stroke="#353535"/>
    <circle cx="315" cy="233" r="197" fill="none" stroke="#64605d" strokeDasharray="3 7"/>
    <circle cx="315" cy="233" r="181" fill="#e66a4a"/>
    <g clipPath="url(#disc)">
      <path d="M315 52H497V415H315Z" fill="url(#dots)"/>
      <path d="M135 233H497M315 52V415" stroke="#171717" opacity=".45"/>
      <circle cx="315" cy="233" r="137" fill="none" stroke="#171717" opacity=".38"/>
      <path d="M165 335L397 103M204 379L453 130M241 402L487 156" stroke="#171717" opacity=".28"/>
      <path d="M318 267L405 180V267Z" fill="#171717"/>
      <path d="M327 277H415V189" fill="none" stroke="#171717"/>
    </g>
    <g fill="none" stroke="#929292"><path d="M40 38H56M48 30V46M543 424H559M551 416V432M543 38H559M551 30V46"/></g>
    <g transform="translate(65 244)">
      <rect width="208" height="101" fill="#202020" stroke="#5b4e49"/>
      <path d="M0 25H208" stroke="#5b4e49"/>
      <circle cx="13" cy="13" r="2.5" fill="#e66a4a"/><circle cx="23" cy="13" r="2.5" fill="#929292"/><circle cx="33" cy="13" r="2.5" fill="#929292"/>
      <text x="14" y="49" fill="#e66a4a" fontSize="12" fontFamily="monospace">&gt; understand(problem)</text>
      <text x="14" y="70" fill="#f5f3f0" fontSize="12" fontFamily="monospace">&gt; build(solution)</text>
      <path d="M14 83H22" stroke="#e66a4a" strokeWidth="2"/>
    </g>
    <g fontFamily="monospace" fontSize="12" fill="#aaa"><text x="48" y="24">FIG. 01 / SOLUTION STUDY</text><text x="551" y="450" textAnchor="end">FORM FOLLOWS FUNCTION</text></g>
    <path d="M492 105h32m-16-16v32" stroke="#f5f3f0"/>
  </svg>
}
