import type { Project } from './data'

export type Language = 'it' | 'en' | 'fr'

type ExperienceItem = { date: string; role: string; company: string; text: string }
type EducationItem = { date: string; title: string; place: string; text: string }
type CertificateItem = { title: string; issuer: string; date: string; file: string }

type LocaleCopy = {
  common: {
    downloadCV: string
    pageTitle: string
    metaDescription: string
    homeLink: string
    navigation: string
    openMenu: string
    closeMenu: string
    language: string
    footerRole: string
    scrollTop: string
  }
  nav: Record<'home' | 'profile' | 'skills' | 'experience' | 'projects' | 'education' | 'languages' | 'contacts', string>
  home: {
    available: string
    role: string
    intro: string
    exploreProjects: string
    featuredEyebrow: string
    featuredTitle: string
    allProjects: string
    contactEyebrow: string
    contactTitle: string
    contactIntro: string
    allContacts: string
    aiCards: [string, string, string]
    emailLabel: string
    phoneLabel: string
  }
  profile: {
    eyebrow: string
    intro: string
    kicker: string
    headline: string
    paragraphs: [string, string]
    focusLabel: string
    focus: [string, string, string]
    businessStatus: string
    location: string
    mapLinkLabel: string
    viesStatus: string
    portraitAlt: string
    portraitRole: string
  }
  skills: {
    eyebrow: string
    title: string
    intro: string
    webTitle: string
    microsoftTitle: string
    businessTitle: string
    methods: string[]
  }
  experience: {
    eyebrow: string
    title: string
    intro: string
    items: ExperienceItem[]
  }
  projects: {
    eyebrow: string
    title: string
    intro: string
    filterLabel: string
    filters: { all: string; power: string; web: string }
    view: string
    back: string
    notFound: string
    imageCaption: string
    need: string
    contribution: string
    operation: string
    result: string
    technologies: string
    openDemo: string
    unavailableDemo: string
  }
  categories: { power: string; web: string }
  statuses: { personal: string; demo: string; professional: string }
  education: {
    eyebrow: string
    title: string
    intro: string
    items: EducationItem[]
    certificatesEyebrow: string
    certificatesTitle: string
    certificateDownload: string
  }
  languages: {
    eyebrow: string
    title: string
    intro: string
    items: { name: string; level: string }[]
  }
  contacts: {
    eyebrow: string
    title: string
    intro: string
    available: string
    headline: string
    paragraph: string
    emailLabel: string
    phoneLabel: string
    linkedinLabel: string
    professionalProfile: string
    curriculum: string
    downloadPdf: string
  }
}

