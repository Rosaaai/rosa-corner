import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="relative min-h-[60vh] flex items-center justify-center px-6 py-16 bg-[#faf9f7]">
      {/* Hand-drawn decorations */}
      <div className="absolute top-20 left-10 w-16 h-16 opacity-30">
        <svg viewBox="0 0 64 64" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round">
          <circle cx="32" cy="32" r="20" strokeDasharray="4 4" />
          <path d="M32 12 L32 8 M32 56 L32 52 M12 32 L8 32 M56 32 L52 32" />
        </svg>
      </div>
      
      <div className="absolute bottom-32 right-16 w-20 h-20 opacity-20">
        <svg viewBox="0 0 80 80" fill="none" stroke="#cbd5e1" strokeWidth="2" strokeLinecap="round">
          <path d="M10 40 Q 40 10, 70 40 Q 40 70, 10 40" />
          <circle cx="40" cy="40" r="5" fill="#cbd5e1" />
        </svg>
      </div>

      <div className="max-w-4xl mx-auto text-center relative">
        {/* Main Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
        >
          <h1 
            className="text-5xl md:text-7xl text-gray-800 mb-4"
            style={{ fontFamily: "'Caveat', cursive" }}
          >
            Rosa's Corner
          </h1>
          
          {/* Subtitle */}
          <motion.p 
            className="text-lg md:text-xl text-gray-500 mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            00后投资人 · 思考 · 记录 · 成长
          </motion.p>

          {/* Decorative line */}
          <motion.svg 
            className="w-32 h-8 mx-auto mb-8"
            viewBox="0 0 128 32"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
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

        {/* Sticky Notes Preview */}
        <motion.div 
          className="flex flex-wrap justify-center gap-4 mt-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          <div className="sticky-note note-green transform -rotate-2 px-4 py-3">
            <span className="text-sm text-gray-700">💭 投资思考</span>
          </div>
          <div className="sticky-note note-yellow transform rotate-1 px-4 py-3">
            <span className="text-sm text-gray-700">📚 读书笔记</span>
          </div>
          <div className="sticky-note note-pink transform -rotate-1 px-4 py-3">
            <span className="text-sm text-gray-700">🌍 旅行足迹</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
