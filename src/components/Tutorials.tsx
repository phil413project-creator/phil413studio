import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, X, Loader2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import Markdown from 'react-markdown';

interface Article {
  id: string | number;
  title: string;
  date: string;
  category: string;
  image: string;
  link?: string;
}

const fallbackArticles: Article[] = [
  {
    id: 1,
    title: '미드저니 V6 완벽 가이드: 텍스트 렌더링부터 디테일 컨트롤까지',
    date: '2023. 12. 24',
    category: 'Tutorial',
    image: 'https://images.unsplash.com/photo-1620121692029-d088224ddc74?q=80&w=2664&auto=format&fit=crop',
    link: '#'
  },
  {
    id: 2,
    title: '2024년 마케터를 위한 AI 툴 생태계 트렌드 리포트',
    date: '2023. 12. 18',
    category: 'Trend',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2670&auto=format&fit=crop',
    link: '#'
  },
  {
    id: 3,
    title: '자동화 AI 뉴스레터 파이프라인 만들기 (Zapier + GPT-4)',
    date: '2023. 12. 10',
    category: 'Tutorial',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2672&auto=format&fit=crop',
    link: '#'
  }
];

export default function Tutorials() {
  const [articles, setArticles] = useState<Article[]>(fallbackArticles);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Post reading modal state
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [articleContent, setArticleContent] = useState<string>('');
  const [contentLoading, setContentLoading] = useState(false);

  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (selectedArticle) {
       document.body.style.overflow = 'hidden';
    } else {
       document.body.style.overflow = 'unset';
    }
    return () => {
       document.body.style.overflow = 'unset';
    };
  }, [selectedArticle]);

  useEffect(() => {
    async function fetchTutorials() {
      try {
        const response = await fetch('/api/tutorials');
        if (!response.ok) {
          const data = await response.json();
          throw new Error(data.error || 'Failed to fetch');
        }
        const data = await response.json();
        
        if (data && data.length > 0) {
          setArticles(data);
        }
      } catch (err: any) {
        console.error("Error loading Notion data:", err);
        setError(`노션 연동 오류: ${err.message}`);
      } finally {
        setLoading(false);
      }
    }

    fetchTutorials();
  }, []);

  const openArticle = async (article: Article, e: React.MouseEvent) => {
    e.preventDefault();
    if (typeof article.id === 'string' && article.id.length > 5) {
      // It's a Notion ID
      setSelectedArticle(article);
      setContentLoading(true);
      setArticleContent('');
      try {
        const response = await fetch(`/api/tutorials/${article.id}`);
        if (!response.ok) throw new Error('Failed to fetch content');
        const data = await response.json();
        setArticleContent(data.content);
      } catch (error) {
        console.error(error);
        setArticleContent('게시글 내용을 불러오는데 실패했습니다.');
      } finally {
        setContentLoading(false);
      }
    } else if (article.link && article.link !== '#') {
      window.open(article.link, '_blank');
    }
  };

  const closeModal = () => {
    setSelectedArticle(null);
  };

  return (
    <section id="tutorials" className="py-32 bg-[#F5F5F7]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6"
        >
          <div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 mb-6">
              튜토리얼 & 트렌드.
            </h2>
            <p className="text-xl text-gray-500 font-medium max-w-xl">
              끊임없이 변화하는 AI 생태계.<br />
              누구보다 빠르게 인사이트를 읽어내고 공유합니다.
            </p>
            {error && (
              <p className="mt-4 text-sm text-red-500 bg-red-50 px-4 py-2 rounded-lg border border-red-100">
                {error} (기본 데이터가 표시됩니다)
              </p>
            )}
          </div>
          <a href="#" className="inline-flex items-center gap-1 text-blue-600 font-semibold hover:text-blue-700 transition-colors">
            전체 보기 <ChevronRight className="w-4 h-4" />
          </a>
        </motion.div>

        <div className="flex flex-col gap-6">
          {articles.map((article, index) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onClick={(e) => openArticle(article, e)}
              className="group cursor-pointer relative flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-10 p-4 sm:p-6 rounded-3xl bg-white shadow-sm hover:shadow-xl hover:shadow-black/5 transition-all duration-300"
            >
              <div className="w-full sm:w-64 h-48 sm:h-40 rounded-2xl overflow-hidden shrink-0">
                <img 
                  src={article.image || "https://images.unsplash.com/photo-1620121692029-d088224ddc74?q=80&w=2664&auto=format&fit=crop"} 
                  alt={article.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="flex-grow py-2 w-full">
                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-bold tracking-wider uppercase">
                    {article.category || 'Tutorial'}
                  </span>
                  <span className="text-xs sm:text-sm font-medium text-gray-400">{article.date}</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors line-clamp-2 sm:line-clamp-none">
                  {article.title}
                </h3>
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-gray-900/60 group-hover:text-blue-600 transition-colors">
                  글 읽기 <ChevronRight className="w-4 h-4" />
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedArticle && (
          <motion.div
            initial={{ opacity: 0, y: '100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-50 bg-white overflow-y-auto"
          >
            <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 md:py-20 relative">
              <button 
                onClick={closeModal}
                className="fixed top-4 right-4 p-3 rounded-full bg-white/90 backdrop-blur-md border border-gray-200/80 text-gray-900 hover:bg-gray-100 shadow-md transition-all duration-200 z-50 cursor-pointer"
                aria-label="닫기"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="mb-10 mt-6 sm:mt-0">
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs sm:text-sm font-bold tracking-wider uppercase">
                    {selectedArticle.category || 'Tutorial'}
                  </span>
                  <span className="text-xs sm:text-sm font-medium text-gray-500">{selectedArticle.date}</span>
                </div>
                <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold text-gray-900 leading-snug mb-6">
                  {selectedArticle.title}
                </h1>
                
                {selectedArticle.image && (
                  <img 
                    src={selectedArticle.image} 
                    alt={selectedArticle.title}
                    className="w-full h-auto max-h-[240px] sm:max-h-[500px] object-cover rounded-2xl md:rounded-3xl mb-8 sm:mb-12 shadow-sm"
                  />
                )}
              </div>

              {contentLoading ? (
                <div className="flex flex-col items-center justify-center py-20 opacity-50">
                  <Loader2 className="w-8 h-8 animate-spin text-gray-400 mb-4" />
                  <p className="text-gray-500 font-medium text-sm">본문을 불러오는 중입니다...</p>
                </div>
              ) : (
                <div className="prose prose-sm sm:prose-base md:prose-lg prose-blue max-w-none px-1 sm:px-2">
                  <Markdown>{articleContent}</Markdown>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
