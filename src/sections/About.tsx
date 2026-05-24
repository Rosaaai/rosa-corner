import { motion } from 'framer-motion';
import { Sparkles, GraduationCap, Award, Target, Lightbulb, Music, Mountain, Trees, Mic, Palette } from 'lucide-react';
import { socialTags, educationInfo, hobbies } from '@/data/articles';
import DraggableNotes, { SocialBar } from '@/components/DraggableNotes';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  GraduationCap, Award, Target, Lightbulb, Music, Mountain, Trees, Mic, Palette,
};

export default function About() {
  return (
    <section className="py-16 md:py-20 px-4 md:px-8 bg-[#faf9f7]">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          
          {/* Left - Avatar + Social */}
          <motion.div
            className="flex flex-col items-center lg:items-start"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Doodle arrow */}
            <div className="absolute -top-4 -right-4 w-20 h-20 opacity-40 hidden lg:block">
              <svg viewBox="0 0 80 80" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round">
                <path d="M60 20 Q 30 20, 20 50" />
                <path d="M20 50 L 15 42 M 20 50 L 28 48" />
              </svg>
            </div>
            
            <div className="relative mb-6">
              <div className="w-48 h-48 md:w-56 md:h-56 rounded-full overflow-hidden border-4 border-white shadow-lg transform rotate-2">
                <img src="/images/avatar.jpg" alt="Rosa" className="w-full h-full object-cover" />
              </div>
              <div 
                className="absolute -bottom-2 -right-2 bg-white px-4 py-1.5 rounded-full shadow-md"
                style={{ fontFamily: "'Caveat', cursive" }}
              >
                <span className="text-lg text-gray-600">Rosa</span>
              </div>
            </div>
            <SocialBar />
          </motion.div>

          {/* Right - Sticky Notes */}
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {/* Blue Welcome Note */}
            <div className="sticky-note note-blue transform rotate-1">
              <h2 className="text-2xl text-gray-800 mb-2" style={{ fontFamily: "'Caveat', cursive" }}>
                Hi, I'm Rosa 🌱
              </h2>
              <p className="text-gray-600 italic mb-3">
                Welcome to a little corner of my world.
              </p>
              <p className="text-gray-600 text-sm leading-relaxed mb-3">
                I share my opinions, thoughts, and some personal values here.
              </p>
              <p className="text-gray-500 text-sm leading-relaxed mb-3">
                <Sparkles className="inline w-4 h-4 text-blue-400 mr-1" />
                I start to build this web in <span className="text-blue-500 font-medium">May 2026</span>, so it's still a work in progress—thank you for your patience as it grows.
              </p>
              <p className="text-gray-600 text-sm leading-relaxed">
                If any of my words spark a thought or resonate with you ✨, please don't hesitate to reach out at{' '}
                <a href="mailto:rosazhao21@foxmail.com" className="text-emerald-600 hover:text-emerald-700 underline">
                  rosazhao21@foxmail.com
                </a>
                . 📬 I'd love to hear from you!
              </p>
            </div>

            {/* Green Social Tags Note */}
            <div className="sticky-note note-green transform -rotate-1 ml-4">
              <p className="text-xs text-gray-500 mb-2 font-medium">Social Tags:</p>
              <div className="flex flex-wrap gap-2">
                {socialTags.map((tag) => (
                  <span key={tag.label} className="px-3 py-1 bg-white/60 rounded-full text-sm text-gray-700">
                    {tag.label}
                  </span>
                ))}
              </div>
            </div>

            {/* Yellow Hobbies Note */}
            <div className="sticky-note note-yellow transform rotate-1 ml-8">
              <p className="text-xs text-gray-500 mb-2 font-medium">Hobbies:</p>
              <div className="flex flex-wrap gap-2">
                {hobbies.slice(0, 4).map((hobby) => {
                  const IconComponent = iconMap[hobby.icon];
                  return (
                    <span key={hobby.name} className="inline-flex items-center gap-1 px-3 py-1 bg-white/60 rounded-full text-sm text-gray-700">
                      {IconComponent && <IconComponent className="w-3.5 h-3.5 text-amber-500" />}
                      {hobby.name}
                    </span>
                  );
                })}
              </div>
            </div>

            {/* Pink Education & Career Note */}
            <div className="sticky-note note-pink transform -rotate-1 ml-4">
              <p className="text-xs text-gray-500 mb-2 font-medium">Education & Career:</p>
              <div className="space-y-2">
                {educationInfo.map((item) => {
                  const IconComponent = iconMap[item.icon];
                  return (
                    <div key={item.label} className="flex items-center gap-2 text-gray-700 text-sm">
                      {IconComponent && <IconComponent className="w-4 h-4 text-pink-400" />}
                      <span>{item.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Draggable Tags Section */}
        <motion.div
          className="mt-12 bg-white/60 rounded-2xl p-6 shadow-sm border border-gray-100"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-xs text-gray-400 mb-4 uppercase tracking-wider text-center">拖拽标签自由排列 ✨</p>
          <DraggableNotes />
        </motion.div>
      </div>
    </section>
  );
}
