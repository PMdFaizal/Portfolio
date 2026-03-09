'use client';

import { useEffect, useState, useRef } from 'react';
import { motion, useAnimation, useInView, useReducedMotion } from 'framer-motion';

const DEFAULT_VIEWPORT = {
  once: true,
  amount: 0.06,
  margin: '0px 0px -12% 0px',
};
const FAST_VIEWPORT = {
  amount: 0.025,
  margin: '0px 0px -6% 0px',
};

const DEFAULT_EASE = [0.22, 1, 0.36, 1];

function clampDelay(delay, max = 0.18) {
  return Math.min(Math.max(delay, 0), max);
}

function getViewportSettings({ once = true, fastMode = false } = {}) {
  return {
    once,
    amount: fastMode ? FAST_VIEWPORT.amount : DEFAULT_VIEWPORT.amount,
    margin: fastMode ? FAST_VIEWPORT.margin : DEFAULT_VIEWPORT.margin,
  };
}

/**
 * Animated wrapper component that reveals content when scrolled into view
 */
export function FadeIn({ 
  children, 
  direction = 'up', 
  delay = 0, 
  duration = 0.25,
  distance = 25,
  once = true,
  fastMode = false,
  className = ''
}) {
  const viewport = getViewportSettings({ once, fastMode });
  const revealDuration = fastMode ? Math.min(duration, 0.2) : duration;
  const revealDistance = fastMode ? Math.min(distance, 14) : distance;
  const directions = {
    up: { y: revealDistance },
    down: { y: -revealDistance },
    left: { x: revealDistance },
    right: { x: -revealDistance },
    none: {}
  };

  return (
    <motion.div
      initial={{ opacity: 0, ...directions[direction] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={viewport}
      transition={{ duration: revealDuration, delay: clampDelay(delay, fastMode ? 0.12 : 0.18), ease: DEFAULT_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Staggered fade-in for lists
 */
export function StaggerFadeIn({ 
  children, 
  delayBetween = 0.03,
  staggerDelay = 0,
  duration = 0.25,
  once = true,
  fastMode = false,
  className = ''
}) {
  const viewport = getViewportSettings({ once, fastMode });
  const childStep = fastMode ? Math.min(delayBetween, 0.015) : Math.min(delayBetween, 0.04);
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      variants={{
        hidden: {},
        visible: { 
          transition: { 
            staggerChildren: childStep,
            delayChildren: clampDelay(staggerDelay, fastMode ? 0.1 : 0.18),
          } 
        }
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Individual stagger item
 */
export function StaggerItem({ 
  children, 
  direction = 'up',
  distance = 15,
  duration = 0.25,
  className = '' 
}) {
  const directions = {
    up: { y: distance },
    down: { y: -distance },
    left: { x: distance },
    right: { x: -distance },
    none: {}
  };

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, ...directions[direction] },
        visible: { opacity: 1, x: 0, y: 0, transition: { duration, ease: DEFAULT_EASE } }
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Scale in animation
 */
export function ScaleIn({ 
  children, 
  delay = 0, 
  duration = 0.25,
  scale = 0.92,
  once = true,
  fastMode = false,
  className = ''
}) {
  const viewport = getViewportSettings({ once, fastMode });
  const revealDuration = fastMode ? Math.min(duration, 0.2) : duration;
  return (
    <motion.div
      initial={{ opacity: 0, scale }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={viewport}
      transition={{ duration: revealDuration, delay: clampDelay(delay, fastMode ? 0.12 : 0.18), ease: DEFAULT_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Slide in from sides
 */
export function SlideIn({ 
  children, 
  direction = 'left',
  delay = 0,
  duration = 0.3,
  distance = 40,
  once = true,
  fastMode = false,
  className = ''
}) {
  const viewport = getViewportSettings({ once, fastMode });
  const revealDuration = fastMode ? Math.min(duration, 0.22) : duration;
  const revealDistance = fastMode ? Math.min(distance, 24) : distance;
  const getInitial = () => {
    switch (direction) {
      case 'left': return { x: -revealDistance };
      case 'right': return { x: revealDistance };
      case 'up': return { y: -revealDistance };
      case 'down': return { y: revealDistance };
      default: return {};
    }
  };

  return (
    <motion.div
      initial={getInitial()}
      whileInView={{ x: 0, y: 0 }}
      viewport={viewport}
      transition={{ duration: revealDuration, delay: clampDelay(delay, fastMode ? 0.12 : 0.18), ease: DEFAULT_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Rotate and scale in
 */
export function RotateIn({ 
  children, 
  delay = 0, 
  duration = 0.3,
  rotate = -8,
  once = true,
  fastMode = false,
  className = ''
}) {
  const viewport = getViewportSettings({ once, fastMode });
  const revealDuration = fastMode ? Math.min(duration, 0.22) : duration;
  const revealRotate = fastMode ? Math.sign(rotate || -1) * Math.min(Math.abs(rotate), 4) : rotate;
  return (
    <motion.div
      initial={{ opacity: 0, rotate: revealRotate, scale: 0.92 }}
      whileInView={{ opacity: 1, rotate: 0, scale: 1 }}
      viewport={viewport}
      transition={{ duration: revealDuration, delay: clampDelay(delay, fastMode ? 0.12 : 0.18), ease: DEFAULT_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Counter animation component - optimized for fast scroll
 */
export function Counter({ 
  end, 
  duration = 1.2, 
  suffix = '',
  prefix = '',
  className = '',
  style = {},
  fastMode = false,
  ...rest
}) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, getViewportSettings({ fastMode }));
  const runDuration = fastMode ? Math.max(duration * 0.7, 0.6) : duration;

  useEffect(() => {
    if (!isInView) return;

    let frameId = null;
    let startTime;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (runDuration * 1000), 1);
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(easedProgress * end));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };
    frameId = requestAnimationFrame(step);

    return () => {
      if (frameId !== null) {
        cancelAnimationFrame(frameId);
      }
    };
  }, [isInView, end, runDuration]);

  return (
    <span ref={ref} className={className} style={style} {...rest}>
      {prefix}{count}{suffix}
    </span>
  );
}

/**
 * Animated text with word-by-word reveal - optimized for fast scroll
 */
export function WordsReveal({ 
  text, 
  className = '',
  wordDelay = 0.03,
  delay = 0,
  duration = 0.2,
  once = true,
  fastMode = false,
}) {
  const words = String(text).split(' ');
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const isInView = useInView(ref, getViewportSettings({ once, fastMode }));
  const stepDelay = fastMode ? Math.min(wordDelay, 0.015) : wordDelay;
  const wordDuration = reduceMotion ? 0.12 : (fastMode ? Math.min(duration, 0.16) : duration);
  const initialState = reduceMotion
    ? { opacity: 0 }
    : (fastMode ? { opacity: 0, y: 4, filter: 'blur(1px)' } : { opacity: 0, y: 8, filter: 'blur(2px)' });
  
  return (
    <motion.div ref={ref} className={className}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={initialState}
          animate={
            isInView
              ? (reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, filter: 'blur(0px)' })
              : undefined
          }
          transition={{
            delay: reduceMotion ? 0 : clampDelay(delay + i * stepDelay, fastMode ? 0.16 : 0.24),
            duration: wordDuration,
            ease: DEFAULT_EASE,
          }}
          style={{ display: 'inline-block', marginRight: i === words.length - 1 ? 0 : '0.25em' }}
        >
          {word}
        </motion.span>
      ))}
    </motion.div>
  );
}

/**
 * Animated body text reveal with minimal blur + rise
 */
export function TextReveal({
  children,
  className = '',
  delay = 0,
  duration = 0.26,
  once = true,
  fastMode = false,
  as = 'p',
}) {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const isInView = useInView(ref, getViewportSettings({ once, fastMode }));
  const MotionTag = as === 'div' ? motion.div : motion.p;
  const revealDuration = reduceMotion ? 0.12 : (fastMode ? Math.min(duration, 0.18) : duration);
  const initialState = reduceMotion
    ? { opacity: 0 }
    : (fastMode ? { opacity: 0, y: 8, filter: 'blur(2px)' } : { opacity: 0, y: 12, filter: 'blur(4px)' });

  return (
    <MotionTag
      ref={ref}
      className={className}
      initial={initialState}
      animate={
        isInView
          ? (reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, filter: 'blur(0px)' })
          : undefined
      }
      transition={{
        duration: revealDuration,
        delay: reduceMotion ? 0 : clampDelay(delay, fastMode ? 0.12 : 0.2),
        ease: DEFAULT_EASE,
      }}
    >
      {children}
    </MotionTag>
  );
}

/**
 * Animated gradient border
 */
export function GradientBorder({ 
  children, 
  className = '',
  duration = 3,
  style = {},
  ...rest
}) {
  return (
    <motion.div
      className={className}
      style={{
        position: 'relative',
        background: 'var(--bg-elevated)',
        borderRadius: 'inherit',
        ...style,
      }}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.3 }}
      {...rest}
    >
      <motion.div
        style={{
          position: 'absolute',
          inset: -2,
          borderRadius: 'inherit',
          background: `linear-gradient(135deg, var(--accent), var(--violet), var(--accent))`,
          backgroundSize: '300% 300%',
          zIndex: -1,
          opacity: 0.6
        }}
        animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
        transition={{ duration, repeat: Infinity, ease: 'linear' }}
      />
      {children}
    </motion.div>
  );
}

/**
 * Magnetic cursor follower
 */
export function MagneticWrapper({ 
  children, 
  strength = 0.3,
  className = '' 
}) {
  const ref = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const x = (e.clientX - centerX) * strength;
    const y = (e.clientY - centerY) * strength;
    setPosition({ x, y });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Typing cursor effect
 */
export function TypingCursor({ 
  className = '',
  color = 'var(--accent)' 
}) {
  return (
    <motion.span
      className={className}
      style={{ 
        display: 'inline-block',
        width: '2px',
        height: '1em',
        backgroundColor: color,
        marginLeft: '2px'
      }}
      animate={{ opacity: [1, 0] }}
      transition={{ duration: 0.8, repeat: Infinity, repeatType: 'reverse' }}
    />
  );
}

/**
 * Shimmer loading effect
 */
export function Shimmer({ 
  className = '',
  width = '200%',
  duration = 1.5 
}) {
  return (
    <motion.div
      className={className}
      style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)',
        width
      }}
      animate={{ x: ['-100%', '100%'] }}
      transition={{ duration, repeat: Infinity, ease: 'linear' }}
    />
  );
}

/**
 * Pulse ring effect
 */
export function PulseRing({ 
  children, 
  className = '',
  color = 'var(--accent)',
  duration = 2 
}) {
  return (
    <motion.div
      className={className}
      style={{ position: 'relative', display: 'inline-flex' }}
    >
      <motion.div
        style={{
          position: 'absolute',
          inset: -4,
          borderRadius: '50%',
          border: `2px solid ${color}`
        }}
        animate={{ scale: [0.8, 1.5], opacity: [1, 0] }}
        transition={{ duration, repeat: Infinity, ease: 'easeOut' }}
      />
      {children}
    </motion.div>
  );
}

/**
 * In-view indicator hook
 */
export function useInViewAnimation(ref, options = {}) {
  const {
    once = DEFAULT_VIEWPORT.once,
    fastMode = false,
    amount,
    margin,
    ...restOptions
  } = options;
  const isInView = useInView(ref, {
    ...getViewportSettings({ once, fastMode }),
    ...(typeof amount === 'number' ? { amount } : {}),
    ...(margin ? { margin } : {}),
    ...restOptions,
  });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) {
      controls.start('visible');
    }
  }, [isInView, controls]);

  return { isInView, controls };
}

/**
 * Scroll progress indicator
 */
export function ScrollProgress({ 
  className = '',
  color = 'var(--accent)' 
}) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = (scrollTop / docHeight) * 100;
      setProgress(scrollPercent);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={`scroll-progress-container ${className}`}>
      <motion.div
        className="scroll-progress-fill"
        style={{ 
          height: '3px', 
          background: color,
          position: 'fixed',
          top: 0,
          left: 0,
          zIndex: 1000
        }}
        initial={{ width: 0 }}
        animate={{ width: `${progress}%` }}
        transition={{ ease: 'easeOut' }}
      />
    </div>
  );
}

/**
 * Intersection observer wrapper
 */
export function InView({ 
  children, 
  className = '',
  onInView,
  threshold = 0.1,
  once = true,
  fastMode = false,
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { ...getViewportSettings({ once, fastMode }), amount: threshold });

  useEffect(() => {
    if (isInView && onInView) {
      onInView();
    }
  }, [isInView, onInView]);

  return (
    <div ref={ref} className={className}>
      {typeof children === 'function' ? children(isInView) : children}
    </div>
  );
}

// Re-export everything
const FramerAnimations = {
  FadeIn,
  StaggerFadeIn,
  StaggerItem,
  ScaleIn,
  SlideIn,
  RotateIn,
  Counter,
  WordsReveal,
  TextReveal,
  GradientBorder,
  MagneticWrapper,
  TypingCursor,
  Shimmer,
  PulseRing,
  useInViewAnimation,
  ScrollProgress,
  InView
};

export default FramerAnimations;
