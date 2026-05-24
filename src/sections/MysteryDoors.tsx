import { motion } from 'framer-motion';
import { Sparkles, BookOpen, Globe, ArrowRight } from 'lucide-react';
import { contentCategories } from '@/data/articles';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Sparkles,
  BookOpen,
  Globe,
};

// Door Component
function MysteryDoor({ 
  category, 
  index 
}: { 
  category: typeof contentCategories[0]; 
  index: number;
}) {
  const IconComponent = iconMap[category.icon];
  const doorColors = [
    'from-violet-500/20 via-purple-500/10 to-indigo-500/20',
    'from-indigo-500/20 via-blue-500/10 to-cyan-500/20',
    'from-purple-500/20 via-pink-500/10 to-rose-500/20',
  ];
  const borderColors = [
    'border-violet-400/30',
    'border-indigo-400/30',
    'border-purple-400/30',
  ];

  return (
    <motion.a
      href={category.href}
      className="group relative block"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ 
        duration: 0.7, 
        delay: index * 0.2, 
        ease: [0.4, 0, 0.2, 1] 
      }}
    >
      {/* Door Frame */}
      <div className={`
        relative aspect-[3/5] max-w-[280px] mx-auto
        rounded-t-full rounded-b-3xl
        bg-gradient-to-b ${doorColors[index]}
        border-2 ${borderColors[index]}
        backdrop-blur-sm
        transition-all duration-500
        group-hover:scale-[1.02]
        shadow-[0_0_30px_rgba(139,92,246,0.2)]
        group-hover:shadow-[0_0_50px_rgba(139,92,246,0.4)]
        overflow-hidden
      `}>
        {/* Arch Decoration */}
        <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-white/10 to-transparent rounded-t-full" />
        
        {/* Door Panels */}
        <div className="absolute inset-4 top-20 border border-white/10 rounded-2xl">
          {/* Inner Frame */}
          <div className="absolute inset-2 border border-white/5 rounded-xl" />
          
          {/* Decorative Lines */}
          <div className="absolute top-1/3 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          <div className="absolute top-2/3 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        </div>

        {/* Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
          {/* Icon */}
          <motion.div 
            className={`
              w-16 h-16 rounded-full 
              bg-gradient-to-br ${doorColors[index]}
              border border-white/20
              flex items-center justify-center
              mb-6
              transition-transform duration-500
              group-hover:scale-110 group-hover:rotate-6
            `}
            whileHover={{ rotate: 12 }}
          >
            {IconComponent && (
              <IconComponent className="w-8 h-8 text-white/80" />
            )}
          </motion.div>

          {/* Title */}
          <h3 className="font-display text-xl font-semibold text-white/90 mb-2 tracking-wide">
            {category.titleEn}
          </h3>
          
          <p className="text-sm text-white/60 mb-4">
            {category.title}
          </p>

          {/* Tag */}
          <div className={`
            px-4 py-1.5 rounded-full
            bg-gradient-to-r ${doorColors[index]}
            border border-white/20
            text-xs text-white/70
            mb-6
          `}>
            {category.description}
          </div>

          {/* Enter Button */}
          <motion.div
            className="flex items-center gap-2 text-sm text-white/60 group-hover:text-white/90 transition-colors"
            whileHover={{ x: 5 }}
          >
            <span>进入</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </motion.div>
        </div>

        {/* Door Handle */}
        <div className="absolute right-6 top-1/2 -translate-y-1/2">
          <div className="w-3 h-12 rounded-full bg-gradient-to-b from-amber-300/60 to-amber-600/60 shadow-lg" />
        </div>

        {/* Floating Particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 rounded-full bg-white/40"
              style={{
                left: `${20 + i * 15}%`,
                top: `${30 + (i % 3) * 20}%`,
              }}
              animate={{
                y: [-10, 10, -10],
                opacity: [0.3, 0.8, 0.3],
              }}
              transition={{
                duration: 3 + i * 0.5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          ))}
        </div>

        {/* Bottom Glow */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-violet-500/20 to-transparent" />
      </div>

      {/* Door Base/Shadow */}
      <div className="mt-4 mx-auto w-3/4 h-4 bg-gradient-to-b from-violet-500/20 to-transparent rounded-full blur-xl" />
    </motion.a>
  );
}

export default function MysteryDoors() {
  return (
    <section className="py-20 md:py-28 px-4 md:px-8 lg:px-12 relative overflow-hidden">
      {/* Background Stars */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-white"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0.2, 0.8, 0.2],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 2 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-white/90 mb-4 tracking-wider">
            探索之门
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            每一扇门后，都是一个未知的世界
          </p>
          <div className="mt-6 flex items-center justify-center gap-4">
            <div className="w-16 h-px bg-gradient-to-r from-transparent via-violet-400/50 to-transparent" />
            <Sparkles className="w-5 h-5 text-violet-400/60" />
            <div className="w-16 h-px bg-gradient-to-r from-transparent via-violet-400/50 to-transparent" />
          </div>
        </motion.div>

        {/* Doors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {contentCategories.map((category, index) => (
            <MysteryDoor 
              key={category.id} 
              category={category} 
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
