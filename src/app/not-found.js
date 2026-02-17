'use client';

import { motion } from 'framer-motion';

export default function NotFound() {
  const reduceMotion =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const MotionDiv = reduceMotion ? 'div' : motion.div;

  return (
    <main className="relative z-10 min-h-[80vh] flex items-center justify-center px-4 py-24">
      <MotionDiv
        {...(!reduceMotion
          ? {
              initial: { opacity: 0, y: 14 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.5, ease: [0.25, 1, 0.5, 1] },
            }
          : {})}
        className="max-w-xl w-full rounded-2xl border border-border bg-bg-elevated/80 backdrop-blur-xl p-8 sm:p-10 shadow-card"
      >
        <p className="text-sm font-mono text-zinc-500 mb-2">404</p>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight mb-3 hero-heading">
          Page not found
        </h1>
        <p className="text-zinc-400 leading-relaxed mb-7">
          The link you followed doesn’t exist. Head back to the home section and keep exploring.
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href="/#hero"
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-accent text-bg font-semibold text-sm no-underline hover:bg-accent-light hover:-translate-y-0.5 hover:shadow-accent transition-all duration-300 focus:outline focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-bg"
          >
            Back home
          </a>
          <a
            href="/#projects"
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-bg-card border border-border-muted text-zinc-50 font-semibold text-sm no-underline hover:border-accent hover:text-accent-light hover:-translate-y-0.5 hover:shadow-card-hover transition-all duration-300 focus:outline focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-bg"
          >
            View projects
          </a>
        </div>
      </MotionDiv>
    </main>
  );
}

