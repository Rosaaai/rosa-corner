import { useState } from 'react';
import { motion } from 'framer-motion';
import { Linkedin } from 'lucide-react';

interface Note {
  id: string;
  text: string;
  color: string;
  x: number;
  y: number;
  rotation: number;
}

const initialNotes: Note[] = [
  { id: '1', text: 'Gen Z', color: 'bg-green-100', x: 0, y: 0, rotation: -3 },
  { id: '2', text: 'ENTJ/ENTP', color: 'bg-yellow-100', x: 120, y: -10, rotation: 2 },
  { id: '3', text: 'Libra', color: 'bg-pink-100', x: 60, y: 60, rotation: -1 },
  { id: '4', text: '清华经管', color: 'bg-blue-100', x: 180, y: 50, rotation: 3 },
  { id: '5', text: 'Ivy League Admit', color: 'bg-purple-100', x: -20, y: 100, rotation: -2 },
  { id: '6', text: ' aspiring VCer', color: 'bg-orange-100', x: 140, y: 110, rotation: 1 },
];

export default function DraggableNotes() {
  const [notes] = useState<Note[]>(initialNotes);

  return (
    <div className="relative w-full h-64 md:h-72">
      {notes.map((note) => (
        <motion.div
          key={note.id}
          className={`absolute cursor-grab active:cursor-grabbing ${note.color} px-4 py-2 rounded shadow-md`}
          style={{
            left: `${note.x}px`,
            top: `${note.y}px`,
            rotate: `${note.rotation}deg`,
          }}
          drag
          dragConstraints={{ left: -50, right: 250, top: -20, bottom: 150 }}
          dragElastic={0.1}
          whileDrag={{ scale: 1.1, rotate: 0, zIndex: 50, boxShadow: '0 8px 20px rgba(0,0,0,0.15)' }}
          whileHover={{ scale: 1.05 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        >
          <span className="text-sm text-gray-700 font-medium whitespace-nowrap">{note.text}</span>
        </motion.div>
      ))}
      
      {/* Pin hint */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-xs text-gray-400">
        Don’t agree with crude and oversimplified labeling, yet labels are an effective way to cut social costs and boost communication efficiency.
      </div>
    </div>
  );
}

// Social Links Bar
export function SocialBar() {
  return (
    <div className="flex items-center gap-3">
      {/* LinkedIn */}
      <a
        href="https://www.linkedin.com/in/rosa-zhao"
        target="_blank"
        rel="noopener noreferrer"
        className="w-10 h-10 rounded-full bg-[#0077B5] flex items-center justify-center text-white hover:scale-110 transition-transform shadow-sm"
      >
        <Linkedin className="w-5 h-5" />
      </a>
      
      {/* Xiaohongshu QR */}
      <div className="relative group">
        <div className="w-10 h-10 rounded-full bg-red-500 flex items-center justify-center text-white hover:scale-110 transition-transform shadow-sm cursor-pointer">
          <span className="text-xs font-bold">小红书</span>
        </div>
        
        {/* QR Tooltip */}
        <div className="absolute top-12 left-1/2 -translate-x-1/2 bg-white rounded-xl shadow-xl p-3 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
          <img src="/images/xiaohongshu-qr.png" alt="小红书二维码" className="w-32 h-32 object-contain" />
          <p className="text-xs text-center text-gray-500 mt-1">Rozaaa</p>
        </div>
      </div>
    </div>
  );
}
