'use client';

import { useState, useEffect, useRef, useMemo } from 'react';
import { motion, useInView } from 'framer-motion';
import { TechIcon } from '@/components/TechIcons';
import CopyEmailButton from '@/components/CopyEmailButton';
import { SITE_PROFILE, TRUST_STRIP_ITEMS, EXPERIENCE_ITEMS, PROJECT_CASE_STUDIES, TECH_LIST } from '@/data/portfolio';
import { WordsReveal, TextReveal, GradientBorder, Counter, FadeIn } from '@/components/FramerAnimations';

const CERTIFICATIONS = [
  'Databricks Lakehouse Fundamentals — Udemy',
  'MongoDB Certified Associate Developer — MongoDB',
  'Cloud Computing with AWS — Internshala Trainings',
  'Joy of Computing Using Python — NPTEL',
  'HTML5, CSS3, JavaScript — Infosys',
  'Web Development Fundamentals — IBM SkillsBuild',
  'JLPT N4 Certificate — JLPT'
];

const TECHNOLOGY_GROUPS = [
  {
    title: 'Programming',
    items: ['C++', 'Python', 'Java', 'Javascript'],
  },
  {
    title: 'Data Science & ML',
    items: ['SQL', 'MongoDB', 'Databricks'],
  },
  {
    title: 'Cloud',
    items: ['AWS'],
  },
].map((group) => ({
  ...group,
  items: group.items.filter((item) => TECH_LIST.includes(item)),
}));

const FAST_SCROLL_ENTER_THRESHOLD = 1.2;
const FAST_SCROLL_EXIT_THRESHOLD = 0.5;
const FAST_SCROLL_IDLE_MS = 170;
const MOTION_EASE = [0.22, 1, 0.36, 1];
const VIEWPORT_STANDARD = { once: true, margin: '0px 0px -14% 0px', amount: 0.06 };
const VIEWPORT_FAST = { once: true, margin: '0px 0px -8% 0px', amount: 0.025 };

function getViewportConfig(fastMode = false) {
  return fastMode ? VIEWPORT_FAST : VIEWPORT_STANDARD;
}

const fadeInScale = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.24, ease: MOTION_EASE } }
};

function getStaggerContainer(fastMode = false) {
  return {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: fastMode ? 0.02 : 0.04,
        delayChildren: fastMode ? 0 : 0.04,
      },
    },
  };
}

function getStaggerItem(fastMode = false) {
  return {
    hidden: { opacity: 0, y: fastMode ? 8 : 12 },
    visible: { opacity: 1, y: 0, transition: { duration: fastMode ? 0.2 : 0.25, ease: MOTION_EASE } },
  };
}

function useLatchedInView(ref, options) {
  const isInView = useInView(ref, options);
  const [hasBeenInView, setHasBeenInView] = useState(false);

  useEffect(() => {
    if (isInView) {
      setHasBeenInView(true);
    }
  }, [isInView]);

  return hasBeenInView || isInView;
}

function useFastScrollMode() {
  const [isFastScroll, setIsFastScroll] = useState(false);

  useEffect(() => {
    let frameId = null;
    let slowTimer = null;
    let lastY = window.scrollY;
    let lastTime = performance.now();
    let smoothedVelocity = 0;
    let fastState = false;

    const setFastState = (next) => {
      if (fastState === next) return;
      fastState = next;
      setIsFastScroll(next);
    };

    const measureVelocity = () => {
      frameId = null;
      const now = performance.now();
      const currentY = window.scrollY;
      const deltaY = Math.abs(currentY - lastY);
      const deltaTime = Math.max(now - lastTime, 16);
      const velocity = deltaY / deltaTime;

      lastY = currentY;
      lastTime = now;
      smoothedVelocity = smoothedVelocity * 0.72 + velocity * 0.28;

      if (slowTimer) clearTimeout(slowTimer);
      slowTimer = setTimeout(() => {
        setFastState(false);
      }, FAST_SCROLL_IDLE_MS);

      if (smoothedVelocity >= FAST_SCROLL_ENTER_THRESHOLD) {
        setFastState(true);
        return;
      }

      if (smoothedVelocity <= FAST_SCROLL_EXIT_THRESHOLD) {
        setFastState(false);
      }
    };

    const onScroll = () => {
      if (frameId !== null) return;
      frameId = requestAnimationFrame(measureVelocity);
    };

    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frameId !== null) cancelAnimationFrame(frameId);
      if (slowTimer) clearTimeout(slowTimer);
    };
  }, []);

  return isFastScroll;
}

