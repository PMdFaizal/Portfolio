'use client';

import { useEffect } from 'react';

export default function ScrollAnimations() {
  useEffect(() => {
    let ctx;
    let mm;
    let cleanup = () => {};

    const reduceMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion) return;

    (async () => {
      const gsapModule = await import('gsap');
      const scrollTriggerModule = await import('gsap/ScrollTrigger');

      const gsap = gsapModule.gsap || gsapModule.default || gsapModule;
      const ScrollTrigger = scrollTriggerModule.ScrollTrigger || scrollTriggerModule.default;

      gsap.registerPlugin(ScrollTrigger);

      // If Lenis is present, keep ScrollTrigger in sync.
      const lenis = window.__lenis;
      if (lenis?.on) {
        lenis.on('scroll', ScrollTrigger.update);
      }

      mm = gsap.matchMedia();
      ctx = gsap.context(() => {
        const sections = gsap.utils.toArray('.section-reveal');

        sections.forEach((el) => {
          const heading = el.querySelector('.section-title-interactive');
          const revealItems = el.querySelectorAll(
            '.reveal-item, .exp-card-interactive, .case-card, .tech-card, .cert-item, .contact-link-interactive, .btn-primary, .btn-secondary, .btn-ghost, .trust-chip'
          );

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: el,
              start: 'top 82%',
              toggleActions: 'play none none reverse',
            },
          });

          if (heading) {
            tl.fromTo(
              heading,
              { y: 16, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.65, ease: 'power2.out' }
            );
          }

          if (revealItems.length) {
            tl.fromTo(
              revealItems,
              { y: 14, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.78,
                ease: 'power3.out',
                stagger: 0.06,
              },
              heading ? '-=0.22' : 0
            );
          }
        });
      });

      cleanup = () => {
        ctx?.revert();
        mm?.revert();
        if (lenis?.off) lenis.off('scroll', ScrollTrigger.update);
        ScrollTrigger?.killAll?.();
      };
    })();

    return () => cleanup();
  }, []);

  return null;
}
