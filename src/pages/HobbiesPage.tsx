import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { hobbyPhotos } from '@/data/hobbies';

export default function HobbiesPage() {
  return (
    <div className="min-h-screen bg-[#faf9f7] pt-20 pb-16 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
          <Link to="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-700 mb-4">
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm">返回主页</span>
          </Link>
          <div className="flex items-center gap-2">
            <span className="text-2xl">🎨</span>
            <h1 
              className="text-3xl md:text-4xl text-gray-800"
              style={{ fontFamily: "'Caveat', cursive" }}
            >
              Hobbies & Life
            </h1>
          </div>
          <p className="text-gray-500 text-sm mt-2 ml-8">
            风的方向集，不定向的人生
          </p>
        </motion.div>

        {/* Masonry Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
          {hobbyPhotos.map((photo, idx) => (
            <motion.div
              key={photo.id}
              className="break-inside-avoid group cursor-pointer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <div className="relative rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all hover:-translate-y-1 bg-white">
                {/* Image */}
                <div className={`overflow-hidden ${
                  photo.aspectRatio === 'portrait' ? 'aspect-[3/4]' : 
                  photo.aspectRatio === 'landscape' ? 'aspect-[4/3]' : 'aspect-square'
                }`}>
                  <img
                    src={photo.image}
                    alt={photo.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                
                {/* Info */}
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all">
                  <h3 className="text-white font-medium text-sm">{photo.title}</h3>
                  <div className="flex gap-1 mt-1">
                    {photo.tags.map((tag, i) => (
                      <span key={i} className="px-2 py-0.5 bg-white/20 text-white rounded text-xs backdrop-blur-sm">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div 
          className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          {[
            { icon: '🏔️', label: '滑雪', desc: 'Snowboarding' },
            { icon: '💃', label: '跳舞', desc: 'Jazz & Urban' },
            { icon: '🧗', label: '攀岩', desc: 'Indoor Climbing' },
            { icon: '🎤', label: '脱口秀', desc: 'Stand-up Comedy' },
          ].map((item, i) => (
            <div key={i} className="bg-white rounded-xl p-4 text-center shadow-sm border border-gray-100">
              <span className="text-2xl">{item.icon}</span>
              <p className="text-sm font-medium text-gray-700 mt-2">{item.label}</p>
              <p className="text-xs text-gray-400">{item.desc}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