// Animated Section Component - optimized for fast scroll
function AnimatedSection({ children, className = '', id, fastMode = false, viewportConfig = VIEWPORT_STANDARD }) {
  const ref = useRef(null);
  const shouldAnimate = useLatchedInView(ref, viewportConfig);
  const sectionVariants = {
    hidden: { opacity: 0, y: fastMode ? 14 : 20 },
    visible: { opacity: 1, y: 0, transition: { duration: fastMode ? 0.2 : 0.28, ease: MOTION_EASE } },
  };

  return (
    <motion.section
      ref={ref}
      id={id}
      initial="hidden"
      animate={shouldAnimate ? 'visible' : 'hidden'}
      variants={sectionVariants}
      className={className}
    >
      {children}
    </motion.section>
  );
}

// Animated Card Component - faster and smoother
function AnimatedCard({ children, className = '', delay = 0, fastMode = false, viewportConfig = VIEWPORT_STANDARD }) {
  const ref = useRef(null);
  const shouldAnimate = useLatchedInView(ref, viewportConfig);
  const safeDelay = fastMode ? 0 : Math.min(delay, 0.14);

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={shouldAnimate ? 'visible' : 'hidden'}
      variants={{
        hidden: { opacity: 0, y: 15 },
        visible: { 
          opacity: 1, 
          y: 0, 
          transition: { duration: fastMode ? 0.18 : 0.24, delay: safeDelay, ease: MOTION_EASE } 
        }
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Trust Chip with animation - optimized for fast scroll
function TrustChip({ item, index, fastMode = false, viewportConfig = VIEWPORT_STANDARD }) {
  const ref = useRef(null);
  const shouldAnimate = useLatchedInView(ref, viewportConfig);
  const chipDelay = fastMode ? 0 : Math.min(index * 0.035, 0.14);

  return (
    <motion.li
      ref={ref}
      initial={{ opacity: 0, scale: 0.85 }}
      animate={shouldAnimate ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.85 }}
      transition={{ duration: fastMode ? 0.16 : 0.2, delay: chipDelay, type: 'spring', stiffness: 340, damping: 28 }}
      className="trust-chip text-xs sm:text-sm"
    >
      <span className="trust-chip-dot" aria-hidden />
      <span>{item}</span>
    </motion.li>
  );
}

// Tag with hover animation - optimized for fast response
function TechTag({ tag }) {
  return (
    <motion.li
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.15 }}
      className="tag-interactive tag-enhanced px-3 py-1.5 rounded-md text-xs font-medium bg-accent/10 border border-accent/20 text-accent cursor-default"
    >
      {tag}
    </motion.li>
  );
}

