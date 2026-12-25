'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../lib/LanguageContext';
import { copy } from '../lib/content';

export default function ProjectCard({ project, index = 0, large = false }) {
  const { language } = useLanguage();
  const t = copy[language].projectsPage;
  const href = project.comingSoon ? null : project.link || (project.requestOnly ? '/contact' : null);
  const hasStoryboard = Boolean(project.storyboard && project.link);
  const Wrapper = href && !hasStoryboard ? (href.startsWith('/') ? Link : 'a') : 'div';
  const wrapperProps =
    href && !hasStoryboard
      ? href.startsWith('/')
        ? { href }
        : { href, target: '_blank', rel: 'noopener noreferrer' }
      : {};
  const cta = project.comingSoon ? t.comingSoon : project.requestOnly ? t.request : t.open;

  return (
    <Wrapper
      {...wrapperProps}
      className={`project-card group ${large ? 'project-card-large' : ''} ${project.comingSoon ? 'project-card-soon' : ''} ${hasStoryboard ? 'project-card-split' : ''}`}
      style={{ animationDelay: `${index * 60}ms` }}
    >
      {hasStoryboard ? (
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="project-card-media project-card-media-link"
          aria-label={`${t.openProject}: ${project.title[language]}`}
        >
          <img
            src={project.image}
            alt=""
            loading="lazy"
            decoding="async"
          />
          <div className="project-card-veil" />
          <span className="project-card-badge">{project.subtitle[language]}</span>
        </a>
      ) : (
        <div className="project-card-media">
          <img
            src={project.image}
            alt={project.title[language]}
            loading="lazy"
            decoding="async"
          />
          <div className="project-card-veil" />
          <span className="project-card-badge">{project.subtitle[language]}</span>
        </div>
      )}
      <div className="project-card-body">
        <h3>{project.title[language]}</h3>
        <p>{project.description[language]}</p>
        <div className={`project-card-meta ${hasStoryboard ? 'project-card-meta-split' : ''}`}>
          <span className="project-card-tools">
            {project.tools.slice(0, 4).join(' · ')}
          </span>
          {hasStoryboard ? (
            <div className="project-card-actions">
              <a
                href={project.storyboard}
                target="_blank"
                rel="noopener noreferrer"
                className="project-card-btn project-card-btn-primary"
              >
                {t.viewStoryboard}
              </a>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="project-card-btn project-card-btn-secondary"
              >
                {t.openProject}
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          ) : (
            <span className="project-card-cta">
              {cta}
              {!project.comingSoon && <ArrowUpRight className="w-4 h-4" />}
            </span>
          )}
        </div>
      </div>
    </Wrapper>
  );
}
