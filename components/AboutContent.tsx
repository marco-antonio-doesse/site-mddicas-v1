import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

const AboutContent: React.FC = () => {
  return (
    <section className="py-16 md:py-20 px-4 bg-black relative border-t border-blue-900/20 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-1 bg-gradient-to-r from-transparent via-blue-700 to-transparent opacity-50"></div>
      
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-2xl md:text-4xl font-heading font-bold text-white mb-2">
            SOBRE O CONTEÚDO
          </h2>
          <div className="w-24 h-1.5 bg-blue-600 mx-auto rounded-full mb-8 shadow-[0_0_15px_rgba(37,99,235,0.5)]"></div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-dark-900/50 backdrop-blur-sm border border-blue-900/30 p-6 md:p-12 rounded-2xl relative overflow-hidden mb-12"
        >
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-600/10 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-purple-600/10 rounded-full blur-3xl"></div>

          <h3 className="text-lg md:text-2xl font-bold text-blue-100 mb-6 leading-relaxed">
            Você se sente frustrado por não conseguir transmitir sua autoridade? 
            <br className="hidden md:block"/> 
            Sua audiência se desengaja rapidamente durante suas apresentações?
          </h3>

          <div className="flex justify-center mb-6">
            <Sparkles className="w-8 h-8 text-blue-400 animate-pulse" />
          </div>

          <p className="text-gray-300 text-base md:text-lg leading-relaxed mb-6">
            Este guia é exatamente o que você precisa! Imagine-se comunicando-se com confiança e cativando a atenção do seu público a cada palavra. Aprenda técnicas comprovadas para se apresentar de maneira autêntica, utilizando entonação, pausas estratégicas e uma linguagem corporal poderosa.
          </p>

          <p className="text-white font-semibold text-base md:text-lg">
            Não perca mais tempo! Desbloqueie seu potencial na comunicação e alcance seus objetivos de forma extraordinária.
          </p>
        </motion.div>

        {/* Second Mockup Image - Larger Size */}
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8, delay: 0.3 }}
           className="relative max-w-4xl mx-auto mt-4 md:mt-8"
        >
           {/* Minimalist Glow Behind */}
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-blue-500/10 blur-[50px] rounded-full"></div>
           
           <img 
             src="https://i.imgur.com/PG5SFhK.png" 
             alt="Mockup do Livro Aberto"
             className="w-full h-auto relative z-10 drop-shadow-[0_0_20px_rgba(255,255,255,0.05)]"
           />
           
        </motion.div>

      </div>
    </section>
  );
};

export default AboutContent;