import { motion } from 'motion/react';
import { Users, ArrowUpRight } from 'lucide-react';

const classes = [
  {
    id: 1,
    title: '의료/행정 실무를 위한 AI 워크샵',
    description: '환자 응대 자동화부터 병원 마케팅 효율화까지. 의료 현장과 행정 실무에 바로 적용할 수 있는 맞춤형 AI 활용 사례를 다룹니다.',
    target: '의료진, 병원 행정 담당자',
    link: 'https://mwx2xwm.notion.site/Ai-346cb417833980ac853ff55877a1d204?source=copy_link',
    image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=2670&auto=format&fit=crop',
    tag: 'B2B 맞춤형'
  },
  {
    id: 2,
    title: 'C-Level을 위한 AI 비즈니스 클래스',
    description: '조직의 생산성을 극대화하고 AI 트렌드를 비즈니스에 접목하기 위한 경영진 맞춤 인사이트와 실전 도입 전략을 제시합니다.',
    target: 'CEO, 임원진, 비즈니스 리더',
    link: 'https://mwx2xwm.notion.site/CBMC-Ai-305cb417833980d9a059c0e78bc457dd?pvs=143',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2670&auto=format&fit=crop',
    tag: '초청 강연'
  },
  {
    id: 3,
    title: '마케터를 위한 실전 콘텐츠 파이프라인',
    description: '기획안 작성, 카피라이팅, 비주얼 생성까지. 1인 마케터도 압도적인 퍼포먼스를 내는 AI 자동화 워크플로우.',
    target: '일반 직장인, 콘텐츠 마케터',
    link: '#',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop',
    tag: '클래스 준비중'
  }
];

export default function Classes() {
  return (
    <section id="classes" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 mb-6">
            역량을 확장하는 클래스.
          </h2>
          <p className="text-xl text-gray-500 font-medium max-w-2xl mx-auto">
            실무 경험을 바탕으로 압축한 핵심 노하우.<br />
            AI를 활용해 여러분의 작업 속도와 퀄리티를 혁신적으로 높여보세요.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {classes.map((cls, index) => (
            <motion.div
              key={cls.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="flex flex-col bg-[#F5F5F7] rounded-3xl overflow-hidden hover:scale-[1.02] transition-transform duration-300 group"
            >
              <div className="h-60 w-full relative">
                <img 
                  src={cls.image} 
                  alt={cls.title} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-gray-900 shadow-sm">
                  {cls.tag}
                </div>
              </div>
              
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{cls.title}</h3>
                <p className="text-gray-600 mb-8 flex-grow line-clamp-3">
                  {cls.description}
                </p>
                
                <div className="flex items-center justify-between mt-auto pt-6 border-t border-gray-200">
                  <div className="flex gap-4 text-sm font-medium text-gray-500">
                    <div className="flex items-center gap-1.5">
                      <Users className="w-4 h-4" />
                      {cls.target}
                    </div>
                  </div>
                  <a 
                    href={cls.link}
                    target={cls.link !== '#' ? '_blank' : undefined}
                    rel={cls.link !== '#' ? 'noopener noreferrer' : undefined}
                    className="flex items-center gap-1 text-sm font-bold text-blue-600 hover:text-blue-700 transition-colors"
                  >
                    상세 보기 <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
