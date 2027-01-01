export const site = {
  name: 'Samuel Opoku',
  email: 'gideonsammysen@gmail.com',
  phone: '+49 171 5811680',
  phoneDisplay: '01715811680',
  location: 'Große Klosterkoppel 8, 23562 Lübeck',
  linkedin: 'https://www.linkedin.com/in/samuel-o-4b9bbb2a8',
  github: 'https://github.com/Samuelsen1',
  website: 'https://vs-code-port1.vercel.app',
};

export const copy = {
  en: {
    nav: {
      work: 'Work',
      experience: 'Experience',
      contact: 'Contact',
      cv: 'CV',
    },
    hero: {
      brand: 'Samuel Opoku',
      role: 'Digital Learning Designer',
      line: 'Instructional design, learning media, and clear communication for medtech, museums, and modern workplaces.',
      ctaWork: 'View work',
      ctaContact: 'Get in touch',
      ctaCv: 'View CV',
    },
    featured: {
      title: 'Selected work',
      desc: 'Interactive modules, microlearning, and learning systems built for real teams.',
      all: 'All projects',
    },
    about: {
      title: 'About',
      body: 'Digital learning designer who builds scenario-based, video-led e-learning from storyboard to finished SCORM package. Delivered 14 projects in six months at Dräger and now develops microlearning modules for Node Center in Berlin. Works in Articulate 360, Premiere Pro, and Moodle, and holds a B.Ed. and an M.A. in Media Studies.',
    },
    metrics: {
      title: 'Impact',
      items: [
        { value: 40, suffix: '%', label: 'Avg. learning improvement' },
        { value: 96, suffix: '%', label: 'Completion' },
        { value: 78, suffix: '%', label: 'Active use' },
      ],
    },
    projectsPage: {
      title: 'Work',
      desc: 'E-learning, microlearning, knowledge bases, and technical projects.',
      filterAll: 'All',
      open: 'Open',
      viewStoryboard: 'View storyboard',
      openProject: 'Open project',
      request: 'Available on request',
      comingSoon: 'Coming soon',
      tools: 'Tools',
    },
    experiencePage: {
      title: 'Experience',
      desc: 'Roles, education, and credentials.',
      education: 'Education',
      certifications: 'Certifications',
    },
    contactPage: {
      title: 'Let’s work together',
      desc: 'Looking for an instructional designer for e-learning, microlearning, or multimedia learning assets? Reach out.',
      email: 'Email me',
      linkedin: 'LinkedIn',
      location: 'Location',
      phone: 'Phone',
    },
    footer: {
      rights: '© 2026 Samuel Opoku',
      tag: 'Instructional Designer · Lübeck',
    },
    chat: {
      title: 'Ask about Samuel',
      placeholder: 'Ask about skills, experience, projects…',
      send: 'Send',
      open: 'AI assistant',
      greeting: "Hi — I can answer questions about Samuel’s background, skills, and portfolio.",
      intro: "This is an AI assistant. It can help with Samuel’s projects, experience, and contact details.",
      introDismiss: 'Dismiss assistant greeting',
    },
  },
  de: {
    nav: {
      work: 'Arbeit',
      experience: 'Erfahrung',
      contact: 'Kontakt',
      cv: 'Lebenslauf',
    },
    hero: {
      brand: 'Samuel Opoku',
      role: 'Digital Learning Designer',
      line: 'Instruktionsdesign, Lernmedien und klare Kommunikation für Medtech, Museen und moderne Arbeitsplätze.',
      ctaWork: 'Projekte ansehen',
      ctaContact: 'Kontakt aufnehmen',
      ctaCv: 'Lebenslauf',
    },
    featured: {
      title: 'Ausgewählte Projekte',
      desc: 'Interaktive Module, Microlearning und Lernsysteme für reale Teams.',
      all: 'Alle Projekte',
    },
    about: {
      title: 'Über mich',
      body: 'Digital Learning Designer für szenariobasierte, videogestützte E-Learnings vom Storyboard bis zum fertigen SCORM-Paket. Lieferte in sechs Monaten 14 Projekte bei Dräger und entwickelt derzeit Microlearning-Module für Node Center in Berlin. Arbeitet mit Articulate 360, Premiere Pro und Moodle und hat einen B.Ed. sowie einen M.A. in Medienwissenschaften.',
    },
    metrics: {
      title: 'Wirkung',
      items: [
        { value: 40, suffix: '%', label: 'Ø Lernverbesserung' },
        { value: 96, suffix: '%', label: 'Abschlussquote' },
        { value: 78, suffix: '%', label: 'Aktive Nutzung' },
      ],
    },
    projectsPage: {
      title: 'Arbeit',
      desc: 'E-Learning, Microlearning, Wissensdatenbanken und technische Projekte.',
      filterAll: 'Alle',
      open: 'Öffnen',
      viewStoryboard: 'Storyboard ansehen',
      openProject: 'Projekt öffnen',
      request: 'Auf Anfrage',
      comingSoon: 'Demnächst',
      tools: 'Tools',
    },
    experiencePage: {
      title: 'Erfahrung',
      desc: 'Rollen, Ausbildung und Zertifikate.',
      education: 'Ausbildung',
      certifications: 'Zertifizierungen',
    },
    contactPage: {
      title: 'Lassen Sie uns sprechen',
      desc: 'Suchen Sie einen Instruktionsdesigner für E-Learning, Microlearning oder Multimedia? Melden Sie sich.',
      email: 'E-Mail schreiben',
      linkedin: 'LinkedIn',
      location: 'Standort',
      phone: 'Telefon',
    },
    footer: {
      rights: '© 2026 Samuel Opoku',
      tag: 'Instruktionsdesigner · Lübeck',
    },
    chat: {
      title: 'Fragen zu Samuel',
      placeholder: 'Fragen zu Skills, Erfahrung, Projekten…',
      send: 'Senden',
      open: 'KI-Assistent',
      greeting: 'Hallo — ich beantworte Fragen zu Samuels Hintergrund, Skills und Portfolio.',
      intro: 'Das ist ein KI-Assistent. Er hilft bei Projekten, Erfahrung und Kontakt.',
      introDismiss: 'Hinweis zum Assistenten schließen',
    },
  },
};

