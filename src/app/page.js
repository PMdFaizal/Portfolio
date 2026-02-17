import { TechIcon } from '@/components/TechIcons';
import CopyEmailButton from '@/components/CopyEmailButton';

const TECH_LIST = ['C', 'C++', 'Python', 'Java', 'SQL', 'MongoDB', 'HTML', 'CSS', 'Javascript', 'AWS', 'Databricks'];
const TRUST_STRIP_ITEMS = ['Research Internships', '7 Certifications', 'Graduation 2026'];

const EXPERIENCE_ITEMS = [
  {
    date: '2025 · 4 mo',
    role: 'Research Project - Under Dr. Sobin CC',
    org: 'SRM University AP',
    desc: 'Working on AXIPLAT, an AI-based system using OpenCV for real-time facial scanning and age estimation to control access to social media applications, protecting children from harmful content and excessive screen time.',
    tags: ['Python', 'OpenCV', 'TensorFlow', 'AI/ML'],
  },
  {
    date: '2025 · 3 mo',
    role: 'Social Impact Intern',
    org: 'ISCON Vijayawada',
    desc: 'Completed a social impact internship with strong dedication and contributions to meaningful social initiatives.',
    tags: ['Outreach', 'Collaboration'],
  },
  {
    date: '2024 · 6 mo',
    role: 'Intern, Web Technology',
    org: 'Edunet',
    desc: 'Hands-on experience in web technologies: development, design, and practical application in real-world projects.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Web Dev'],
  },
  {
    date: '2024 · 6 mo',
    role: 'SRM Global Consulting',
    org: 'Andhra Pradesh',
    desc: 'Studied Japanese language and engaged in regular interactions with coordinators to improve communication and cultural understanding.',
    tags: ['Japanese', 'Communication'],
  },
];

const PROJECT_CASE_STUDIES = [
  {
    date: '2025 · 12',
    title: 'AI-Based Age Verification System (AXIPLAT)',
    problem: 'Children can access age-restricted social media content without robust protection.',
    build:
      'Built a CNN-based age estimation pipeline with TensorFlow/Keras, OpenCV preprocessing, and a real-time face scanning flow for access control.',
    impact:
      'Improves digital safety by classifying adult/minor access in real time and supports responsible screen-time enforcement scenarios.',
    impactMetric: { value: '<1s', label: 'Real-Time Verification' },
    tags: ['Python', 'TensorFlow', 'Keras', 'OpenCV', 'NumPy', 'Matplotlib'],
    thumbnailVariant: 'variant-axiplat',
    actions: {
      live: { href: '', available: false },
      code: { href: '', available: false },
    },
  },
  {
    date: '2025 · 4',
    title: 'Stock Forecasting Application',
    problem: 'Retail investors need clearer short-term forecasting and risk context before decisions.',
    build:
      'Developed a Streamlit app combining yfinance data, ARIMA-based prediction, CAPM risk analysis, and technical indicators (RSI/MACD) with Plotly dashboards.',
    impact:
      'Delivers a consolidated decision view for price outlook, risk, and momentum in one workflow for faster analysis.',
    impactMetric: { value: '30 days', label: 'Forecast Window' },
    tags: ['Python', 'Streamlit', 'ARIMA', 'Plotly', 'yfinance'],
    thumbnailVariant: 'variant-stock',
    actions: {
      live: { href: '', available: false },
      code: { href: '', available: false },
    },
  },
  {
    date: '2023 · 11',
    title: 'Sentiment Analysis for Mental Health',
    problem: 'Early warning signals for depression in social text are often missed in manual review.',
    build:
      'Built an NLP pipeline with TF-IDF features and benchmarked ANN, Decision Tree, and KNN models across Reddit and Twitter datasets.',
    impact:
      'Achieved 95.22% accuracy with ANN and produced interpretable evaluation artifacts to support practical screening workflows.',
    impactMetric: { value: '95.22%', label: 'Model Accuracy (ANN)' },
    tags: ['Python', 'NLP', 'TF-IDF', 'ANN', 'Scikit-learn'],
    thumbnailVariant: 'variant-mental',
    actions: {
      live: { href: '', available: false },
      code: { href: '', available: false },
    },
  },
];

