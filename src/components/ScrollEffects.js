'use client';

import { useEffect, useState, useCallback, useRef } from 'react';
import { useLanguage } from '@/components/LanguageContext';
import { SITE_PROFILE } from '@/data/portfolio';

const NAV_SCROLL_THRESHOLD = 24;
const BACK_TO_TOP_THRESHOLD = 500;
const NAV_SECTION_IDS = ['about', 'experience', 'projects', 'technologies', 'contact'];

export default function ScrollEffects() {
  const { t } = useLanguage();
  const [isNavScrolled, setIsNavScrolled] = useState(false);
  const [backToTopVisible, setBackToTopVisible] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [navOpen, setNavOpen] = useState(false);
  const progressBarRef = useRef(null);
  const scrollRafRef = useRef(null);

  // Fallback translations if t is not ready
  const translations = t || {
    nav: {
      about: 'About',
      experience: 'Experience',
      projects: 'Projects',
      technologies: 'Technologies',
      contact: 'Contact',
      toggleMenu: 'Toggle menu',
      closeMenu: 'Close menu',
      backToTop: 'Back to top'
    }
  };

  const smoothTo = useCallback((href) => {
    if (typeof window === 'undefined' || typeof href !== 'string' || !href.startsWith('#')) return false;

    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return true;
    }

    return false;
  }, []);

  const updateScrollUi = useCallback(() => {
    scrollRafRef.current = null;
    const scrollTop = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const progress = maxScroll > 0 ? Math.min(scrollTop / maxScroll, 1) : 0;

    if (progressBarRef.current) {
      progressBarRef.current.style.transform = `scaleX(${progress})`;
    }

    setIsNavScrolled((prev) => {
      const next = scrollTop > NAV_SCROLL_THRESHOLD;
      return prev === next ? prev : next;
    });

    setBackToTopVisible((prev) => {
      const next = scrollTop > BACK_TO_TOP_THRESHOLD;
      return prev === next ? prev : next;
    });
  }, []);

  const scheduleScrollUiUpdate = useCallback(() => {
    if (scrollRafRef.current !== null) return;
    scrollRafRef.current = requestAnimationFrame(updateScrollUi);
  }, [updateScrollUi]);

  useEffect(() => {
    window.addEventListener('scroll', scheduleScrollUiUpdate, { passive: true });
    window.addEventListener('resize', scheduleScrollUiUpdate, { passive: true });
    scheduleScrollUiUpdate();

    return () => {
      window.removeEventListener('scroll', scheduleScrollUiUpdate);
      window.removeEventListener('resize', scheduleScrollUiUpdate);
      if (scrollRafRef.current !== null) {
        cancelAnimationFrame(scrollRafRef.current);
      }
    };
  }, [scheduleScrollUiUpdate]);

  useEffect(() => {
    const sections = NAV_SECTION_IDS
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    if (sections.length === 0) return;

    if (typeof window.IntersectionObserver === 'undefined') {
      const fallbackHandler = () => {
        const currentY = window.scrollY + 180;
        let currentId = '';
        for (const section of sections) {
          if (currentY >= section.offsetTop) currentId = section.id;
        }
        setActiveSection((prev) => (prev === currentId ? prev : currentId));
      };

      window.addEventListener('scroll', fallbackHandler, { passive: true });
      fallbackHandler();

      return () => window.removeEventListener('scroll', fallbackHandler);
    }

    const visibleRatios = new Map();
    let commitRaf = null;

    const commitActiveSection = () => {
      commitRaf = null;
      let nextActive = '';
      let bestRatio = 0;

      for (const id of NAV_SECTION_IDS) {
        const ratio = visibleRatios.get(id) || 0;
        if (ratio > bestRatio) {
          bestRatio = ratio;
          nextActive = id;
        }
      }

      if (!nextActive) {
        const scanLine = window.scrollY + 180;
        for (const section of sections) {
          if (scanLine >= section.offsetTop) nextActive = section.id;
        }
      }

      setActiveSection((prev) => (prev === nextActive ? prev : nextActive));
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibleRatios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        }

        if (commitRaf !== null) {
          cancelAnimationFrame(commitRaf);
        }
        commitRaf = requestAnimationFrame(commitActiveSection);
      },
      {
        root: null,
        rootMargin: '-35% 0px -45% 0px',
        threshold: [0, 0.15, 0.3, 0.5, 0.75, 1],
      }
    );

    for (const section of sections) {
      observer.observe(section);
    }
    commitActiveSection();

    return () => {
      observer.disconnect();
      if (commitRaf !== null) {
        cancelAnimationFrame(commitRaf);
      }
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setNavOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = navOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [navOpen]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) {
        setNavOpen(false);
      }
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const navLinks = [
    { href: '#about', label: translations.nav.about },
    { href: '#experience', label: translations.nav.experience },
    { href: '#projects', label: translations.nav.projects },
    { href: '#technologies', label: translations.nav.technologies },
    { href: '#contact', label: translations.nav.contact, cta: true },
  ];

  return (
    <>
      <header className={`nav-bar fixed top-0 left-0 right-0 z-[90] ${isNavScrolled ? 'nav-bar-scrolled' : ''}`}>
        <div className="nav-progress absolute top-0 left-0 right-0 h-[3px] overflow-hidden bg-border/80">
          <span
            ref={progressBarRef}
            className="scroll-progress-bar block h-full w-full origin-left bg-accent shadow-[0_0_10px_rgba(40,215,197,0.52)]"
          />
        </div>
        <nav className="relative z-[90] max-w-5xl mx-auto px-4 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <a
              href="#hero"
              className="nav-logo font-display font-semibold text-lg no-underline transition-all duration-300 hover:scale-105"
              onClick={(e) => {
                if (smoothTo('#hero')) e.preventDefault();
              }}
            >
              {SITE_PROFILE.name}
            </a>
          </div>
          <ul className="hidden md:flex gap-1 list-none m-0 p-0">
            {navLinks.map(({ href, label, cta }) => {
              const isActive = activeSection === href.slice(1);
              return (
                <li key={href}>
                  <a
                    href={href}
                    className={`nav-link text-sm font-medium no-underline px-4 py-2 rounded-lg transition-all duration-300 ${
                      cta ? 'nav-contact-pill' : ''
                    } ${
                      isActive
                        ? 'nav-link-active nav-link-active-indicator text-bg bg-accent shadow-[0_0_20px_rgba(40,215,197,0.42)]'
                        : cta
                        ? 'text-accent border border-accent/40 hover:text-accent-light hover:border-accent hover:bg-accent/12 hover:shadow-[0_0_15px_rgba(40,215,197,0.2)]'
                        : 'text-zinc-400 hover:text-accent hover:bg-accent/10 hover:shadow-[0_0_15px_rgba(40,215,197,0.18)]'
                    }`}
                    onClick={(e) => {
                      if (smoothTo(href)) e.preventDefault();
                    }}
                  >
                    {label}
                  </a>
                </li>
              );
            })}
          </ul>
          <button
            type="button"
            className="nav-toggle md:hidden relative z-[95] flex flex-col gap-1.5 bg-transparent border-0 cursor-pointer p-2.5 rounded-lg hover:bg-accent/10 transition-colors duration-200"
            aria-label={translations.nav.toggleMenu}
            aria-expanded={navOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setNavOpen((prev) => !prev)}
          >
            <span className={`w-5 h-0.5 bg-zinc-50 block transition-all duration-300 ${navOpen ? 'rotate-45 translate-y-1' : ''}`} />
            <span className={`w-5 h-0.5 bg-zinc-50 block transition-all duration-300 ${navOpen ? 'opacity-0' : ''}`} />
            <span className={`w-5 h-0.5 bg-zinc-50 block transition-all duration-300 ${navOpen ? '-rotate-45 -translate-y-1' : ''}`} />
          </button>
        </nav>
        <div
          id="mobile-nav-drawer"
          aria-hidden={!navOpen}
          className={`nav-drawer md:hidden fixed top-0 right-0 bottom-0 h-[100dvh] w-[84vw] max-w-[340px] flex flex-col items-stretch gap-2 pt-[5.5rem] px-4 pb-8 transition-transform duration-300 ease-out z-[80] border-l border-accent/30 bg-[#090b10]/98 shadow-[-24px_0_60px_rgba(0,0,0,0.55)] ${
            navOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          {navLinks.map(({ href, label, cta }) => {
            const isActive = activeSection === href.slice(1);
            return (
              <a
                key={href}
                href={href}
                className={`nav-drawer-link block w-full text-left text-[1.02rem] font-medium no-underline py-3 px-4 rounded-xl transition-all duration-200 ${
                  isActive
                    ? 'nav-drawer-active text-zinc-50 bg-accent/20 border border-accent/45 shadow-[0_0_0_1px_rgba(40,215,197,0.15)]'
                    : cta
                    ? 'nav-drawer-pill text-accent-light border border-accent/35 bg-accent/10 hover:text-zinc-50 hover:bg-accent/16'
                    : 'text-zinc-200 border border-white/10 bg-white/[0.03] hover:text-zinc-50 hover:border-accent/35 hover:bg-accent/12'
                }`}
                onClick={(e) => {
                  setNavOpen(false);
                  if (smoothTo(href)) e.preventDefault();
                }}
              >
                {label}
              </a>
            );
          })}
        </div>
        {navOpen && (
          <button
            type="button"
            className="nav-overlay md:hidden fixed inset-0 bg-black/72 z-[70]"
            aria-label={translations.nav.closeMenu}
            onClick={() => setNavOpen(false)}
          />
        )}
      </header>

      <a
        href="#hero"
        className={`back-to-top fixed bottom-8 right-6 z-40 w-11 h-11 flex items-center justify-center rounded-full bg-bg-elevated border border-border text-zinc-400 no-underline text-xl opacity-0 invisible -translate-y-2 hover:text-accent hover:border-accent ${
          backToTopVisible ? 'is-visible' : ''
        }`}
        aria-label={translations.nav.backToTop}
        onClick={(e) => {
          if (smoothTo('#hero')) e.preventDefault();
        }}
      >
        ↑
      </a>
    </>
  );
}
