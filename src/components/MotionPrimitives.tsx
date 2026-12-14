import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Heart, Sparkles, Star } from 'lucide-react';

/**
 * Reusable scroll-reveal wrapper powered by IntersectionObserver.
 * Triggers once when entering the viewport and respects prefers-reduced-motion.
 */
interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
  threshold?: number;
  onReveal?: () => void;
}

export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  className = '',
  delay = 0,
  yOffset = 20,
  threshold = 0.12,
  onReveal,
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      setIsVisible(true);
      return;
    }

    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry && entry.isIntersecting) {
          setIsVisible(true);
          onReveal?.();
          observer.disconnect();
        }
      },
      { threshold, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [prefersReducedMotion, threshold, onReveal]);

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: yOffset }}
      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: yOffset }}
      transition={{
        duration: 0.5,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/**
 * Staggered headline with gentle word-by-word fade + slide up
 * and subtle Navy Blue -> Mint Green emphasis on specified keywords.
 */
interface StaggeredHeadlineProps {
  words: Array<{ text: string; emphasize?: 'wave' | 'settle' }>;
  className?: string;
}

export const StaggeredHeadline: React.FC<StaggeredHeadlineProps> = ({
  words,
  className = '',
}) => {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return (
      <h1 className={className}>
        {words.map((word, idx) => (
          <React.Fragment key={`${word.text}-${idx}`}>
            <span className={word.emphasize === 'settle' ? 'text-[#2D9B86]' : ''}>
              {word.text}
            </span>
            {idx < words.length - 1 ? ' ' : ''}
          </React.Fragment>
        ))}
      </h1>
    );
  }

  return (
    <h1 className={className}>
      {words.map((word, idx) => {
        const colorKeyframes =
          word.emphasize === 'settle'
            ? ['#173D69', '#55C6B0', '#2D9B86']
            : word.emphasize === 'wave'
            ? ['#173D69', '#2D9B86', '#173D69']
            : '#173D69';

        return (
          <React.Fragment key={`${word.text}-${idx}`}>
            <motion.span
              initial={{ opacity: 0, y: 16 }}
              animate={{
                opacity: 1,
                y: 0,
                color: colorKeyframes,
              }}
              transition={{
                opacity: {
                  duration: 0.45,
                  delay: 0.08 + idx * 0.12,
                  ease: [0.16, 1, 0.3, 1],
                },
                y: {
                  duration: 0.48,
                  delay: 0.08 + idx * 0.12,
                  ease: [0.16, 1, 0.3, 1],
                },
                color: {
                  duration: 1.3,
                  delay: 0.42 + idx * 0.14,
                  ease: 'easeInOut',
                },
              }}
              className="inline-block"
            >
              {word.text}
            </motion.span>
            {idx < words.length - 1 ? ' ' : ''}
          </React.Fragment>
        );
      })}
    </h1>
  );
};

/**
 * Rotating single-line dynamic message with zero layout shift.
 */
interface RotatingPhraseProps {
  phrases: string[];
  intervalMs?: number;
  className?: string;
}

export const RotatingPhrase: React.FC<RotatingPhraseProps> = ({
  phrases,
  intervalMs = 2800,
  className = '',
}) => {
  const [index, setIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || phrases.length <= 1) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % phrases.length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [intervalMs, phrases.length, prefersReducedMotion]);

  if (prefersReducedMotion) {
    return (
      <div className={`h-[52px] sm:h-[36px] flex items-center ${className}`}>
        <p className="font-display font-extrabold text-base sm:text-xl text-[#2D9B86] leading-snug">
          {phrases[0]}
        </p>
      </div>
    );
  }

  return (
    <div
      className={`h-[52px] sm:h-[36px] flex items-center overflow-hidden ${className}`}
      aria-live="polite"
    >
      <AnimatePresence mode="wait">
        <motion.p
          key={phrases[index]}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
          className="font-display font-extrabold text-base sm:text-xl text-[#2D9B86] leading-snug"
        >
          {phrases[index]}
        </motion.p>
      </AnimatePresence>
    </div>
  );
};

/**
 * Lightweight, non-blocking decorative floating elements for the Hero Section.
 * Uses CSS compositor transforms and respects prefers-reduced-motion.
 */
export const HeroFloatingDecor: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  if (prefersReducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Soft ambient circles */}
      <div className="hidden sm:block absolute -top-6 right-12 w-24 h-24 rounded-full bg-[#FFD166]/20 animate-sigap-float-alt" />
      <div className="hidden sm:block absolute bottom-6 left-4 w-20 h-20 rounded-full bg-[#55C6B0]/15 animate-sigap-float-slow" />
      <div className="hidden lg:block absolute top-1/2 left-[47%] w-12 h-12 rounded-full bg-[#F3A6B8]/20 animate-sigap-float-alt" />

      {/* Gentle floating icons placed strictly in perimeter whitespace */}
      <div className="hidden sm:flex absolute top-6 left-[42%] text-[#FFD166] animate-sigap-twinkle">
        <Star className="w-5 h-5 fill-[#FFD166]/70" />
      </div>
      <div className="hidden md:flex absolute bottom-8 left-[45%] text-[#F3A6B8] animate-sigap-float-slow">
        <Heart className="w-5 h-5 fill-[#F3A6B8]/60" />
      </div>
      <div className="hidden sm:flex absolute top-10 right-6 text-[#55C6B0] animate-sigap-twinkle">
        <Sparkles className="w-5 h-5" />
      </div>
      <div className="hidden lg:flex absolute bottom-10 right-10 text-[#FFD166] animate-sigap-float-alt">
        <Star className="w-4 h-4 fill-[#FFD166]/60" />
      </div>
    </div>
  );
};