export default function Home() {
  return (
    <>
      <main className="relative z-10">
        <section id="hero" className="section-shell min-h-screen flex flex-col justify-center section-space px-4 max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center gap-10 md:gap-14">
            <div className="flex-1 min-w-[18rem]">
              <h1 className="hero-heading font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-2 transition-all duration-300 hover:tracking-wide">
                Faizal
              </h1>
              <p className="text-accent font-medium text-lg mb-5 subheading-highlight max-w-lg">
                B.Tech Computer Science & Engineering
              </p>
              <p className="text-interactive text-muted text-base leading-relaxed max-w-xl copy-measure mb-3">
                I build AI/ML and data science solutions that turn noisy data into reliable decisions and practical outcomes.
              </p>
              <p className="text-interactive text-subtle text-sm sm:text-base leading-relaxed max-w-xl copy-measure mb-7">
                Currently at SRM University Amaravati, I am open to internships and project collaborations where I can ship production-minded, measurable work.
              </p>
              <div className="flex flex-wrap gap-3">
                <a href="#projects" className="btn-primary no-underline">
                  View Projects
                </a>
                <a href="#contact" className="btn-ghost no-underline">
                  Contact
                </a>
              </div>
              <ul className="mt-7 flex flex-wrap gap-2.5 list-none p-0 m-0">
                {TRUST_STRIP_ITEMS.map((item) => (
                  <li key={item} className="trust-chip text-xs sm:text-sm">
                    <span className="trust-chip-dot" aria-hidden />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-xs text-zinc-500 flex items-center gap-2 animate-pulse">
                <span className="inline-block w-2 h-2 rounded-full bg-accent" />
                Scroll to explore
              </p>
            </div>
            <div className="shrink-0 group hero-photo-wrap">
              <img
                src="/assets/faizal-headshot.png"
                alt="Faizal"
                width={260}
                height={260}
                loading="eager"
                decoding="async"
                fetchPriority="high"
                className="w-full max-w-[280px] aspect-square object-cover rounded-2xl border border-border shadow-2xl transition-all duration-300 group-hover:border-accent/40 group-hover:shadow-accent/10 group-hover:shadow-2xl"
              />
            </div>
          </div>
        </section>

        <section id="about" className="section-reveal section-shell section-surface-a section-space px-4 max-w-5xl mx-auto">
          <h2 className="heading-highlight font-display section-title text-2xl sm:text-3xl font-semibold mb-7 tracking-tight section-title-interactive inline-flex items-center gap-3">
            <span className="section-icon" aria-hidden>
              <svg className="w-6 h-6 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
            </span>
            <span><span className="section-number font-mono text-sm mr-2">01</span>About Me</span>
          </h2>
          <div className="max-w-3xl reveal-item">
            <p className="text-interactive text-muted text-base leading-relaxed copy-measure mb-6">
              I am a dedicated B.Tech CSE student at SRM University Amaravati, expected to graduate in 2026. I have hands-on experience in research (AI-based access control), web technology internships, and social impact work. I am passionate about AI/ML, data science, and clean, scalable code—and I hold certifications in Python, web development, AWS, MongoDB, and JLPT N4. I enjoy collaborating on meaningful projects and continuously learning new technologies.
            </p>
            <div className="flex flex-wrap gap-4 text-sm text-zinc-400">
              <span className="text-interactive px-2 py-1 rounded hover:text-accent hover:bg-accent/10 transition-colors">SRM University Amaravati</span>
              <span className="text-border">·</span>
              <span className="text-interactive px-2 py-1 rounded hover:text-accent hover:bg-accent/10 transition-colors">Graduation 2026</span>
              <span className="text-border">·</span>
              <span className="text-interactive px-2 py-1 rounded hover:text-accent hover:bg-accent/10 transition-colors">Andhra Pradesh, India</span>
            </div>
          </div>
        </section>

        <section id="experience" className="section-reveal section-shell section-surface-b section-space px-4 max-w-5xl mx-auto">
          <h2 className="heading-highlight font-display section-title text-2xl sm:text-3xl font-semibold mb-7 tracking-tight section-title-interactive inline-flex items-center gap-3">
            <span className="section-icon" aria-hidden>
              <svg className="w-6 h-6 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></svg>
            </span>
            <span><span className="section-number font-mono text-sm mr-2">02</span>Experience</span>
          </h2>
          <div className="flex flex-col gap-6">
            {EXPERIENCE_ITEMS.map((item, i) => (
              <article
                key={item.role}
                className="reveal-item exp-card-interactive p-7 rounded-xl border border-border transition-all duration-300 hover:bg-bg-card-hover"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <span className="text-accent text-xs font-medium block mb-1">{item.date}</span>
                <h3 className="heading-inline text-lg font-semibold text-zinc-50 mb-0.5">{item.role}</h3>
                <p className="text-sm text-muted mb-3">{item.org}</p>
                <p className="text-interactive text-muted text-sm leading-relaxed copy-measure mb-4">{item.desc}</p>
                <ul className="flex flex-wrap gap-1.5 list-none p-0 m-0">
                  {item.tags.map((tag) => (
                    <li
                      key={tag}
                      className="tag-interactive px-3 py-1.5 rounded-md text-xs font-medium bg-accent/10 border border-accent/20 text-accent"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" className="section-reveal section-shell section-surface-a section-space px-4 max-w-5xl mx-auto">
          <h2 className="heading-highlight font-display section-title text-2xl sm:text-3xl font-semibold mb-7 tracking-tight section-title-interactive inline-flex items-center gap-3">
            <span className="section-icon" aria-hidden>
              <svg className="w-6 h-6 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" /></svg>
            </span>
            <span><span className="section-number font-mono text-sm mr-2">03</span>Projects</span>
          </h2>
          <div className="flex flex-col gap-6">
            {PROJECT_CASE_STUDIES.map((project, i) => (
              <article
                key={project.title}
                className="reveal-item case-card exp-card-interactive p-4 sm:p-6 rounded-2xl border border-border transition-all duration-300 hover:bg-bg-card-hover"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <div className="case-card-grid grid md:grid-cols-[220px_minmax(0,1fr)] gap-5">
                  <div className={`case-thumbnail ${project.thumbnailVariant}`}>
                    <span className="case-thumbnail-badge">{project.date}</span>
                    <h3 className="case-thumbnail-title">{project.title}</h3>
                    <div className="case-thumbnail-orb" aria-hidden />
                  </div>
                  <div>
                    <h3 className="heading-inline text-lg sm:text-xl font-semibold text-zinc-50 mb-4">{project.title}</h3>
                    <div className="grid gap-3 sm:grid-cols-2 mb-3">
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
                    <div className="flex flex-wrap gap-2.5">
                      {project.actions.live.available ? (
                        <a
                          href={project.actions.live.href}
                          className="case-action btn-ghost no-underline"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Live Demo
                        </a>
                      ) : (
                        <button type="button" className="case-action btn-disabled" disabled aria-disabled="true">
                          Live Demo · Coming Soon
                        </button>
                      )}
                      {project.actions.code.available ? (
                        <a
                          href={project.actions.code.href}
                          className="case-action btn-ghost no-underline"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Code
                        </a>
                      ) : (
                        <button type="button" className="case-action btn-disabled" disabled aria-disabled="true">
                          Code · Private
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="technologies" className="section-reveal section-shell section-surface-b section-space px-4 max-w-5xl mx-auto">
          <h2 className="heading-highlight font-display section-title text-2xl sm:text-3xl font-semibold mb-7 tracking-tight section-title-interactive inline-flex items-center gap-3">
            <span className="section-icon" aria-hidden>
              <svg className="w-6 h-6 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="4" y="4" width="16" height="16" rx="2" /><path d="M9 9h6v6H9z" /></svg>
            </span>
            <span><span className="section-number font-mono text-sm mr-2">04</span>Technologies</span>
          </h2>
          <div className="reveal-item grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 mb-10">
            {TECH_LIST.map((tech) => (
              <div
                key={tech}
                className="tech-card flex items-center gap-3 px-4 py-3 rounded-xl bg-bg-card border border-border-muted text-zinc-300 transition-all duration-300 hover:bg-bg-card-hover hover:border-accent/40 hover:text-accent-light hover:shadow-card-hover hover:-translate-y-0.5 focus-within:ring-2 focus-within:ring-accent focus-within:ring-offset-2 focus-within:ring-offset-bg [&_img]:transition-transform [&_img]:duration-300 hover:[&_img]:scale-110"
                tabIndex={0}
              >
                <TechIcon name={tech} className="w-7 h-7 shrink-0" />
                <span className="font-medium text-sm">{tech}</span>
              </div>
            ))}
          </div>
          <div className="reveal-item certifications-block rounded-2xl border-2 p-6 sm:p-8">
            <h3 className="certifications-heading flex items-center gap-2 text-lg font-semibold text-zinc-50 mb-5">
              <svg className="w-5 h-5 text-accent shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <path d="M12 15v2m-6 4h12a2 2 0 0 0 2-2v-6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2zm10-10V7a4 4 0 0 0-8 0v4h8z" />
              </svg>
              Certifications
            </h3>
            <ul className="grid sm:grid-cols-2 gap-2 list-none p-0 m-0 text-sm">
              {['MongoDB Certified Associate Developer', 'Cloud Computing with AWS — Internshala', 'Web Development Fundamentals — IBM SkillsBuild', 'HTML5, CSS3, JavaScript — Infosys', 'The Joy of Computing Using Python — NPTEL', 'Databricks — Udemy', 'JLPT N4'].map((cert) => (
                <li key={cert} className="cert-item flex items-center gap-2 py-2.5 px-3 rounded-lg text-zinc-300 border border-transparent hover:border-accent/30 hover:bg-accent/10 hover:text-zinc-50 transition-all duration-200">
                  <span className="cert-dot w-1.5 h-1.5 rounded-full bg-accent shrink-0" aria-hidden />
                  {cert}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="contact" className="section-reveal section-shell section-surface-a section-space px-4 max-w-5xl mx-auto text-center">
          <h2 className="heading-highlight font-display section-title text-2xl sm:text-3xl font-semibold mb-7 tracking-tight section-title-interactive inline-flex items-center gap-3 justify-center">
            <span className="section-icon" aria-hidden>
              <svg className="w-6 h-6 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /><path d="m3 7 9 6 9-6" /></svg>
            </span>
            <span><span className="section-number font-mono text-sm mr-2">05</span>Get in Touch</span>
          </h2>
          <p className="reveal-item text-interactive text-muted max-w-xl copy-measure mx-auto mb-8 leading-relaxed">
            Open to opportunities and collaborations. Reach out via email or connect on LinkedIn.
          </p>
          <div className="reveal-item flex flex-wrap justify-center gap-4 mb-6">
            <a
              href="mailto:faizalpmd.07@gmail.com"
              className="contact-link-interactive btn-secondary inline-flex items-center gap-2 no-underline [&>svg]:shrink-0 [&>svg]:transition-transform [&>svg]:duration-300 hover:[&>svg]:scale-110"
              aria-label="Email"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              <span>faizalpmd.07@gmail.com</span>
            </a>
            <CopyEmailButton email="faizalpmd.07@gmail.com" />
            <a
              href="https://www.linkedin.com/in/faizal-p-md-b13659258"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-link-interactive btn-secondary inline-flex items-center gap-2 no-underline [&>svg]:shrink-0 [&>svg]:transition-transform [&>svg]:duration-300 hover:[&>svg]:scale-110"
              aria-label="LinkedIn"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
              <span>LinkedIn</span>
            </a>
            <a
              href="https://github.com/PMdFaizal"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-link-interactive btn-secondary inline-flex items-center gap-2 no-underline [&>svg]:shrink-0 [&>svg]:transition-transform [&>svg]:duration-300 hover:[&>svg]:scale-110"
              aria-label="GitHub"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
              <span>GitHub</span>
            </a>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-border py-10 px-4">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-5">
          <div className="text-left">
            <p className="text-sm text-zinc-400 m-0">
              Faizal · B.Tech CSE · SRM University Amaravati · 2026
            </p>
            <p className="text-xs text-zinc-400 mt-1 mb-0">
              Currently open to internships and data/ML collaboration · Andhra Pradesh, India · IST (UTC+5:30)
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <a href="#projects" className="btn-ghost no-underline text-sm">
              Projects
            </a>
            <a href="#contact" className="btn-ghost no-underline text-sm">
              Contact
            </a>
            <a href="mailto:faizalpmd.07@gmail.com" className="btn-ghost no-underline text-sm">
              Email
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
