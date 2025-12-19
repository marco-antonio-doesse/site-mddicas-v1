import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Star, ArrowRight } from 'lucide-react';

const MdTips: React.FC = () => {
  return (
    <section className="py-16 md:py-20 px-4 bg-black relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 md:mb-16 flex flex-col items-center">
          
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 text-blue-500 mb-6"
          >
            <Star className="w-5 h-5 fill-blue-500" />
            <Star className="w-5 h-5 fill-blue-500" />
            <Star className="w-5 h-5 fill-blue-500" />
          </motion.div>
          
          {/* Logo with Smaller + Softer Light Glow */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative mb-6"
          >
             {/* Softer + Smaller Glow */}
             <div className="absolute inset-0 bg-white/60 blur-2xl rounded-full scale-75"></div>
             
             <img 
               src="https://i.imgur.com/l93ucjp.png" 
               alt="MD Dicas Logo" 
               className="h-20 md:h-32 w-auto relative z-10 drop-shadow-[0_0_10px_rgba(255,255,255,0.4)]"
             />
          </motion.div>
          
          <h2 className="text-4xl font-heading font-black text-white mb-4 hidden">MD DICAS</h2>
          <div className="w-full max-w-xs mx-auto h-[1px] bg-gradient-to-r from-transparent via-blue-500 to-transparent mb-8"></div>
          
          <p className="text-gray-400 max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
             Paralelamente ao meu livro estarei divulgando outros e-books incríveis elaborados por profissionais renomados e com expertise em suas publicações. Abaixo de cada dica que eu publicar por aqui terá um link para você ter acesso direto. Bem estar, relacionamentos, saúde física e mental entre outras dicas.
          </p>
        </div>

        {/* Placeholders for future products */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
           {[1, 2, 3].map((item) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: item * 0.1 }}
                className="group relative bg-dark-900 rounded-xl border border-gray-800 hover:border-blue-600 transition-colors duration-300 overflow-hidden"
              >
                 <div className="aspect-[3/4] bg-dark-800 flex items-center justify-center relative overflow-hidden">
                    <BookOpen className="w-16 h-16 text-gray-700 group-hover:text-blue-500 transition-colors duration-300" />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-900 to-transparent opacity-60"></div>
                 </div>
                 <div className="p-6">
                    <div className="h-4 w-24 bg-blue-900/30 rounded mb-3"></div>
                    <div className="h-6 w-3/4 bg-gray-800 rounded mb-2"></div>
                    <div className="h-4 w-full bg-gray-800/50 rounded"></div>
                    
                    <div className="mt-6 pt-4 border-t border-gray-800 flex justify-between items-center text-gray-500 text-sm group-hover:text-blue-400 transition-colors">
                       <span>Em breve</span>
                       <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                    </div>
                 </div>
              </motion.div>
           ))}
        </div>
      </div>
    </section>
  );
};

export default MdTips;