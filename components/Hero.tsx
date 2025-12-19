import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';
import Button from './Button';

const Hero: React.FC = () => {
  const scrollToPricing = () => {
    document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-12 md:pt-20 md:pb-16 px-4 overflow-hidden bg-dark-950">
      {/* Background Ambience */}
      <div className="absolute inset-0 z-0 bg-radial-fade from-blue-900/20 via-dark-950 to-dark-950 opacity-60 pointer-events-none"></div>
      <div className="absolute top-0 right-0 w-[300px] h-[300px] md:w-[500px] md:h-[500px] bg-blue-600/10 rounded-full blur-[80px] md:blur-[120px] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center z-10">
        
        {/* Left Content */}
        <div className="flex flex-col gap-6 text-center lg:text-left order-2 lg:order-1">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-blue-900/30 border border-blue-500/30 text-blue-400 text-[10px] md:text-xs font-bold tracking-widest mb-4 uppercase">
              Lançamento Exclusivo
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-black leading-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-100 to-blue-400 drop-shadow-lg">
              A VOZ QUE <br/>
              <span className="text-blue-500">CONECTA</span>
            </h1>
            <p className="mt-4 text-lg md:text-xl lg:text-2xl font-bold text-gray-200 leading-snug">
              Método Eficaz para Desenvolver uma Presença Marcante e Conquistar Qualquer Público.
            </p>
          </motion.div>

          <motion.div
             initial={{ opacity: 0, x: -30 }}
             animate={{ opacity: 1, x: 0 }}
             transition={{ delay: 0.4, duration: 0.8 }}
             className="text-gray-400 text-base md:text-lg leading-relaxed space-y-4"
          >
             <p className="hidden md:block">
               Descubra um método simples e eficaz para transformar a maneira como você se comunica. 
               Desenvolva uma presença marcante, transmita suas ideias com clareza e conquiste a atenção de qualquer público.
             </p>
             <p className="md:hidden">
               Descubra um método simples e eficaz para transformar a maneira como você se comunica e conquiste a atenção de qualquer público.
             </p>
             <p>
               Neste guia, você vai descobrir os segredos do rádio que podem perfeitamente ser aplicados ao podcast, 
               lives e oratória moderna.
             </p>
             <div className="flex flex-col gap-2 pt-2 text-sm md:text-base">
                {["Técnicas testadas no ar", "Ideal para Rádio, TV e Podcast", "Comunique-se com autoridade"].map((item, idx) => (
                  <div key={idx} className="flex items-center justify-center lg:justify-start gap-2 text-blue-300">
                    <CheckCircle className="w-4 h-4 md:w-5 md:h-5 text-blue-500 shrink-0" />
                    <span className="font-medium text-left">{item}</span>
                  </div>
                ))}
             </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="pt-4 md:pt-6"
          >
            <Button onClick={scrollToPricing} className="w-full md:w-auto text-base md:text-lg shadow-blue-600/40">
              ADQUIRA JÁ
            </Button>
          </motion.div>
        </div>

        {/* Right Content - Mockup */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="relative flex justify-center items-center order-1 lg:order-2"
        >
          {/* Animated Glow behind book - White and Subtle */}
          <motion.div 
            animate={{ opacity: [0.05, 0.15, 0.05] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-0 bg-white blur-[60px] md:blur-[90px]"
          ></motion.div>
          
          {/* Simple Image Display */}
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
            className="relative z-10 w-[70%] md:w-full max-w-[400px] lg:max-w-full"
          >
             <img 
               src="https://i.imgur.com/uyjexEv.png" 
               alt="Capa do Livro A Voz Que Conecta"
               className="w-full h-auto object-contain drop-shadow-2xl"
               loading="eager"
               // @ts-ignore
               fetchpriority="high"
             />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;