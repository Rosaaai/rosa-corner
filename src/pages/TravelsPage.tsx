import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import TravelMap from '@/sections/TravelMap';

export default function TravelsPage() {
  return (
    <div className="min-h-screen bg-[#faf9f7] pt-20 pb-16">
      <div className="max-w-5xl mx-auto px-4 md:px-8">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <Link to="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-700 mb-4">
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm">返回主页</span>
          </Link>
          <div className="flex items-center gap-2">
            <span className="text-2xl">🌍</span>
            <h1 
              className="text-3xl md:text-4xl text-gray-800"
              style={{ fontFamily: "'Caveat', cursive" }}
            >
              Travel Map
            </h1>
          </div>
          <p className="text-gray-500 text-sm mt-2 ml-8">
            I am rooted but I flow. 我与世界，帧帧瞬间。
          </p>
        </motion.div>
      </div>

      {/* Travel Map Component */}
      <TravelMap />
    </div>
  );
}
