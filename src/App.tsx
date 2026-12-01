import { useEffect, useState } from 'react'
import {
  AppWindow, ArrowLeft, BarChart3, BriefcaseBusiness, ChevronRight, CodeXml,
  Database, Download, ExternalLink, FileCode2, FileSpreadsheet, Files,
  GraduationCap, Home, Languages, LayoutGrid, Mail, Menu, MonitorCog, ScanText,
  Share2, Sparkles, UserRound, UsersRound, Workflow, X, CalendarDays, MapPin,
  Github, Linkedin, Phone, type LucideIcon
} from 'lucide-react'
import {
  siBootstrap, siCss, siDotnet, siHtml5, siJavascript,
  siGooglemaps, siNodedotjs, siReact, siTypescript, siVite, type SimpleIcon
} from 'simple-icons'
import { projects, type ProjectCategory } from './data'

const cvUrl = `${import.meta.env.BASE_URL}Hala_Slama_CV_Power_Platform_Developer_2026-11.pdf`
const profilePhotoUrl = `${import.meta.env.BASE_URL}images/hala-slama.jpg`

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
  { id: 'home', label: 'Home', icon: Home },
  { id: 'profilo', label: 'Profilo', icon: UserRound },
  { id: 'competenze', label: 'Competenze', icon: MonitorCog },
  { id: 'esperienza', label: 'Esperienza', icon: BriefcaseBusiness },
  { id: 'progetti', label: 'Progetti', icon: LayoutGrid },
  { id: 'formazione', label: 'Formazione e certificazioni', icon: GraduationCap },
  { id: 'lingue', label: 'Lingue', icon: Languages },
  { id: 'contatti', label: 'Contatti', icon: Mail },
]

