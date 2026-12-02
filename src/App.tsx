import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import {
  AppWindow, ArrowLeft, ArrowUp, BarChart3, BriefcaseBusiness, ChevronRight, CodeXml,
  Database, Download, ExternalLink, FileCode2, FileSpreadsheet, Files,
  GraduationCap, Globe2, Home, Languages, LayoutGrid, Mail, Menu, MonitorCog, ScanText,
  Share2, Sparkles, UserRound, UsersRound, Workflow, X, CalendarDays, MapPin,
  Github, Linkedin, Phone, type LucideIcon
} from 'lucide-react'
import {
  siBootstrap, siCss, siDotnet, siHtml5, siJavascript,
  siGooglemaps, siNodedotjs, siReact, siTypescript, siVite, type SimpleIcon
} from 'simple-icons'
import { projects, type ProjectCategory } from './data'
import { copy, getCvUrl, getLocalizedProjects, type Language } from './i18n'

const profilePhotoUrl = `${import.meta.env.BASE_URL}images/hala-slama.jpg`

const SiteContext = createContext<{ language: Language; projects: typeof projects }>({
  language: 'it',
  projects,
})

function useSite() {
  return useContext(SiteContext)
}

const technologyLogos: Record<string, { icon?: SimpleIcon; glyph?: LucideIcon; mark: string; color: string }> = {
  'Power Automate': { glyph: Workflow, mark: 'PA', color: '#2693FF' },
  'Power Automate Desktop': { glyph: Workflow, mark: 'PA', color: '#2693FF' },
  SharePoint: { glyph: Share2, mark: 'S', color: '#038387' },
  'AI Builder': { glyph: Sparkles, mark: 'AI', color: '#C45CCB' },
  Outlook: { glyph: Mail, mark: 'O', color: '#1686D9' },
  'Power Apps': { glyph: AppWindow, mark: 'P', color: '#D34AB5' },
  'Canvas App': { glyph: AppWindow, mark: 'CA', color: '#9B6AD6' },
  HTML: { icon: siHtml5, mark: '5', color: '#E34F26' },
  CSS: { icon: siCss, mark: 'CSS', color: '#663399' },
  Bootstrap: { icon: siBootstrap, mark: 'B', color: '#7952B3' },
  JavaScript: { icon: siJavascript, mark: 'JS', color: '#F7DF1E' },
  TypeScript: { icon: siTypescript, mark: 'TS', color: '#3178C6' },
  React: { icon: siReact, mark: 'R', color: '#61DAFB' },
  Vite: { icon: siVite, mark: 'V', color: '#646CFF' },
  'Node.js': { icon: siNodedotjs, mark: 'N', color: '#5FA04E' },
  '.NET': { icon: siDotnet, mark: '.NET', color: '#512BD4' },
  'Copilot Studio': { glyph: Sparkles, mark: 'CS', color: '#A78BFA' },
  'Office Scripts': { glyph: FileCode2, mark: 'OS', color: '#D83B01' },
  Excel: { glyph: FileSpreadsheet, mark: 'X', color: '#217346' },
  Word: { glyph: Files, mark: 'W', color: '#185ABD' },
  'Adaptive Card': { glyph: AppWindow, mark: 'AC', color: '#8B5CF6' },
  Teams: { glyph: UsersRound, mark: 'T', color: '#6264A7' },
  'Power BI': { glyph: BarChart3, mark: 'BI', color: '#F2C811' },
  'Google Maps': { icon: siGooglemaps, mark: 'G', color: '#4285F4' },
  Dataverse: { glyph: Database, mark: 'DV', color: '#7353BA' },
  'Document analysis': { glyph: ScanText, mark: 'DA', color: '#B36AE2' },
  AI: { glyph: Sparkles, mark: 'AI', color: '#B36AE2' },
  PDF: { glyph: Files, mark: 'PDF', color: '#F04452' },
  'C#': { mark: 'C#', color: '#9B4F96' },
  SQL: { mark: 'SQL', color: '#4285A5' },
}

const navItems = [
  { id: 'home', key: 'home', icon: Home },
  { id: 'profilo', key: 'profile', icon: UserRound },
  { id: 'competenze', key: 'skills', icon: MonitorCog },
  { id: 'esperienza', key: 'experience', icon: BriefcaseBusiness },
  { id: 'progetti', key: 'projects', icon: LayoutGrid },
  { id: 'formazione', key: 'education', icon: GraduationCap },
  { id: 'lingue', key: 'languages', icon: Languages },
  { id: 'contatti', key: 'contacts', icon: Mail },
] as const

