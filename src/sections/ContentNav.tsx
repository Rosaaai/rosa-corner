import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, BookOpen, Globe } from 'lucide-react';

const contentItems = [
  {
    id: 'thoughts',
    title: 'Creases of Thought',
    subtitle: '00后投资人的',
    description: '投资思考与观点',
    tag: '💭 思考',
    icon: Sparkles,
    color: 'note-green',
    rotation: -2,
  },
  {
    id: 'books',
    title: 'Book & Podcast',
    subtitle: '没读过多少书的人的',
    description: '读书笔记与播客分享',
    tag: '📚 阅读',
    icon: BookOpen,
    color: 'note-yellow',
    rotation: 1,
  },
  {
    id: 'travel',
    title: 'Travel Map',
    subtitle: '风的方向集',
    description: '旅行足迹与故事',
    tag: '🌍 旅行',
    icon: Globe,
    color: 'note-pink',
    rotation: -1,
  },
];

export default function ContentNav() {
  return (
    <section className="py-16 md:py-20 px-4 md:px-8 bg-[#faf9f7]">
      <div className="max-w-5xl mx-auto">
        {/* Section Title */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 
            className="text-3xl md:text-4xl text-gray-800 mb-2"
            style={{ fontFamily: "'Caveat', cursive" }}
          >
            Explore
          </h2>
          <p className="text-gray-500 text-sm">探索我的三个世界</p>
        </motion.div>

        {/* Sticky Notes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {contentItems.map((item, index) => (
              <motion.a
                key={item.id}
                href={`#${item.id}`}
                className={`sticky-note ${item.color} block cursor-pointer`}
                style={{ transform: `rotate(${item.rotation}deg)` }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ 
                  scale: 1.03, 
                  rotate: 0,
                  transition: { duration: 0.2 }
                }}
              >
                {/* Pin */}
                <div className="pin left-1/2 -translate-x-1/2" />

                {/* Tag */}
                <span className="inline-block px-2 py-0.5 bg-white/70 rounded text-xs text-gray-600 mb-3">
                  {item.tag}
                </span>

                {/* Title */}
                <h3 
                  className="text-xl text-gray-800 mb-1"
                  style={{ fontFamily: "'Caveat', cursive" }}
                >
                  {item.title}
                </h3>
                
                <p className="text-xs text-gray-500 mb-3">
                  {item.subtitle}
                </p>

                {/* Description */}
                <p className="text-sm text-gray-600 mb-4">
                  {item.description}
                </p>

                {/* Enter link */}
                <div className="flex items-center gap-1 text-sm text-gray-500 group-hover:text-gray-700">
                  <span>进入</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
