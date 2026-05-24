import { motion } from 'framer-motion';
import { Mail, Github, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="py-12 px-4 md:px-8 bg-white border-t border-gray-100">
      <div className="max-w-5xl mx-auto">
        <motion.div
          className="text-center space-y-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          {/* Main Message */}
          <p 
            className="text-xl md:text-2xl text-gray-700"
            style={{ fontFamily: "'Caveat', cursive" }}
          >
            Thanks for stopping by!
          </p>
          
          {/* Social Links */}
          <div className="flex justify-center gap-3">
            {[
              { icon: Mail, href: 'mailto:rosazhao21@foxmail.com' },
              { icon: Twitter, href: '#' },
              { icon: Github, href: '#' },
            ].map(({ icon: Icon, href }, i) => (
              <motion.a
                key={i}
                href={href}
                className="w-10 h-10 rounded-full bg-green-50 border border-green-100 flex items-center justify-center text-emerald-500 hover:bg-green-100 hover:text-emerald-600 transition-all duration-300"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Icon className="w-4 h-4" />
              </motion.a>
            ))}
          </div>
          
          {/* Divider */}
          <div className="flex items-center justify-center gap-2">
            <div className="w-12 h-px bg-gray-200" />
            <div className="w-2 h-2 rounded-full bg-gray-200" />
            <div className="w-12 h-px bg-gray-200" />
          </div>
          
          {/* Copyright */}
          <p className="text-sm text-gray-400">
            Made with care by Rosa
          </p>
          
          <p className="text-xs text-gray-300">
            © 2026 Rosa's Corner
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
