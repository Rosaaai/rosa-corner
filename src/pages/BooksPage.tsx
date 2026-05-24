import { motion } from 'framer-motion';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { books, courses } from '@/data/books';

export default function BooksPage() {
  return (
    <div className="min-h-screen bg-[#faf9f7] pt-20 pb-16 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <Link to="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-700 mb-4">
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm">返回主页</span>
          </Link>
          <div className="flex items-center gap-2">
            <span className="text-2xl">📚</span>
            <h1 
              className="text-3xl md:text-4xl text-gray-800"
              style={{ fontFamily: "'Caveat', cursive" }}
            >
              Book Shelf
            </h1>
          </div>
          <p className="text-gray-500 text-sm mt-1 ml-8">
            high quality & interesting input
          </p>
          <p className="text-gray-400 text-xs mt-2 ml-8 italic">
            请elon快点把脑机性能搞上去价格打下来，一键input。。
          </p>
        </motion.div>

        {/* Reading Section */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px flex-1 bg-gradient-to-r from-amber-300 to-transparent" />
            <h2 
              className="text-xl text-gray-700 px-4"
              style={{ fontFamily: "'Caveat', cursive" }}
            >
              正在读 & 想读
            </h2>
            <div className="h-px flex-1 bg-gradient-to-l from-amber-300 to-transparent" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {books.map((book, idx) => (
              <motion.div
                key={book.id}
                className="group cursor-pointer"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + idx * 0.08 }}
              >
                {/* Book Cover */}
                <div className="relative aspect-[3/4] rounded-lg overflow-hidden shadow-md mb-3 group-hover:shadow-xl transition-all group-hover:-translate-y-1 bg-gray-100">
                  <img
                    src={book.cover}
                    alt={book.title}
                    className="w-full h-full object-cover"
                    onError={(e) => { (e.target as HTMLImageElement).src = '/images/book-placeholder.jpg'; }}
                  />
                  <div className={`absolute top-2 right-2 px-2 py-0.5 rounded-full text-xs ${
                    book.status === 'reading' ? 'bg-emerald-500 text-white' : 'bg-amber-500 text-white'
                  }`}>
                    {book.status === 'reading' ? '正在读' : '想读'}
                  </div>
                </div>
                
                <h3 className="text-sm font-medium text-gray-800 line-clamp-2 group-hover:text-amber-600 transition-colors">
                  {book.title}
                </h3>
                <p className="text-xs text-gray-500 mt-1">{book.author}</p>
                
                <div className="flex flex-wrap gap-1 mt-2">
                  {book.tags.map((tag, i) => (
                    <span key={i} className="px-2 py-0.5 bg-amber-50 text-amber-600 rounded text-xs">{tag}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Courses Section */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px flex-1 bg-gradient-to-r from-blue-300 to-transparent" />
            <h2 
              className="text-xl text-gray-700 px-4"
              style={{ fontFamily: "'Caveat', cursive" }}
            >
              正在学 & 想学
            </h2>
            <div className="h-px flex-1 bg-gradient-to-l from-blue-300 to-transparent" />
          </div>

          <div className="space-y-4">
            {courses.map((course) => (
              <motion.a
                key={course.id}
                href={course.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block bg-white rounded-xl p-5 shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5 border border-gray-100 group"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="flex items-start gap-4">
                  {/* Course Image */}
                  <div className="w-24 h-16 rounded-lg overflow-hidden flex-shrink-0 bg-gray-100">
                    <img 
                      src="/images/course-mit.jpg" 
                      alt="MIT How2AI" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`px-2 py-0.5 rounded-full text-xs ${
                        course.status === 'learning' ? 'bg-emerald-500 text-white' : 'bg-gray-200 text-gray-600'
                      }`}>
                        {course.status === 'learning' ? '正在学' : '想学'}
                      </span>
                      <span className="text-xs text-gray-400">{course.platform}</span>
                    </div>
                    <h3 className="font-medium text-gray-800 group-hover:text-blue-600 transition-colors mb-1">
                      {course.title}
                    </h3>
                    <p className="text-sm text-gray-500">{course.description}</p>
                    <div className="flex gap-1 mt-2">
                      {course.tags.map((tag, i) => (
                        <span key={i} className="px-2 py-0.5 bg-blue-50 text-blue-600 rounded text-xs">{tag}</span>
                      ))}
                    </div>
                  </div>
                  <ExternalLink className="w-5 h-5 text-gray-400 group-hover:text-blue-500 transition-colors ml-2 mt-1 flex-shrink-0" />
                </div>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