export const copy: Record<Language, LocaleCopy> = {
  it: {
    common: {
      downloadCV: 'Scarica CV',
      pageTitle: 'Hala Slama | Power Platform & AI · Full Stack Web Developer',
      metaDescription: 'Portfolio di Hala Slama: Power Platform, automazione e AI, sviluppo web full stack.',
      homeLink: 'Torna alla Home',
      navigation: 'Navigazione principale',
      openMenu: 'Apri menu',
      closeMenu: 'Chiudi menu',
      language: 'Seleziona la lingua',
      footerRole: 'Full Stack Web & Power Platform Developer',
      scrollTop: 'Torna all’inizio della pagina',
    },
    nav: {
      home: 'Home',
      profile: 'Profilo',
      skills: 'Competenze',
      experience: 'Esperienza',
      projects: 'Progetti',
      education: 'Formazione e certificazioni',
      languages: 'Lingue',
      contacts: 'Contatti',
    },
    home: {
      available: 'Disponibile per collaborazioni',
      role: 'Full Stack Web Developer | Power Platform & Copilot',
      intro: 'Progetto soluzioni digitali intelligenti su Microsoft 365, integrando Power Platform, Copilot e sviluppo web per semplificare processi complessi.',
      exploreProjects: 'Esplora i progetti',
      featuredEyebrow: 'In evidenza',
      featuredTitle: 'Progetti selezionati',
      allProjects: 'Tutti i progetti',
      contactEyebrow: 'Parliamo',
      contactTitle: 'Contatti',
      contactIntro: 'Per progetti web, automazioni Microsoft 365, Copilot e consulenza digitale.',
      allContacts: 'Tutti i contatti',
      aiCards: ['Agenti intelligenti', 'Automazioni', 'Analisi'],
      emailLabel: 'Email PEC',
      phoneLabel: 'Telefono',
    },
    profile: {
      eyebrow: 'Chi sono',
      intro: 'Power Platform & AI Developer · Automation & AI · Full Stack Web Developer.',
      kicker: 'Full Stack Web · Power Platform · Copilot',
      headline: 'Creo soluzioni digitali che semplificano il lavoro.',
      paragraphs: [
        'Progetto soluzioni intelligenti e scalabili su Microsoft 365, combinando automazione, intelligenza artificiale e sviluppo web. Realizzo sistemi end-to-end con agenti Copilot, flussi Power Automate, app Power Apps e portali Power Pages, oltre a siti e applicazioni web con JavaScript, React e Bootstrap.',
        'Integro Dynamics 365, SharePoint ed Excel e sviluppo soluzioni di analisi documentale con OCR e modelli AI. Punto a trasformare attività manuali in processi affidabili, riducendo errori e tempi di gestione e migliorando efficienza ed esperienza del cliente.',
      ],
      focusLabel: 'Aree di lavoro',
      focus: ['Automazioni intelligenti', 'Applicazioni business', 'Esperienze web'],
      businessStatus: 'Libera professionista con Partita IVA',
      location: '06034, Foligno (PG), Italia',
      mapLinkLabel: 'Apri la posizione su Google Maps',
      viesStatus: 'Partita IVA iscritta al VIES · operazioni intracomunitarie UE',
      portraitAlt: 'Ritratto di Hala Slama',
      portraitRole: 'Developer · AI & Automation',
    },
    skills: {
      eyebrow: 'Le mie competenze',
      title: 'Competenze',
      intro: 'Tecnologie e metodi per creare prodotti utili e processi più efficienti.',
      webTitle: 'Sviluppo web',
      microsoftTitle: 'Power Platform, AI & integrazioni',
      businessTitle: 'Business & delivery',
      methods: ['OCR & Document AI', 'Raccolta requisiti', 'Analisi e ottimizzazione processi', 'Consulenza digitale', 'Gestione clienti', 'Supporto post-lancio'],
    },
    experience: {
      eyebrow: 'Percorso professionale',
      title: 'Esperienza',
      intro: 'Dal supporto operativo allo sviluppo di soluzioni web e Microsoft.',
      items: [
        { date: 'Febbraio 2026 – in corso', role: 'Web Developer & Power Platform Developer', company: 'Freelance / Partita IVA', text: 'Sviluppo di soluzioni digitali personalizzate, automazione dei processi e integrazione AI per aziende.' },
        { date: 'Giugno 2025 – Aprile 2026', role: 'Software Developer', company: 'Consulting AX & BI, Btree — Tirocinio extracurricolare · progetti reali', text: 'Sviluppo di soluzioni Power Platform con Power Apps, Power Automate, Power Pages e Power BI, integrate con Copilot Studio e OCR: agenti intelligenti, workflow end-to-end con Dynamics 365, SharePoint ed Excel, analisi di documenti EPD e report, alert e monitoraggio dei processi.' },
        { date: '2020 – 2025', role: 'Sviluppatrice Freelance', company: 'Web design e sviluppo', text: 'Siti e applicazioni web responsive con HTML, CSS, React, Bootstrap e JavaScript; API REST, interfacce dinamiche, automazioni digitali, supporto tecnico e siti multilingue.' },
        { date: 'Dicembre 2016 – Febbraio 2019', role: 'Assistente Amministrativa', company: 'BLS — Consolato Spagnolo, Tétouan, Marocco', text: 'Gestione delle richieste di visto e delle pratiche amministrative, coordinamento con il Consolato, assistenza ai clienti e gestione documentale tramite Outlook.' },
        { date: 'Novembre 2011 – Novembre 2016', role: 'Agente Amministrativa', company: 'VFS Global — Consolato Spagnolo, Tétouan, Marocco', text: 'Gestione delle domande di visto Schengen e delle pratiche con il sistema Acceda, assistenza clienti, appuntamenti e ottimizzazione dei flussi operativi.' },
        { date: 'Gennaio 2008 – Gennaio 2010', role: 'Stage curriculare in Reti Informatiche', company: 'Amendis — Tétouan, Marocco', text: 'Supporto tecnico e assistenza reti, troubleshooting e collaborazione con il reparto IT.' },
      ],
    },
    projects: {
      eyebrow: 'Portfolio',
      title: 'Progetti',
      intro: 'Soluzioni Power Platform, applicazioni web e automazioni documentate.',
      filterLabel: 'Filtra progetti',
      filters: { all: 'Tutti', power: 'Power Platform', web: 'Siti e applicazioni web' },
      view: 'Vedi progetto',
      back: 'Tutti i progetti',
      notFound: 'Progetto non trovato',
      imageCaption: 'Schema del progetto',
      need: 'Esigenza',
      contribution: 'Il mio contributo',
      operation: 'Funzionamento',
      result: 'Risultato',
      technologies: 'Tecnologie utilizzate',
      openDemo: 'Apri demo',
      unavailableDemo: 'Demo non disponibile',
    },
    categories: { power: 'Power Platform', web: 'Siti e applicazioni web' },
    statuses: { personal: 'Progetto personale', demo: 'Demo', professional: 'Progetto professionale' },
    education: {
      eyebrow: 'Apprendimento continuo',
      title: 'Formazione e certificazioni',
      intro: 'Formazione tecnica in sviluppo web, reti informatiche e tecnologie digitali.',
      items: [
        { date: 'Marzo 2025 – Maggio 2025', title: 'Diploma di Qualifica Developer Full Stack', place: 'Zefiro Sistemi e Formazione — Perugia', text: 'Object-Oriented, C#, .NET, database, cybersecurity, IoT e principi di AI.' },
        { date: 'Gennaio 2024 – Aprile 2024', title: 'Certificato di Frequenza Web Designer (FAD)', place: 'Ced Service — Marche', text: 'Siti web, HTML, CSS, basi di JavaScript e software di design.' },
        { date: '2008 – 2010', title: 'Diploma di Tecnico Specializzato in Reti Informatiche', place: 'OFPPT — Istituto Specializzato di Tecnologia Applicata, Tétouan, Marocco', text: 'Formazione tecnica in reti informatiche.' },
        { date: '2007 – 2008', title: 'Diploma di Maturità Scientifica', place: 'Liceo Charif Idrissi — Tétouan, Marocco', text: 'Diploma di scuola secondaria scientifica.' },
      ],
      certificatesEyebrow: 'Certificati disponibili',
      certificatesTitle: 'Certificazioni professionali',
      certificateDownload: 'Scarica PDF',
    },
    languages: {
      eyebrow: 'Lingue',
      title: 'Comunicazione',
      intro: 'Competenze multilingue per lavorare con persone e aziende in contesti diversi.',
      items: [
        { name: 'Arabo', level: 'Lingua madre' },
        { name: 'Italiano', level: 'C2 — Avanzato' },
        { name: 'Francese', level: 'C2 — Avanzato' },
        { name: 'Spagnolo', level: 'C1 — Avanzato' },
        { name: 'Inglese', level: 'B2 — Intermedio' },
      ],
    },
    contacts: {
      eyebrow: 'Parliamo',
      title: 'Contatti',
      intro: 'Per progetti web, automazioni Microsoft 365, Copilot e consulenza digitale.',
      available: 'Disponibile per collaborazioni',
      headline: 'Hai un processo da automatizzare o un’applicazione da realizzare?',
      paragraph: 'Posso contribuire dalla raccolta dei requisiti allo sviluppo, test e supporto post-lancio.',
      emailLabel: 'Email',
      phoneLabel: 'Telefono',
      linkedinLabel: 'LinkedIn',
      professionalProfile: 'Profilo professionale',
      curriculum: 'Curriculum',
      downloadPdf: 'Scarica il PDF',
    },
  },
  en: {
    common: {
      downloadCV: 'Download CV',
      pageTitle: 'Hala Slama | Power Platform & AI · Full Stack Web Developer',
      metaDescription: 'Hala Slama’s portfolio: Power Platform, automation and AI, and full-stack web development.',
      homeLink: 'Back to Home',
      navigation: 'Main navigation',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      language: 'Select language',
      footerRole: 'Full Stack Web & Power Platform Developer',
      scrollTop: 'Back to top',
    },
    nav: {
      home: 'Home',
      profile: 'Profile',
      skills: 'Skills',
      experience: 'Experience',
      projects: 'Projects',
      education: 'Education & certifications',
      languages: 'Languages',
      contacts: 'Contact',
    },
    home: {
      available: 'Available for collaboration',
      role: 'Full Stack Web Developer | Power Platform & Copilot',
      intro: 'I design intelligent digital solutions on Microsoft 365, combining Power Platform, Copilot and web development to simplify complex processes.',
      exploreProjects: 'Explore projects',
      featuredEyebrow: 'Featured',
      featuredTitle: 'Selected projects',
      allProjects: 'All projects',
      contactEyebrow: 'Let’s talk',
      contactTitle: 'Contact',
      contactIntro: 'For web projects, Microsoft 365 automation, Copilot and digital consulting.',
      allContacts: 'All contact details',
      aiCards: ['Intelligent agents', 'Automation', 'Analytics'],
      emailLabel: 'Certified email',
      phoneLabel: 'Phone',
    },
    profile: {
      eyebrow: 'About me',
      intro: 'Power Platform & AI Developer · Automation & AI · Full Stack Web Developer.',
      kicker: 'Full Stack Web · Power Platform · Copilot',
      headline: 'I build digital solutions that make work easier.',
      paragraphs: [
        'I design intelligent, scalable solutions on Microsoft 365, combining automation, AI and web development. I build end-to-end systems with Copilot agents, Power Automate flows, Power Apps and Power Pages, as well as websites and web applications with JavaScript, React and Bootstrap.',
        'I integrate Dynamics 365, SharePoint and Excel, and build document-analysis solutions with OCR and AI models. My goal is to turn manual work into reliable processes, reducing errors and handling time while improving operational efficiency and customer experience.',
      ],
      focusLabel: 'Areas of focus',
      focus: ['Intelligent automation', 'Business applications', 'Web experiences'],
      businessStatus: 'Independent professional',
      location: '06034 Foligno (PG), Italy',
      mapLinkLabel: 'Open location in Google Maps',
      viesStatus: 'VAT number registered with VIES · intra-EU transactions',
      portraitAlt: 'Portrait of Hala Slama',
      portraitRole: 'Developer · AI & Automation',
    },
    skills: {
      eyebrow: 'What I do',
      title: 'Skills',
      intro: 'Technologies and methods for building useful products and more efficient processes.',
      webTitle: 'Web development',
      microsoftTitle: 'Power Platform, AI & integrations',
      businessTitle: 'Business & delivery',
      methods: ['OCR & Document AI', 'Requirements gathering', 'Process analysis and optimization', 'Digital consulting', 'Client management', 'Post-launch support'],
    },
    experience: {
      eyebrow: 'Career path',
      title: 'Experience',
      intro: 'From operational support to developing web and Microsoft solutions.',
      items: [
        { date: 'February 2026 – Present', role: 'Web Developer & Power Platform Developer', company: 'Freelance / Independent', text: 'Building tailored digital solutions, process automations and AI integrations for businesses.' },
        { date: 'June 2025 – April 2026', role: 'Software Developer', company: 'Consulting AX & BI, Btree — Extracurricular internship · real projects', text: 'Built Power Platform solutions with Power Apps, Power Automate, Power Pages and Power BI, integrated with Copilot Studio and OCR: intelligent agents, end-to-end workflows with Dynamics 365, SharePoint and Excel, EPD/report document analysis, alerts and process monitoring.' },
        { date: '2020 – 2025', role: 'Freelance Developer', company: 'Web design and development', text: 'Built responsive websites and web applications with HTML, CSS, React, Bootstrap and JavaScript, REST APIs and dynamic interfaces; delivered digital automation, technical support and multilingual websites.' },
        { date: 'December 2016 – February 2019', role: 'Administrative Assistant', company: 'BLS — Spanish Consulate, Tétouan', text: 'Managed visa applications, coordinated documents with the Consulate, assisted clients and used Outlook.' },
        { date: 'November 2011 – November 2016', role: 'Administrative Agent', company: 'VFS Global — Spanish Consulate, Tétouan', text: 'Handled Schengen applications, the Acceda system and appointments, and optimized operational workflows.' },
        { date: 'January 2008 – January 2010', role: 'Curricular internship in Computer Networks', company: 'Amendis — Tétouan, Morocco', text: 'Provided technical and network support, troubleshooting and assistance to the IT department.' },
      ],
    },
    projects: {
      eyebrow: 'Portfolio',
      title: 'Projects',
      intro: 'Documented Power Platform solutions, web applications and automations.',
      filterLabel: 'Filter projects',
      filters: { all: 'All', power: 'Power Platform', web: 'Websites & web apps' },
      view: 'View project',
      back: 'All projects',
      notFound: 'Project not found',
      imageCaption: 'Project overview',
      need: 'Challenge',
      contribution: 'My contribution',
      operation: 'How it works',
      result: 'Outcome',
      technologies: 'Technologies used',
      openDemo: 'Open demo',
      unavailableDemo: 'Demo unavailable',
    },
    categories: { power: 'Power Platform', web: 'Websites & web apps' },
    statuses: { personal: 'Personal project', demo: 'Demo', professional: 'Professional project' },
    education: {
      eyebrow: 'Continuous learning',
      title: 'Education & certifications',
      intro: 'Technical training in web development, computer networks and digital technologies.',
      items: [
        { date: 'March 2025 – May 2025', title: 'Full Stack Developer Qualification Diploma', place: 'Zefiro Sistemi e Formazione — Perugia', text: 'Object-oriented programming, C#, .NET, databases, cybersecurity, IoT and AI fundamentals.' },
        { date: 'January 2024 – April 2024', title: 'Web Designer Attendance Certificate (distance learning)', place: 'Ced Service — Marche', text: 'Websites, HTML, CSS, JavaScript fundamentals and design software.' },
        { date: '2008 – 2010', title: 'Specialist Diploma in Computer Networks', place: 'OFPPT — Specialized Institute of Applied Technology, Tétouan, Morocco', text: 'Technical training in computer networking.' },
        { date: '2007 – 2008', title: 'Scientific High School Diploma', place: 'Charif Idrissi High School — Tétouan, Morocco', text: 'Scientific secondary school diploma.' },
      ],
      certificatesEyebrow: 'Available certificates',
      certificatesTitle: 'Professional certifications',
      certificateDownload: 'Download PDF',
    },
    languages: {
      eyebrow: 'Languages',
      title: 'Communication',
      intro: 'Multilingual skills for working with people and businesses in diverse contexts.',
      items: [
        { name: 'Arabic', level: 'Native' },
        { name: 'Italian', level: 'C2 — Advanced' },
        { name: 'French', level: 'C2 — Advanced' },
        { name: 'Spanish', level: 'C1 — Advanced' },
        { name: 'English', level: 'B2 — Upper intermediate' },
      ],
    },
    contacts: {
      eyebrow: 'Let’s talk',
      title: 'Contact',
      intro: 'For web projects, Microsoft 365 automation, Copilot and digital consulting.',
      available: 'Available for collaboration',
      headline: 'Do you have a process to automate or an application to build?',
      paragraph: 'I can contribute from requirements gathering through development, testing and post-launch support.',
      emailLabel: 'Email',
      phoneLabel: 'Phone',
      linkedinLabel: 'LinkedIn',
      professionalProfile: 'Professional profile',
      curriculum: 'CV',
      downloadPdf: 'Download PDF',
    },
  },
  fr: {
    common: {
      downloadCV: 'Télécharger mon CV',
      pageTitle: 'Hala Slama | Power Platform & IA · Développement Web Full Stack',
      metaDescription: 'Portfolio de Hala Slama : Power Platform, automatisation et IA, développement web full stack.',
      homeLink: 'Retour à l’accueil',
      navigation: 'Navigation principale',
      openMenu: 'Ouvrir le menu',
      closeMenu: 'Fermer le menu',
      language: 'Choisir la langue',
      footerRole: 'Développeuse Web Full Stack & Power Platform',
      scrollTop: 'Retour en haut de page',
    },
    nav: {
      home: 'Accueil',
      profile: 'Profil',
      skills: 'Compétences',
      experience: 'Expérience',
      projects: 'Projets',
      education: 'Formation et certifications',
      languages: 'Langues',
      contacts: 'Contact',
    },
    home: {
      available: 'Disponible pour de nouvelles collaborations',
      role: 'Développeuse Web Full Stack | Power Platform & Copilot',
      intro: 'Je conçois des solutions numériques intelligentes sur Microsoft 365 en associant Power Platform, Copilot et développement web pour simplifier les processus complexes.',
      exploreProjects: 'Découvrir les projets',
      featuredEyebrow: 'À la une',
      featuredTitle: 'Projets sélectionnés',
      allProjects: 'Tous les projets',
      contactEyebrow: 'Échangeons',
      contactTitle: 'Contact',
      contactIntro: 'Pour des projets web, l’automatisation Microsoft 365, Copilot et du conseil numérique.',
      allContacts: 'Toutes les coordonnées',
      aiCards: ['Agents intelligents', 'Automatisations', 'Analyse'],
      emailLabel: 'E-mail certifié',
      phoneLabel: 'Téléphone',
    },
    profile: {
      eyebrow: 'À propos',
      intro: 'Développement Power Platform & IA · Automatisation & IA · Développement Web Full Stack.',
      kicker: 'Full Stack Web · Power Platform · Copilot',
      headline: 'Je crée des solutions numériques qui simplifient le travail.',
      paragraphs: [
        'Je conçois des solutions intelligentes et évolutives sur Microsoft 365, en associant automatisation, intelligence artificielle et développement web. Je réalise des systèmes de bout en bout avec des agents Copilot, des flux Power Automate, des applications Power Apps et des portails Power Pages, ainsi que des sites et applications web en JavaScript, React et Bootstrap.',
        'J’intègre Dynamics 365, SharePoint et Excel, et développe des solutions d’analyse documentaire avec OCR et modèles d’IA. Mon objectif est de transformer les tâches manuelles en processus fiables, de réduire les erreurs et les délais, et d’améliorer l’efficacité opérationnelle et l’expérience client.',
      ],
      focusLabel: 'Domaines d’intervention',
      focus: ['Automatisations intelligentes', 'Applications métier', 'Expériences web'],
      businessStatus: 'Professionnelle indépendante',
      location: '06034 Foligno (PG), Italie',
      mapLinkLabel: 'Ouvrir l’emplacement dans Google Maps',
      viesStatus: 'N° de TVA inscrit au VIES · opérations intracommunautaires dans l’UE',
      portraitAlt: 'Portrait de Hala Slama',
      portraitRole: 'Développement · IA & automatisation',
    },
    skills: {
      eyebrow: 'Mon savoir-faire',
      title: 'Compétences',
      intro: 'Des technologies et méthodes pour créer des produits utiles et des processus plus efficaces.',
      webTitle: 'Développement web',
      microsoftTitle: 'Power Platform, IA & intégrations',
      businessTitle: 'Conseil & livraison',
      methods: ['OCR & Document AI', 'Recueil des besoins', 'Analyse et optimisation des processus', 'Conseil numérique', 'Gestion de la relation client', 'Assistance après lancement'],
    },
    experience: {
      eyebrow: 'Parcours professionnel',
      title: 'Expérience',
      intro: 'De l’assistance opérationnelle au développement de solutions web et Microsoft.',
      items: [
        { date: 'Février 2026 – aujourd’hui', role: 'Développeuse Web & Power Platform', company: 'Freelance / indépendante', text: 'Développement de solutions numériques sur mesure, automatisation des processus et intégration de l’IA pour les entreprises.' },
        { date: 'Juin 2025 – avril 2026', role: 'Développeuse logiciel', company: 'Consulting AX & BI, Btree — Stage extra-curriculaire · projets réels', text: 'Développement de solutions Power Platform avec Power Apps, Power Automate, Power Pages et Power BI, intégrées à Copilot Studio et à l’OCR : agents intelligents, workflows de bout en bout avec Dynamics 365, SharePoint et Excel, analyse documentaire EPD et reportings, alertes et suivi des processus.' },
        { date: '2020 – 2025', role: 'Développeuse freelance', company: 'Conception et développement web', text: 'Sites et applications web responsive avec HTML, CSS, React, Bootstrap et JavaScript, API REST et interfaces dynamiques ; automatisations numériques, assistance technique et sites multilingues.' },
        { date: 'Décembre 2016 – février 2019', role: 'Assistante administrative', company: 'BLS — Consulat d’Espagne, Tétouan', text: 'Gestion des demandes de visa, coordination des documents avec le Consulat, accompagnement des clients et utilisation d’Outlook.' },
        { date: 'Novembre 2011 – novembre 2016', role: 'Agente administrative', company: 'VFS Global — Consulat d’Espagne, Tétouan', text: 'Gestion des demandes Schengen, du système Acceda et des rendez-vous, et optimisation des processus opérationnels.' },
        { date: 'Janvier 2008 – janvier 2010', role: 'Stage curriculaire en réseaux informatiques', company: 'Amendis — Tétouan, Maroc', text: 'Assistance technique et réseau, dépannage et collaboration avec le service informatique.' },
      ],
    },
    projects: {
      eyebrow: 'Portfolio',
      title: 'Projets',
      intro: 'Solutions Power Platform, applications web et automatisations documentées.',
      filterLabel: 'Filtrer les projets',
      filters: { all: 'Tous', power: 'Power Platform', web: 'Sites et applications web' },
      view: 'Voir le projet',
      back: 'Tous les projets',
      notFound: 'Projet introuvable',
      imageCaption: 'Présentation du projet',
      need: 'Besoin',
      contribution: 'Ma contribution',
      operation: 'Fonctionnement',
      result: 'Résultat',
      technologies: 'Technologies utilisées',
      openDemo: 'Ouvrir la démo',
      unavailableDemo: 'Démo non disponible',
    },
    categories: { power: 'Power Platform', web: 'Sites et applications web' },
    statuses: { personal: 'Projet personnel', demo: 'Démo', professional: 'Projet professionnel' },
    education: {
      eyebrow: 'Formation continue',
      title: 'Formation et certifications',
      intro: 'Formation technique en développement web, réseaux informatiques et technologies numériques.',
      items: [
        { date: 'Mars 2025 – mai 2025', title: 'Diplôme de qualification en développement Full Stack', place: 'Zefiro Sistemi e Formazione — Pérouse', text: 'Programmation orientée objet, C#, .NET, bases de données, cybersécurité, IoT et fondamentaux de l’IA.' },
        { date: 'Janvier 2024 – avril 2024', title: 'Certificat de formation Web Designer (à distance)', place: 'Ced Service — Marches', text: 'Sites web, HTML, CSS, bases de JavaScript et logiciels de conception.' },
        { date: '2008 – 2010', title: 'Diplôme de technicienne spécialisée en réseaux informatiques', place: 'OFPPT — Institut spécialisé de technologie appliquée, Tétouan, Maroc', text: 'Formation technique en réseaux informatiques.' },
        { date: '2007 – 2008', title: 'Baccalauréat scientifique', place: 'Lycée Charif Idrissi — Tétouan, Maroc', text: 'Diplôme de l’enseignement secondaire scientifique.' },
      ],
      certificatesEyebrow: 'Certificats disponibles',
      certificatesTitle: 'Certifications professionnelles',
      certificateDownload: 'Télécharger le PDF',
    },
    languages: {
      eyebrow: 'Langues',
      title: 'Communication',
      intro: 'Des compétences multilingues pour travailler avec des personnes et des entreprises dans des contextes variés.',
      items: [
        { name: 'Arabe', level: 'Langue maternelle' },
        { name: 'Italien', level: 'C2 — Avancé' },
        { name: 'Français', level: 'C2 — Avancé' },
        { name: 'Espagnol', level: 'C1 — Avancé' },
        { name: 'Anglais', level: 'B2 — Intermédiaire avancé' },
      ],
    },
    contacts: {
      eyebrow: 'Échangeons',
      title: 'Contact',
      intro: 'Pour des projets web, l’automatisation Microsoft 365, Copilot et du conseil numérique.',
      available: 'Disponible pour de nouvelles collaborations',
      headline: 'Un processus à automatiser ou une application à réaliser ?',
      paragraph: 'Je peux contribuer du recueil des besoins au développement, aux tests et à l’assistance après lancement.',
      emailLabel: 'E-mail',
      phoneLabel: 'Téléphone',
      linkedinLabel: 'LinkedIn',
      professionalProfile: 'Profil professionnel',
      curriculum: 'CV',
      downloadPdf: 'Télécharger le PDF',
    },
  },
}

