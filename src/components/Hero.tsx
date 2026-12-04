import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-white">
      {/* Spline 3D Background */}
      <div className="absolute inset-0 z-0">
        <iframe 
          src="https://my.spline.design/visionosiconsin3d-08ocxhroTMycW1V5dgjB2jnM/" 
          frameBorder="0" 
          width="100%" 
          height="100%"
          className="w-full h-full object-cover pointer-events-auto"
          title="3D VisionOS Icons"
        ></iframe>
      </div>

      {/* Hero Content - Clean, top-left aligned, dark text without box */}
      <div className="relative z-10 w-full h-full max-w-7xl mx-auto px-6 pt-24 sm:pt-40 pointer-events-none">
        <div className="max-w-xl text-left pointer-events-auto">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-blue-600 font-extrabold tracking-widest text-sm sm:text-base uppercase mb-4 drop-shadow-sm"
          >
            AI Content Marketing Studio
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-gray-900 tracking-tight leading-tight mb-6"
            style={{ textShadow: '0 4px 40px rgba(255,255,255,0.8), 0 0 20px rgba(255,255,255,0.8)' }}
          >
            새로운 영감을 <br className="hidden sm:block" /> 시각화하다.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-base sm:text-lg text-gray-800 font-bold max-w-lg mb-10 leading-relaxed"
            style={{ textShadow: '0 2px 30px rgba(255,255,255,1), 0 0 15px rgba(255,255,255,1)' }}
          >
            AI 기술을 활용해 한계를 뛰어넘는 콘텐츠를 기획하고 디자인합니다.
            <br className="hidden sm:block" />
            창의적인 결과물과 트렌디한 인사이트를 지금 확인해보세요.
          </motion.p>
          
          <motion.div
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.8, delay: 0.8 }}
          >
            <a href="#work" className="inline-flex items-center justify-center px-8 py-4 bg-gray-900 text-white rounded-full font-bold hover:bg-blue-600 hover:-translate-y-1 transition-all duration-300 shadow-xl">
              프로젝트 보기
            </a>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 right-10 z-20 hidden md:flex flex-col items-center gap-2 pointer-events-none"
      >
        <span className="text-gray-500 text-xs font-bold tracking-widest uppercase">Scroll</span>
        <div className="w-[1px] h-12 bg-gray-300 relative overflow-hidden">
          <motion.div 
            animate={{ top: ['-100%', '100%'] }}
            transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
            className="absolute top-0 left-0 w-full h-full bg-gray-900"
          />
        </div>
      </motion.div>
    </section>
  );
}
