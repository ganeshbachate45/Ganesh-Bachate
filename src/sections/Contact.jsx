import { useState } from 'react'
import { contactInfo, socialLinks, services } from '../data/portfolioData'

export function Contact({ type, setType }) {
  const [initial] = useState(() => {
    try { return JSON.parse(localStorage.getItem('gb-enquiry') || '{}') || {} } catch { return {} }
  })
  const [status, setStatus] = useState('')
  const links = [
    ['Email', contactInfo.email, contactInfo.email && `mailto:${contactInfo.email}`],
    ['WhatsApp', contactInfo.whatsapp, contactInfo.whatsapp],
    ...Object.entries(socialLinks).map(([name, url]) => [name, url, url]),
  ]
  return <div className="grid gap-10 lg:grid-cols-[1fr_1fr]">
    <div>
      <h2 className="display section-heading">Have a problem<br/> worth solving?</h2>
      <p className="copy my-6 max-w-md">Whether you’re looking to build a website, develop a custom application or improve an existing digital product, let’s discuss your requirements.</p>
      <dl className="max-w-md">{links.map(([label, value, href]) => <div className="flex flex-wrap justify-between gap-3 border-t border-line py-3" key={label}><dt>{label}</dt><dd className="copy">{href ? <a href={href}>{value}</a> : 'To be added'}</dd></div>)}</dl>
    </div>
    <form className="grid gap-4" onSubmit={event => {
      event.preventDefault()
      try {
        localStorage.setItem('gb-enquiry', JSON.stringify(Object.fromEntries(new FormData(event.currentTarget))))
        setStatus('Draft saved in this browser. Nothing was sent.')
      } catch { setStatus('Your browser could not save the draft. Nothing was sent.') }
    }}>
      <div className="grid gap-4 sm:grid-cols-2">
        <label>Full name<input name="name" autoComplete="name" required defaultValue={initial.name}/></label>
        <label>Email address<input name="email" type="email" autoComplete="email" required defaultValue={initial.email}/></label>
        <label>Project type<select name="type" required value={type ?? initial.type ?? ''} onChange={e => setType(e.target.value)}><option value="">Select a service</option>{services.map(service => <option key={service.title}>{service.title}</option>)}<option>Other</option></select></label>
        <label>Budget (optional)<input name="budget" defaultValue={initial.budget}/></label>
      </div>
      <label>Project description<textarea name="description" required rows={5} defaultValue={initial.description}/></label>
      <p className="copy">Online submission isn’t connected yet. You can save a draft on this device.</p>
      <button className="action primary justify-self-start" type="submit">Save enquiry draft <span aria-hidden="true">↗</span></button>
      <p role="status">{status}</p>
    </form>
  </div>
}
