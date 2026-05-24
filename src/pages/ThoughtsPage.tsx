import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Calendar, ArrowRight, X, Send, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { thoughts, categoryLabels, categoryColors } from '@/data/thoughts';
import { addComment, getCommentsByArticle } from '@/data/articles';

type Category = 'all' | 'industry' | 'paper' | 'research' | 'random';

export default function ThoughtsPage() {
  const [activeCategory, setActiveCategory] = useState<Category>('all');
  const [selectedThought, setSelectedThought] = useState<typeof thoughts[0] | null>(null);

  const filtered = activeCategory === 'all' 
    ? thoughts 
    : thoughts.filter(t => t.category === activeCategory);

  const categories: { key: Category; label: string }[] = [
    { key: 'all', label: '全部' },
    { key: 'industry', label: '行业/技术认知思考' },
    { key: 'paper', label: 'paper 学习解读' },
    { key: 'research', label: '有趣research方向' },
    { key: 'random', label: '碎碎念' },
  ];

  return (
    <div className="min-h-screen bg-[#faf9f7] pt-20 pb-16 px-4 md:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div 
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Link to="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-700 mb-4">
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm">返回主页</span>
          </Link>
          <div className="flex items-center gap-2">
            <span className="text-2xl">⭐</span>
            <h1 
              className="text-3xl md:text-4xl text-gray-800"
              style={{ fontFamily: "'Caveat', cursive" }}
            >
              cease of thoughts
            </h1>
          </div>
          <p className="text-gray-500 text-sm mt-2 ml-8">
            try to always hold curiosity, stay active, be an independent thinker.
          </p>
        </motion.div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map(cat => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`px-4 py-2 rounded-full text-sm transition-all ${
                activeCategory === cat.key
                  ? 'bg-gray-800 text-white shadow-md'
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((thought, idx) => (
              <motion.article
                key={thought.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="article-card cursor-pointer group"
                onClick={() => setSelectedThought(thought)}
              >
                {/* Cover */}
                <div className="aspect-[16/10] overflow-hidden bg-gray-100">
                  {thought.coverImage ? (
                    <img src={thought.coverImage} alt={thought.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-green-100 to-blue-100">
                      <span className="text-3xl">📝</span>
                    </div>
                  )}
                </div>

                <div className="p-4">
                  <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{thought.date}</span>
                    <span className="text-gray-300">|</span>
                    <span className={`px-2 py-0.5 rounded-full text-xs ${categoryColors[thought.category]}`}>
                      {categoryLabels[thought.category]}
                    </span>
                  </div>
                  <h3 className="font-medium text-gray-800 mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors text-sm">
                    {thought.title}
                  </h3>
                  <p className="text-xs text-gray-500 line-clamp-2">{thought.summary}</p>
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex gap-1">
                      {thought.tags?.slice(0, 2).map((tag, i) => (
                        <span key={i} className="px-2 py-0.5 bg-green-50 text-green-600 rounded text-xs">{tag}</span>
                      ))}
                    </div>
                    <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-emerald-500 transition-colors" />
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedThought && (
          <ThoughtModal thought={selectedThought} onClose={() => setSelectedThought(null)} />
        )}
      </AnimatePresence>
    </div>
  );
}

function ThoughtModal({ thought, onClose }: { thought: typeof thoughts[0]; onClose: () => void }) {
  const [commentName, setCommentName] = useState('');
  const [commentContent, setCommentContent] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const comments = getCommentsByArticle(thought.id);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (commentName.trim() && commentContent.trim()) {
      addComment(thought.id, { author: commentName, content: commentContent });
      setCommentName('');
      setCommentContent('');
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    }
  };

  return (
    <motion.div className="fixed inset-0 z-50 flex items-center justify-center p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <motion.div className="relative bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden" initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }}>
        <button onClick={onClose} className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center shadow-sm"><X className="w-4 h-4" /></button>
        <div className="overflow-y-auto max-h-[90vh] p-6">
          {thought.coverImage && (
            <div className="aspect-[21/9] overflow-hidden rounded-xl mb-4"><img src={thought.coverImage} alt={thought.title} className="w-full h-full object-cover" /></div>
          )}
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
            <Calendar className="w-4 h-4" />{thought.date}
            <span className={`px-2 py-0.5 rounded-full text-xs ${categoryColors[thought.category]}`}>{categoryLabels[thought.category]}</span>
          </div>
          <h2 className="text-2xl text-gray-800 mb-4" style={{ fontFamily: "'Caveat', cursive" }}>{thought.title}</h2>
          <div className="prose prose-sm text-gray-600 leading-relaxed whitespace-pre-line mb-6">{thought.content}</div>
          <div className="flex flex-wrap gap-2 mb-6">
            {thought.tags?.map((tag, i) => <span key={i} className="px-3 py-1 bg-green-50 text-green-600 rounded-full text-sm">{tag}</span>)}
          </div>
          <div className="h-px bg-gradient-to-r from-transparent via-emerald-200 to-transparent mb-6" />
          <div>
            <h3 className="text-lg text-gray-800 mb-4 flex items-center gap-2"><MessageCircle className="w-5 h-5 text-emerald-500" />评论 ({comments.length})</h3>
            {comments.length > 0 ? (
              <div className="space-y-3 mb-6">
                {comments.map(c => (
                  <div key={c.id} className="comment-item">
                    <div className="flex items-center gap-2 mb-1"><span className="font-medium text-gray-700 text-sm">{c.author}</span><span className="text-xs text-gray-400">{new Date(c.createdAt).toLocaleDateString()}</span></div>
                    <p className="text-gray-600 text-sm">{c.content}</p>
                  </div>
                ))}
              </div>
            ) : <p className="text-gray-400 text-sm mb-6">暂无评论</p>}
            <form onSubmit={handleSubmit} className="bg-green-50/50 rounded-xl p-4">
              <p className="text-sm text-gray-600 mb-3">发表评论（审核后显示）</p>
              <input type="text" placeholder="你的名字" value={commentName} onChange={e => setCommentName(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-green-200 bg-white text-sm mb-3 focus:outline-none focus:ring-2 focus:ring-green-300" />
              <textarea placeholder="写下你的评论..." value={commentContent} onChange={e => setCommentContent(e.target.value)} rows={3} className="w-full px-3 py-2 rounded-lg border border-green-200 bg-white text-sm mb-3 resize-none focus:outline-none focus:ring-2 focus:ring-green-300" />
              <button type="submit" className="flex items-center gap-2 px-4 py-2 bg-emerald-500 text-white rounded-lg text-sm hover:bg-emerald-600 transition-colors"><Send className="w-4 h-4" />提交评论</button>
              {showSuccess && <p className="text-green-500 text-sm mt-2">✓ 评论已提交，等待审核</p>}
            </form>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
