import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

import ubeCheesecakeNewsletter from '../assets/images/ube_cheesecake_newsletter_1780385820640.png';
import hospitalCrmDashboard from '../assets/images/hospital_crm_dashboard_1780385841228.png';
import churchImageMaker from '../assets/images/church_image_maker_1780385862334.png';

const works = [
  {
    id: 1,
    title: '글로벌 브랜드 AI 캠페인',
    category: 'Campaign Design',
    type: 'youtube',
    videoId: 'zhowNKM9aqM',
    link: 'https://www.youtube.com/watch?v=zhowNKM9aqM',
    linkText: 'YouTube에서 영상 보기',
    className: 'md:col-span-2 md:row-span-1',
  },
  {
    id: 2,
    title: '소셜 미디어 자동화 콘텐츠',
    category: 'Social Media',
    type: 'video',
    video: '/tiny_barista.mp4', 
    link: 'https://canva.link/8h2e8o3ibylk874',
    linkText: 'Canva에서 자세히 보기',
    className: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 3,
    title: '제품 런칭 3D 비주얼',
    category: '3D & Motion',
    type: 'youtube',
    videoId: '_9G3L1Qz9SQ',
    link: 'https://youtu.be/_9G3L1Qz9SQ?si=LPw_afF0j29qhja_',
    linkText: 'YouTube에서 영상 보기',
    className: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 4,
    title: '기획 브랜딩영상',
    category: 'AI Persona',
    type: 'youtube',
    videoId: 'W8EIhdwekSY',
    link: 'https://youtu.be/W8EIhdwekSY',
    linkText: 'YouTube에서 영상 보기',
    className: 'md:col-span-2 md:row-span-1',
  }
];

export default function WorkContents() {
  return (
    <section id="work" className="py-24 bg-[#F5F5F7] relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-gray-900 mb-5 font-sans">
            영상 포트폴리오.
          </h2>
          <p className="text-base md:text-xl text-gray-500 font-medium max-w-2xl leading-relaxed">
            브랜드 캠페인과 트렌디한 소셜미디어 포트폴리오입니다.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[340px]">
          {works.map((work, index) => {
            return (
              <motion.div
                key={work.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`flex flex-col rounded-[24px] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 bg-gray-900 ${work.className}`}
              >
                {/* Media Container */}
                <div className="relative w-full flex-grow overflow-hidden pointer-events-none group-hover:scale-105 transition-transform duration-700">
                  {work.type === 'youtube' && (
                    <iframe
                      src={`https://www.youtube.com/embed/${work.videoId}?autoplay=1&mute=1&loop=1&playlist=${work.videoId}&rel=0&modestbranding=1&controls=0&playsinline=1`}
                      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] border-0 opacity-80"
                      title={work.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    />
                  )}
                  {work.type === 'video' && work.video && (
                    <video
                      src={work.video}
                      className="absolute inset-0 w-full h-full object-cover opacity-80"
                      autoPlay
                      muted
                      loop
                      playsInline
                    />
                  )}
                  {work.type === 'image' && work.image && (
                    <img
                      src={work.image}
                      alt={work.title}
                      className="absolute inset-0 w-full h-full object-cover opacity-80"
                    />
                  )}
                  
                  {/* Category Badge */}
                  <div className="absolute top-4 left-4 z-10">
                    <span className="px-3 py-1.5 bg-black/60 backdrop-blur-md text-white text-[11px] font-bold rounded-full uppercase tracking-widest border border-white/20 shadow-sm">
                      {work.category}
                    </span>
                  </div>

                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                  {/* Title Overlay */}
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <h3 className="text-xl font-bold text-white mb-1 drop-shadow-md tracking-tight">{work.title}</h3>
                  </div>
                </div>

                {/* Link at the bottom */}
                {work.link && (
                  <div className="bg-white shrink-0 border-t border-gray-100 flex-none relative z-20">
                    <a
                      href={work.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-4 group/link"
                    >
                      <span className="text-sm font-bold text-gray-900 group-hover/link:text-blue-600 transition-colors">
                        {work.linkText}
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-gray-400 group-hover/link:text-blue-600 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 transition-all" />
                    </a>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Generous Divider */}
        <div className="my-24 h-[1px] bg-gray-200/50" />

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <span className="px-3 py-1.5 bg-blue-100 text-blue-700 rounded-full text-[10px] font-bold uppercase tracking-wider">
            Web & App Visualization
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-gray-900 mt-4 mb-5 font-sans">
            AI 시각화 포트폴리오.
          </h2>
          <p className="text-base md:text-xl text-gray-500 font-medium max-w-2xl leading-relaxed">
            기획부터 완성까지 AI 워크플로우를 유기적으로 조합해 개발한<br className="hidden md:block" />
            인터랙티브 기획 웹, 뉴스레터 및 비즈니스 대시보드 리스트입니다.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {[
            {
              id: 1,
              title: 'UBE Weekly Vol.1 뉴스레터',
              category: 'AI Newsletter',
              description: '클로드 디자인을 사용해 만든 우베 아이템 관련 주간 뉴스레터입니다.',
              image: ubeCheesecakeNewsletter,
              link: 'https://ube-weekly-vol1.netlify.app/',
              linkText: '기획 뉴스레터 페이지 바로가기'
            },
            {
              id: 2,
              title: '병원 CRM 대시보드',
              category: 'CRM Dashboard',
              description: '병원 환자 통계, 실시간 매출 현황 및 수술 유형별 지표 분석 카드를 직관적으로 대조해 보여주는 CRM 대시보드입니다.',
              image: hospitalCrmDashboard,
              link: 'https://namyangju-crm.netlify.app/',
              linkText: 'CRM 대시보드 바로가기'
            },
            {
              id: 3,
              title: '소형교회 주일학교를 위한 이미지 제작',
              category: 'AI Image Creator',
              description: '어린이 성경 동화, 3D 캐릭터 등 다채로운 커스텀 이미지 스타일 기풍을 제공하여 교사용 보조 이미지를 신속 제작하는 솔루션입니다.',
              image: churchImageMaker,
              link: 'https://ministry-ai-nu.vercel.app/',
              linkText: '이미지 제작 웹 바로가기'
            }
          ].map((app, index) => (
            <motion.div
              key={app.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group flex flex-col rounded-[28px] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 bg-white border border-gray-100"
            >
              {/* Image Header with Hover Effect */}
              <div className="relative aspect-[16/10] overflow-hidden bg-gray-50 border-b border-gray-100">
                <img
                  src={app.image}
                  alt={app.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-700 ease-out"
                />
                <div className="absolute top-4 left-4 z-10">
                  <span className="px-3 py-1.5 bg-black/70 backdrop-blur-md text-white text-[11px] font-bold rounded-full uppercase tracking-widest border border-white/10">
                    {app.category}
                  </span>
                </div>
              </div>

              {/* Text Body */}
              <div className="p-6 md:p-8 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                    {app.title}
                  </h3>
                  <p className="text-sm md:text-base text-gray-500 leading-relaxed font-medium mb-6">
                    {app.description}
                  </p>
                </div>

                <a
                  href={app.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between p-4 bg-gray-50 rounded-2xl group/btn hover:bg-black hover:text-white transition-all duration-300"
                >
                  <span className="text-sm font-bold text-gray-900 group-hover/btn:text-white transition-colors duration-300">
                    {app.linkText}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-gray-400 group-hover/btn:text-white group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5 transition-all duration-300" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