export const categories = [
  { id: 'microlearning', en: 'Microlearning', de: 'Microlearning' },
  { id: 'elearning', en: 'E-Learning', de: 'E-Learning' },
  { id: 'knowledge', en: 'Knowledge Base', de: 'Wissensdatenbank' },
];

export const projects = [
{
    id: 'safety-walk',
    featured: true,
    category: 'elearning',
    title: {
      en: 'The Safety Walk',
      de: 'Der Sicherheitsrundgang',
    },
    subtitle: {
      en: 'Articulate Storyline · warehouse safety',
      de: 'Articulate Storyline · Lagersicherheit',
    },
    description: {
      en: 'A 10-minute Storyline course for warehouse teams: spot hazards, rate the risk, and choose the right first response, with a Shift Score and a short quiz.',
      de: 'Ein 10-minütiger Storyline-Kurs für Lagerteams: Gefahren erkennen, das Risiko einstufen und die richtige erste Maßnahme wählen, mit Schicht-Score und kurzem Quiz.',
    },
    tools: ['Articulate Storyline', 'SCORM 1.2', 'Scenario-Based Learning', 'Vercel'],
    results: {
      en: ['Hazard spotting', 'Risk rating', 'Response under pressure'],
      de: ['Gefahren erkennen', 'Risiko einstufen', 'Handeln unter Druck'],
    },
    link: 'https://safety-walk-one.vercel.app/',
    storyboard: '/storyboards/safety-walk.pdf',
    image: '/images/proj-safety-walk.jpg?v=3',
  },
{
    id: 'say-it-well',
    featured: true,
    category: 'microlearning',
    title: {
      en: 'Say It Well, Hear It Well: Feedback at Work',
      de: 'Say It Well, Hear It Well: Feedback at Work',
    },
    subtitle: {
      en: 'SCORM microlearning · EN/DE · live AI',
      de: 'SCORM-Microlearning · EN/DE · Live-KI',
    },
    description: {
      en: 'A custom-authored SCORM microlearning on giving and receiving feedback, with switchable English/German, a live AI practice scenario, and a final assessment.',
      de: 'Eigenes SCORM-Microlearning zu Feedback geben und annehmen, mit umschaltbarem Englisch/Deutsch, Live-KI-Übungsszenario und abschließendem Assessment.',
    },
    tools: ['SCORM 1.2', 'EN/DE', 'Interactive Video', 'General AI', 'Vercel'],
    results: {
      en: ['Switchable English/German', 'Live AI practice', 'Final assessment'],
      de: ['Umschaltbar EN/DE', 'Live-KI-Übung', 'Abschluss-Assessment'],
    },
    link: 'https://say-it-well-hear-it-well.vercel.app/',
    storyboard: '/storyboards/say-it-well.pdf',
    image: '/images/proj-say-it-well.jpg?v=3',
  },
{
    id: 'deskflow',
    featured: true,
    category: 'elearning',
    title: {
      en: 'DeskFlow: Log and Resolve a Customer Ticket',
      de: 'DeskFlow: Ein Kundenticket erfassen und lösen',
    },
    subtitle: {
      en: 'Software simulation · customer support',
      de: 'Softwaresimulation · Kundensupport',
    },
    description: {
      en: 'A 12-minute simulation for new support staff: log a complete ticket, set priority, write an internal note, and resolve or escalate.',
      de: 'Eine 12-minütige Simulation für neue Support-Mitarbeitende: ein vollständiges Ticket erfassen, die Priorität setzen, eine interne Notiz schreiben und lösen oder weitergeben.',
    },
    tools: ['SCORM 1.2', 'Show, try, test', 'Customer support', 'Vercel'],
    results: {
      en: ['Complete ticket', 'Priority and note', 'Resolve or escalate'],
      de: ['Vollständiges Ticket', 'Priorität und Notiz', 'Lösen oder weitergeben'],
    },
    link: 'https://deskflow-chi.vercel.app/',
    storyboard: '/storyboards/deskflow.pdf',
    image: '/images/proj-deskflow.jpg?v=2',
  },
{
    id: 'cyber',
    featured: true,
    category: 'elearning',
    title: {
      en: 'Cybersecurity Essentials',
      de: 'Cybersicherheit für alle',
    },
    subtitle: {
      en: 'Articulate Rise & Synthesia',
      de: 'Articulate Rise & Synthesia',
    },
    description: {
      en: 'Practical cybersecurity awareness for every employee—secure habits and organisational safety.',
      de: 'Praxisnahe Cybersicherheits-Sensibilisierung für alle Mitarbeitenden—sichere Gewohnheiten und organisatorische Sicherheit.',
    },
    tools: ['Articulate Rise', 'Synthesia', 'Figma', 'Premiere Pro', 'Canva'],
    results: {
      en: ['Security awareness', 'Risk reduction', 'Modern accessible training'],
      de: ['Sicherheitsbewusstsein', 'Risikoreduktion', 'Modernes barrierefreies Training'],
    },
    link: 'https://charming-sprinkles-d9df51.netlify.app/',
    storyboard: '/storyboards/cybersecurity-essentials.pdf',
    image: '/images/proj-cyber.jpg',
  },
{
    id: 'ai-literacy',
    featured: true,
    category: 'microlearning',
    title: {
      en: 'AI Literacy for Non-Technical Employees',
      de: 'KI-Kompetenz für nicht-technische Mitarbeitende',
    },
    subtitle: {
      en: 'Interactive video microlearning',
      de: 'Interaktives Video-Microlearning',
    },
    description: {
      en: 'Explore how AI supports everyday workplace tasks, and why human judgment and careful review still matter.',
      de: 'Wie KI alltägliche Arbeitsaufgaben unterstützt, und warum menschliches Urteil und Prüfung unverzichtbar bleiben.',
    },
    tools: ['Interactive Video', 'Synthesia', 'Articulate Rise', 'Premiere Pro', 'Canva'],
    results: {
      en: ['Workplace AI literacy', 'Interactive video practice', 'Responsible use habits'],
      de: ['KI-Kompetenz am Arbeitsplatz', 'Interaktives Videolernen', 'Verantwortungsvoller Umgang'],
    },
    link: 'https://starlit-starship-e9783b.netlify.app/#/lessons/3b02b628-fb82-441d-aca1-e3f090b709db',
    storyboard: '/storyboards/ai-literacy.pdf',
    image: '/images/proj-ai-literacy.jpg',
  },
{
    id: 'moodle-course',
    featured: true,
    category: 'elearning',
    title: {
      en: 'Writing Clear Business Emails',
      de: 'Klare Business-E-Mails schreiben',
    },
    subtitle: {
      en: 'MoodleCloud LMS',
      de: 'MoodleCloud-LMS',
    },
    description: {
      en: 'A Moodle course on writing clear workplace emails — subject lines, openings, one clear request, tone, and closings — with lessons, a knowledge check, and a rewrite assignment.',
      de: 'Ein Moodle-Kurs zum Schreiben klarer Business-E-Mails — Betreffzeilen, Einstiege, eine klare Bitte, Ton und Abschlüsse — mit Lektionen, Wissenscheck und einer Überarbeitungsaufgabe.',
    },
    tools: ['Moodle', 'MoodleCloud', 'LMS'],
    results: {
      en: ['MoodleCloud course', 'Lessons, knowledge check, and assignment'],
      de: ['MoodleCloud-Kurs', 'Lektionen, Wissenscheck und Aufgabe'],
    },
    link: 'https://samuel-opoku.moodlecloud.com/course/view.php?id=11',
    storyboard: '/storyboards/writing-clear-business-emails.pdf',
    image: '/images/proj-moodle-course.jpg',
  },
{
    id: 'sam',
    featured: true,
    category: 'microlearning',
    title: {
      en: 'SAM for Instructional Designers',
      de: 'SAM für Instruktionsdesigner',
    },
    subtitle: {
      en: 'Microlearning',
      de: 'Microlearning',
    },
    description: {
      en: 'Follow Maya as she turns a 60-slide data privacy deck into e-learning with the SAM model.',
      de: 'Begleiten Sie Maya, wie sie eine 60-seitige Datenschutz-Präsentation mit dem SAM-Modell in E-Learning verwandelt.',
    },
    tools: ['Scenario-Based Learning', 'Articulate Rise', 'Synthesia'],
    results: {
      en: ['SAM in practice', 'Scenario decisions', 'Iterative prototyping'],
      de: ['SAM in der Praxis', 'Szenario-Entscheidungen', 'Iteratives Prototyping'],
    },
    link: 'https://elaborate-meringue-bc0054.netlify.app/#/',
    storyboard: '/storyboards/sam-instructional-designers.pdf',
    image: '/images/proj-sam.jpg',
  },
{
    id: 'climate',
    featured: true,
    category: 'elearning',
    title: {
      en: 'Combating Climate Change',
      de: 'Klimawandel bekämpfen',
    },
    subtitle: {
      en: 'Articulate Rise module',
      de: 'Articulate Rise-Modul',
    },
    description: {
      en: 'Climate awareness, learner responsibility, and collective action in an accessible Rise course.',
      de: 'Klimabewusstsein, Verantwortung und kollektives Handeln in einem barrierefreien Rise-Kurs.',
    },
    tools: ['Articulate Rise', 'Figma', 'Premiere Pro', 'Canva'],
    results: {
      en: ['Climate awareness', 'Engagement', 'Inclusive learning'],
      de: ['Klimabewusstsein', 'Engagement', 'Inklusives Lernen'],
    },
    link: 'https://spectacular-dango-d6bec1.netlify.app/#/',
    storyboard: '/storyboards/combating-climate-change.pdf',
    image: '/images/proj-climate.jpg',
  },
{
    id: 'kb-llm',
    featured: false,
    category: 'knowledge',
    title: {
      en: 'LLMs, Sustainability & Climate',
      de: 'LLMs, Nachhaltigkeit & Klima',
    },
    subtitle: {
      en: 'ADDIE knowledge base',
      de: 'ADDIE-Wissensdatenbank',
    },
    description: {
      en: 'An ADDIE-based guide linking LLMs, sustainability, and climate concepts into learning material.',
      de: 'ADDIE-Leitfaden, der LLMs, Nachhaltigkeit und Klima zu Lernmaterial verbindet.',
    },
    tools: ['Notion', 'Figma'],
    results: {
      en: ['Complete ADDIE frame', 'Multi-level strategies'],
      de: ['Vollständiges ADDIE', 'Mehrstufige Strategien'],
    },
    link: 'https://www.notion.so/Instructional-Design-Portfolio-Opoku-Samuel-1d4f017e613b8029b616c5b6d1fd784d?source=copy_link',
    image: '/images/proj-kb-llm.jpg',
  }
];

