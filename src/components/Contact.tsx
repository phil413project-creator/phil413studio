import { motion } from 'motion/react';
import { Calendar, Mail, ArrowRight } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-32 bg-black text-white relative overflow-hidden">
      {/* Decorative gradient blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
            함께 만들어갈 새로운 비전.
          </h2>
          <p className="text-xl text-white/60 font-medium max-w-2xl mx-auto">
            강연, 기업 교육, 맞춤형 AI 콘텐츠 제작 컨설팅까지. <br className="hidden md:block" />
            도움이 필요하시다면 언제든 편하게 연락해주세요.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Calendar Box */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="p-10 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl"
          >
            <div className="w-14 h-14 bg-blue-600 rounded-full flex items-center justify-center mb-8">
              <Calendar className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-2xl font-bold mb-4">온라인 1:1 커피챗 예약</h3>
            <p className="text-white/60 mb-8 leading-relaxed">
              Google Meet을 통해 30분간 가벼운 1:1 화상 미팅을 진행합니다. 
              궁금한 점이나 프로젝트 협업에 대해 자유롭게 이야기 나누어요.
            </p>
            <button className="w-full py-4 px-6 bg-white text-black font-semibold rounded-2xl hover:bg-white/90 transition-colors flex items-center justify-center gap-2 group">
              가능한 시간 확인하기 
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>

          {/* Contact Direct Box */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="p-10 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl flex flex-col justify-between"
          >
            <div>
              <div className="w-14 h-14 bg-white/10 rounded-full flex items-center justify-center mb-8">
                <Mail className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">직접 문의하기</h3>
              <p className="text-white/60 mb-8 leading-relaxed">
                상세한 제안서나 구체적인 문의사항이 있으시다면 이메일로 보내주세요.
                확인 후 24시간 이내에 회신 드리겠습니다.
              </p>
            </div>
            
            <div className="space-y-4">
              <a href="mailto:phil413project@gmail.com" className="block w-full py-4 px-6 border border-white/20 text-white font-semibold rounded-2xl hover:bg-white/10 transition-colors text-center">
                phil413project@gmail.com
              </a>
              <div className="pt-6 border-t border-white/10 text-white/50 text-sm">
                응답 가능 시간: 평일 10:00 - 18:00
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
