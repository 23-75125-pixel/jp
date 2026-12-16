import { useEffect, useState } from 'react'
import './App.css'

type Project = {
  number: string
  name: string
  category: string
  description: string
  year: string
  stack: string[]
  image: string
  imageAlt: string
  liveUrl?: string
}

const projects: Project[] = [
  {
    number: '01',
    name: 'ECoLearn',
    category: 'Education platform · Web application',
    description: 'A tutoring platform where learners can discover admin-verified tutors and book learning sessions. Built with a focus on making tutor discovery and session booking straightforward.',
    year: 'LIVE PROJECT',
    stack: ['Next.js', 'Supabase', 'Vitest', 'Selenium'],
    image: '/ecolearn-live-snapshot.png',
    imageAlt: 'Screenshot of the live ECoLearn tutoring platform homepage, showing its navigation, tutor discovery introduction, and learning interface.',
    liveUrl: 'https://ecolearnsite.vercel.app/',
  },
]

const skills = [
  { group: 'Web development', items: 'HTML5 · CSS3 · JavaScript · React · Next.js' },
  { group: 'Backend & databases', items: 'Node.js · Laravel · MySQL · Supabase' },
  { group: 'Tools & workflow', items: 'Git · Figma · Python' },
]

const navItems = [
  ['About', '#about'],
  ['Selected work', '#work'],
  ['Capabilities', '#capabilities'],
  ['Contact', '#contact'],
]

const contactEmail = 'guevarrajhonpaulo2@gmail.com'
const contactMailto = `mailto:${contactEmail}?subject=Portfolio%20inquiry&body=Hi%20Jhon%20Paulo%2C%0A%0AI%27d%20like%20to%20get%20in%20touch%20about...`