function getHash() {
  const hash = window.location.hash.replace(/^#/, '')
  return hash || 'home'
}

function scrollPageToTop() {
  const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
  window.scrollTo({ top: 0, behavior })
}

function App() {
  const [route, setRoute] = useState(getHash())
  const [menuOpen, setMenuOpen] = useState(false)
  const [language, setLanguage] = useState<Language>('it')
  const [showScrollTop, setShowScrollTop] = useState(false)
  const localizedProjects = useMemo(() => getLocalizedProjects(language, projects), [language])
  const text = copy[language]

  useEffect(() => {
    document.documentElement.lang = language
    document.title = text.common.pageTitle
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    if (description) description.content = text.common.metaDescription
  }, [language, text.common.metaDescription, text.common.pageTitle])

  useEffect(() => {
    const onHash = () => {
      setRoute(getHash())
      setMenuOpen(false)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 320)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const detailSlug = route.startsWith('progetti/') ? route.slice('progetti/'.length) : null
  const activeNav = detailSlug ? 'progetti' : navItems.find(item => item.id === route)?.id || 'home'

  return (
    <SiteContext.Provider value={{ language, projects: localizedProjects }}>
      <div className="app-shell">
        <aside className={`sidebar ${menuOpen ? 'sidebar-open' : ''}`}>
          <div className="brand-row">
            <a className="brand" href="#home" aria-label={text.common.homeLink}>
              <img src={`${import.meta.env.BASE_URL}images/hala-logo.png`} alt="" />
            </a>
            <button className="menu-close" onClick={() => setMenuOpen(false)} aria-label={text.common.closeMenu}><X size={20} /></button>
          </div>
          <nav className="side-nav" aria-label={text.common.navigation}>
            {navItems.map(({ id, key, icon: Icon }) => (
              <a key={id} href={`#${id}`} className={activeNav === id ? 'active' : ''}>
                <Icon size={18} strokeWidth={1.8} />
                <span>{text.nav[key]}</span>
              </a>
            ))}
          </nav>
          <LanguageSelector language={language} onChange={setLanguage} />
          <a className="download-button" href={getCvUrl(language)} download>
            <Download size={17} /> {text.common.downloadCV}
          </a>
        </aside>
        {menuOpen && <button className="backdrop" onClick={() => setMenuOpen(false)} aria-label={text.common.closeMenu} />}

        <main className="main-area">
          <header className="topbar">
            <button className="menu-button" onClick={() => setMenuOpen(true)} aria-label={text.common.openMenu}><Menu size={22} /></button>
            <LanguageSelector className="topbar-language-switch" language={language} onChange={setLanguage} />
          </header>

          <div className="content">
            {detailSlug ? (
              <ProjectDetail slug={detailSlug} />
            ) : (
              <>
                {route === 'home' && <HomeSection />}
                {route === 'profilo' && <ProfiloSection />}
                {route === 'competenze' && <CompetenzeSection />}
                {route === 'esperienza' && <EsperienzaSection />}
                {route === 'progetti' && <ProgettiSection />}
                {route === 'formazione' && <FormazioneSection />}
                {route === 'lingue' && <LingueSection />}
                {route === 'contatti' && <ContattiSection />}
              </>
            )}
          </div>

          <footer className="footer">
            <span>© 2026 Hala Slama</span>
            <span>{text.common.footerRole}</span>
          </footer>
          {showScrollTop && (
            <button
              className="scroll-to-top"
              type="button"
              aria-label={text.common.scrollTop}
              onClick={scrollPageToTop}
            >
              <ArrowUp size={20} />
            </button>
          )}
        </main>
      </div>
    </SiteContext.Provider>
  )
}

function LanguageSelector({ language, onChange, className = '' }: { language: Language; onChange: (language: Language) => void; className?: string }) {
  const text = copy[language]
  return (
    <div className={`language-switch ${className}`} role="group" aria-label={text.common.language}>
      {(['it', 'en', 'fr'] as const).map(option => (
        <button
          key={option}
          type="button"
          className={language === option ? 'active' : ''}
          aria-pressed={language === option}
          onClick={() => onChange(option)}
        >
          {option.toUpperCase()}
        </button>
      ))}
    </div>
  )
}
function SectionHeading({ eyebrow, title, intro }: { eyebrow: string; title: string; intro: string }) {
  return (
    <header className="section-heading">
      <div className="eyebrow">{eyebrow}</div>
      <h1>{title}</h1>
      <p>{intro}</p>
    </header>
  )
}

function HomeSection() {
  const { language, projects: projectList } = useSite()
  const text = copy[language]
  const featured = projectList.filter(p =>
    ['confronto-alert-epd', 'fiber-project-management', 'teamcar'].includes(p.slug)
  )
  return (
    <div className="home-section">
      <section className="hero">
        <div className="hero-copy">
          <span className="availability"><span /> {text.home.available}</span>
          <h1>Hala Slama</h1>
          <h2>{text.home.role}</h2>
          <p>{text.home.intro}</p>
          <div className="hero-actions">
            <a className="primary-button" href="#progetti">{text.home.exploreProjects} <ChevronRight size={17} /></a>
            <a className="secondary-button" href={getCvUrl(language)} download><Download size={17} /> {text.common.downloadCV}</a>
          </div>
        </div>
        <div className="hero-mark" aria-hidden="true">
          <div className="ai-stage">
            <div className="ai-glow" />
            <div className="ai-orbit orbit-a" />
            <div className="ai-orbit orbit-b" />
            <div className="ai-orbit orbit-c" />
            <div className="ai-core">
              <div className="ai-core-grid" />
              <span>AI</span>
            </div>
            <div className="data-card data-card-one"><strong>{text.home.aiCards[0]}</strong></div>
            <div className="data-card data-card-two"><strong>{text.home.aiCards[1]}</strong></div>
            <div className="data-card data-card-three"><strong>{text.home.aiCards[2]}</strong></div>
            <div className="data-card data-card-five"><strong>Apps</strong></div>
            <span className="signal-dot dot-one" />
            <span className="signal-dot dot-two" />
            <span className="signal-dot dot-three" />
            <span className="signal-dot dot-four" />
          </div>
        </div>
      </section>
      <section>
        <div className="section-title-row">
          <div><span>{text.home.featuredEyebrow}</span><h2>{text.home.featuredTitle}</h2></div>
          <a href="#progetti">{text.home.allProjects} <ChevronRight size={16} /></a>
        </div>
        <div className="project-grid">
          {featured.map(project => <ProjectCard key={project.slug} project={project} />)}
        </div>
      </section>
      <section className="home-contact" aria-labelledby="home-contact-title">
        <div className="home-contact-copy">
          <span>{text.home.contactEyebrow}</span>
          <h2 id="home-contact-title">{text.home.contactTitle}</h2>
          <p>{text.home.contactIntro}</p>
          <a href="#contatti">{text.home.allContacts} <ChevronRight size={16} /></a>
        </div>
        <div className="home-contact-links">
          <a className="card contact-link" href="mailto:slamahala@pec.it"><Mail size={20} /><div><span>{text.home.emailLabel}</span><strong>slamahala@pec.it</strong></div><ChevronRight size={17} /></a>
          <a className="card contact-link" href="tel:+393479510461"><Phone size={20} /><div><span>{text.home.phoneLabel}</span><strong>+39 347 951 0461</strong></div><ChevronRight size={17} /></a>
        </div>
      </section>
    </div>
  )
}

function ProfiloSection() {
  const { language } = useSite()
  const text = copy[language].profile
  return (
    <>
      <SectionHeading eyebrow={text.eyebrow} title={copy[language].nav.profile} intro={text.intro} />
      <article className="profile-card card">
        <div className="profile-copy">
          <span className="profile-kicker">{text.kicker}</span>
          <h2>{text.headline}</h2>
          <p>{text.paragraphs[0]}</p>
          <p>{text.paragraphs[1]}</p>
          <ul className="profile-focus" aria-label={text.focusLabel}>
            {text.focus.map(area => <li key={area}>{area}</li>)}
          </ul>
          <div className="detail-pills">
            <a
              href="https://www.google.com/maps/search/?api=1&query=06034%20Foligno%20%28PG%29%2C%20Italia"
              target="_blank"
              rel="noreferrer"
              aria-label={`${text.location}. ${text.mapLinkLabel}`}
            >
              <MapPin size={15} /> {text.location} <ExternalLink size={13} />
            </a>
            <span><CalendarDays size={15} /> {text.businessStatus}</span>
            <span><Globe2 size={15} /> {text.viesStatus}</span>
          </div>
        </div>
        <div className="profile-portrait">
          <img src={profilePhotoUrl} alt={text.portraitAlt} />
          <span className="profile-portrait-label">Hala Slama <span>{text.portraitRole}</span></span>
        </div>
      </article>
    </>
  )
}

function CompetenzeSection() {
  const { language } = useSite()
  const text = copy[language]
  const web = ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'C#', '.NET', 'React', 'Node.js', 'Bootstrap', 'SQL']
  const microsoft = ['Power Apps', 'Power Automate Cloud', 'Power Automate Desktop', 'Power Pages', 'Power BI', 'Copilot Studio', 'AI Builder', 'SharePoint', 'Dynamics 365']
  return (
    <>
      <SectionHeading eyebrow={text.skills.eyebrow} title={text.skills.title} intro={text.skills.intro} />
      <div className="skills-layout">
        <SkillCard title={text.skills.webTitle} items={web} tone="lavender" />
        <SkillCard title={text.skills.microsoftTitle} items={microsoft} tone="green" />
        <SkillCard title={text.skills.businessTitle} items={text.skills.methods} tone="pink" />
      </div>
    </>
  )
}

function SkillCard({ title, items, tone }: { title: string; items: string[]; tone: string }) {
  return (
    <article className={`card skill-card ${tone}`}>
      <h2>{title}</h2>
      <div className="skill-list">{items.map(item => <span key={item}>{item}</span>)}</div>
    </article>
  )
}

function EsperienzaSection() {
  const { language } = useSite()
  const text = copy[language].experience
  return (
    <>
      <SectionHeading eyebrow={text.eyebrow} title={text.title} intro={text.intro} />
      <div className="timeline">
        {text.items.map((item, index) => (
          <article className="timeline-item" key={item.role + item.date}>
            <div className="timeline-marker">{String(index + 1).padStart(2, '0')}</div>
            <div className="card timeline-card">
              <span className="date">{item.date}</span>
              <h2>{item.role}</h2>
              <h3>{item.company}</h3>
              <p>{item.text}</p>
            </div>
          </article>
        ))}
      </div>
    </>
  )
}

function ProgettiSection() {
  const { language, projects: projectList } = useSite()
  const text = copy[language]
  const [filter, setFilter] = useState<'Tutti' | ProjectCategory>('Tutti')
  const featuredOrder = ['confronto-alert-epd', 'fiber-project-management', 'teamcar']
  const filtered = (filter === 'Tutti' ? [...projectList] : projectList.filter(project => project.category === filter))
    .sort((a, b) => {
      const aOrder = featuredOrder.indexOf(a.slug)
      const bOrder = featuredOrder.indexOf(b.slug)
      return (aOrder < 0 ? featuredOrder.length : aOrder) - (bOrder < 0 ? featuredOrder.length : bOrder)
    })
  const filters: { value: 'Tutti' | ProjectCategory; label: string }[] = [
    { value: 'Tutti', label: text.projects.filters.all },
    { value: 'Power Platform', label: text.projects.filters.power },
    { value: 'Siti e applicazioni web', label: text.projects.filters.web },
  ]
  return (
    <>
      <SectionHeading eyebrow={text.projects.eyebrow} title={text.projects.title} intro={text.projects.intro} />
      <div className="filters" aria-label={text.projects.filterLabel}>
        {filters.map(option => (
          <button key={option.value} className={filter === option.value ? 'active' : ''} onClick={() => setFilter(option.value)}>{option.label}</button>
        ))}
      </div>
      <div className="project-grid">
        {filtered.map(project => <ProjectCard key={project.slug} project={project} />)}
      </div>
    </>
  )
}

function ProjectCard({ project }: { project: typeof projects[number] }) {
  const { language } = useSite()
  const text = copy[language]
  return (
    <article className="card project-card">
      <div className="project-card-top">
        <ProjectCategoryTag category={project.category} />
        <span className="status">{statusLabel(project.status, language)}</span>
      </div>
      <h2>{project.title}</h2>
      <p>{project.description}</p>
      <TechList technologies={project.technologies} />
      <a className="project-link" href={`#progetti/${project.slug}`}>{text.projects.view} <ChevronRight size={16} /></a>
    </article>
  )
}

function ProjectCategoryTag({ category }: { category: ProjectCategory }) {
  const { language } = useSite()
  return (
    <span className={category === 'Power Platform' ? 'tag lavender-tag' : 'tag pink-tag'}>
      {category === 'Power Platform' ? <MicrosoftMark /> : <CodeXml size={15} />}
      {category === 'Power Platform' ? copy[language].categories.power : copy[language].categories.web}
    </span>
  )
}

function statusLabel(status: typeof projects[number]['status'], language: Language) {
  const labels = copy[language].statuses
  if (status === 'Demo') return labels.demo
  if (status === 'Progetto professionale') return labels.professional
  return labels.personal
}

function MicrosoftMark() {
  return (
    <svg className="microsoft-mark" viewBox="0 0 23 23" aria-hidden="true">
      <rect x="1" y="1" width="10" height="10" fill="#F25022" />
      <rect x="12" y="1" width="10" height="10" fill="#7FBA00" />
      <rect x="1" y="12" width="10" height="10" fill="#00A4EF" />
      <rect x="12" y="12" width="10" height="10" fill="#FFB900" />
    </svg>
  )
}

function TechList({ technologies }: { technologies: string[] }) {
  return (
    <div className="tech-list">
      {technologies.map(tech => {
        const brand = technologyLogos[tech]
        return (
          <span className="tech-badge" key={tech}>
            {brand?.icon ? (
              <svg className="tech-logo-svg" viewBox="0 0 24 24" aria-hidden="true">
                <path fill={`#${brand.icon.hex}`} d={brand.icon.path} />
              </svg>
            ) : brand?.glyph ? (
              <span className="tech-glyph" style={{ color: brand.color }} aria-hidden="true">
                <brand.glyph size={16} strokeWidth={2.2} />
              </span>
            ) : (
              <span
                className="tech-logo-mark"
                style={{
                  color: brand?.color || '#C4B5FD',
                  backgroundColor: `${brand?.color || '#C4B5FD'}22`,
                }}
                aria-hidden="true"
              >
                {brand?.mark || tech.slice(0, 2).toUpperCase()}
              </span>
            )}
            <span>{tech}</span>
          </span>
        )
      })}
    </div>
  )
}

function ProjectDetail({ slug }: { slug: string }) {
  const { language, projects: projectList } = useSite()
  const text = copy[language].projects
  const project = projectList.find(item => item.slug === slug)
  if (!project) {
    return (
      <div className="card not-found">
        <h1>{text.notFound}</h1>
        <a className="primary-button" href="#progetti"><ArrowLeft size={17} /> {text.back}</a>
      </div>
    )
  }
  return (
    <div className="project-detail">
      <a className="back-link" href="#progetti"><ArrowLeft size={16} /> {text.back}</a>
      <header className="detail-heading">
        <div>
          <ProjectCategoryTag category={project.category} />
          <h1>{project.title}</h1>
          <p>{project.description}</p>
        </div>
        <span className="status-large">{statusLabel(project.status, language)}</span>
      </header>
      {project.image && (
        <figure className="project-visual card">
          <img src={`${import.meta.env.BASE_URL}${project.image.src}`} alt={project.image.alt} />
          <figcaption>{text.imageCaption}</figcaption>
        </figure>
      )}
      <div className="detail-grid">
        <DetailBlock title={text.need} text={project.need} />
        <DetailBlock title={text.contribution} text={project.contribution} />
        <DetailBlock title={text.operation} text={project.operation} />
        <DetailBlock title={text.result} text={project.result} />
      </div>
      <section className="detail-footer-card card">
        <div>
          <span>{text.technologies}</span>
          <TechList technologies={project.technologies} />
        </div>
        <div className="detail-actions">
          {project.github && <a className="secondary-button" href={project.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>}
          {project.demo
            ? <a className="secondary-button" href={project.demo} target="_blank" rel="noreferrer"><ExternalLink size={17} /> {text.openDemo}</a>
            : <button className="secondary-button" disabled><ExternalLink size={17} /> {text.unavailableDemo}</button>}
        </div>
      </section>
    </div>
  )
}

function DetailBlock({ title, text }: { title: string; text: string }) {
  return <article className="card detail-block"><h2>{title}</h2><p>{text}</p></article>
}

function FormazioneSection() {
  const { language } = useSite()
  const text = copy[language].education
  const certificates = [
    { title: 'Agentic AI Qualified', issuer: 'Cloud Champion', date: language === 'it' ? '7 agosto 2025' : language === 'en' ? 'August 7, 2025' : '7 août 2025', file: 'cloud-champion-agentic-ai.pdf' },
    { title: 'FullStack Web Development: Node | Express | MongoDB', issuer: 'Udemy', date: language === 'it' ? '9 ottobre 2025 · 6,5 ore' : language === 'en' ? 'October 9, 2025 · 6.5 hours' : '9 octobre 2025 · 6,5 heures', file: 'node-express-mongodb.pdf' },
    { title: language === 'it' ? 'One Million Prompters — Certificato di completamento' : language === 'en' ? 'One Million Prompters — Completion Certificate' : 'One Million Prompters — Certificat de réussite', issuer: language === 'it' ? 'Versione inglese' : language === 'en' ? 'English version' : 'Version anglaise', date: language === 'it' ? '13 giugno 2025' : language === 'en' ? 'June 13, 2025' : '13 juin 2025', file: 'one-million-prompters-en.pdf' },
    { title: 'One Million Prompters — شهادة إتمام', issuer: language === 'it' ? 'Versione araba' : language === 'en' ? 'Arabic version' : 'Version arabe', date: language === 'it' ? 'Certificato in arabo' : language === 'en' ? 'Certificate in Arabic' : 'Certificat en arabe', file: 'one-million-prompters-ar.pdf' },
    { title: 'JavaScript Essentials', issuer: 'Udemy', date: language === 'it' ? '13 giugno 2025 · 6,5 ore' : language === 'en' ? 'June 13, 2025 · 6.5 hours' : '13 juin 2025 · 6,5 heures', file: 'javascript-essentials.pdf' },
  ]
  return (
    <>
      <SectionHeading eyebrow={text.eyebrow} title={text.title} intro={text.intro} />
      <div className="education-grid">
        {text.items.map(item => (
          <article className="card education-card" key={item.title}>
            <span className="date">{item.date}</span>
            <h2>{item.title}</h2>
            <h3>{item.place}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
      <div className="certificates-heading">
        <div className="eyebrow">{text.certificatesEyebrow}</div>
        <h2>{text.certificatesTitle}</h2>
      </div>
      <div className="certificate-grid">
        {certificates.map(certificate => (
          <article className="card certificate-card" key={certificate.file}>
            <div>
              <span className="date">{certificate.date}</span>
              <h3>{certificate.title}</h3>
              <p>{certificate.issuer}</p>
            </div>
            <a className="certificate-download" href={`${import.meta.env.BASE_URL}certificates/${certificate.file}`} download>
              <Download size={16} /> {text.certificateDownload}
            </a>
          </article>
        ))}
      </div>
    </>
  )
}

function LingueSection() {
  const { language } = useSite()
  const text = copy[language].languages
  return (
    <>
      <SectionHeading eyebrow={text.eyebrow} title={text.title} intro={text.intro} />
      <div className="language-grid">
        {text.items.map(item => (
          <article className="card language-card" key={item.name}>
            <div><h2>{item.name}</h2><span>{item.level}</span></div>
            <div className="language-bar"><span style={{ width: `${item.score}%` }} /></div>
          </article>
        ))}
      </div>
    </>
  )
}

function ContattiSection() {
  const { language } = useSite()
  const text = copy[language].contacts
  return (
    <>
      <SectionHeading eyebrow={text.eyebrow} title={text.title} intro={text.intro} />
      <div className="contact-grid">
        <article className="card contact-main">
          <span className="availability"><span /> {text.available}</span>
          <h2>{text.headline}</h2>
          <p>{text.paragraph}</p>
          <div className="contact-actions">
            <a className="primary-button" href="mailto:slamahala@pec.it"><Mail size={17} /> slamahala@pec.it</a>
            <a className="secondary-button" href="tel:+393479510461"><Phone size={17} /> +39 347 951 0461</a>
            <a className="secondary-button" href="mailto:slamahala@gmail.com"><Mail size={17} /> slamahala@gmail.com</a>
          </div>
        </article>
        <div className="contact-links">
          <a className="card contact-link" href="https://github.com/halaslama" target="_blank" rel="noreferrer"><Github size={20} /><div><span>GitHub</span><strong>github.com/halaslama</strong></div><ChevronRight size={17} /></a>
          <a className="card contact-link" href="https://www.linkedin.com/in/hala-slama-b87505133" target="_blank" rel="noreferrer"><Linkedin size={20} /><div><span>{text.linkedinLabel}</span><strong>{text.professionalProfile}</strong></div><ChevronRight size={17} /></a>
          <a className="card contact-link" href={getCvUrl(language)} download><Download size={20} /><div><span>{text.curriculum}</span><strong>{text.downloadPdf}</strong></div><ChevronRight size={17} /></a>
        </div>
      </div>
    </>
  )
}

export default App