type ProjectTranslation = Pick<Project, 'title' | 'description' | 'need' | 'contribution' | 'operation' | 'result'> & {
  imageAlt?: string
}

export const projectTranslations: Record<Exclude<Language, 'it'>, Record<string, ProjectTranslation>> = {
  en: {
    'confronto-alert-epd': {
      title: 'AI EPD Analyzer',
      description: 'Reads EPD PDFs with OCR and AI, extracts indicators and generates reports to compare environmental declarations.',
      need: 'Quickly compare different versions of an EPD and share the findings with relevant stakeholders.',
      contribution: 'Designed the version discovery flow, extraction of relevant data and the summary report.',
      operation: 'When a new PDF arrives, the flow retrieves recent EPDs for the same product (up to three, when available), extracts the data and compares indicators. The report shows values, absolute and percentage differences, trends, a summary and supporting evidence. It compares both the previous document and the available history.',
      result: 'Reduces manual PDF reviews and makes changes easier to spot; results depend on the information available in each document.',
      imageAlt: 'Alert EPD flow: document intake, automated comparison and report delivery',
    },
    'productkey-epd': {
      title: 'ProductKey EPD',
      description: 'Identifies product keys in PDFs uploaded to SharePoint and updates metadata to make documents easier to find.',
      need: 'Identify product codes in PDFs uploaded to SharePoint without searching and recording them manually.',
      contribution: 'Built the intake flow, AI Builder OCR, the identification prompt and metadata update.',
      operation: 'When a PDF is uploaded, Power Automate retrieves its content, AI Builder extracts the text and a prompt identifies the ProductKey. The flow then updates the corresponding SharePoint property.',
      result: 'Automates document identification and reduces manual data entry.',
    },
    'automazione-report-lca': {
      title: 'Flow EPD — LCA Report Automation',
      description: 'Processes Excel data and automatically generates Word documents and PDFs.',
      need: 'Reduce the manual steps required to turn Excel data into a complete LCA report.',
      contribution: 'Automated Excel data processing and orchestrated document generation and PDF conversion.',
      operation: 'When the Background Report is uploaded to SharePoint, Office Scripts extracts the results and fills the LCA workbook. The flow retrieves the indicators, populates a Word template and generates a PDF. Comparison with previous EPDs is handled separately by Alert EPD.',
      result: 'Standardizes report preparation and reduces processing time and errors.',
      imageAlt: 'Flow EPD from Excel report to Word document and PDF',
    },
    'ecocem-analyzer': {
      title: 'EcoCem Analyzer',
      description: 'A Copilot Studio agent for exploring environmental declarations, comparing documents and presenting evidence.',
      need: 'Quickly consult multiple environmental declarations and get summaries grounded in available information.',
      contribution: 'Designed the agent conversations, knowledge sources and comparison logic.',
      operation: 'The Copilot Studio agent consults a SharePoint knowledge base and responds in natural language. It can retrieve indicators such as GWP and recycled content and compare EPD documents, grounding responses in the available information.',
      result: 'Demonstrates conversational decision support for environmental documents.',
      imageAlt: 'EcoCem Analyzer agent and EPD consultation and comparison flow',
    },
    'procurement-supplier-ai-agent': {
      title: 'Procurement Supplier AI Agent',
      description: 'Checks active contracts and suggests actions for unpaid invoices.',
      need: 'Help procurement staff check suppliers and outstanding invoices.',
      contribution: 'Defined the available data, analysis workflow and action presented to the user.',
      operation: 'The agent checks active SharePoint contracts and calls a flow that filters unpaid invoices by supplier. Results appear in an Adaptive Card with a “Request payment” action, which can be launched after user confirmation. Invoice data in the demo is simulated in JSON.',
      result: 'An operational assistant demo combining documents, data and an action that requires explicit user confirmation.',
      imageAlt: 'Procurement Supplier AI Agent with contracts, invoices and an Adaptive Card action',
    },
    'customer-satisfaction': {
      title: 'Customer Satisfaction Automation',
      description: 'Analyzes customer feedback, records results and alerts the team when satisfaction scores are low.',
      need: 'Process paper feedback and promptly flag critical scores.',
      contribution: 'Configured survey intake, AI Builder field extraction, Excel logging and notifications.',
      operation: 'Uploading a scanned PDF to OneDrive starts the flow. AI Builder extracts scores and comments, Power Automate records the data in Excel and Outlook emails the team when a score is below 3/5.',
      result: 'Digitizes feedback collection and improves satisfaction monitoring.',
      imageAlt: 'Alert CS: survey intake, AI extraction, logging and team notification',
    },
    'cs-autoflow': {
      title: 'CS AutoFlow',
      description: 'A Copilot Studio agent in Teams for querying Customer Satisfaction alerts recorded in Excel.',
      need: 'Quickly share alerts from critical customer feedback with operators.',
      contribution: 'Connected the agent to Excel data updated by Alert CS and configured alert retrieval by date.',
      operation: 'Users ask questions in natural language in Teams; the agent checks the recorded data and returns the alert count for the requested period. Alert CS remains the flow that processes surveys.',
      result: 'A separate case that makes results already generated by Customer Satisfaction automation available in Teams.',
      imageAlt: 'CS AutoFlow agent in Teams querying alerts recorded in Excel',
    },
    'misurazioni-glicemia': {
      title: 'Copilot Healthcare Assistant',
      description: 'A demo AI agent for recording and monitoring blood glucose data and making it available in Power BI.',
      need: 'Demonstrate conversational health-data entry followed by visualization.',
      contribution: 'Designed the agent interaction and data connection for reporting.',
      operation: 'The agent collects a measurement, records it in the configured repository and makes the data available to the Power BI model.',
      result: 'An example of an operational assistant for monitoring blood glucose data.',
    },
    'health-reminder': {
      title: 'Health Reminder',
      description: 'Automated reminders based on due dates recorded in Excel.',
      need: 'Send reminders based on recorded due dates without manual checks.',
      contribution: 'Defined Excel data retrieval, time-based conditions and notification channels.',
      operation: 'The flow periodically checks due dates and sends reminders through Outlook or SMS, depending on the available configuration.',
      result: 'Automates scheduled reminders using structured data.',
    },
    'automazione-documentale-duvri': {
      title: 'Automated Document Generation',
      description: 'Automates Word document completion from Excel and generates a final PDF with maps and attachments.',
      need: 'Prepare repetitive DUVRI documentation from data and attachments organized in Excel.',
      contribution: 'Handled analysis, development, testing and deployment of the desktop flow, automating document completion and assembly.',
      operation: 'Power Automate Desktop reads Excel, selects the Word template for East or West Tuscany, completes the data, finds the address in Google Maps and adjusts the zoom. It generates the PDF with map and attachments, then updates the status in Excel.',
      result: 'Standardizes document preparation and makes processing status traceable in Excel.',
      imageAlt: 'DUVRI automation from Excel through to the final PDF',
    },
    'fiber-project-management': {
      title: 'Fiber Project Management',
      description: 'A Canvas App for managing the fiber-optic project lifecycle, from work order to closure.',
      need: 'Centralize FTTH/FTTC projects, work orders, activities, site surveys and approvals.',
      contribution: 'Developed a Power Apps Canvas App with dashboards and screens to enter, update and monitor data.',
      operation: 'Dataverse stores the data, Power Fx handles app logic and YAML defines its custom interface. Power Automate sends reminders and manages approvals.',
      result: 'The documented solution centralizes information and improves traceability from work-order creation to closure.',
    },
    'portfolio-geometra': {
      title: 'Multilingual Surveyor Portfolio',
      description: 'A responsive professional portfolio template with projects, a CV and a seven-language interface.',
      need: 'Clearly present the skills, CV and projects of a professional in the technical sector.',
      contribution: 'Built a portfolio template with multilingual navigation, detail pages and configurable content.',
      operation: 'The site supports Italian, English, French, German, Arabic, Spanish and Luxembourgish; Arabic enables an RTL layout. It includes profile, experience, education, projects and CV download sections.',
      result: 'Public GitHub Pages demo. The repository is published as a reusable template.',
    },
    artmonie: {
      title: 'ArtMonie — Handmade Candles',
      description: 'A responsive showcase for custom candles, with multilingual content and an Arabic RTL layout.',
      need: 'Create a digital showcase for handmade products and collect contact or reservation requests.',
      contribution: 'Developed the responsive interface, product views and localization in five languages.',
      operation: 'The site offers French, Italian, Spanish, English and Arabic content, with an RTL layout for Arabic. Product text and images are illustrative. Contact and inquiry forms do not send or store data until a backend endpoint is configured.',
      result: 'Online demo; it does not include order management, stock availability or persistent inquiries.',
    },
    teamcar: {
      title: 'TeamCar — Car Rental in Martil',
      description: 'A responsive website for a car-rental service in Martil and northern Morocco, with a fleet and booking inquiries.',
      need: 'Present the fleet and rental services and make it easier for local customers and travelers to get in touch.',
      contribution: 'Developed the responsive website, multilingual navigation, vehicle cards and booking inquiry flow.',
      operation: 'The site presents vehicles and services, supports six languages and includes a booking form for car, dates and location, plus contact links.',
      result: 'Website published at teamcar.ma to present the service and receive rental inquiries.',
    },
    'cabinet-dentaire': {
      title: 'Dental Practice — Showcase Website',
      description: 'A responsive French-language website presenting dental services, the patient journey and a demonstration appointment form.',
      need: 'Bring treatment information, the practice approach and appointment inquiries together in one showcase.',
      contribution: 'Built the responsive page with mobile navigation, information sections and an appointment inquiry dialog.',
      operation: 'The page presents treatments, visit steps and informational articles. It includes an appointment form; contact details and demonstration content should be verified before professional use.',
      result: 'Public GitHub Pages demo; it is not presented as a clinical management or integrated booking system.',
    },
  },
  fr: {
    'confronto-alert-epd': {
      title: 'AI EPD Analyzer',
      description: 'Lit les PDF EPD avec OCR et IA, extrait les indicateurs et génère des rapports pour comparer les déclarations environnementales.',
      need: 'Comparer rapidement différentes versions d’une déclaration EPD et partager les résultats avec les personnes concernées.',
      contribution: 'Conception du flux de recherche des versions, de l’extraction des données pertinentes et du rapport de synthèse.',
      operation: 'À la réception d’un nouveau PDF, le flux récupère les EPD récentes du même produit (jusqu’à trois si elles sont disponibles), extrait les données et compare les indicateurs. Le rapport présente les valeurs, les écarts absolus et en pourcentage, les tendances, une synthèse et les éléments justificatifs. Il compare le document précédent ainsi que l’historique disponible.',
      result: 'Réduit l’examen manuel des PDF et facilite le repérage des évolutions ; les résultats dépendent des informations présentes dans chaque document.',
      imageAlt: 'Flux Alert EPD : réception des documents, comparaison automatisée et envoi du rapport',
    },
    'productkey-epd': {
      title: 'ProductKey EPD',
      description: 'Identifie le code produit dans les PDF déposés sur SharePoint et met à jour les métadonnées pour faciliter la recherche.',
      need: 'Repérer les codes produit dans les PDF déposés sur SharePoint sans les rechercher et les saisir manuellement.',
      contribution: 'Réalisation du flux de réception, de l’OCR avec AI Builder, du prompt d’identification et de la mise à jour des métadonnées.',
      operation: 'Lorsqu’un PDF est déposé, Power Automate en récupère le contenu, AI Builder extrait le texte et un prompt identifie le ProductKey. Le flux met ensuite à jour la propriété correspondante dans SharePoint.',
      result: 'Automatise l’identification des documents et réduit la saisie manuelle.',
    },
    'automazione-report-lca': {
      title: 'Flow EPD — Automatisation des rapports ACV',
      description: 'Traite les données Excel et génère automatiquement des documents Word et PDF.',
      need: 'Réduire les étapes manuelles nécessaires pour transformer des données Excel en rapport ACV complet.',
      contribution: 'Automatisation du traitement des données Excel et orchestration de la génération du document et de sa conversion en PDF.',
      operation: 'Lorsque le Background Report est déposé sur SharePoint, Office Scripts extrait les résultats et renseigne le fichier ACV. Le flux récupère les indicateurs, complète un modèle Word et génère le PDF. La comparaison avec les EPD précédentes est assurée séparément par Alert EPD.',
      result: 'Standardise la préparation des rapports et réduit le temps de traitement et les erreurs.',
      imageAlt: 'Flow EPD, du rapport Excel au document Word et au PDF',
    },
    'ecocem-analyzer': {
      title: 'EcoCem Analyzer',
      description: 'Agent Copilot Studio pour consulter des déclarations environnementales, comparer des documents et présenter des éléments justificatifs.',
      need: 'Consulter rapidement plusieurs déclarations environnementales et obtenir des synthèses fondées sur les informations disponibles.',
      contribution: 'Conception des conversations de l’agent, des sources de connaissances et de la logique de comparaison.',
      operation: 'L’agent Copilot Studio consulte une base de connaissances SharePoint et répond en langage naturel. Il peut retrouver des indicateurs tels que le GWP et le contenu recyclé, et comparer des documents EPD en s’appuyant sur les informations disponibles.',
      result: 'Démonstration d’une aide conversationnelle à la décision à partir de documents environnementaux.',
      imageAlt: 'Agent EcoCem Analyzer et flux de consultation et comparaison des EPD',
    },
    'procurement-supplier-ai-agent': {
      title: 'Procurement Supplier AI Agent',
      description: 'Consulte les contrats actifs et propose des actions pour les factures impayées.',
      need: 'Aider les équipes achats à vérifier les fournisseurs et les factures en attente.',
      contribution: 'Définition des données consultables, du parcours d’analyse et de l’action proposée à l’utilisateur.',
      operation: 'L’agent consulte les contrats actifs dans SharePoint et appelle un flux qui filtre les factures impayées par fournisseur. Les résultats s’affichent dans une Adaptive Card avec l’action « Demander le paiement », activable après confirmation de l’utilisateur. Les données de facturation de la démo sont simulées en JSON.',
      result: 'Démo d’assistant opérationnel associant documents, données et action soumise à une confirmation explicite.',
      imageAlt: 'Procurement Supplier AI Agent avec contrats, factures et action via Adaptive Card',
    },
    'customer-satisfaction': {
      title: 'Customer Satisfaction Automation',
      description: 'Analyse les retours clients, enregistre les résultats et alerte l’équipe lorsque les scores de satisfaction sont faibles.',
      need: 'Traiter les retours papier et signaler rapidement les notes critiques.',
      contribution: 'Configuration de la réception des questionnaires, de l’extraction AI Builder, de l’enregistrement Excel et des notifications.',
      operation: 'Le dépôt d’un PDF numérisé dans OneDrive déclenche le flux. AI Builder extrait les notes et commentaires, Power Automate enregistre les données dans Excel et Outlook envoie un e-mail à l’équipe si une note est inférieure à 3/5.',
      result: 'Numérise la collecte des retours et améliore le suivi de la satisfaction.',
      imageAlt: 'Alert CS : réception des questionnaires, extraction IA, enregistrement et alerte à l’équipe',
    },
    'cs-autoflow': {
      title: 'CS AutoFlow',
      description: 'Agent Copilot Studio dans Teams pour consulter les alertes Customer Satisfaction enregistrées dans Excel.',
      need: 'Partager rapidement avec les opérateurs les alertes issues de retours clients critiques.',
      contribution: 'Connexion de l’agent aux données Excel mises à jour par Alert CS et définition de la recherche des alertes par date.',
      operation: 'Dans Teams, l’utilisateur pose des questions en langage naturel ; l’agent consulte les données enregistrées et renvoie le nombre d’alertes pour la période demandée. Alert CS reste le flux qui traite les questionnaires.',
      result: 'Cas distinct qui rend consultables dans Teams les résultats déjà produits par l’automatisation Customer Satisfaction.',
      imageAlt: 'Agent CS AutoFlow dans Teams consultant les alertes enregistrées dans Excel',
    },
    'misurazioni-glicemia': {
      title: 'Copilot Healthcare Assistant',
      description: 'Agent IA de démonstration pour enregistrer et suivre les données glycémiques, puis les rendre disponibles dans Power BI.',
      need: 'Démontrer la saisie conversationnelle de données de santé puis leur visualisation.',
      contribution: 'Conception de l’interaction avec l’agent et de la connexion aux données pour le reporting.',
      operation: 'L’agent recueille une mesure, l’enregistre dans le référentiel configuré et rend les données disponibles au modèle Power BI.',
      result: 'Exemple d’assistant opérationnel pour le suivi des données de glycémie.',
    },
    'health-reminder': {
      title: 'Health Reminder',
      description: 'Rappels automatisés basés sur les échéances enregistrées dans Excel.',
      need: 'Envoyer des rappels selon les échéances enregistrées, sans vérifications manuelles.',
      contribution: 'Définition de la lecture des données Excel, des conditions temporelles et des canaux de notification.',
      operation: 'Le flux vérifie périodiquement les échéances et envoie des rappels via Outlook ou SMS selon la configuration disponible.',
      result: 'Automatise les rappels planifiés à partir de données structurées.',
    },
    'automazione-documentale-duvri': {
      title: 'Génération automatique de documents',
      description: 'Automatise le remplissage de documents Word à partir d’Excel et génère le PDF final avec carte et annexes.',
      need: 'Préparer des documents DUVRI répétitifs à partir de données et de pièces jointes organisées dans Excel.',
      contribution: 'Prise en charge de l’analyse, du développement, des tests et du déploiement du flux desktop, avec automatisation du remplissage et de l’assemblage des documents.',
      operation: 'Power Automate Desktop lit Excel, sélectionne le modèle Word pour la Toscane Est ou Ouest, complète les données, recherche l’adresse dans Google Maps et règle le zoom. Il génère le PDF avec la carte et les annexes, puis met à jour le statut dans Excel.',
      result: 'Standardise la préparation des documents et rend le suivi du traitement traçable dans Excel.',
      imageAlt: 'Automatisation DUVRI, depuis Excel jusqu’à la génération du PDF final',
    },
    'fiber-project-management': {
      title: 'Fiber Project Management',
      description: 'Canvas App pour gérer le cycle de vie des projets de fibre optique, de la commande à la clôture.',
      need: 'Centraliser les projets FTTH/FTTC, les commandes, les activités, les visites de site et les validations.',
      contribution: 'Développement d’une Canvas App Power Apps avec tableaux de bord et écrans de saisie, de mise à jour et de suivi.',
      operation: 'Dataverse stocke les données, Power Fx gère la logique de l’application et YAML définit son interface personnalisée. Power Automate envoie les rappels et gère les approbations.',
      result: 'La solution documentée centralise les informations et améliore la traçabilité, de la création à la clôture des commandes.',
    },
    'portfolio-geometra': {
      title: 'Portfolio multilingue de géomètre',
      description: 'Modèle responsive de portfolio professionnel avec projets, CV et interface en sept langues.',
      need: 'Présenter clairement les compétences, le CV et les projets d’un professionnel du secteur technique.',
      contribution: 'Réalisation d’un modèle de portfolio avec navigation multilingue, pages de détail et contenu configurable.',
      operation: 'Le site prend en charge l’italien, l’anglais, le français, l’allemand, l’arabe, l’espagnol et le luxembourgeois ; l’arabe active une mise en page RTL. Il comprend les sections profil, expérience, formation, projets et téléchargement du CV.',
      result: 'Démo publique sur GitHub Pages. Le dépôt est publié comme modèle réutilisable.',
    },
    artmonie: {
      title: 'ArtMonie — Bougies artisanales',
      description: 'Vitrine responsive pour des bougies personnalisées, avec contenu multilingue et mise en page RTL en arabe.',
      need: 'Créer une vitrine numérique pour présenter des produits artisanaux et recueillir des demandes de contact ou de réservation.',
      contribution: 'Développement de l’interface responsive, des vues produits et de la localisation en cinq langues.',
      operation: 'Le site propose des contenus en français, italien, espagnol, anglais et arabe, avec une mise en page RTL pour l’arabe. Les textes et images des produits sont illustratifs. Les formulaires de contact et de demande n’envoient ni n’enregistrent de données tant qu’un endpoint backend n’est pas configuré.',
      result: 'Démo en ligne ; elle ne comprend pas de gestion des commandes, des stocks ou des demandes persistantes.',
    },
    teamcar: {
      title: 'TeamCar — Location de voitures à Martil',
      description: 'Site responsive pour un service de location de voitures à Martil et dans le nord du Maroc, avec flotte et demandes de réservation.',
      need: 'Présenter la flotte et les services de location et faciliter les demandes des clients locaux et des voyageurs.',
      contribution: 'Développement du site responsive, de la navigation multilingue, des fiches véhicules et du parcours de demande de réservation.',
      operation: 'Le site présente les véhicules et les services, prend en charge six langues et comprend un formulaire de réservation avec choix du véhicule, des dates et du lieu, ainsi que des liens de contact.',
      result: 'Site publié sur teamcar.ma pour présenter l’offre et recevoir des demandes de location.',
    },
    'cabinet-dentaire': {
      title: 'Cabinet dentaire — Site vitrine',
      description: 'Site responsive en français présentant les soins dentaires, le parcours patient et un formulaire de rendez-vous de démonstration.',
      need: 'Réunir dans une vitrine les informations sur les soins, l’approche du cabinet et les demandes de rendez-vous.',
      contribution: 'Réalisation d’une page responsive avec navigation mobile, sections d’information et fenêtre de demande de rendez-vous.',
      operation: 'La page présente les soins, les étapes de la visite et des articles informatifs. Elle comprend un formulaire de rendez-vous ; les coordonnées et les contenus de démonstration doivent être vérifiés avant tout usage professionnel.',
      result: 'Démo publique sur GitHub Pages ; elle n’est pas présentée comme un logiciel de gestion clinique ou un système de réservation intégré.',
    },
  },
}

export function getCvUrl(language: Language) {
  const files: Record<Language, string> = {
    it: 'Hala_Slama_CV_Power_Platform_Developer_2026-11.pdf',
    en: 'Hala_Slama_CV_Power_Platform_Developer_EN.pdf',
    fr: 'Hala_Slama_CV_Power_Platform_Developer_FR.pdf',
  }
  return `${import.meta.env.BASE_URL}${files[language]}`
}

export function getLocalizedProjects(language: Language, projects: Project[]): Project[] {
  if (language === 'it') return projects
  return projects.map(project => {
    const translation = projectTranslations[language][project.slug]
    if (!translation) return project
    return {
      ...project,
      ...translation,
      image: project.image
        ? { ...project.image, alt: translation.imageAlt || project.image.alt }
        : undefined,
    }
  })
}