function getHash() {
  const hash = window.location.hash.replace(/^#/, '')
  return hash || 'home'
}

function App() {
  const [route, setRoute] = useState(getHash())
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onHash = () => {
      setRoute(getHash())
      setMenuOpen(false)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const detailSlug = route.startsWith('progetti/') ? route.slice('progetti/'.length) : null
  const activeNav = detailSlug ? 'progetti' : navItems.find(item => item.id === route)?.id || 'home'

  return (
    <div className="app-shell">
      <aside className={`sidebar ${menuOpen ? 'sidebar-open' : ''}`}>
        <div className="brand-row">
          <a className="brand" href="#home" aria-label="Torna alla Home">hala<span>.</span></a>
          <button className="menu-close" onClick={() => setMenuOpen(false)} aria-label="Chiudi menu"><X size={20} /></button>
        </div>
        <nav className="side-nav" aria-label="Navigazione principale">
          {navItems.map(({ id, label, icon: Icon }) => (
            <a key={id} href={`#${id}`} className={activeNav === id ? 'active' : ''}>
              <Icon size={18} strokeWidth={1.8} />
              <span>{label}</span>
            </a>
          ))}
        </nav>
        <a className="download-button" href={cvUrl} download>
          <Download size={17} /> Scarica CV
        </a>
      </aside>
      {menuOpen && <button className="backdrop" onClick={() => setMenuOpen(false)} aria-label="Chiudi menu" />}

      <main className="main-area">
        <header className="topbar">
          <button className="menu-button" onClick={() => setMenuOpen(true)} aria-label="Apri menu"><Menu size={22} /></button>
          <span>PORTFOLIO</span>
          <span className="topbar-dot" />
          <span>2026</span>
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
          <span>Full Stack Web & Power Platform Developer</span>
        </footer>
      </main>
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
  const featured = projects.filter(p =>
    ['confronto-alert-epd', 'fiber-project-management', 'teamcar'].includes(p.slug)
  )
  return (
    <div className="home-section">
      <section className="hero">
        <div className="hero-copy">
          <span className="availability"><span /> Disponibile per collaborazioni</span>
          <h1>Hala Slama</h1>
          <h2>Full Stack Web Developer | Power Platform & Copilot</h2>
          <p>Con 6 anni di esperienza nello sviluppo Full Stack e 2 anni su Microsoft Power Platform, realizzo applicazioni web e automazioni di processo. Integro la gestione documentale e agenti Copilot per trasformare esigenze operative in soluzioni digitali concrete.</p>
          <div className="hero-actions">
            <a className="primary-button" href="#progetti">Esplora i progetti <ChevronRight size={17} /></a>
            <a className="secondary-button" href={cvUrl} download><Download size={17} /> Scarica CV</a>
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
            <div className="data-card data-card-one"><strong>Agenti intelligenti</strong></div>
            <div className="data-card data-card-two"><strong>Automazioni</strong></div>
            <div className="data-card data-card-three"><strong>Analisi</strong></div>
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
          <div><span>In evidenza</span><h2>Progetti selezionati</h2></div>
          <a href="#progetti">Tutti i progetti <ChevronRight size={16} /></a>
        </div>
        <div className="project-grid">
          {featured.map(project => <ProjectCard key={project.slug} project={project} />)}
        </div>
      </section>
      <section className="tech-banner" aria-label="Tecnologia, automazione e intelligenza artificiale">
        <div className="tech-banner-copy">
          <span>Dal processo all’esperienza digitale</span>
          <h2>App intelligenti. Automazioni efficaci. Dati utili.</h2>
          <a href="#progetti">Scopri cosa realizzo <ChevronRight size={16} /></a>
        </div>
        <div className="tech-banner-visual" aria-hidden="true">
          <div className="tech-node node-core"><span>AI</span></div>
          <div className="tech-node node-one">API</div>
          <div className="tech-node node-two">APP</div>
          <div className="tech-node node-three">DATA</div>
          <div className="tech-node node-four">FLOW</div>
          <div className="tech-line line-one" />
          <div className="tech-line line-two" />
          <div className="tech-line line-three" />
          <div className="tech-line line-four" />
        </div>
      </section>
    </div>
  )
}

function ProfiloSection() {
  return (
    <>
      <SectionHeading eyebrow="Chi sono" title="Profilo" intro="Power Platform & AI Developer orientata alla trasformazione digitale." />
      <article className="profile-card card">
        <div className="profile-copy">
          <span className="profile-kicker">Full Stack Web · Power Platform · Copilot</span>
          <h2>Creo soluzioni digitali che semplificano il lavoro.</h2>
          <p>Mi occupo di sviluppo web e Microsoft Power Platform, con focus su automazione dei processi, gestione documentale e integrazione di agenti Copilot.</p>
          <p>Seguo le esigenze dall’analisi alla realizzazione, combinando applicazioni business, workflow automatizzati e strumenti web per digitalizzare attività e informazioni.</p>
          <ul className="profile-focus" aria-label="Aree di lavoro">
            <li>Automazioni intelligenti</li>
            <li>Applicazioni business</li>
            <li>Esperienze web</li>
          </ul>
          <div className="detail-pills">
            <span><MapPin size={15} /> 06034, Foligno</span>
            <span><CalendarDays size={15} /> Libera professionista con Partita IVA</span>
          </div>
        </div>
        <div className="profile-portrait">
          <img src={profilePhotoUrl} alt="Ritratto di Hala Slama" />
          <span className="profile-portrait-label">Hala Slama <span>Developer · AI & Automation</span></span>
        </div>
      </article>
    </>
  )
}

function CompetenzeSection() {
  const web = ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'C#', '.NET', 'React', 'Node.js', 'Bootstrap', 'SQL']
  const microsoft = ['Power Apps', 'Power Automate Cloud', 'Power Automate Desktop', 'Power Pages', 'Power BI', 'Copilot Studio', 'AI Builder', 'SharePoint', 'Dynamics 365']
  const methods = ['OCR & Document AI', 'Raccolta requisiti', 'Analisi e ottimizzazione processi', 'Consulenza digitale', 'Gestione clienti', 'Supporto post-lancio']
  return (
    <>
      <SectionHeading eyebrow="Le mie competenze" title="Competenze" intro="Tecnologie e metodi per creare prodotti utili e processi più efficienti." />
      <div className="skills-layout">
        <SkillCard title="Web development" items={web} tone="lavender" />
        <SkillCard title="Microsoft & AI" items={microsoft} tone="green" />
        <SkillCard title="Business & delivery" items={methods} tone="pink" />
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
  const experiences = [
    { date: 'Febbraio 2026 – in corso', role: 'Web Developer & Power Platform Developer', company: 'Freelance / Partita IVA', text: 'Sviluppo di soluzioni digitali personalizzate, automazione dei processi e integrazione AI per aziende.' },
    { date: 'Giugno 2025 – Aprile 2026', role: 'Software Developer', company: 'Consulting AX & BI, Btree — Tirocinio extracurricolare', text: 'Power Apps, Power Automate, Power Pages e Power BI con tecnologie AI. Sviluppo di agenti Copilot, analisi documentale OCR e workflow integrati con Dynamics 365, SharePoint ed Excel.' },
    { date: '2020 – 2025', role: 'Sviluppatrice Freelance', company: 'Web design e sviluppo', text: 'Siti responsive con HTML, CSS, Bootstrap e JavaScript. API REST, interfacce dinamiche, automazioni digitali, supporto tecnico e siti multilingue.' },
    { date: 'Dicembre 2016 – Febbraio 2019', role: 'Assistente Amministrativo', company: 'BLS — Consolato Spagnolo, Tétouan', text: 'Gestione richieste di visto, coordinamento documentale con il Consolato, assistenza clienti e Outlook.' },
    { date: 'Novembre 2011 – Novembre 2016', role: 'Agente Amministrativo', company: 'VFS Global — Consolato Spagnolo, Tétouan', text: 'Domande Schengen, sistema Acceda, gestione appuntamenti e ottimizzazione dei flussi operativi.' },
  ]
  return (
    <>
      <SectionHeading eyebrow="Percorso professionale" title="Esperienza" intro="Dal supporto operativo allo sviluppo di soluzioni web e Microsoft." />
      <div className="timeline">
        {experiences.map((item, index) => (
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
  const [filter, setFilter] = useState<'Tutti' | ProjectCategory>('Tutti')
  const featuredOrder = ['confronto-alert-epd', 'fiber-project-management', 'teamcar']
  const filtered = (filter === 'Tutti' ? [...projects] : projects.filter(project => project.category === filter))
    .sort((a, b) => {
      const aOrder = featuredOrder.indexOf(a.slug)
      const bOrder = featuredOrder.indexOf(b.slug)
      return (aOrder < 0 ? featuredOrder.length : aOrder) - (bOrder < 0 ? featuredOrder.length : bOrder)
    })
  return (
    <>
      <SectionHeading eyebrow="Portfolio" title="Progetti" intro="Soluzioni Power Platform, applicazioni web e automazioni documentate." />
      <div className="filters" aria-label="Filtra progetti">
        {(['Tutti', 'Power Platform', 'Siti e applicazioni web'] as const).map(option => (
          <button key={option} className={filter === option ? 'active' : ''} onClick={() => setFilter(option)}>{option}</button>
        ))}
      </div>
      <div className="project-grid">
        {filtered.map(project => <ProjectCard key={project.slug} project={project} />)}
      </div>
    </>
  )
}

function ProjectCard({ project }: { project: typeof projects[number] }) {
  return (
    <article className="card project-card">
      <div className="project-card-top">
        <ProjectCategoryTag category={project.category} />
        <span className="status">{project.status}</span>
      </div>
      <h2>{project.title}</h2>
      <p>{project.description}</p>
      <TechList technologies={project.technologies} />
      <a className="project-link" href={`#progetti/${project.slug}`}>Vedi progetto <ChevronRight size={16} /></a>
    </article>
  )
}

function ProjectCategoryTag({ category }: { category: ProjectCategory }) {
  return (
    <span className={category === 'Power Platform' ? 'tag lavender-tag' : 'tag pink-tag'}>
      {category === 'Power Platform' ? <MicrosoftMark /> : <CodeXml size={15} />}
      {category}
    </span>
  )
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
  const project = projects.find(item => item.slug === slug)
  if (!project) {
    return (
      <div className="card not-found">
        <h1>Progetto non trovato</h1>
        <a className="primary-button" href="#progetti"><ArrowLeft size={17} /> Torna ai progetti</a>
      </div>
    )
  }
  return (
    <div className="project-detail">
      <a className="back-link" href="#progetti"><ArrowLeft size={16} /> Tutti i progetti</a>
      <header className="detail-heading">
        <div>
          <ProjectCategoryTag category={project.category} />
          <h1>{project.title}</h1>
          <p>{project.description}</p>
        </div>
        <span className="status-large">{project.status}</span>
      </header>
      {project.image && (
        <figure className="project-visual card">
          <img src={`${import.meta.env.BASE_URL}${project.image.src}`} alt={project.image.alt} />
          <figcaption>Schema del progetto</figcaption>
        </figure>
      )}
      <div className="detail-grid">
        <DetailBlock title="Esigenza" text={project.need} />
        <DetailBlock title="Il mio contributo" text={project.contribution} />
        <DetailBlock title="Funzionamento" text={project.operation} />
        <DetailBlock title="Risultato" text={project.result} />
      </div>
      <section className="detail-footer-card card">
        <div>
          <span>Tecnologie utilizzate</span>
          <TechList technologies={project.technologies} />
        </div>
        <div className="detail-actions">
          {project.github && <a className="secondary-button" href={project.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>}
          {project.demo
            ? <a className="secondary-button" href={project.demo} target="_blank" rel="noreferrer"><ExternalLink size={17} /> Apri demo</a>
            : <button className="secondary-button" disabled><ExternalLink size={17} /> Demo non disponibile</button>}
        </div>
      </section>
    </div>
  )
}

function DetailBlock({ title, text }: { title: string; text: string }) {
  return <article className="card detail-block"><h2>{title}</h2><p>{text}</p></article>
}

function FormazioneSection() {
  const education = [
    { date: 'Marzo 2025 – Maggio 2025', title: 'Diploma di Qualifica Developer Full Stack', place: 'Zefiro Sistemi e Formazione — Perugia', text: 'Object-Oriented, C#, .NET, database, cybersecurity, IoT e principi di AI.' },
    { date: 'Gennaio 2024 – Aprile 2024', title: 'Certificato di Frequenza Web Designer (FAD)', place: 'Ced Service — Marche', text: 'Siti web, HTML, CSS, basi di JavaScript e software di design.' },
    { date: '2026', title: 'Certificato di Inglese B2', place: 'Zefiro Sistemi e Formazione — Perugia', text: 'Certificazione di competenza linguistica livello B2.' },
    { date: '2021', title: 'Certificato di Perfezionamento della Lingua Italiana — B1/B2', place: 'Università per Stranieri di Perugia', text: 'Perfezionamento della lingua italiana.' },
    { date: '2008 – 2010', title: 'Diploma di Tecnico Specializzato in Reti Informatiche', place: 'OFPPT — Istituto Specializzato di Tecnologia Applicata, Tétouan', text: 'Percorso tecnico in reti informatiche.' },
    { date: '2007 – 2008', title: 'Diploma di Maturità Scientifica', place: 'Liceo Charif Idrissi — Tétouan', text: 'Diploma di scuola secondaria scientifica.' },
  ]
  return (
    <>
      <SectionHeading eyebrow="Apprendimento continuo" title="Formazione e certificazioni" intro="Percorsi tecnici, formazione digitale e competenze linguistiche certificate." />
      <div className="education-grid">
        {education.map(item => (
          <article className="card education-card" key={item.title}>
            <span className="date">{item.date}</span>
            <h2>{item.title}</h2>
            <h3>{item.place}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
    </>
  )
}

function LingueSection() {
  const languages = [
    { name: 'Arabo', level: 'Lingua madre', score: 100 },
    { name: 'Italiano', level: 'C1 — Avanzato', score: 82 },
    { name: 'Francese', level: 'C1 — Avanzato', score: 82 },
    { name: 'Spagnolo', level: 'C1 — Avanzato', score: 82 },
    { name: 'Inglese', level: 'B2 — Intermedio', score: 68 },
  ]
  return (
    <>
      <SectionHeading eyebrow="Lingue" title="Comunicazione" intro="Competenze multilingue per lavorare con persone e aziende in contesti diversi." />
      <div className="language-grid">
        {languages.map(language => (
          <article className="card language-card" key={language.name}>
            <div><h2>{language.name}</h2><span>{language.level}</span></div>
            <div className="language-bar"><span style={{ width: `${language.score}%` }} /></div>
          </article>
        ))}
      </div>
    </>
  )
}

function ContattiSection() {
  return (
    <>
      <SectionHeading eyebrow="Parliamo" title="Contatti" intro="Per progetti web, automazioni Microsoft 365, Copilot e consulenza digitale." />
      <div className="contact-grid">
        <article className="card contact-main">
          <span className="availability"><span /> Disponibile per collaborazioni</span>
          <h2>Hai un processo da automatizzare o un’applicazione da realizzare?</h2>
          <p>Posso contribuire dalla raccolta dei requisiti allo sviluppo, test e supporto post-lancio.</p>
          <div className="contact-actions">
            <a className="primary-button" href="mailto:slamahala@pec.it"><Mail size={17} /> slamahala@pec.it</a>
            <a className="secondary-button" href="tel:+393479510461"><Phone size={17} /> +39 347 951 0461</a>
            <a className="secondary-button" href="mailto:slamahala@gmail.com"><Mail size={17} /> slamahala@gmail.com</a>
          </div>
        </article>
        <div className="contact-links">
          <a className="card contact-link" href="https://github.com/halaslama" target="_blank" rel="noreferrer"><Github size={20} /><div><span>GitHub</span><strong>github.com/halaslama</strong></div><ChevronRight size={17} /></a>
          <a className="card contact-link" href="https://www.linkedin.com/in/hala-slama-b87505133" target="_blank" rel="noreferrer"><Linkedin size={20} /><div><span>LinkedIn</span><strong>Profilo professionale</strong></div><ChevronRight size={17} /></a>
          <a className="card contact-link" href={cvUrl} download><Download size={20} /><div><span>Curriculum</span><strong>Scarica il PDF</strong></div><ChevronRight size={17} /></a>
        </div>
      </div>
    </>
  )
}

export default App
