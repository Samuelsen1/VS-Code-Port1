'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { Mail, Phone, Linkedin, Globe, MapPin, ArrowLeft, Download, ExternalLink, Github } from 'lucide-react';
import { useLanguage } from '../lib/LanguageContext';

export default function DigitalLearningCV() {
  const { language, setLanguage } = useLanguage();

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const langParam = new URLSearchParams(window.location.search).get('lang');
    if (langParam === 'en' || langParam === 'de') {
      setLanguage(langParam);
    }
  }, [setLanguage]);

  const t = {
    en: {
      subtitle: 'Digital Learning Designer | Portfolio Website',
      summary: 'PROFESSIONAL SUMMARY',
      summaryText:
        'Digital learning designer who builds scenario-based, video-led e-learning from storyboard to finished SCORM package. Delivered 14 projects in six months at Dräger (medical and safety training) and now develops microlearning modules for Node Center in Berlin. Works in Articulate 360, Premiere Pro and Moodle, uses AI tools to speed up translation and review, and holds a B.Ed. and an M.A. in Media Studies.',
      skills: 'SKILLS & COMPETENCIES',
      tools: 'TOOLS & TECHNOLOGIES',
      experience: 'PROFESSIONAL EXPERIENCE',
      education: 'EDUCATION',
      certifications: 'CERTIFICATIONS & TRAINING',
      portfolioHighlights: 'PORTFOLIO HIGHLIGHTS',
      languages: 'LANGUAGES',
      english: 'English',
      german: 'German',
      akan: 'Akan',
      native: 'Native / Bilingual',
      intermediate: 'B1',
      gradeMaster: 'Grade: Gut',
      gradeBachelor: 'Grade: First Class Honours',
      linkedIn: 'LinkedIn Profile',
      github: 'GitHub',
      website: 'Portfolio Website',
      backToPortfolio: 'Back to portfolio',
      downloadPdf: 'Download PDF',
      microlearningProjects: 'Microlearning Projects',
      eLearningProjects: 'E-Learning Projects',
      openCourse: 'Open course',
    },
    de: {
      subtitle: 'Digital Learning Designer | Portfolio-Website',
      summary: 'BERUFLICHE ZUSAMMENFASSUNG',
      summaryText:
        'Digital Learning Designer, der szenariobasierte, videogestützte E-Learnings vom Storyboard bis zum fertigen SCORM-Paket entwickelt. Lieferte in sechs Monaten 14 Projekte bei Dräger (Medizin- und Sicherheitsschulungen) und entwickelt derzeit Microlearning-Module für Node Center in Berlin. Arbeitet mit Articulate 360, Premiere Pro und Moodle, nutzt KI-Tools zur Beschleunigung von Übersetzung und Review und hat einen B.Ed. sowie einen M.A. in Medienwissenschaften.',
      skills: 'FÄHIGKEITEN & KOMPETENZEN',
      tools: 'TOOLS & TECHNOLOGIEN',
      experience: 'BERUFSERFAHRUNG',
      education: 'AUSBILDUNG',
      certifications: 'ZERTIFIZIERUNGEN & WEITERBILDUNG',
      portfolioHighlights: 'PORTFOLIO-HIGHLIGHTS',
      languages: 'SPRACHEN',
      english: 'Englisch',
      german: 'Deutsch',
      akan: 'Akan',
      native: 'Muttersprache / Zweisprachig',
      intermediate: 'B1',
      gradeMaster: 'Note: Gut',
      gradeBachelor: 'Note: First Class Honours',
      linkedIn: 'LinkedIn-Profil',
      github: 'GitHub',
      website: 'Portfolio-Website',
      backToPortfolio: 'Zurück zum Portfolio',
      downloadPdf: 'PDF herunterladen',
      microlearningProjects: 'Microlearning-Projekte',
      eLearningProjects: 'E-Learning-Projekte',
      openCourse: 'Kurs öffnen',
    },
  };

  const portfolio = {
    en: {
      microlearning: [
        {
          title:
            'Say It Well, Hear It Well: Feedback at Work: Custom SCORM | Interactive video on workplace feedback, with EN/DE language switch and a live AI feature',
          link: 'https://say-it-well-hear-it-well.vercel.app/',
        },
        {
          title:
            'AI Literacy for Non-Technical Employees: Articulate Rise | Interactive video on using AI for work tasks and reviewing outputs with human judgment',
          link: 'https://starlit-starship-e9783b.netlify.app/#/lessons/3b02b628-fb82-441d-aca1-e3f090b709db',
        },
        {
          title:
            'Successive Approximation Model (SAM) for Instructional Designers: Articulate Rise | Scenario-based module applying SAM phases to turn a slide deck into e-learning',
          link: 'https://elaborate-meringue-bc0054.netlify.app/#/',
        },
        {
          title:
            'Writing Clear Business Email: Moodle | Interactive Moodle course on professional email writing with H5P activities',
          link: 'https://samuel-opoku.moodlecloud.com/course/view.php?id=11',
        },
      ],
      eLearning: [
        {
          title:
            'The Safety Walk: Articulate Storyline | Warehouse hazard spotting, risk rating, and first response',
          link: 'https://safety-walk-one.vercel.app/',
        },
        {
          title:
            'DeskFlow: Log and Resolve a Customer Ticket | Software simulation for customer support: log a ticket, set priority, write a note, and resolve or escalate',
          link: 'https://deskflow-chi.vercel.app/',
        },
        {
          title:
            'Cybersecurity Essentials for Every Employee: Articulate Rise | Phishing, passwords, MFA, data handling, incident reporting',
          link: 'https://charming-sprinkles-d9df51.netlify.app/',
        },
        {
          title:
            'Combating Climate Change: A Collective Responsibility: Articulate Rise | Causes, impacts, and actions for individuals, organisations, and citizens',
          link: 'https://spectacular-dango-d6bec1.netlify.app/#/',
        },
      ],
    },
    de: {
      microlearning: [
        {
          title:
            'Say It Well, Hear It Well: Feedback at Work: Eigenes SCORM | Interaktives Video zu Feedback am Arbeitsplatz, mit EN/DE-Sprachumschaltung und Live-KI-Funktion',
          link: 'https://say-it-well-hear-it-well.vercel.app/',
        },
        {
          title:
            'KI-Kompetenz für nicht-technische Mitarbeitende: Articulate Rise | Interaktives Video zu KI bei Arbeitsaufgaben und menschlicher Prüfung der Ergebnisse',
          link: 'https://starlit-starship-e9783b.netlify.app/#/lessons/3b02b628-fb82-441d-aca1-e3f090b709db',
        },
        {
          title:
            'Successive Approximation Model (SAM) für Instruktionsdesigner: Articulate Rise | Szenario-Modul zu SAM-Phasen: eine Präsentation wird zu E-Learning',
          link: 'https://elaborate-meringue-bc0054.netlify.app/#/',
        },
        {
          title:
            'Klare Business-E-Mails schreiben: Moodle | Interaktiver Moodle-Kurs zu professionellem E-Mail-Schreiben mit H5P-Aktivitäten',
          link: 'https://samuel-opoku.moodlecloud.com/course/view.php?id=11',
        },
      ],
      eLearning: [
        {
          title:
            'Der Sicherheitsrundgang: Articulate Storyline | Gefahren im Lager erkennen, Risiko einstufen und die richtige erste Maßnahme wählen',
          link: 'https://safety-walk-one.vercel.app/',
        },
        {
          title:
            'DeskFlow: Ein Kundenticket erfassen und lösen | Softwaresimulation für den Kundensupport: Ticket erfassen, Priorität setzen, Notiz schreiben und lösen oder weitergeben',
          link: 'https://deskflow-chi.vercel.app/',
        },
        {
          title:
            'Cybersicherheit für alle Mitarbeitenden: Articulate Rise | Phishing, Passwörter, MFA, Datenumgang, Meldewege',
          link: 'https://charming-sprinkles-d9df51.netlify.app/',
        },
        {
          title:
            'Klimawandel bekämpfen: Eine kollektive Verantwortung: Articulate Rise | Ursachen, Auswirkungen und Handlungen für Einzelne, Organisationen und Bürger:innen',
          link: 'https://spectacular-dango-d6bec1.netlify.app/#/',
        },
      ],
    },
  };

  const lang = t[language] || t.en;
  const portfolioLang = portfolio[language] || portfolio.en;

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-5xl mx-auto mb-4 flex flex-wrap items-center justify-between gap-3 print:hidden">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-[#0f4c81] bg-white/90 ring-1 ring-slate-200 shadow-sm hover:bg-white hover:ring-[#1a74b8]/40 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          {lang.backToPortfolio}
        </Link>
        <a
          href="/cv.pdf"
          target="_blank"
          rel="noopener noreferrer"
          download="Samuel_Opoku_CV.pdf"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#1a74b8] to-[#0b2744] shadow-md hover:from-[#0f4c81] hover:to-[#071525] transition-colors"
        >
          <Download className="w-4 h-4" />
          {lang.downloadPdf}
        </a>
      </div>
      <div className="max-w-5xl mx-auto bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl ring-1 ring-slate-200/80 p-6 md:p-10">
        <header className="border-b border-[#1a74b8]/30 pb-6 mb-6">
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-[#071525] via-[#0f4c81] to-[#1a74b8] bg-clip-text text-transparent mb-2">
            SAMUEL OPOKU
          </h1>
          <p className="text-xl text-[#0f4c81] font-semibold mb-4">{lang.subtitle}</p>

          <div className="flex flex-wrap gap-3 md:gap-4 text-xs md:text-sm text-gray-700">
            <div className="flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              <span>Große Klosterkoppel 8, 23562 Lübeck</span>
            </div>
            <div className="flex items-center gap-1">
              <Phone className="w-4 h-4" />
              <span>01715811680</span>
            </div>
            <div className="flex items-center gap-1">
              <Mail className="w-4 h-4" />
              <span>gideonsammysen@gmail.com</span>
            </div>
            <div className="flex items-center gap-1">
              <Github className="w-4 h-4" />
              <a href="https://github.com/Samuelsen1" target="_blank" rel="noopener noreferrer">
                {lang.github}
              </a>
            </div>
            <div className="flex items-center gap-1">
              <Linkedin className="w-4 h-4" />
              <span>{lang.linkedIn}</span>
            </div>
            <div className="flex items-center gap-1">
              <Globe className="w-4 h-4" />
              <span>{lang.website}</span>
            </div>
          </div>
        </header>

        <section className="mb-6">
          <h2 className="text-2xl font-bold text-[#0f4c81] mb-3 border-b-2 border-gray-300 pb-1">{lang.summary}</h2>
          <p className="text-gray-700 leading-relaxed text-sm md:text-base">{lang.summaryText}</p>
        </section>

        <section className="mb-6">
          <h2 className="text-2xl font-bold text-[#0f4c81] mb-3 border-b-2 border-[#d6e8f6] pb-1">{lang.skills}</h2>
          <div className="space-y-2 text-sm text-gray-700">
            <p>
              <span className="font-semibold">{language === 'de' ? 'Instruktionsdesign:' : 'Instructional Design:'}</span>{' '}
              ADDIE | SAM | Bloom&apos;s Taxonomy | Adult Learning Theory | Storyboarding | LXD | Curriculum Development
            </p>
            <p>
              <span className="font-semibold">{language === 'de' ? 'E-Learning-Entwicklung:' : 'E-Learning Development:'}</span>{' '}
              SCORM Packaging | LMS Administration | Learning Analytics | Interactive Design | Branching Scenarios | Gamification | Microlearning
            </p>
            <p>
              <span className="font-semibold">{language === 'de' ? 'Multimedia-Produktion:' : 'Multimedia Production:'}</span>{' '}
              Photo Editing (Infographics | Posters | Flyers) | Video Creation &amp; Editing
            </p>
            <p>
              <span className="font-semibold">{language === 'de' ? 'Technische Kommunikation:' : 'Technical Communication:'}</span>{' '}
              User Guides | Knowledge-Base Documentation | Cross-Cultural Content Adaptation | Content Localisation
            </p>
          </div>
        </section>

        <section className="mb-6">
          <h2 className="text-2xl font-bold text-[#0f4c81] mb-3 border-b-2 border-[#d6e8f6] pb-1">{lang.tools}</h2>
          <div className="space-y-2 text-sm text-gray-700">
            <p>
              <span className="font-semibold">{language === 'de' ? 'E-Learning & LMS:' : 'E-Learning Authoring & LMS:'}</span>{' '}
              Articulate 360 (Storyline, Rise) | Moodle
            </p>
            <p>
              <span className="font-semibold">Design &amp; Multimedia:</span>{' '}
              Adobe Creative Suite (Premiere Pro, Photoshop, InDesign) | Figma | Synthesia | Descript | Canva | DaVinci
            </p>
            <p>
              <span className="font-semibold">{language === 'de' ? 'Web & Entwicklung:' : 'Web & Development:'}</span>{' '}
              GitHub | Cursor | Copilot | Claude | HTML | CSS | Markdown | API Integration | Prompt Coding
            </p>
            <p>
              <span className="font-semibold">{language === 'de' ? 'Produktivität:' : 'Productivity & Collaboration:'}</span>{' '}
              Google Workspace | Microsoft 365 (Word, PowerPoint, SharePoint, Teams, Excel) | Notion | Confluence
            </p>
          </div>
        </section>

        <section className="mb-6">
          <h2 className="text-2xl font-bold text-[#0f4c81] mb-3 border-b-2 border-gray-300 pb-1">{lang.education}</h2>

          <div className="mb-4">
            <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-1 gap-1">
              <div>
                <h3 className="font-bold text-gray-800">
                  {language === 'de'
                    ? 'Master in Nordamerikastudien (Medienwissenschaften)'
                    : "Master's in North American Studies (Media Studies)"}
                </h3>
                <p className="text-gray-600">
                  {language === 'de' ? 'Philipps-Universität Marburg, Deutschland' : 'Philipps-Universität Marburg, Germany'}
                </p>
                <p className="text-sm text-gray-600 italic">{lang.gradeMaster}</p>
              </div>
              <span className="text-sm text-gray-600">Oct 2023 – March 2026</span>
            </div>
            <p className="text-sm text-gray-700 font-semibold ml-4">
              {language === 'de'
                ? 'Masterarbeit: „KI als Reflexion: Mensch-Technologie-Beziehungen in digitalen Narrativen"'
                : 'Master\'s Thesis: "AI as Reflection: Human-Technology Relationships in Digital Narratives"'}
            </p>
          </div>

          <div>
            <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-1 gap-1">
              <div>
                <h3 className="font-bold text-gray-800">
                  {language === 'de'
                    ? 'Bachelor of Education in Englischer Sprache'
                    : 'Bachelor of Education in English Language'}
                </h3>
                <p className="text-gray-600">
                  {language === 'de' ? 'Universität Cape Coast, Ghana' : 'University of Cape Coast, Ghana'}
                </p>
                <p className="text-sm text-gray-600 italic">{lang.gradeBachelor}</p>
              </div>
              <span className="text-sm text-gray-600">Oct 2018 – Oct 2022</span>
            </div>
            <p className="text-sm text-gray-700 ml-4">
              {language === 'de'
                ? 'Bachelorarbeit: „The Box-Part-Letter Method: A Structured Approach to Handwriting Instruction"'
                : 'Bachelor\'s Thesis: "The Box-Part-Letter Method: A Structured Approach to Handwriting Instruction"'}
            </p>
          </div>
        </section>

        <section className="mb-6">
          <h2 className="text-2xl font-bold text-[#0f4c81] mb-3 border-b-2 border-gray-300 pb-1">{lang.experience}</h2>

          <div className="mb-4">
            <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-2 gap-1">
              <div>
                <h3 className="font-bold text-gray-800">
                  Instructional Designer (Freelance)
                </h3>
                <p className="text-gray-600 italic">Node Center for Curatorial Studies, Berlin</p>
              </div>
              <span className="text-sm text-gray-600 font-semibold">Aug 2026 – Present</span>
            </div>
            <ul className="text-sm text-gray-700 space-y-1 ml-4">
              <li>
                •{' '}
                {language === 'de'
                  ? 'Entwickelte 10+ Microlearning-Module (je etwa 15 Minuten) in Articulate Rise für kuratorische Teams zu Fachthemen wie Ausstellungspraxis und Kunstförderung'
                  : 'Designed and developed 10+ microlearning modules (about 15 minutes each) in Articulate Rise for curatorial staff on specialist topics such as exhibition practice and arts funding'}
              </li>
              <li>
                •{' '}
                {language === 'de'
                  ? 'Wertet Aufnahmen, Transkripte und Präsentationen aus, identifiziert Themen und ergänzt kurze Recherche, um strukturierte Module mit klaren Outcomes und abgestimmten Assessments zu erstellen'
                  : 'Review recordings, transcripts, and presentations, identify topics, and add short research to build structured modules with clear outcomes and aligned assessments'}
              </li>
              <li>
                •{' '}
                {language === 'de'
                  ? 'Erstellt szenariobasierte Aktivitäten, Wissenschecks, Infografiken und Checklisten sowie individuelle Interaktionen mit KI-gestütztem Prompt-Coding'
                  : 'Build scenario-based activities, knowledge checks, infographics, and checklists, plus custom interactions coded for individual courses using AI-assisted (prompt) coding'}
              </li>
              <li>
                •{' '}
                {language === 'de'
                  ? 'Prüft die inhaltliche Genauigkeit gegen Quellen mit KI-gestütztem Lektorat und führt iterative Review-Zyklen mit der Direktion und Fachexpert:innen durch'
                  : 'Verify content accuracy against source materials using AI-assisted proofreading, and run iterative review cycles with the Director and SMEs'}
              </li>
            </ul>
          </div>

          <div className="mb-4">
            <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-2 gap-1">
              <div>
                <h3 className="font-bold text-gray-800">
                  {language === 'de' ? 'E-Learning-Entwickler (Praktikant)' : 'E-Learning Developer (Intern)'}
                </h3>
                <p className="text-gray-600 italic">Dräger, Lübeck</p>
              </div>
              <span className="text-sm text-gray-600">Feb 2026 – July 2026</span>
            </div>
            <ul className="text-sm text-gray-700 space-y-1 ml-4">
              <li>
                •{' '}
                {language === 'de'
                  ? 'Lieferte 14 Projekte in 6 Monaten, davon 7 E-Learning-Module mit Video (Articulate Rise, Premiere Pro), vom Dreh bis zum Final Cut für globale Medizin- und Sicherheitstechnik-Schulungen'
                  : 'Delivered 14 projects in 6 months, 7 of them e-learning modules with video (Articulate Rise, Premiere Pro), from shoot to final cut for global medical and safety equipment training'}
              </li>
              <li>
                •{' '}
                {language === 'de'
                  ? 'Erstellte Storyboards für 2 PowerPoint-Schulungen, strukturierte sie nach Corporate Identity und baute Diagramme sowie Infografiken neu auf'
                  : 'Storyboarded 2 PowerPoint trainings, restructuring them to Corporate Identity standards and rebuilding graphs and infographics'}
              </li>
              <li>
                •{' '}
                {language === 'de'
                  ? 'Dokumentierte 5 Lehrvideo-Drehtermine mit Fachexpert:innen und strukturierte die Inhalte im Instruktionsdesign-Format'
                  : 'Documented 5 instructional video shoots with subject-matter experts, structuring the content in instructional design format'}
              </li>
              <li>
                •{' '}
                {language === 'de'
                  ? 'Erstellte mehrsprachige E-Learning-Versionen mit KI-Übersetzungstools, wählte das passende Tool je Inhaltstyp und prüfte die technische Genauigkeit'
                  : 'Produced multilingual versions of e-learning modules with AI translation tools, matching the tool to the content type and reviewing technical accuracy'}
              </li>
            </ul>
          </div>

          <div className="mb-4">
            <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-2 gap-1">
              <div>
                <h3 className="font-bold text-gray-800">
                  {language === 'de' ? 'Digital Learning Designer (Praktikant)' : 'Digital Learning Designer (Intern)'}
                </h3>
                <p className="text-gray-600 italic">Tanz der Kulturen e.V., Hamburg</p>
              </div>
              <span className="text-sm text-gray-600">June 2025 – Nov 2025</span>
            </div>
            <ul className="text-sm text-gray-700 space-y-1 ml-4">
              <li>
                •{' '}
                {language === 'de'
                  ? 'Gestaltete 25+ barrierefreie Multimedia-Lernassets (Infografiken, Werbematerialien) mit Figma und erweiterte die Reichweite für diverse Lerngruppen'
                  : 'Designed 25+ accessible multimedia learning assets (infographics, promotional materials), using Figma, expanding reach to diverse learner groups'}
              </li>
              <li>
                •{' '}
                {language === 'de'
                  ? 'Kuratierte und strukturierte 50+ Bildungsressourcen für multikulturelle Kunstpädagogik und unterstützte 200+ internationale, Community- und ERASMUS-Lernende'
                  : 'Curated and structured 50+ educational resources for multicultural art pedagogy, supporting 200+ international, community, and ERASMUS learners'}
              </li>
              <li>
                •{' '}
                {language === 'de'
                  ? 'Lokalisierte 300+ Seiten deutscher Unterrichtsinhalte (z. B. Rituelle Tanz Pädagogik) ins Englische mit KI-Unterstützung und behielt den natürlichen Fluss'
                  : 'Localised 300+ pages of German instructional content (e.g., Rituelle Tanz Pädagogik book) into English using AI-assisted translation, preserving natural flow'}
              </li>
            </ul>
          </div>

          <div className="mb-4">
            <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-2 gap-1">
              <div>
                <h3 className="font-bold text-gray-800">
                  {language === 'de'
                    ? 'Englischlehrer & Verwaltungsassistent'
                    : 'English Language Teacher & Administrative Assistant'}
                </h3>
                <p className="text-gray-600 italic">Ghana National Service Scheme, Kumasi</p>
              </div>
              <span className="text-sm text-gray-600">Jan 2023 – Oct 2023</span>
            </div>
            <ul className="text-sm text-gray-700 space-y-1 ml-4">
              <li>
                •{' '}
                {language === 'de'
                  ? 'Entwarf und hielt Englischunterricht und übernahm administrative Aufgaben inkl. Schülerakten, Zeitplanung und Korrespondenz'
                  : 'Designed and delivered English lessons and managed administrative tasks, including student records, scheduling, and correspondence'}
              </li>
            </ul>
          </div>
        </section>

        <section className="mb-6">
          <h2 className="text-2xl font-bold text-[#0f4c81] mb-3 border-b-2 border-[#d6e8f6] pb-1">{lang.portfolioHighlights}</h2>
          <div className="space-y-3 text-sm text-gray-700">
            {[
              { heading: lang.microlearningProjects, items: portfolioLang.microlearning },
              { heading: lang.eLearningProjects, items: portfolioLang.eLearning },
            ].map((group) => (
              <div key={group.heading}>
                <p className="font-semibold text-gray-800">{group.heading}:</p>
                <ul className="space-y-1 ml-4">
                  {group.items.map((item) => (
                    <li key={item.title}>
                      • {item.title}
                      {item.link ? (
                        <>
                          {' '}
                          <a
                            href={item.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[#0f4c81] hover:text-[#071525] underline underline-offset-2"
                          >
                            {lang.openCourse}
                            <ExternalLink className="w-3 h-3" aria-hidden="true" />
                          </a>
                        </>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-6">
          <h2 className="text-2xl font-bold text-[#0f4c81] mb-3 border-b-2 border-[#d6e8f6] pb-1">{lang.certifications}</h2>
          <ul className="space-y-2 text-sm text-gray-700">
            <li>• Instructional Design Foundations &amp; Applications – University of Illinois Urbana-Champaign (Aug 14, 2025)</li>
            <li>• Technical Writing Course – Board Infinity (April 2, 2025)</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0f4c81] mb-3 border-b-2 border-gray-300 pb-1">{lang.languages}</h2>
          <div className="flex flex-wrap gap-6 text-sm text-gray-700">
            <span>
              <span className="font-semibold">{lang.english}</span> – {lang.native}
            </span>
            <span>
              <span className="font-semibold">{lang.german}</span> – {lang.intermediate}
            </span>
            <span>
              <span className="font-semibold">{lang.akan}</span> – {lang.native}
            </span>
          </div>
        </section>
      </div>
    </div>
  );
}
