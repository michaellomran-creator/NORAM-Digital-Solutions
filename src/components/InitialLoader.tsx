import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { usePrefersReducedMotion } from '@/hooks/useReducedMotion';

const SESSION_KEY = 'noram_intro_played';

export function InitialLoader() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      return sessionStorage.getItem(SESSION_KEY) !== '1';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (prefersReducedMotion || !visible) {
      setVisible(false);
      return;
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
      try {
        sessionStorage.setItem(SESSION_KEY, '1');
      } catch {
        // Ignore storage restrictions
      }
    }, 950);

    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion, visible]);

  if (prefersReducedMotion) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="noram-loader"
          initial={{ opacity: 1 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.55, ease: [0.76, 0, 0.24, 1] },
          }}
          aria-hidden="true"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#06070A] px-6"
        >
          <div className="relative flex flex-col items-center gap-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-3.5"
            >
              <svg width="36" height="36" viewBox="0 0 64 64" fill="none">
                <rect width="64" height="64" rx="14" fill="#0C0E14" stroke="rgba(255,255,255,0.12)" strokeWidth="2" />
                <motion.path
                  d="M18 46V18L34 38V18"
                  stroke="#F4F6FA"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.55, ease: 'easeInOut' }}
                />
                <motion.path
                  d="M34 18L46 32L34 46"
                  stroke="#4F8CFF"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.55, delay: 0.12, ease: 'easeInOut' }}
                />
                <motion.circle
                  cx="46"
                  cy="18"
                  r="3"
                  fill="#78E2D0"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.25, delay: 0.4 }}
                />
              </svg>
              <div className="flex flex-col">
                <span className="font-display text-lg font-bold tracking-[0.22em] text-[#F4F6FA]">
                  NORAM
                </span>
                <span className="font-mono text-[10px] tracking-[0.28em] text-[#646D82]">
                  DIGITAL SOLUTIONS
                </span>
              </div>
            </motion.div>

            <div className="h-[1px] w-48 overflow-hidden bg-white/10">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full origin-left bg-gradient-to-r from-[#4F8CFF] to-[#78E2D0]"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