export const featuredProjectIds = [
  'safety-walk',
  'say-it-well',
  'cyber',
  'ai-literacy',
  'deskflow',
];

export const experience = [
  {
    title: {
      en: 'Instructional Designer (Freelance)',
      de: 'Instructional Designer (Freelance)',
    },
    company: 'Node Center for Curatorial Studies, Berlin',
    date: { en: 'Aug 2026 – Present', de: 'Aug 2026 – heute' },
    current: true,
    bullets: {
      en: [
        'Designed and developed 10+ microlearning modules (about 15 minutes each) in Articulate Rise for curatorial staff on specialist topics such as exhibition practice and arts funding',
        'Reviews recordings, transcripts, and presentations, identifies topics, and adds short research to build structured modules with clear outcomes and aligned assessments',
        'Builds scenario-based activities, knowledge checks, infographics, and checklists, plus custom interactions coded for individual courses using AI-assisted (prompt) coding',
        'Verifies content accuracy against source materials using AI-assisted proofreading, and runs iterative review cycles with the Director and SMEs',
      ],
      de: [
        'Entwickelte 10+ Microlearning-Module (je etwa 15 Minuten) in Articulate Rise für kuratorische Teams zu Fachthemen wie Ausstellungspraxis und Kunstförderung',
        'Wertet Aufnahmen, Transkripte und Präsentationen aus, identifiziert Themen und ergänzt kurze Recherche für strukturierte Module mit klaren Outcomes und Assessments',
        'Erstellt szenariobasierte Aktivitäten, Wissenschecks, Infografiken und Checklisten sowie individuelle Interaktionen mit KI-gestütztem Prompt-Coding',
        'Prüft die inhaltliche Genauigkeit gegen Quellen mit KI-gestütztem Lektorat und führt iterative Reviews mit der Direktion und Fachexpert:innen durch',
      ],
    },
  },
  {
    title: {
      en: 'E-Learning Developer (Intern)',
      de: 'E-Learning-Entwickler (Praktikant)',
    },
    company: 'Dräger, Lübeck',
    date: { en: 'Feb 2026 – July 2026', de: 'Feb 2026 – Juli 2026' },
    bullets: {
      en: [
        'Delivered 14 projects in 6 months, 7 of them e-learning modules with video (Articulate Rise, Premiere Pro), from shoot to final cut for global medical and safety equipment training',
        'Storyboarded 2 PowerPoint trainings, restructuring them to Corporate Identity standards and rebuilding graphs and infographics',
        'Documented 5 instructional video shoots with subject-matter experts, structuring the content in instructional design format',
        'Produced multilingual versions of e-learning modules with AI translation tools, matching the tool to the content type and reviewing technical accuracy',
      ],
      de: [
        'Lieferte 14 Projekte in 6 Monaten, davon 7 E-Learning-Module mit Video (Articulate Rise, Premiere Pro), vom Dreh bis zum Final Cut für globale Medizin- und Sicherheitstechnik-Schulungen',
        'Erstellte Storyboards für 2 PowerPoint-Schulungen, strukturierte sie nach Corporate Identity und baute Diagramme sowie Infografiken neu auf',
        'Dokumentierte 5 Lehrvideo-Drehtermine mit Fachexpert:innen und strukturierte die Inhalte im Instruktionsdesign-Format',
        'Erstellte mehrsprachige E-Learning-Versionen mit KI-Übersetzungstools und prüfte die technische Genauigkeit',
      ],
    },
    references: [
      { label: 'Reference DE', url: 'https://drive.google.com/file/d/15W9tFZRaDM4CbpP7KWVTY_ywBX3F5KZ3/view' },
      { label: 'Reference EN', url: 'https://drive.google.com/file/d/1XRjTGkBp7XVaQRw8PzUJkDDhObFNSRLv/view' },
    ],
  },
  {
    title: {
      en: 'Digital Learning Designer (Intern)',
      de: 'Digital Learning Designer (Praktikant)',
    },
    company: 'Tanz der Kulturen e.V., Hamburg',
    date: { en: 'June 2025 – Nov 2025', de: 'Juni 2025 – Nov 2025' },
    bullets: {
      en: [
        'Designed 25+ accessible multimedia learning assets in Figma',
        'Curated 50+ educational resources for 200+ international learners',
        'Localized 300+ pages of German instructional content into English',
      ],
      de: [
        'Gestaltete 25+ barrierefreie Multimedia-Lernassets in Figma',
        'Kuratierte 50+ Bildungsressourcen für 200+ internationale Lernende',
        'Lokalisierte 300+ Seiten deutscher Unterrichtsinhalte ins Englische',
      ],
    },
  },
  {
    title: {
      en: 'English Language Teacher & Administrative Assistant',
      de: 'Englischlehrer & Verwaltungsassistent',
    },
    company: 'Ghana National Service Scheme, Kumasi',
    date: { en: 'Jan 2023 – Oct 2023', de: 'Jan 2023 – Okt 2023' },
    bullets: {
      en: [
        'Designed and delivered English lessons and managed administrative tasks, including student records, scheduling, and correspondence',
      ],
      de: [
        'Entwarf und hielt Englischunterricht und übernahm administrative Aufgaben inkl. Schülerakten, Zeitplanung und Korrespondenz',
      ],
    },
  },
  {
    title: {
      en: 'English Language Teaching Assistant (Intern)',
      de: 'Englisch-Lehrassistent (Praktikant)',
    },
    company: 'Ghana Education Service, Kumasi',
    date: { en: 'June 2021 – Dec 2021', de: 'Juni 2021 – Dez 2021' },
    bullets: {
      en: ['Facilitated lessons with assessment strategies and instructional scaffolding'],
      de: ['Führte Unterricht mit Assessment-Strategien und instructional scaffolding durch'],
    },
  },
];

