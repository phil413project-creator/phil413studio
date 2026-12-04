import { motion } from 'motion/react';
import { Briefcase, User, Sparkles, Check, Globe } from 'lucide-react';

export default function AboutMe() {
  return (
    <section id="about" className="py-24 md:py-32 bg-white relative overflow-hidden border-t border-gray-100">
      {/* Decorative background glow */}
      <div className="absolute top-1/4 right-[10%] w-[500px] h-[500px] bg-blue-50/50 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-[5%] w-[400px] h-[400px] bg-indigo-50/30 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16 md:mb-20 text-center md:text-left"
        >
          <span className="px-3 py-1.5 bg-gray-100 text-gray-800 rounded-full text-[10px] font-bold uppercase tracking-wider">
            About the Studio
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-gray-900 mt-4 mb-5 font-sans">
            phil413 소개.
          </h2>
          <p className="text-base md:text-xl text-gray-500 font-medium max-w-2xl leading-relaxed">
            브랜드의 철학과 감성을 불어넣어 데이터로 가치를 증명하는 phil413 스튜디오의 여정입니다.
          </p>
        </motion.div>

        {/* Content Layout - Compact Single Column */}
        <div className="space-y-16">
          
          {/* 1. 스튜디오 소개 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-gray-900 text-white rounded-2xl">
                <User className="w-5 h-5" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-gray-900">스튜디오 소개 (ABOUT STUDIO)</h3>
            </div>
            
            <div className="p-6 md:p-8 rounded-3xl bg-gray-50/50 border border-gray-100 bg-white/20 backdrop-blur-sm shadow-sm leading-relaxed space-y-4">
              <p className="text-base md:text-lg text-gray-700 font-medium leading-relaxed">
                phil413studio는 브랜드와 소비자를 연결하며, 창의적 선교를 꿈꾸는 1인 콘텐츠 마케팅 스튜디오입니다.
              </p>
              <p className="text-sm md:text-base text-gray-600 font-medium leading-relaxed">
                한국외국어대학교 프랑스어학과와 동 대학원 신문방송학과를 졸업한 후, 지난 7년간 F&B 및 카페 원료 업계의 사내 마케터로서 다양한 브랜딩 프로젝트를 주도했습니다. 현재는 F&B 분야의 AI 콘텐츠 제작뿐만 아니라 의료, 교계 등 다양한 영역에서 AI 실무 활용 강의를 겸하고 있습니다.
              </p>
              <p className="text-sm md:text-base text-gray-600 font-medium leading-relaxed">
                트렌디한 콘텐츠 제작에 머무르지 않고, 데이터 분석과 인사이트를 토대로 소비자의 깊은 공감을 이끌어내며 자발적인 참여를 유도하는 맞춤형 솔루션을 기획하고 실행합니다.
              </p>
            </div>
          </motion.div>

          {/* 2. 경력 및 클라이언트 (CAREER & CLIENTS) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-8"
          >
            <div className="flex items-center gap-3 border-b border-gray-100 pb-4">
              <div className="p-2.5 bg-gray-900 text-white rounded-2xl">
                <Briefcase className="w-5 h-5" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-gray-900">경력 및 클라이언트 (CAREER & CLIENTS)</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              
              {/* Left Column: 경력 (CAREER) */}
              <div className="space-y-8">
                <h4 className="text-lg font-bold text-gray-800 border-l-4 border-blue-600 pl-3">
                  경력 (CAREER)
                </h4>
                
                <div className="space-y-8 pl-1">
                  
                  {/* Job 1 */}
                  <div className="relative pl-5 border-l border-gray-200">
                    <div className="absolute -left-[5px] top-1.5 w-2 h-2 rounded-full bg-blue-600" />
                    <div className="flex items-center justify-between gap-2 flex-wrap mb-1">
                      <span className="font-bold text-gray-900 text-base">
                        Taehyang / 글로벌사업본부
                      </span>
                      <span className="text-xs font-semibold text-blue-600 px-2.5 py-1 bg-blue-50 rounded-full">
                        브랜드 마케팅팀
                      </span>
                    </div>
                    <div className="flex justify-between text-xs text-gray-400 font-semibold mb-3">
                      <span>카페 원료 B2B회사</span>
                      <span>2024 ~ 현재</span>
                    </div>
                    <ul className="space-y-1.5 text-xs md:text-sm text-gray-500 font-medium">
                      <li>• B2B·B2C 통합 마케팅 설계 및 전개</li>
                      <li>• 인스타그램 계정 활성화 (0 → 1만 팔로워 달성)</li>
                      <li>• 트렌디한 생성형 AI 툴 연계 영상제작 프로세스 구축</li>
                      <li>• 오프라인 테이스팅 클래스 연계 신규 바이어 영입</li>
                    </ul>
                  </div>

                  {/* Job 2 */}
                  <div className="relative pl-5 border-l border-gray-200">
                    <div className="absolute -left-[5px] top-1.5 w-2 h-2 rounded-full bg-gray-400" />
                    <div className="flex items-center justify-between gap-2 flex-wrap mb-1">
                      <span className="font-bold text-gray-900 text-base">
                        Taehyang
                      </span>
                      <span className="text-xs font-semibold text-blue-600 px-2.5 py-1 bg-blue-50 rounded-full">
                        브랜드 마케팅팀
                      </span>
                    </div>
                    <div className="flex justify-between text-xs text-gray-400 font-semibold mb-3">
                      <span>카페 원료 B2B회사</span>
                      <span>2019 ~ 2023</span>
                    </div>
                    <ul className="space-y-1.5 text-xs md:text-sm text-gray-500 font-medium">
                      <li>• 대형 브랜드 컬래버레이션 공동 기획</li>
                      <li>• 공차 초당옥수수 베이스 론칭 프로모션 참여 (5억+ 매출)</li>
                      <li>• 식음료 와디즈 크라우드 펀딩 3회 연속 안착</li>
                    </ul>
                  </div>

                </div>
              </div>

              {/* Right Column: 클라이언트 (CLIENTS) */}
              <div className="space-y-8">
                <h4 className="text-lg font-bold text-gray-800 border-l-4 border-emerald-600 pl-3">
                  주요 클라이언트 & 프로젝트
                </h4>

                <div className="space-y-4 pl-1">
                  
                  {[
                    {
                      year: '2026',
                      client: 'CBMC',
                      desc: '기업 및 소상공인 대상 Ai 강의 진행'
                    },
                    {
                      year: '2026',
                      client: '남양주의사회',
                      desc: '병원홍보 및 행정 관계자를 위한 Ai 강의 진행'
                    },
                    {
                      year: '2026',
                      client: '의정부기독교연합',
                      desc: '소형교회 목회 및 양육을 위한 Ai 강의 기획'
                    },
                    {
                      year: '2025',
                      client: '마이달링',
                      desc: '자일리톨 캔디 브랜드 마케팅 통합 전개'
                    },
                    {
                      year: '2025',
                      client: 'JJ엔터',
                      desc: '행사기획회사 기업용 브랜드 마케팅 협약 수립'
                    }
                  ].map((cli, i) => (
                    <div 
                      key={i} 
                      className="p-4 rounded-2xl bg-gray-50/80 border border-gray-100 flex gap-3.5 items-start"
                    >
                      <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full shrink-0">
                        {cli.year}
                      </span>
                      <div>
                        <h5 className="font-bold text-gray-900 text-sm">{cli.client}</h5>
                        <p className="text-xs text-gray-500 font-semibold mt-1">{cli.desc}</p>
                      </div>
                    </div>
                  ))}

                </div>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
