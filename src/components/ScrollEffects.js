'use client';

import { useEffect, useState } from 'react';

export default function ScrollEffects() {
  const [scrollY, setScrollY] = useState(0);
  const [backToTopVisible, setBackToTopVisible] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [navOpen, setNavOpen] = useState(false);

  const smoothTo = (href) => {
    if (typeof window === 'undefined') return;
    const lenis = window.__lenis;
    if (lenis?.scrollTo) {
      // Keep header from covering section titles.
      lenis.scrollTo(href, { offset: -110, duration: 1.05 });
      return true;
    }
    return false;
  };

  useEffect(() => {
    const handleReveal = () => {
      const reveals = document.querySelectorAll('.section-reveal');
      reveals.forEach((el) => {
        const top = el.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        if (top < windowHeight - 60) {
          el.classList.add('revealed');
        }
      });
    };

    const runScrollEffects = (currentY = window.scrollY) => {
      setScrollY(currentY);
      setBackToTopVisible(currentY > 500);

      const sections = document.querySelectorAll('section[id]');
      const headerOffset = 120;
      let current = '';
      sections.forEach((section) => {
        const top = section.offsetTop - headerOffset;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');
        if (id && currentY >= top && currentY < top + height) {
          current = id;
        }
      });
      setActiveSection(current);
      handleReveal();
    };

    const onNativeScroll = () => {
      runScrollEffects(window.scrollY);
    };

    const onLenisScroll = (event) => {
      const currentY =
        typeof event?.animatedScroll === 'number' ? event.animatedScroll : window.scrollY;
      runScrollEffects(currentY);
    };

    window.addEventListener('scroll', onNativeScroll, { passive: true });

    const lenis = window.__lenis;
    if (lenis?.on) {
      lenis.on('scroll', onLenisScroll);
    }

    runScrollEffects(window.scrollY);

    return () => {
      window.removeEventListener('scroll', onNativeScroll);
      if (lenis?.off) {
        lenis.off('scroll', onLenisScroll);
      }
    };
  }, []);

  const docHeight = typeof document !== 'undefined' ? document.documentElement.scrollHeight - (typeof window !== 'undefined' ? window.innerHeight : 0) : 0;
  const progressPct = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;

  const navLinks = [
    { href: '#about', label: 'About' },
    { href: '#experience', label: 'Experience' },
    { href: '#projects', label: 'Projects' },
    { href: '#technologies', label: 'Technologies' },
    { href: '#contact', label: 'Contact', cta: true },
  ];

  return (
    <>
      <header className="nav-bar fixed top-0 left-0 right-0 z-50">
        <div className="nav-progress absolute top-0 left-0 right-0 h-[3px] overflow-hidden bg-border/80">
          <span
            className="scroll-progress-bar block h-full bg-accent shadow-[0_0_10px_rgba(167,139,250,0.5)]"
            style={{ width: `${progressPct}%` }}
          />
        </div>
        <nav className="relative z-10 max-w-4xl mx-auto px-4 py-3.5 flex items-center justify-between">
          <a
            href="#hero"
            className="nav-logo font-display font-semibold text-lg no-underline transition-all duration-300 hover:scale-105"
            onClick={(e) => {
              if (smoothTo('#hero')) e.preventDefault();
            }}
          >
            Faizal
          </a>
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
                        ? 'nav-link-active nav-link-active-indicator text-bg bg-accent shadow-[0_0_20px_rgba(167,139,250,0.4)]'
                        : cta
                        ? 'text-accent border border-accent/40 hover:text-accent-light hover:border-accent hover:bg-accent/12 hover:shadow-[0_0_15px_rgba(167,139,250,0.18)]'
                        : 'text-zinc-400 hover:text-accent hover:bg-accent/10 hover:shadow-[0_0_15px_rgba(167,139,250,0.15)]'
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
            className="nav-toggle md:hidden flex flex-col gap-1.5 bg-transparent border-0 cursor-pointer p-2.5 rounded-lg hover:bg-accent/10 transition-colors duration-200"
            aria-label="Toggle menu"
            onClick={() => setNavOpen(!navOpen)}
          >
            <span className={`w-5 h-0.5 bg-zinc-50 block transition-all duration-300 ${navOpen ? 'rotate-45 translate-y-1' : ''}`} />
            <span className={`w-5 h-0.5 bg-zinc-50 block transition-all duration-300 ${navOpen ? 'opacity-0' : ''}`} />
            <span className={`w-5 h-0.5 bg-zinc-50 block transition-all duration-300 ${navOpen ? '-rotate-45 -translate-y-1' : ''}`} />
          </button>
        </nav>
        <div
          className={`nav-drawer md:hidden fixed top-0 right-0 h-full w-[78%] max-w-[300px] flex flex-col gap-1 py-24 px-5 transition-transform duration-300 ease-out z-10 ${
            navOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          {navLinks.map(({ href, label, cta }) => {
            const isActive = activeSection === href.slice(1);
            return (
              <a
                key={href}
                href={href}
                className={`nav-drawer-link text-base font-medium no-underline py-3 px-4 rounded-xl transition-all duration-200 ${
                  isActive
                    ? 'nav-drawer-active text-accent bg-accent/15 border border-accent/30'
                    : cta
                    ? 'nav-drawer-pill text-accent border border-accent/35 hover:text-accent-light hover:bg-accent/12'
                    : 'text-zinc-400 hover:text-accent hover:bg-accent/10 border border-transparent'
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
            className="nav-overlay md:hidden fixed inset-0 bg-black/50 backdrop-blur-sm z-0"
            aria-label="Close menu"
            onClick={() => setNavOpen(false)}
          />
        )}
      </header>

      <a
        href="#hero"
        className={`back-to-top fixed bottom-8 right-6 z-40 w-11 h-11 flex items-center justify-center rounded-full bg-bg-elevated border border-border text-zinc-400 no-underline text-xl opacity-0 invisible -translate-y-2 hover:text-accent hover:border-accent ${
          backToTopVisible ? 'is-visible' : ''
        }`}
        aria-label="Back to top"
        onClick={(e) => {
          if (smoothTo('#hero')) e.preventDefault();
        }}
      >
        ↑
      </a>
    </>
  );
}
