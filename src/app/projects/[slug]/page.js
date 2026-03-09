import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  PROJECT_CASE_STUDIES,
  SITE_PROFILE,
  getProjectBySlug,
  getProjectIndex,
} from '@/data/portfolio';

export function generateStaticParams() {
  return PROJECT_CASE_STUDIES.map((project) => ({ slug: project.slug }));
}

export const dynamicParams = false;

export function generateMetadata({ params }) {
  const project = getProjectBySlug(params.slug);

  if (!project) {
    return {
      title: 'Project Not Found — Faizal',
    };
  }

  return {
    title: `${project.title} — Faizal`,
    description: project.impact,
    openGraph: {
      title: `${project.title} — Faizal`,
      description: project.impact,
      type: 'article',
      images: [project.media.src],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${project.title} — Faizal`,
      description: project.impact,
      images: [project.media.src],
    },
  };
}

export default function ProjectCaseStudyPage({ params }) {
  const project = getProjectBySlug(params.slug);

  if (!project) {
    notFound();
  }

  const currentIndex = getProjectIndex(params.slug);
  const previous = currentIndex > 0 ? PROJECT_CASE_STUDIES[currentIndex - 1] : null;
  const next = currentIndex < PROJECT_CASE_STUDIES.length - 1 ? PROJECT_CASE_STUDIES[currentIndex + 1] : null;

  return (
    <main className="relative z-10 section-space px-4 max-w-5xl mx-auto">
      <section className="section-shell section-surface-a section-accent-cool rounded-2xl p-4 sm:p-8">
        <div className="flex flex-wrap items-center gap-2 mb-5">
          <Link href="/" className="btn-ghost no-underline text-sm">Home</Link>
          <Link href="/projects" className="btn-ghost no-underline text-sm">Projects</Link>
          <a
            href={SITE_PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost no-underline text-sm"
          >
            GitHub
          </a>
        </div>

        <article className="case-detail-grid grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div>
            <span className="text-accent text-sm font-medium">{project.date}</span>
            <h1 className="hero-heading font-display text-3xl sm:text-4xl font-bold tracking-tight mt-2 mb-4">
              {project.title}
            </h1>

            <div className="grid gap-3 sm:grid-cols-2 mb-4">
              <div className="case-metric">
                <p className="case-metric-label">Problem</p>
                <p className="case-metric-value">{project.problem}</p>
              </div>
              <div className="case-metric">
                <p className="case-metric-label">What I built</p>
                <p className="case-metric-value">{project.build}</p>
              </div>
            </div>

            <div className="case-metric case-metric-impact mb-5">
              <p className="case-metric-label">Impact Highlight</p>
              <p className="case-impact-value">{project.impactMetric.value}</p>
              <p className="case-impact-note">{project.impactMetric.label}</p>
              <p className="case-metric-value mt-2">{project.impact}</p>
            </div>

            <ul className="flex flex-wrap gap-1.5 list-none p-0 m-0 mb-5">
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="tag-interactive px-3 py-1.5 rounded-md text-xs font-medium bg-accent/10 border border-accent/20 text-accent"
                >
                  {tag}
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-3">
              {previous ? (
                <Link href={`/projects/${previous.slug}`} className="btn-secondary no-underline text-sm">
                  Previous
                </Link>
              ) : null}
              {next ? (
                <Link href={`/projects/${next.slug}`} className="btn-secondary no-underline text-sm">
                  Next
                </Link>
              ) : null}
            </div>
          </div>

          <aside className="case-side-media">
            <img
              src={project.media.src}
              alt={project.media.alt}
              className="w-full rounded-xl border border-border object-cover"
              loading="lazy"
              decoding="async"
            />
          </aside>
        </article>
      </section>
    </main>
  );
}
