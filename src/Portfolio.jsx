import { useEffect, useState } from 'react'
import { personalInfo, aboutInfo, education, experience, skills, services, projects, socialLinks, contactInfo, websiteSettings, process } from './data/portfolioData'
import { ImageOrFallback, TechnicalGraphic } from './components/Visual'
import { Contact } from './sections/Contact'
import './App.css'

const nav = [['work','Work'], ['about','About'], ['services','Services'], ['experience','Experience'], ['contact','Contact']].filter(([id]) => !websiteSettings.hiddenSections.includes(id))
const shown = id => !websiteSettings.hiddenSections.includes(id)
const number = i => String(i + 1).padStart(2, '0')
const Arrow = () => <span aria-hidden="true">↗</span>
const Section = ({ id, label, children }) => shown(id) && <section id={id} className="section frame"><div className="eyebrow section-tag">{label}</div>{children}</section>

export default function Portfolio() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const [type, setType] = useState()
  useEffect(() => {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id) }), {rootMargin: '-15% 0px -65% 0px'})
    document.querySelectorAll('main > section').forEach(element => observer.observe(element))
    return () => observer.disconnect()
  }, [])
  return <>
    <header className="topbar" onKeyDown={event => { if (event.key === 'Escape' && open) { setOpen(false); document.getElementById('menu-toggle')?.focus() } }}>
      <div className="frame nav-wrap">
        <a href="#home" className="logo" aria-label={`${personalInfo.name}, home`}>{personalInfo.monogram.slice(0,-1)}<span>.</span></a>
        <button id="menu-toggle" className="menu-toggle action" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
        <nav id="site-nav" aria-label="Main navigation" className={open ? 'nav-links is-open' : 'nav-links'}>{nav.map(([id, label]) => <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined} onClick={() => { setOpen(false); setActive(id); requestAnimationFrame(() => document.getElementById(id)?.querySelector('h2')?.focus()) }}>{label}</a>)}</nav>
        {shown('contact') && <a className="action nav-cta" href="#contact">Let’s talk <Arrow/></a>}
      </div>
    </header>
    <main>
      <section className="hero frame" id="home">
        <div className="hero-main">
          <div className="hero-copy">
            <div className="eyebrow hero-label"><span/>{personalInfo.role}</div>
            <h1 className="display hero-title">I build<br/><em>digital solutions</em><br/>that make work<br/> <span>easier.</span></h1>
            <p className="copy hero-intro">{personalInfo.introduction}</p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              {shown('work') && <a className="action primary" href="#work">Explore my work <Arrow/></a>}
              {shown('contact') && <a className="action text-action" href="#contact">Let’s discuss a project <Arrow/></a>}
            </div>
          </div>
          <figure className="hero-art" aria-label="Profile photo — to be added">
            <ImageOrFallback src={websiteSettings.showPhoto ? websiteSettings.profilePhoto : ''} position={websiteSettings.profilePosition} alt={personalInfo.name} fallback={<TechnicalGraphic/>}/>
          </figure>
        </div>
        <div className="nameplate">
          <div className="name-meta eyebrow"><span>Independent developer</span><span>Portfolio / {new Date().getFullYear()}</span></div>
          <p className="display hero-name">{personalInfo.name}</p>
          {shown('contact') && <a className="build-stamp" href="#contact"><Arrow/>Let’s build</a>}
        </div>
        <div className="hero-bottom eyebrow"><a href={`#${nav[0]?.[0] ?? 'home'}`}>↓ Scroll to explore</a><span>Built with purpose. Designed to solve.</span></div>
      </section>
      <Section id="work" label="01 / Portfolio">
        <h2 tabIndex={-1} className="display section-heading">Selected work.</h2>
        <div className="project-grid">
          {projects.map(project => <article key={project.id}>
            <div className="project-preview"><ImageOrFallback src={project.image} alt={`${project.title} preview`} fallback={<div className="preview-placeholder"><span className="display">{project.id}</span><span className="eyebrow">Preview / To be added</span></div>}/></div>
            <p className="eyebrow mt-5 text-accent">Project {project.id} / {project.category}</p>
            <h3 className="display text-3xl mt-2">{project.title}</h3>
            <p className="copy mt-2">{project.description}</p>
            <p className="copy mt-2">Technologies: {project.technologies.join(', ') || 'To be added'}</p>
            <div className="flex flex-wrap gap-3 mt-4">{project.liveUrl ? <a className="action" href={project.liveUrl}>View project <Arrow/></a> : <button className="action unavailable" disabled>View project · Link pending</button>}{project.githubUrl && <a className="action" href={project.githubUrl}>GitHub <Arrow/></a>}</div>
          </article>)}
        </div>
      </Section>
      <Section id="about" label="02 / About">
        <div className="split">
          <h2 tabIndex={-1} className="display section-heading">More than just writing code.</h2>
          <div className="space-y-5"><p className="text-xl">{aboutInfo.biography}</p><p className="copy">{aboutInfo.approach}</p><p className="copy">{aboutInfo.interests}</p>{aboutInfo.background && <p className="copy">{aboutInfo.background}</p>}
            <p className="eyebrow border-t border-line pt-4">Education / {Object.values(education).filter(Boolean).join(' · ')}</p>
            {personalInfo.location && <p>{personalInfo.location}</p>}{personalInfo.phone && <a href={`tel:${personalInfo.phone}`}>{personalInfo.phone}</a>}{personalInfo.resume && <a className="action" href={personalInfo.resume}>View résumé <Arrow/></a>}
          </div>
        </div>
      </Section>
      <Section id="services" label="03 / Services">
        <h2 tabIndex={-1} className="display section-heading">What I can build for you.</h2>
        <div className="mt-8">{services.map((service, i) => <article className="service-row" key={service.title}><span className="display text-3xl text-accent">{number(i)}</span><h3 className="display text-2xl">{service.title}</h3><p className="copy">{service.description}</p>{(service.enquiryUrl || shown('contact')) && <a className="action" aria-label={`Enquire about ${service.title}`} href={service.enquiryUrl || '#contact'} onClick={() => !service.enquiryUrl && setType(service.title)}><Arrow/></a>}</article>)}</div>
      </Section>
      <Section id="experience" label="04 / Experience">
        <h2 tabIndex={-1} className="display section-heading">My professional journey.</h2>
        <ol className="mt-10 border-l border-line pl-7 space-y-9">{experience.map(entry => <li className="timeline-entry" key={entry.company + entry.position}><p className="eyebrow text-accent">{entry.location} / {entry.duration}</p><h3 className="display text-3xl mt-3">{entry.company}</h3><p className="mt-2">{entry.position}</p><p className="copy mt-3 max-w-2xl">{entry.description}</p>{entry.technologies.length > 0 && <p className="copy">{entry.technologies.join(' · ')}</p>}</li>)}</ol>
      </Section>
      <Section id="skills" label="05 / Toolkit">
        <h2 className="display section-heading">Tools I work with.</h2>
        <div className="matrix">{Object.entries(skills).map(([category, items]) => <div key={category}><h3 className="eyebrow text-accent">{category}</h3><ul className="mt-4 space-y-2">{items.map(item => <li key={item}>{item}</li>)}</ul></div>)}</div>
      </Section>
      <Section id="approach" label="06 / Process">
        <h2 className="display section-heading">Good software starts<br/> with the right problem.</h2>
        <div className="matrix">{process.map(([title, description], i) => <article key={title}><span className="eyebrow text-accent">{number(i)} /</span><h3 className="display text-2xl my-3">{title}</h3><p className="copy">{description}</p></article>)}</div>
      </Section>
      <Section id="contact" label="07 / Contact"><Contact type={type} setType={setType}/></Section>
    </main>
    <footer className="footer frame">
      <div className="flex flex-wrap items-center justify-between gap-6"><a href="#home" className="logo">{personalInfo.monogram}</a><span>{personalInfo.name}</span><nav className="flex flex-wrap gap-x-5" aria-label="Footer navigation">{nav.map(([id,label]) => <a key={id} href={`#${id}`}>{label}</a>)}</nav></div>
      <div className="mt-6 flex flex-wrap gap-5 copy">{[['Email', contactInfo.email && `mailto:${contactInfo.email}`], ...Object.entries(socialLinks)].map(([label,url]) => url ? <a key={label} href={url}>{label} <Arrow/></a> : <span key={label}>{label}: To be added</span>)}</div>
      <div className="mt-8 flex flex-wrap justify-between gap-3 border-t border-line pt-5 eyebrow"><span>© {new Date().getFullYear()} {personalInfo.name}</span><span>Built with purpose. Designed to solve.</span></div>
    </footer>
  </>
}
