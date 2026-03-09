'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLanguage } from '@/components/LanguageContext';

export default function CopyEmailButton({ email, className = '' }) {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 1400);
    return () => clearTimeout(t);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      // Fallback
      const input = document.createElement('input');
      input.value = email;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
    }
  };

  return (
    <motion.button
      type="button"
      onClick={copy}
      className={`btn-secondary inline-flex items-center gap-2 ${className}`.trim()}
      whileHover={{
        scale: 1.02,
        transition: { type: 'spring', stiffness: 220, damping: 24, mass: 0.8 },
      }}
      whileTap={{
        scale: 0.98,
        transition: { type: 'spring', stiffness: 220, damping: 24, mass: 0.8 },
      }}
      aria-label={t.contact.copyEmail}
    >
      <span className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-accent/10 border border-accent/20 text-accent">
        {copied ? '✓' : '⧉'}
      </span>
      <span className="relative">
        <AnimatePresence mode="wait" initial={false}>
          {copied ? (
            <motion.span
              key="copied"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
            >
              {t.contact.copied}
            </motion.span>
          ) : (
            <motion.span
              key="copy"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
            >
              {t.contact.copyEmail}
            </motion.span>
          )}
        </AnimatePresence>
      </span>
    </motion.button>
  );
}
