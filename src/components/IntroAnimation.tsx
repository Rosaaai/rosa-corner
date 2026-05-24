import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface IntroAnimationProps {
  onComplete: () => void;
}

export default function IntroAnimation({ onComplete }: IntroAnimationProps) {
  const [phase, setPhase] = useState<'hi' | 'tagline' | 'exit'>('hi');

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('tagline'), 1200);
    const t2 = setTimeout(() => setPhase('exit'), 4500);
    const t3 = setTimeout(() => onComplete(), 5200);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {phase !== 'exit' && (
        <motion.div
          className="fixed inset-0 z-[100] bg-[#faf9f7] flex flex-col items-center justify-center px-8"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
        >
          {/* Hi + Unicorn */}
          <div className="flex items-center gap-4 mb-8">
            <motion.h1
              className="text-5xl md:text-7xl text-gray-800"
              style={{ fontFamily: "'Caveat', cursive" }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
            >
              Hi, I am Rosa.
            </motion.h1>
            <motion.img
              src="/images/unicorn-icon.png"
              alt="Unicorn"
              className="w-16 h-16 md:w-20 md:h-20"
              initial={{ opacity: 0, scale: 0.5, rotate: -20 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.6, delay: 0.3, type: 'spring', stiffness: 200, damping: 15 }}
            />
          </div>

          {/* Tagline - flowing like a stream */}
          <AnimatePresence>
            {phase === 'tagline' && (
              <motion.p
                className="text-center text-gray-500 text-lg md:text-xl max-w-xl leading-relaxed"
                style={{ fontFamily: "'Caveat', cursive" }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.5, ease: [0.4, 0, 0.2, 1] }}
              >
                记录那些未经修饰的直觉、未被折叠的想象、以及尚未达成共识却值得被听见的声音。
              </motion.p>
            )}
          </AnimatePresence>

          {/* Hand-drawn decorative line */}
          <motion.svg
            className="absolute bottom-20 left-1/2 -translate-x-1/2 w-32 h-8"
            viewBox="0 0 128 32"
          >
            <motion.path
              d="M4 20 Q 32 8, 64 20 T 124 20"
              fill="none"
              stroke="#94a3b8"
              strokeWidth="2"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: 0.6, duration: 1 }}
            />
          </motion.svg>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