export default function Home() {
  const isFastScroll = useFastScrollMode();
  const [isLoaded, setIsLoaded] = useState(false);
  const viewportConfig = useMemo(() => getViewportConfig(isFastScroll), [isFastScroll]);
  const staggerContainer = getStaggerContainer(isFastScroll);
  const staggerItem = getStaggerItem(isFastScroll);

  useEffect(() => {
    // Trigger load animations after component mounts
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);
  
  const trustItems = TRUST_STRIP_ITEMS;
  const experienceItems = EXPERIENCE_ITEMS;
  const projectItems = PROJECT_CASE_STUDIES;
  const technologyGroups = TECHNOLOGY_GROUPS;
  const certifications = CERTIFICATIONS;
  const totalCertificationsLabel = `${CERTIFICATIONS.length} Certifications`;

  return (
    <>
      <main className="relative z-10">
        {/* Hero Section with enhanced entrance animations */}
        <section id="hero" className="section-shell min-h-screen flex flex-col justify-center section-space px-4 max-w-5xl mx-auto">
          <motion.div 
            className="flex flex-col md:flex-row md:items-center gap-8 md:gap-14 hero-layout"
            initial="hidden"
            animate={isLoaded ? 'visible' : 'hidden'}
            variants={staggerContainer}
          >
            {/* Photo with animated border */}
            <motion.div 
              className="shrink-0 group hero-photo-wrap hero-visual-focus order-first md:order-none self-center md:self-auto mb-2 md:mb-0 relative"
              variants={fadeInScale}
            >
              <div className="avatar-border-animated rounded-full md:rounded-2xl p-0.5">
                <img
                  src="/assets/faizal-headshot.png"
                  alt="Faizal"
                  width={260}
                  height={260}
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                  className="w-full max-w-[132px] sm:max-w-[188px] md:max-w-[280px] aspect-square object-cover rounded-full md:rounded-2xl border border-border shadow-2xl transition-all duration-300 group-hover:border-accent/40 group-hover:shadow-accent/10 group-hover:shadow-2xl"
                />
              </div>
              {/* Floating Badges with enhanced animations */}
              <div className="absolute -right-2 -top-2 md:-right-2 md:top-0 floating-badge">
                <span className="inline-flex items-center gap-1 px-2 py-1 text-[10px] font-medium rounded-full bg-accent/20 border border-accent/40 text-accent shadow-lg glow-effect-enhanced">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 status-indicator" />
                  Open to Data Scientist roles
                </span>
              </div>
              <div className="absolute -left-1 bottom-8 md:bottom-8 floating-badge">
                <span className="inline-flex items-center px-2 py-1 text-[10px] font-medium rounded-full bg-violet/20 border border-violet/40 text-violet shadow-lg">
                  2026 Graduate
                </span>
              </div>
            </motion.div>

            {/* Text Content */}
            <div className="flex-1 min-w-0 text-center md:text-left">
              <motion.p variants={staggerItem} className="hero-kicker kicker mb-3">
                Portfolio
              </motion.p>
              <motion.div
                variants={staggerItem}
                className="hero-heading font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-2 transition-all duration-300 hover:tracking-wide gradient-text-animated"
              >
                {SITE_PROFILE.name}
              </motion.div>
              <motion.div 
                variants={staggerItem}
                className="hero-role text-accent font-medium text-lg mb-5 subheading-highlight max-w-lg gradient-text-hover"
              >
                <WordsReveal text={SITE_PROFILE.role} className="inline" delay={0.08} fastMode={isFastScroll} />
              </motion.div>
              <motion.div 
                variants={staggerItem}
              >
                <TextReveal
                  className="hero-copy text-interactive text-muted text-base leading-relaxed max-w-xl copy-measure mb-3"
                  as="div"
                  fastMode={isFastScroll}
                >
                  I build Data Science solutions that turn raw data into reliable insights, forecasts, and measurable decisions.
                </TextReveal>
              </motion.div>
              <motion.div 
                variants={staggerItem}
              >
                <TextReveal
                  className="hero-copy-secondary text-interactive text-subtle text-sm sm:text-base leading-relaxed max-w-xl copy-measure mb-7"
                  delay={0.04}
                  as="div"
                  fastMode={isFastScroll}
                >
                  I am aiming for Data Scientist roles where I can apply Python/SQL, ETL, and ML to solve real business problems.
                </TextReveal>
              </motion.div>
              <motion.p 
                variants={staggerItem}
                className="hero-status-pill text-xs sm:text-sm mb-6 inline-flex border-glow"
              >
                Open to Data Science internships and collaboration projects
              </motion.p>
              
              {/* Action Buttons with enhanced effects */}
              <motion.div 
                variants={staggerItem}
                className="hero-actions flex flex-wrap gap-3 justify-center md:justify-start"
              >
                <motion.a 
                  href="#projects" 
                  className="btn-primary no-underline magnetic-button ripple btn-animated focus-glow"
                  whileHover={{ scale: 1.05, boxShadow: '0 14px 34px rgba(40, 215, 197, 0.28)' }}
                  whileTap={{ scale: 0.98 }}
                >
                  View Projects
                </motion.a>
                <motion.a 
                  href="#contact" 
                  className="btn-ghost no-underline magnetic-button ripple btn-animated focus-glow"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Contact
                </motion.a>
              </motion.div>

              {/* Trust Items */}
              <motion.ul 
                variants={staggerContainer}
                className="hero-trust mt-7 flex flex-wrap gap-2.5 list-none p-0 m-0 justify-center md:justify-start"
              >
                {trustItems.map((item, i) => (
                  <TrustChip key={item} item={item} index={i} fastMode={isFastScroll} viewportConfig={viewportConfig} />
                ))}
              </motion.ul>

              <motion.p 
                variants={staggerItem}
                className="hero-scroll-note mt-6 text-xs text-zinc-500 flex items-center gap-2 scroll-indicator justify-center md:justify-start"
              >
                <span className="inline-block w-2 h-2 rounded-full bg-accent" />
                Scroll to explore
              </motion.p>
            </div>
          </motion.div>
        </section>

        {/* About Section */}
        <AnimatedSection id="about" className="section-reveal section-shell section-panel section-surface-a section-accent-cool section-accent-cyan section-space px-4 max-w-5xl mx-auto" fastMode={isFastScroll} viewportConfig={viewportConfig}>
          <motion.h2 
            className="heading-highlight font-display section-title text-2xl sm:text-3xl font-semibold mb-7 tracking-tight section-title-interactive inline-flex items-center gap-4"
            variants={staggerItem}
          >
            <span className="section-header-badge">
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
            </span>
            <WordsReveal text="About Me" fastMode={isFastScroll} />
          </motion.h2>
          
          {/* Stats Grid using Counter component */}
          <div className="stats-grid grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <FadeIn delay={0.1} fastMode={isFastScroll}>
              <GradientBorder className="stat-card stat-card-section-about stat-card-glow p-4 rounded-xl" style={{ '--stat-glow-rgb': '34, 211, 238' }}>
                <Counter end={3} suffix="+" className="text-3xl font-bold stat-value" style={{ color: '#22d3ee' }} fastMode={isFastScroll} />
                <p className="text-sm text-zinc-400 mt-1">Years Learning</p>
              </GradientBorder>
            </FadeIn>
            <FadeIn delay={0.15} fastMode={isFastScroll}>
              <GradientBorder className="stat-card stat-card-section-about stat-card-glow p-4 rounded-xl" style={{ '--stat-glow-rgb': '34, 211, 238' }}>
                <Counter end={3} suffix="+" className="text-3xl font-bold stat-value" style={{ color: '#22d3ee' }} fastMode={isFastScroll} />
                <p className="text-sm text-zinc-400 mt-1">Projects Built</p>
              </GradientBorder>
            </FadeIn>
            <FadeIn delay={0.2} fastMode={isFastScroll}>
              <GradientBorder className="stat-card stat-card-section-about stat-card-glow p-4 rounded-xl" style={{ '--stat-glow-rgb': '34, 211, 238' }}>
                <Counter end={7} suffix="+" className="text-3xl font-bold stat-value" style={{ color: '#22d3ee' }} fastMode={isFastScroll} />
                <p className="text-sm text-zinc-400 mt-1">Certifications</p>
              </GradientBorder>
            </FadeIn>
            <FadeIn delay={0.25} fastMode={isFastScroll}>
              <GradientBorder className="stat-card stat-card-section-about stat-card-glow p-4 rounded-xl" style={{ '--stat-glow-rgb': '34, 211, 238' }}>
                <span className="text-3xl font-bold stat-value" style={{ color: '#22d3ee' }}>DS</span>
                <p className="text-sm text-zinc-400 mt-1">Data Science Focus</p>
              </GradientBorder>
            </FadeIn>
          </div>
          
          <div className="max-w-3xl">
            <motion.div 
              variants={staggerItem}
              className="text-interactive text-muted text-base leading-relaxed copy-measure mb-6"
            >
              <FadeIn delay={0.05} direction="up" fastMode={isFastScroll}>
                <p className="mb-4">I am a B.Tech CSE student at SRM University Amaravati (Graduation 2026), focused on Data Science. I enjoy turning business questions into data problems that can be analyzed, modeled, and measured.</p>
              </FadeIn>
              
              <FadeIn delay={0.1} direction="up" fastMode={isFastScroll}>
                <p className="mb-4">My stack includes Python, SQL, scikit-learn, TensorFlow, OpenCV, MongoDB, and Databricks fundamentals. I work on data preprocessing, feature engineering, ETL-ready analytics workflows, and model evaluation.</p>
              </FadeIn>
              
              <FadeIn delay={0.15} direction="up" fastMode={isFastScroll}>
                <p className="mb-4">My experience also strengthened collaboration skills: stakeholder communication through social impact projects and cross-cultural communication through Japanese language practice (JLPT N4).</p>
              </FadeIn>
              
              <FadeIn delay={0.2} direction="up" fastMode={isFastScroll}>
                <p>I align with teams that value proactive ownership, respectful communication, and continuous learning to deliver data-driven outcomes.</p>
              </FadeIn>
            </motion.div>
            <motion.div 
              variants={staggerItem}
              className="about-meta-strip flex flex-wrap gap-4 text-sm text-zinc-400"
            >
              <span className="text-interactive px-2 py-1 rounded hover:text-accent hover:bg-accent/10 transition-colors">{SITE_PROFILE.university}</span>
              <span className="text-border">·</span>
              <span className="text-interactive px-2 py-1 rounded hover:text-accent hover:bg-accent/10 transition-colors">{SITE_PROFILE.graduation}</span>
              <span className="text-border">·</span>
              <span className="text-interactive px-2 py-1 rounded hover:text-accent hover:bg-accent/10 transition-colors">{SITE_PROFILE.location}</span>
            </motion.div>
          </div>
        </AnimatedSection>

        {/* Experience Section */}
        <AnimatedSection id="experience" className="section-reveal section-shell section-panel section-surface-b section-accent-warm section-accent-amber section-space px-4 max-w-5xl mx-auto" fastMode={isFastScroll} viewportConfig={viewportConfig}>
          <motion.h2 
            className="heading-highlight font-display section-title text-2xl sm:text-3xl font-semibold mb-7 tracking-tight section-title-interactive inline-flex items-center gap-4"
            variants={staggerItem}
          >
            <span className="section-header-badge">
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></svg>
            </span>
            <WordsReveal text="Experience" fastMode={isFastScroll} />
          </motion.h2>
          <div className="experience-timeline">
            {experienceItems.map((item, i) => (
              <AnimatedCard key={item.role} delay={i * 0.08} fastMode={isFastScroll} viewportConfig={viewportConfig}>
                <article className="experience-entry">
                  <span className="experience-dot" aria-hidden />
                  <motion.div 
                    className="exp-card-interactive experience-card p-7 rounded-xl border border-border transition-all duration-300 hover:bg-bg-card-hover card-lift-enhanced card-section-experience"
                    whileHover={{ scale: 1.01 }}
                  >
                    <div className="experience-head">
                      <span className="experience-date">{item.date}</span>
                      <span className="experience-step">{String(i + 1).padStart(2, '0')}</span>
                    </div>
                    <h3 className="heading-inline text-lg font-semibold text-zinc-50 mb-0.5">{item.role}</h3>
                    <p className="text-sm text-muted mb-3">{item.org}</p>
                    <p className="text-interactive text-muted text-sm leading-relaxed copy-measure mb-4">{item.desc}</p>
                    <ul className="flex flex-wrap gap-1.5 list-none p-0 m-0">
                      {item.tags.map((tag) => (
                        <TechTag key={tag} tag={tag} />
                      ))}
                    </ul>
                  </motion.div>
                </article>
              </AnimatedCard>
            ))}
          </div>
        </AnimatedSection>

        {/* Projects Section */}
        <AnimatedSection id="projects" className="section-reveal section-shell section-panel section-surface-a section-accent-cool section-accent-emerald section-space px-4 max-w-5xl mx-auto" fastMode={isFastScroll} viewportConfig={viewportConfig}>
          <motion.h2 
            className="heading-highlight font-display section-title text-2xl sm:text-3xl font-semibold mb-7 tracking-tight section-title-interactive inline-flex items-center gap-4"
            variants={staggerItem}
          >
            <span className="section-header-badge">
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" /></svg>
            </span>
            <WordsReveal text="Projects" fastMode={isFastScroll} />
          </motion.h2>
          <motion.div variants={staggerItem}>
            <TextReveal className="text-sm text-zinc-400 mb-6" as="div" delay={0.02} fastMode={isFastScroll}>
              Featured Data Science case study first, followed by forecasting and NLP project work.
            </TextReveal>
          </motion.div>
          <div className="flex flex-col gap-6">
            {projectItems.map((project, i) => {
              const isFeatured = i === 0;
              return (
                <AnimatedCard key={project.title} delay={i * 0.1} fastMode={isFastScroll} viewportConfig={viewportConfig}>
                  <article 
                    className={`case-card exp-card-interactive rounded-2xl border border-border transition-all duration-300 hover:bg-bg-card-hover card-hover-lift gradient-border card-section-projects ${
                      isFeatured ? 'case-card-featured case-card-featured-shell p-5 sm:p-7' : 'case-card-secondary p-4 sm:p-6'
                    }`}
                  >
                    <div className={`case-card-grid grid gap-5 ${isFeatured ? 'lg:grid-cols-[300px_minmax(0,1fr)]' : 'md:grid-cols-[240px_minmax(0,1fr)]'}`}>
                      <div className="case-thumbnail">
                        {isFeatured && <span className="case-feature-flag">Featured</span>}
                        <motion.img
                          src={project.media.src}
                          alt={project.media.alt}
                          loading="lazy"
                          decoding="async"
                          className="case-thumbnail-media"
                          whileHover={{ scale: 1.05 }}
                          transition={{ duration: 0.3 }}
                        />
                        <div className="case-thumbnail-overlay" aria-hidden />
                        <div className="case-thumbnail-noise" aria-hidden />
                        <div className={`case-thumbnail-tint ${project.thumbnailVariant}`} aria-hidden />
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
                        <ul className="flex flex-wrap gap-1.5 list-none p-0 m-0 mb-1">
                          {project.tags.map((tag) => (
                            <TechTag key={tag} tag={tag} />
                          ))}
                        </ul>
                      </div>
                    </div>
                  </article>
                </AnimatedCard>
              );
            })}
          </div>
        </AnimatedSection>

        {/* Technologies Section */}
        <AnimatedSection id="technologies" className="section-reveal section-shell section-panel section-surface-b section-accent-warm section-accent-violet section-space px-4 max-w-5xl mx-auto" fastMode={isFastScroll} viewportConfig={viewportConfig}>
          <motion.h2 
            className="heading-highlight font-display section-title text-2xl sm:text-3xl font-semibold mb-7 tracking-tight section-title-interactive inline-flex items-center gap-4"
            variants={staggerItem}
          >
            <span className="section-header-badge">
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="4" y="4" width="16" height="16" rx="2" /><path d="M9 9h6v6H9z" /></svg>
            </span>
            <WordsReveal text="Technologies" fastMode={isFastScroll} />
          </motion.h2>
          <div className="tech-group-grid mb-10">
            {technologyGroups.map((group, groupIndex) => (
              <AnimatedCard key={group.title} delay={groupIndex * 0.08} fastMode={isFastScroll} viewportConfig={viewportConfig}>
                <article className="tech-showcase tech-showcase-group card-section-technologies">
                  <h3 className="tech-group-title">{group.title}</h3>
                  <ul className="tech-showcase-grid tech-showcase-grid-group list-none p-0 m-0">
                    {group.items.map((tech, techIndex) => (
                      <motion.li
                        key={tech}
                        className="tech-showcase-item tech-showcase-item-compact"
                        tabIndex={0}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={viewportConfig}
                        transition={{ delay: isFastScroll ? 0 : Math.min(techIndex * 0.03, 0.12), duration: isFastScroll ? 0.2 : 0.28, ease: MOTION_EASE }}
                        whileHover={{ scale: 1.02, y: -2 }}
                      >
                        <TechIcon name={tech} className="w-6 h-6 shrink-0" />
                        <span className="tech-showcase-name">{tech}</span>
                      </motion.li>
                    ))}
                  </ul>
                </article>
              </AnimatedCard>
            ))}
          </div>
          <AnimatedCard fastMode={isFastScroll} viewportConfig={viewportConfig}>
            <div className="certifications-block rounded-2xl border-2 p-6 sm:p-8 card-section-technologies">
              <h3 className="certifications-heading flex items-center gap-2 text-lg font-semibold text-zinc-50 mb-5">
                <svg className="w-5 h-5 text-accent shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                  <path d="M12 15v2m-6 4h12a2 2 0 0 0 2-2v-6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2zm10-10V7a4 4 0 0 0-8 0v4h8z" />
                </svg>
                Certifications
              </h3>
              <div className="certifications-summary mb-5">
                <span className="cert-summary-chip">{totalCertificationsLabel}</span>
                <span className="cert-summary-chip">Data Science · ETL · ML · Cloud</span>
              </div>
              <ul className="certifications-grid list-none p-0 m-0 text-sm">
                {certifications.map((cert, i) => (
                  <motion.li
                    key={cert}
                    className="cert-item cert-item-spotlight"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={viewportConfig}
                    transition={{ delay: isFastScroll ? 0 : Math.min(i * 0.03, 0.14), duration: isFastScroll ? 0.2 : 0.28, ease: MOTION_EASE }}
                    whileHover={{ scale: 1.02, x: 5 }}
                  >
                    <span className="cert-index" aria-hidden>{String(i + 1).padStart(2, '0')}</span>
                    <span className="cert-item-label">
                      <span className="cert-dot w-1.5 h-1.5 rounded-full bg-accent shrink-0" aria-hidden />
                      {cert}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </AnimatedCard>
        </AnimatedSection>

        {/* Contact Section */}
        <AnimatedSection id="contact" className="section-reveal section-shell section-panel section-surface-a section-accent-cool section-accent-fuchsia section-space px-4 max-w-5xl mx-auto text-center" fastMode={isFastScroll} viewportConfig={viewportConfig}>
          <motion.h2 
            className="heading-highlight font-display section-title text-2xl sm:text-3xl font-semibold mb-7 tracking-tight section-title-interactive inline-flex items-center gap-4 justify-center"
            variants={staggerItem}
          >
            <span className="section-header-badge">
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /><path d="m3 7 9 6 9-6" /></svg>
            </span>
            <WordsReveal text="Get in Touch" fastMode={isFastScroll} />
          </motion.h2>
          <AnimatedCard fastMode={isFastScroll} viewportConfig={viewportConfig}>
            <div className="contact-panel max-w-3xl mx-auto card-section-contact">
              <TextReveal className="text-interactive text-muted copy-measure mx-auto mb-2 leading-relaxed" as="div" fastMode={isFastScroll}>
                Open to Data Scientist opportunities, internships, and global collaboration. Reach out via email or connect on LinkedIn.
              </TextReveal>
              <div className="contact-action-grid mt-6">
                <motion.a
                  href={`mailto:${SITE_PROFILE.email}`}
                  className="contact-link-interactive contact-action-btn btn-secondary inline-flex items-center gap-2 no-underline [&>svg]:shrink-0 [&>svg]:transition-transform [&>svg]:duration-300 hover:[&>svg]:scale-110"
                  aria-label="Email"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <rect width="20" height="16" x="2" y="4" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                  <span>{SITE_PROFILE.email}</span>
                </motion.a>
                <CopyEmailButton email={SITE_PROFILE.email} className="contact-action-btn" />
                <motion.a
                  href={SITE_PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-link-interactive contact-action-btn btn-secondary inline-flex items-center gap-2 no-underline [&>svg]:shrink-0 [&>svg]:transition-transform [&>svg]:duration-300 hover:[&>svg]:scale-110"
                  aria-label="LinkedIn"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                  <span>LinkedIn</span>
                </motion.a>
                <motion.a
                  href={SITE_PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-link-interactive contact-action-btn btn-secondary inline-flex items-center gap-2 no-underline [&>svg]:shrink-0 [&>svg]:transition-transform [&>svg]:duration-300 hover:[&>svg]:scale-110"
                  aria-label="GitHub"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                  </svg>
                  <span>GitHub</span>
                </motion.a>
              </div>
            </div>
          </AnimatedCard>
        </AnimatedSection>
      </main>

      <div className="footer-minimal-divider" aria-hidden="true">
        <span className="footer-minimal-divider-dot" />
      </div>

      {/* Footer */}
      <footer className="relative z-10 border-t border-border py-10 px-4">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-5">
          <div className="text-left">
            <p className="text-sm text-zinc-400 m-0">
              {SITE_PROFILE.name} · B.Tech CSE · Data Science Focus · SRM University Amaravati · 2026
            </p>
            <p className="text-xs text-zinc-400 mt-1 mb-0">
              Open to Data Scientist opportunities · {SITE_PROFILE.location} · {SITE_PROFILE.timezone}
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <a href="#projects" className="btn-ghost no-underline text-sm">
              Projects
            </a>
            <a href="#contact" className="btn-ghost no-underline text-sm">
              Contact
            </a>
            <a href={`mailto:${SITE_PROFILE.email}`} className="btn-ghost no-underline text-sm">
              Email
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
