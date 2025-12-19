import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic2 } from 'lucide-react';

const authorImages = [
  "https://i.imgur.com/r9PfqQU.jpg",
  "https://i.imgur.com/NVoTar1.png",
  "https://i.imgur.com/C1ewDXO.png",
  "https://i.imgur.com/HprdSKe.png"
];

const AboutAuthor: React.FC = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    // Preload images to ensure smooth transitions without lag
    authorImages.forEach((src) => {
      const img = new Image();
      img.src = src;
    });

    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % authorImages.length);
    }, 5000); // Change image every 5 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-16 md:py-24 px-4 bg-dark-950 relative overflow-hidden">
        {/* Decorative Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(30,58,138,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(30,58,138,0.05)_1px,transparent_1px)] bg-[size:40px_40px]"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10 md:mb-16"
          >
            <h2 className="text-2xl md:text-5xl font-heading font-black text-white uppercase tracking-wider leading-tight">
              Conheça melhor quem <br/> <span className="text-blue-500">criou o conteúdo</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-center">
             {/* Author Image Carousel - Larger Size */}
             <motion.div 
               initial={{ opacity: 0, x: -50 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.7 }}
               className="lg:col-span-5 flex justify-center lg:justify-end"
             >
                <div className="relative w-full max-w-[340px] aspect-square md:w-[500px] md:h-[500px] group">
                   <div className="absolute inset-0 border-2 border-blue-500/30 rounded-2xl transform rotate-6 transition-transform group-hover:rotate-12"></div>
                   <div className="absolute inset-0 border-2 border-white/10 rounded-2xl transform -rotate-3 transition-transform group-hover:-rotate-6 bg-dark-900"></div>
                   
                   <div className="absolute inset-2 rounded-xl overflow-hidden shadow-2xl bg-dark-800">
                      <AnimatePresence mode="popLayout">
                        <motion.img 
                          key={currentImageIndex}
                          src={authorImages[currentImageIndex]} 
                          alt="Marco Doesse" 
                          initial={{ opacity: 0, scale: 1.1 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 1.5, ease: "easeInOut" }}
                          className="absolute inset-0 w-full h-full object-cover object-top"
                        />
                      </AnimatePresence>

                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-4 md:p-6 z-10">
                        <div className="flex items-center gap-3 text-blue-400">
                           <div className="p-2 bg-blue-900/50 rounded-full backdrop-blur-sm border border-blue-500/20">
                             <Mic2 className="w-4 h-4 md:w-5 md:h-5 text-blue-400" />
                           </div>
                           <span className="text-xs md:text-sm font-bold uppercase tracking-widest text-blue-100 drop-shadow-md">45 Anos de Experiência</span>
                        </div>
                      </div>
                   </div>
                </div>
             </motion.div>

             {/* Bio Text */}
             <motion.div 
               initial={{ opacity: 0, x: 50 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.7, delay: 0.2 }}
               className="lg:col-span-7 space-y-6 md:space-y-8 pl-0 lg:pl-10"
             >
                <div className="text-center lg:text-left">
                   <h3 className="text-3xl md:text-5xl font-heading font-bold text-white mb-2">Marco Doesse</h3>
                   <p className="text-blue-500 text-base md:text-lg font-medium tracking-wide uppercase">A Voz da Experiência</p>
                </div>
                
                <div className="w-24 h-1.5 bg-gradient-to-r from-blue-600 to-blue-400 rounded-full mx-auto lg:mx-0"></div>

                <div className="text-gray-300 space-y-4 md:space-y-6 leading-relaxed text-base md:text-lg text-justify lg:text-left">
                   <p>
                     <strong className="text-white">Marco Antônio Poletti Silva</strong>, ou simplesmente <strong className="text-white">Marco Doesse</strong>, não é apenas um nome; ele é uma verdadeira lenda no mundo do rádio, com uma impressionante trajetória de 45 anos repleta de conquistas e inspirações.
                   </p>
                   <p>
                     Desde suas origens como operador de áudio até seu papel atual como locutor e criador do <em className="text-blue-300">M. Doesse Studio de Áudios</em>, sua história é uma prova viva de que, com determinação e paixão, é possível alcançar qualquer objetivo. Ao longo de sua jornada, Doesse desempenhou diversos papéis, incluindo repórter e mestre de cerimônias, impactando a vida de muitos ao seu redor.
                   </p>
                   <p>
                     Agora, ele está pronto para compartilhar sua rica experiência e compromisso inabalável com a qualidade com você. Não perca a oportunidade de se inspirar na jornada deste comunicador apaixonado pela comunicação e descubra como você também pode transformar sua vida e carreira com dedicação e amor pelo que faz.
                   </p>
                </div>
             </motion.div>
          </div>
        </div>
    </section>
  );
};

export default AboutAuthor;