export const education = [
  {
    title: {
      en: "Master’s in North American Studies (Media Studies)",
      de: 'Master in Nordamerikastudien (Medienwissenschaften)',
    },
    school: { en: 'Philipps-Universität Marburg, Germany', de: 'Philipps-Universität Marburg, Deutschland' },
    date: 'Oct 2023 – March 2026',
    grade: { en: 'Grade: Gut', de: 'Note: Gut' },
    thesis: {
      en: '“AI as Reflection: Human-Technology Relationships in Digital Narratives”',
      de: '„KI als Reflexion: Mensch-Technologie-Beziehungen in digitalen Narrativen“',
    },
  },
  {
    title: {
      en: 'Bachelor of Education in English Language',
      de: 'Bachelor of Education in Englischer Sprache',
    },
    school: { en: 'University of Cape Coast, Ghana', de: 'Universität Cape Coast, Ghana' },
    date: 'Oct 2018 – Oct 2022',
    grade: { en: 'Grade: First Class Honours', de: 'Note: First Class Honours' },
    thesis: {
      en: '“The Box-Part-Letter Method: A Structured Approach to Handwriting Instruction”',
      de: '„The Box-Part-Letter Method: A Structured Approach to Handwriting Instruction“',
    },
  },
];

export const certifications = [
  {
    title: 'Instructional Design Foundations & Applications',
    issuer: 'University of Illinois Urbana-Champaign',
    date: 'Aug 2025',
    link: 'https://www.coursera.org/account/accomplishments/verify/VA2HACXYEOYV',
    image: '/images/uiuc.png',
  },
  {
    title: 'EF SET English Certificate',
    issuer: 'C1 Advanced (67/100)',
    date: 'Feb 2025',
    link: 'https://cert.efset.org/1uf78L',
    image: '/images/efset.png',
  },
  {
    title: 'Technical Writing Course',
    issuer: 'Board Infinity',
    date: 'Apr 2025',
    link: 'https://bit.ly/446fLNy',
    image: '/images/board_infinity.svg',
  },
];

export const skills = [
  {
    title: { en: 'Instructional Design', de: 'Instruktionsdesign' },
    items: ['ADDIE', 'SAM', 'Bloom’s Taxonomy', 'Adult Learning Theory', 'Storyboarding', 'LXD'],
  },
  {
    title: { en: 'E-Learning & Media', de: 'E-Learning & Medien' },
    items: ['Articulate 360', 'SCORM', 'Moodle', 'Premiere Pro', 'Photoshop', 'Figma', 'Synthesia'],
  },
  {
    title: { en: 'Communication', de: 'Kommunikation' },
    items: ['User guides', 'Knowledge bases', 'Localization', 'WCAG-oriented design'],
  },
  {
    title: { en: 'Web & Workflow', de: 'Web & Workflow' },
    items: ['HTML', 'CSS', 'Markdown', 'GitHub', 'Cursor', 'Copilot', 'Claude'],
  },
];