function ArrowUpRight() {
  return <span aria-hidden="true" className="arrow">↗</span>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('top')
  const [activeProject, setActiveProject] = useState<Project | null>(null)
  const [typedHeadline, setTypedHeadline] = useState('web products')

  useEffect(() => {
    const phrases = ['web products', 'smart systems', 'useful tools']
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) return

    let phraseIndex = 0
    let characterIndex = phrases[0].length
    let deleting = true
    let timeoutId: number

    const animate = () => {
      const phrase = phrases[phraseIndex]

      if (deleting) {
        characterIndex = Math.max(0, characterIndex - 1)
        setTypedHeadline(phrase.slice(0, characterIndex))
        if (characterIndex === 0) {
          deleting = false
          phraseIndex = (phraseIndex + 1) % phrases.length
          timeoutId = window.setTimeout(animate, 320)
          return
        }
        timeoutId = window.setTimeout(animate, 42)
        return
      }

      const nextPhrase = phrases[phraseIndex]
      characterIndex = Math.min(nextPhrase.length, characterIndex + 1)
      setTypedHeadline(nextPhrase.slice(0, characterIndex))
      if (characterIndex === nextPhrase.length) {
        deleting = true
        timeoutId = window.setTimeout(animate, 1650)
        return
      }
      timeoutId = window.setTimeout(animate, 82)
    }

    timeoutId = window.setTimeout(animate, 1650)
    return () => window.clearTimeout(timeoutId)
  }, [])

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>('[data-reveal]')
    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'))
      return
    }
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      }),
      { threshold: 0.12, rootMargin: '0px 0px -36px 0px' },
    )
    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const sections = ['top', ...navItems.map(([, href]) => href.slice(1))]
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null)
    let frame = 0
    const updateActiveSection = () => {
      window.cancelAnimationFrame(frame)
      frame = window.requestAnimationFrame(() => {
        const headerHeight = document.querySelector('.site-header')?.getBoundingClientRect().height ?? 0
        const marker = headerHeight + 120
        let current = 'top'
        sections.forEach((section) => {
          if (section.getBoundingClientRect().top <= marker) current = section.id
        })
        setActiveSection(current)
      })
    }
    window.addEventListener('scroll', updateActiveSection, { passive: true })
    window.addEventListener('resize', updateActiveSection)
    updateActiveSection()
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', updateActiveSection)
      window.removeEventListener('resize', updateActiveSection)
    }
  }, [])

  useEffect(() => {
    if (!activeProject) return
    const previousOverflow = document.body.style.overflow
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null
    document.body.style.overflow = 'hidden'
    document.querySelector<HTMLButtonElement>('.modal-close')?.focus()
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveProject(null)
        return
      }
      if (event.key !== 'Tab') return
      const modal = document.querySelector<HTMLElement>('.project-modal')
      const focusable = modal?.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
      if (!focusable?.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
      previouslyFocused?.focus()
    }
  }, [activeProject])

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        document.querySelector<HTMLButtonElement>('.menu-toggle')?.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Portfolio home">JP<span>®</span></a>
        <button
          className={`menu-toggle ${menuOpen ? 'is-open' : ''}`}
          type="button"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span>{menuOpen ? 'Close' : 'Menu'}</span><i aria-hidden="true" />
        </button>
        <nav id="primary-navigation" className={`primary-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
          {navItems.map(([label, href], index) => (
            <a href={href} key={href} onClick={closeMenu} aria-current={activeSection === href.slice(1) ? 'location' : undefined}><span className="nav-index">0{index + 1}</span>{label}</a>
          ))}
        </nav>
      </header>

      <main id="main">
        <section className="hero section-shell" id="top" aria-labelledby="hero-title">
          <div className="hero-topline" data-reveal>
            <span className="eyebrow"><i className="status-dot" /> Available for select opportunities</span>
            <span className="hero-edition">PORTFOLIO / 2026</span>
          </div>
          <div className="hero-grid">
            <div className="hero-copy">
              <p className="hero-kicker" data-reveal>HELLO, I'M <span>JHON PAULO B. GUEVARRA</span></p>
              <h1 id="hero-title" data-reveal>Building<br /><em><span className="typewriter-text" aria-hidden="true">{typedHeadline}</span><span className="typewriter-cursor" aria-hidden="true" /></em><span className="period">.</span><span className="sr-only"> web products, smart systems, and useful tools.</span></h1>
              <div className="hero-bottom" data-reveal>
                <p className="hero-intro">Web developer building practical digital experiences, thoughtful interfaces, and useful digital products.</p>
                <div className="hero-actions">
                  <a className="button button-dark" href="#work">Explore selected work <ArrowUpRight /></a>
                  <a className="text-link" href={contactMailto} aria-label={`Send an email to ${contactEmail}`}>Get in touch <span aria-hidden="true">↗</span></a>
                </div>
              </div>
            </div>
            <div className="hero-art hero-art-profile hero-art-typewriter" aria-label="Animated portrait of Jhon Paulo creating words with a typewriter">
              <picture><source srcSet="/jp-cutout.png" media="(prefers-reduced-motion: reduce)" /><img className="profile-photo typing-person" src="/Typewriter%20Letter%20Animation%20Frames.gif" alt="Animated portrait of Jhon Paulo typing on a typewriter and sending flying letters" fetchPriority="high" /></picture>
              <div className="flying-letters" aria-hidden="true">
                {'BUILD'.split('').map((letter, index) => <span className={`letter-tile tile-${index + 1}`} key={`build-${letter}-${index}`}>{letter}</span>)}
                {'IDEAS'.split('').map((letter, index) => <span className={`letter-tile idea-tile idea-${index + 1}`} key={`ideas-${letter}-${index}`}>{letter}</span>)}
              </div>
              <div className="typewriter-machine" aria-hidden="true"><span className="machine-paper" /><span className="machine-roller" /><span className="machine-keys">••••••••••</span></div>
              <div className="art-caption art-caption-top">JHON PAULO B. GUEVARRA<br />WEB DEVELOPER / CREATIVE TECHNOLOGIST</div>
              <div className="art-caption art-caption-bottom">CURIOUS BY NATURE<br />PRECISE BY PRACTICE</div>
              <span className="art-coordinate">T U Y · B A T A N G A S</span>
            </div>
          </div>
          <div className="hero-foot" data-reveal><span>SCROLL TO EXPLORE</span><span className="scroll-line" /><span>01 — 04</span></div>
        </section>

        <section className="intro-section section-shell" id="about" aria-labelledby="about-title">
          <div className="section-label" data-reveal><span>01 / ABOUT</span><span>A LITTLE CONTEXT</span></div>
          <div className="intro-content" data-reveal>
            <h2 id="about-title">Good work lives<br />at the intersection of<br /><span>clarity and curiosity.</span></h2>
            <div className="intro-aside">
              <p>I'm a Bachelor of Science in Information Technology student majoring in Network Technology at Batangas State University – ARASOF Nasugbu. I enjoy turning ideas into practical digital experiences, exploring modern web technologies, and building useful products with thoughtful design and reliable engineering.</p>
              <p>My interests span frontend development, backend systems, databases, and the details that make software dependable and easy to use.</p>
              <a className="text-link" href={contactMailto} aria-label={`Email ${contactEmail}`}>A conversation starts here <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </section>

        <section className="work-section section-shell" id="work" aria-labelledby="work-title">
          <div className="section-label" data-reveal><span>02 / SELECTED WORK</span><span>THINGS MADE WITH PURPOSE</span></div>
          <div className="work-heading" data-reveal><h2 id="work-title">Selected<br /><em>projects.</em></h2><p>A selection of software and technical explorations. Each project is an opportunity to make something clearer, more useful, or more considered.</p></div>
          <div className="project-list">
            {projects.map((project) => (
              <button className="project-row" type="button" key={project.number} onClick={() => setActiveProject(project)} aria-label={`View details for ${project.name}`}>
                <span className="project-number">{project.number}</span>
                <span className="project-image-wrap"><img src={project.image} alt={project.imageAlt} loading="lazy" /><span className="image-open">VIEW PROJECT <ArrowUpRight /></span></span>
                <span className="project-info"><span className="project-category">{project.category}</span><span className="project-name">{project.name}</span><span className="project-stack">{project.stack.join(' / ')}</span></span>
                <span className="project-year">{project.year}</span><span className="project-arrow" aria-hidden="true">↗</span>
              </button>
            ))}
          </div>
          
        </section>

        <section className="capabilities-section section-shell" id="capabilities" aria-labelledby="capabilities-title">
          <div className="section-label" data-reveal><span>03 / CAPABILITIES</span><span>TOOLS ARE A MEANS, NOT THE END</span></div>
          <div className="capabilities-layout">
            <div className="capabilities-heading" data-reveal><h2 id="capabilities-title">A practical<br /><em>toolkit.</em></h2><p>From interface details to systems that run behind them, I value the right tool for the problem.</p></div>
            <div className="skill-list" data-reveal>
              {skills.map((skill, index) => <div className="skill-row" key={skill.group}><span className="skill-index">0{index + 1}</span><h3>{skill.group}</h3><p>{skill.items}</p></div>)}
            </div>
          </div>
          <div className="credentials-grid" data-reveal>
            <div className="credential-column"><span className="eyebrow">EDUCATION</span><div className="credential-item"><h3>Bachelor of Science in Information Technology</h3><p>Major in Network Technology</p><span>Batangas State University – ARASOF Nasugbu</span></div><div className="credential-item"><h3>Senior High School · TVL</h3><span>Nasugbu East Central School · 2017–2019</span></div><div className="credential-item"><h3>Junior High School</h3><span>Bilaran National High School · 2013–2017</span></div><div className="credential-item"><h3>Elementary</h3><span>Luntal Elementary School · 2007–2012</span></div></div>
            <div className="credential-column"><span className="eyebrow">CERTIFICATIONS</span><div className="credential-item"><h3>Microsoft Office Specialist – Excel 2016</h3><span>December 11, 2023</span></div><div className="credential-item"><h3>IT Specialist – Device Configuration and Management</h3><span>December 15, 2025</span></div><div className="credential-item"><h3>PhilNITS Fundamental IT Engineer's Examination – IP</h3><span>October 25, 2026</span></div><span className="eyebrow credential-subhead">PROFESSIONAL STRENGTHS</span><p className="strengths-copy">Communication · Adaptability · Leadership · Time management · Digital literacy · Creative problem-solving</p></div>
          </div>
        </section>

        <section className="contact-section section-shell" id="contact" aria-labelledby="contact-title">
          <div className="section-label" data-reveal><span>04 / CONTACT</span><span>OPEN TO GOOD QUESTIONS</span></div>
           <div className="contact-main" data-reveal><p className="eyebrow">OPEN TO COLLABORATION & PROJECTS</p><h2 id="contact-title">Let's build<br /><em>something useful.</em></h2><a className="contact-link" href={contactMailto} aria-label={`Send an email to ${contactEmail}`}>{contactEmail} <ArrowUpRight /></a><p className="contact-hint">Tuy, Batangas, Philippines</p></div>
           <div className="social-row" data-reveal><span>ELSEWHERE</span><div><span className="language-note">LANGUAGES · ENGLISH / FILIPINO</span></div></div>
        </section>
      </main>

      <footer className="site-footer section-shell"><a className="wordmark" href="#top">JP<span>®</span></a><span>DESIGNED WITH INTENTION · BUILT WITH CARE</span><a href="#top">BACK TO TOP ↑</a><span>© 2026</span></footer>

      {activeProject && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setActiveProject(null) }}>
          <section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
            <button className="modal-close" type="button" onClick={() => setActiveProject(null)} aria-label="Close project details">CLOSE <span aria-hidden="true">×</span></button>
            <img className="modal-image" src={activeProject.image} alt={activeProject.imageAlt} />
            <div className="modal-content"><span className="eyebrow">PROJECT {activeProject.number} / {activeProject.year}</span><h2 id="modal-title">{activeProject.name}</h2><p>{activeProject.description}</p><div className="modal-stack"><span>TECHNOLOGY</span><p>{activeProject.stack.join(' · ')}</p></div>{activeProject.liveUrl && <a className="text-link modal-project-link" href={activeProject.liveUrl} target="_blank" rel="noreferrer">Visit live project <ArrowUpRight /></a>}</div>
          </section>
        </div>
      )}
    </>
  )
}

export default App