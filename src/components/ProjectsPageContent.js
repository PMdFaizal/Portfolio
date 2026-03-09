'use client';

import Link from 'next/link';
import { useLanguage } from '@/components/LanguageContext';
import { PROJECT_CASE_STUDIES } from '@/data/portfolio';

export default function ProjectsPageContent() {
  const { t } = useLanguage();
  const projects = t.projects.items || PROJECT_CASE_STUDIES;

  return (
    <main className="relative z-10 section-space px-4 max-w-5xl mx-auto">
      <section className="section-shell section-surface-a section-accent-cool rounded-2xl p-6 sm:p-8">
        <h1 className="hero-heading font-display text-3xl sm:text-4xl font-bold tracking-tight mb-7">
          {t.projects.title}
        </h1>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.slug}
              className="exp-card-interactive rounded-xl border border-border p-4 flex flex-col gap-3"
            >
              <img
                src={project.media.src}
                alt={project.media.alt}
                loading="lazy"
                decoding="async"
                className="w-full aspect-[4/3] object-cover rounded-lg border border-border"
              />
              <span className="text-accent text-xs font-medium">{project.date}</span>
              <h2 className="heading-inline text-base font-semibold text-zinc-50">{project.title}</h2>
              <p className="case-metric-value">{project.problem}</p>
              <div className="mt-auto flex gap-2">
                <Link href={`/projects/${project.slug}`} className="btn-primary no-underline text-sm">
                  {t.projects.caseStudy}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
