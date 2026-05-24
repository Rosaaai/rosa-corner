import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, BookOpen, Globe, Palette, GraduationCap, Award, Target, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { hobbyPhotos } from '@/data/hobbies';
import { travelLocations } from '@/data/travel';
import DraggableNotes, { SocialBar } from '@/components/DraggableNotes';

const previewItems = [
  {
    section: 'cease of thoughts',
    icon: Sparkles,
    color: 'note-green',
    textColor: 'text-emerald-600',
    path: '/thoughts',
    items: [
      { title: '生产力、生产关系、扩张媒介与资本，从铁路、电力、工业革命、互联网思考AI（尝试洞察本质时，回看过去always useful）', date: '2026-04', tag: 'AI' },
      { title: 'jepa架构系列论文', date: '2026-04', tag: '论文解读' },
    ],
  },
  {
    section: 'Book Shelf',
    icon: BookOpen,
    color: 'note-yellow',
    textColor: 'text-amber-600',
    path: '/books',
    items: [
      { title: 'The Analogical Mind', date: '2026-04', tag: '认知科学' },
      { title: 'How the Mind Works', date: '2026-04', tag: '论文解读' },
    ],
  },
  {
    section: 'Travel Map',
    icon: Globe,
    color: 'note-pink',
    textColor: 'text-pink-600',
    path: '/travels',
    items: travelLocations.slice(0, 2).map(t => ({ title: t.name, date: t.date, tag: t.country })),
  },
  {
    section: 'Hobbies&Life',
    icon: Palette,
    color: 'note-blue',
    textColor: 'text-blue-600',
    path: '/hobbies',
    items: hobbyPhotos.slice(0, 2).map(h => ({ title: h.title, date: '', tag: h.tags[0] })),
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#faf9f7]">
      {/* ===== Hero Section ===== */}
      <section className="relative min-h-[70vh] flex items-center justify-center px-6 py-16">
        <div className="absolute top-20 left-10 w-16 h-16 opacity-30">
          <svg viewBox="0 0 64 64" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round">
            <circle cx="32" cy="32" r="20" strokeDasharray="4 4" />
          </svg>
        </div>
        <div className="absolute bottom-32 right-16 w-20 h-20 opacity-20">
          <svg viewBox="0 0 80 80" fill="none" stroke="#cbd5e1" strokeWidth="2" strokeLinecap="round">
            <path d="M10 40 Q 40 10, 70 40 Q 40 70, 10 40" />
          </svg>
        </div>

        <div className="max-w-5xl mx-auto w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            {/* Left - Avatar + Social + Education */}
            <motion.div
              className="flex flex-col items-center lg:items-start"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              {/* Avatar */}
              <div className="relative mb-6">
                <div className="w-48 h-48 md:w-56 md:h-56 rounded-full overflow-hidden border-4 border-white shadow-lg">
                  <img src="/images/avatar.jpg" alt="Rosa" className="w-full h-full object-cover" />
                </div>
                <div 
                  className="absolute -bottom-2 -right-2 bg-white px-4 py-1.5 rounded-full shadow-md"
                  style={{ fontFamily: "'Caveat', cursive" }}
                >
                  <span className="text-lg text-gray-600">Rosa</span>
                </div>
              </div>

              {/* Social Links */}
              <SocialBar />

              {/* Email Link */}
              <a 
                href="mailto:rosazhao21@foxmail.com" 
                className="mt-3 inline-flex items-center gap-2 text-sm text-gray-500 hover:text-emerald-600 transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>rosazhao21@foxmail.com</span>
              </a>

              {/* Education & Career Note - Moved under avatar */}
              <div className="mt-6 w-full max-w-sm">
                <div className="sticky-note note-pink transform -rotate-1">
                  <p className="text-xs text-gray-500 mb-2 font-medium">Education & Career:</p>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-gray-700 text-sm">
                      <GraduationCap className="w-4 h-4 text-pink-400" />
                      <span>清华经管 | Bachelor's Degree</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-700 text-sm">
                      <Award className="w-4 h-4 text-pink-400" />
                      <span>Ivy League Finance Admit</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-700 text-sm">
                      <Target className="w-4 h-4 text-pink-400" />
                      <span>正努力成为一名qualified VCer</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right - Welcome + Tags */}
            <motion.div
              className="space-y-4"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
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
                  {['Gen Z', 'ENTJ/ENTP', 'Libra'].map((tag) => (
                    <span key={tag} className="px-2 py-1 bg-white/60 rounded text-sm text-gray-700">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Yellow Hobbies Note */}
              <div className="sticky-note note-yellow transform rotate-1 ml-8">
                <p className="text-xs text-gray-500 mb-2 font-medium">Hobbies:</p>
                <div className="flex flex-wrap gap-2">
                  {['Tech/Philosophy', 'Jazz & Urban Dancer', 'Snowboarding', 'Hiking'].map((hobby) => (
                    <span key={hobby} className="px-2 py-1 bg-white/60 rounded text-sm text-gray-700">
                      {hobby}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===== Draggable Tags Section ===== */}
      <motion.div
        className="mt-8 bg-white/60 rounded-2xl p-6 shadow-sm border border-gray-100 max-w-5xl mx-auto"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <DraggableNotes />
      </motion.div>

      {/* ===== Content Preview Section ===== */}
      <section className="py-16 px-4 md:px-8">
        <div className="max-w-5xl mx-auto">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl text-gray-800 mb-2" style={{ fontFamily: "'Caveat', cursive" }}>
              Explore
            </h2>
            <p className="text-gray-500 text-sm">最新动态</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {previewItems.map((section, idx) => {
              const IconComponent = section.icon;
              return (
                <motion.div
                  key={section.section}
                  className={`sticky-note ${section.color} cursor-pointer`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <div className="pin left-4" />
                  <Link to={section.path} className="block">
                    <div className="flex items-center gap-2 mb-4">
                      <IconComponent className={`w-5 h-5 ${section.textColor}`} />
                      <h3 className={`text-xl ${section.textColor}`} style={{ fontFamily: "'Caveat', cursive" }}>
                        {section.section}
                      </h3>
                      <ArrowRight className={`w-4 h-4 ${section.textColor} ml-auto`} />
                    </div>
                    <div className="space-y-2">
                      {section.items.map((item, i) => (
                        <div key={i} className="bg-white/60 rounded-lg px-3 py-2">
                          <p className="text-sm text-gray-700 line-clamp-1">{item.title}</p>
                          <div className="flex items-center gap-2 mt-1">
                            {item.date && <span className="text-xs text-gray-400">{item.date}</span>}
                            <span className="text-xs text-gray-400">|</span>
                            <span className="text-xs text-gray-500">{item.tag}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== Bottom Navigation Directory ===== */}
      <section className="py-12 px-4 md:px-8 bg-white/50 border-t border-gray-100">
        <div className="max-w-5xl mx-auto">
          <motion.div className="text-center mb-8" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            <p className="text-sm text-gray-400 uppercase tracking-widest">Navigate</p>
          </motion.div>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              { label: 'cease of thoughts', path: '/thoughts', color: 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100' },
              { label: 'Book Shelf', path: '/books', color: 'bg-amber-50 text-amber-600 hover:bg-amber-100' },
              { label: 'Travel Map', path: '/travels', color: 'bg-pink-50 text-pink-600 hover:bg-pink-100' },
              { label: 'Hobbies&Life', path: '/hobbies', color: 'bg-blue-50 text-blue-600 hover:bg-blue-100' },
            ].map((item) => (
              <Link key={item.path} to={item.path} className={`px-6 py-3 rounded-xl ${item.color} transition-all hover:scale-105 shadow-sm`}>
                <span className="text-sm font-medium">{item.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
