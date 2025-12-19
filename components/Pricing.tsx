import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, CreditCard, Gift, Star } from 'lucide-react';
import Button from './Button';

const Pricing: React.FC = () => {
  const handleBuy = () => {
    window.location.href = "https://pay.hotmart.com/O103315223Y";
  };

  return (
    <section id="pricing" className="py-16 md:py-24 px-4 bg-gradient-to-b from-dark-950 to-blue-950/20 relative">
      {/* Glow Center */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-blue-600/10 blur-[80px] md:blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left: Sales Copy about Payment */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8 text-center lg:text-left"
          >
            <h2 className="text-3xl md:text-5xl font-heading font-black text-white leading-tight">
              ESCOLHA A <br/><span className="text-blue-500">MELHOR OPÇÃO</span>
            </h2>
            
            <div className="space-y-6 text-left">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-lg bg-blue-900/30 flex items-center justify-center border border-blue-500/30 flex-shrink-0">
                  <CreditCard className="w-6 h-6 text-blue-400" />
                </div>
                <div>
                   <h3 className="text-white font-bold text-lg mb-1">Flexibilidade no Pagamento</h3>
                   <p className="text-gray-400 text-sm leading-relaxed">
                     Aceitamos pagamentos via Pix e cartão de crédito, com a opção de parcelar. 
                     Isso facilita a aquisição de nossos produtos e serviços, permitindo um melhor planejamento do seu orçamento.
                   </p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-lg bg-blue-900/30 flex items-center justify-center border border-blue-500/30 flex-shrink-0">
                  <ShieldCheck className="w-6 h-6 text-green-400" />
                </div>
                <div>
                   <h3 className="text-white font-bold text-lg mb-1">Compra Segura</h3>
                   <p className="text-gray-400 text-sm leading-relaxed">
                     Seus dados estão protegidos. Garantia de satisfação ou seu dinheiro de volta conforme o código de defesa do consumidor.
                   </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: The Offer Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", bounce: 0.4 }}
            className="relative"
          >
             {/* Glowing border effect */}
             <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-600 rounded-2xl blur opacity-30 animate-pulse"></div>
             
             <div className="relative bg-dark-900 border border-blue-500/50 rounded-2xl p-6 md:p-10 shadow-2xl flex flex-col items-center text-center">
                
                {/* Badge */}
                <div className="absolute -top-5 bg-gradient-to-r from-yellow-500 to-amber-600 text-white text-[10px] md:text-xs font-bold px-4 py-2 rounded-full shadow-lg uppercase tracking-wider flex items-center gap-2">
                   <Star className="w-3 h-3 fill-white" /> Oferta Especial
                </div>

                <div className="mb-6 mt-2">
                   <h3 className="text-gray-400 text-xs md:text-sm uppercase tracking-[0.2em] mb-2">Por Apenas</h3>
                   <div className="flex items-start justify-center text-white">
                      <span className="text-lg md:text-2xl mt-2 font-light text-gray-400">R$</span>
                      <span className="text-6xl md:text-7xl font-black tracking-tighter mx-1 text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-400">37,90</span>
                   </div>
                </div>

                <div className="w-full bg-blue-900/20 rounded-lg p-3 mb-6 md:mb-8 border border-blue-800/30">
                   <p className="text-blue-300 text-xs md:text-sm font-medium flex items-center justify-center gap-2">
                      <Gift className="w-4 h-4" /> Pagamento 100% seguro com acesso imediato
                   </p>
                </div>

                <ul className="space-y-3 mb-8 text-left w-full px-2 md:px-4 text-gray-300 text-sm">
                   {['Acesso Vitalício', 'Atualizações Gratuitas', 'Suporte Exclusivo', 'Bônus Inclusos'].map((item, i) => (
                      <li key={i} className="flex items-center gap-3">
                         <div className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0"></div>
                         {item}
                      </li>
                   ))}
                </ul>

                <Button fullWidth onClick={handleBuy} className="text-lg md:text-xl py-4 md:py-5 shadow-lg shadow-blue-500/20">
                   QUERO COMPRAR AGORA
                </Button>

                <p className="mt-4 text-[10px] md:text-xs text-gray-500">
                   Promoção por tempo limitado.
                </p>
             </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Pricing;