import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, ArrowRight, MessageCircle, X, Send } from 'lucide-react';
import { articles, addComment, getCommentsByArticle } from '@/data/articles';

// Article Card Component
function ArticleCard({ article, onClick }: { article: typeof articles[0]; onClick: () => void }) {
  return (
    <motion.article
      className="article-card cursor-pointer group"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      onClick={onClick}
    >
      {/* Cover Image */}
      <div className="aspect-[16/10] overflow-hidden bg-gray-100">
        {article.coverImage ? (
          <img
            src={article.coverImage}
            alt={article.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-green-100 to-blue-100">
            <span className="text-4xl">📝</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Date & Category */}
        <div className="flex items-center gap-3 text-xs text-gray-500 mb-3">
          <span className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" />
            {article.date}
          </span>
          <span className="text-gray-300">|</span>
          <span className="text-emerald-600">{article.category}</span>
        </div>

        {/* Title */}
        <h3 className="font-medium text-gray-800 mb-3 line-clamp-2 group-hover:text-emerald-600 transition-colors">
          {article.title}
        </h3>

        {/* Summary */}
        <p className="text-sm text-gray-500 line-clamp-2 mb-4">
          {article.summary}
        </p>

        {/* Footer */}
        <div className="flex items-center justify-between">
          <div className="flex gap-1">
            {article.tags?.slice(0, 2).map((tag, i) => (
              <span 
                key={i}
                className="px-2 py-0.5 bg-green-50 text-green-600 rounded text-xs"
              >
                {tag}
              </span>
            ))}
          </div>
          <span className="flex items-center gap-1 text-sm text-emerald-500 group-hover:text-emerald-600">
            <span>阅读</span>
            <ArrowRight className="w-4 h-4" />
          </span>
        </div>
      </div>
    </motion.article>
  );
}

// Article Detail Modal with Comments
function ArticleModal({ 
  article, 
  onClose 
}: { 
  article: typeof articles[0]; 
  onClose: () => void;
}) {
  const [commentName, setCommentName] = useState('');
  const [commentContent, setCommentContent] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  
  const comments = getCommentsByArticle(article.id);

  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (commentName.trim() && commentContent.trim()) {
      addComment(article.id, {
        author: commentName,
        content: commentContent,
      });
      setCommentName('');
      setCommentContent('');
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    }
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <motion.div
        className="relative bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden"
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center text-gray-500 hover:text-gray-700 shadow-sm"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Scrollable Content */}
        <div className="overflow-y-auto max-h-[90vh]">
          {/* Cover Image */}
          {article.coverImage && (
            <div className="aspect-[21/9] overflow-hidden">
              <img
                src={article.coverImage}
                alt={article.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {/* Article Content */}
          <div className="p-6">
            {/* Meta */}
            <div className="flex items-center gap-3 text-sm text-gray-500 mb-4">
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                {article.date}
              </span>
              <span className="text-emerald-300">|</span>
              <span className="text-emerald-500">{article.category}</span>
            </div>

            {/* Title */}
            <h2 
              className="text-2xl text-gray-800 mb-6"
              style={{ fontFamily: "'Caveat', cursive" }}
            >
              {article.title}
            </h2>

            {/* Content */}
            <div className="prose prose-sm max-w-none text-gray-600 leading-relaxed whitespace-pre-line mb-8">
              {article.content}
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-8">
              {article.tags?.map((tag, i) => (
                <span 
                  key={i}
                  className="px-3 py-1 bg-green-50 text-green-600 rounded-full text-sm"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Divider */}
            <div className="h-px bg-gradient-to-r from-transparent via-emerald-200 to-transparent mb-6" />

            {/* Comments Section */}
            <div>
              <h3 className="text-lg text-gray-800 mb-4 flex items-center gap-2">
                <MessageCircle className="w-5 h-5 text-emerald-500" />
                评论 ({comments.length})
              </h3>

              {/* Comment List */}
              {comments.length > 0 ? (
                <div className="space-y-3 mb-6">
                  {comments.map((comment) => (
                    <div key={comment.id} className="comment-item">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="font-medium text-gray-700">{comment.author}</span>
                        <span className="text-xs text-gray-400">
                          {new Date(comment.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      <p className="text-gray-600 text-sm">{comment.content}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-400 text-sm mb-6">暂无评论，快来发表第一条评论吧！</p>
              )}

              {/* Comment Form */}
              <form onSubmit={handleSubmitComment} className="bg-green-50/50 rounded-xl p-4">
                <p className="text-sm text-gray-600 mb-3">发表评论（审核后显示）</p>
                <input
                  type="text"
                  placeholder="你的名字"
                  value={commentName}
                  onChange={(e) => setCommentName(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-green-200 bg-white text-sm mb-3 focus:outline-none focus:ring-2 focus:ring-green-300"
                />
                <textarea
                  placeholder="写下你的评论..."
                  value={commentContent}
                  onChange={(e) => setCommentContent(e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 rounded-lg border border-green-200 bg-white text-sm mb-3 resize-none focus:outline-none focus:ring-2 focus:ring-green-300"
                />
                <button
                  type="submit"
                  className="flex items-center gap-2 px-4 py-2 bg-emerald-500 text-white rounded-lg text-sm hover:bg-emerald-600 transition-colors"
                >
                  <Send className="w-4 h-4" />
                  提交评论
                </button>
                
                {showSuccess && (
                  <p className="text-green-500 text-sm mt-2">
                    ✓ 评论已提交，等待审核后显示
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Articles() {
  const [selectedArticle, setSelectedArticle] = useState<typeof articles[0] | null>(null);

  return (
    <section id="articles" className="py-16 md:py-20 px-4 md:px-8 bg-[#faf9f7]">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="sticky-note note-green inline-block transform -rotate-1 mb-4">
            <h2 
              className="text-2xl md:text-3xl text-gray-800"
              style={{ fontFamily: "'Caveat', cursive" }}
            >
              00后投资人的 Creases of Thought
            </h2>
          </div>
          <p className="text-gray-500 text-sm ml-4">
            想做一个不人云亦云、扎实做研究、独立思考；不只筛选和锐评，更看见、陪伴和赋能的00后投资人。 🌱
          </p>
        </motion.div>

        {/* Subsection Title */}
        <motion.div
          className="mb-6 flex items-center gap-2"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="h-px flex-1 bg-gradient-to-r from-emerald-300 to-transparent" />
          <h3 
            className="text-xl text-gray-700 px-4"
            style={{ fontFamily: "'Caveat', cursive" }}
          >
            流动的坐标 Fluid Coordinates
          </h3>
          <div className="h-px flex-1 bg-gradient-to-l from-emerald-300 to-transparent" />
        </motion.div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article) => (
            <ArticleCard 
              key={article.id} 
              article={article} 
              onClick={() => setSelectedArticle(article)}
            />
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          className="mt-10 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <button className="sticky-note note-blue inline-flex items-center gap-2 transform hover:rotate-0 transition-all">
            <span className="text-gray-700">查看全部文章</span>
            <ArrowRight className="w-4 h-4 text-gray-500" />
          </button>
        </motion.div>
      </div>

      {/* Article Detail Modal */}
      <AnimatePresence>
        {selectedArticle && (
          <ArticleModal
            article={selectedArticle}
            onClose={() => setSelectedArticle(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
