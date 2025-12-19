import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-dark-950 border-t border-gray-900 pt-10 pb-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-8 text-center md:text-left">
           {/* Brand */}
           <div>
              <h3 className="text-xl font-heading font-black text-white mb-2">A VOZ QUE <span className="text-blue-600">CONECTA</span></h3>
              <p className="text-gray-400 text-sm max-w-xs mx-auto md:mx-0">
                 Transforme sua comunicação hoje mesmo. Um método testado e aprovado.
              </p>
           </div>

           {/* Simple Links */}
           <div className="flex gap-6 text-sm text-gray-400">
             <a href="#" className="hover:text-blue-500 transition-colors">Sobre o Autor</a>
             <a href="#" className="hover:text-blue-500 transition-colors">O Conteúdo</a>
             <a href="#" className="hover:text-blue-500 transition-colors">Garantia</a>
           </div>
        </div>

        <div className="border-t border-gray-900 pt-6 flex flex-col md:flex-row justify-between items-center text-xs text-gray-600">
           <p>&copy; {new Date().getFullYear()} Marco Doesse. Todos os direitos reservados.</p>
           <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-gray-400">Termos de Uso</a>
              <a href="#" className="hover:text-gray-400">Política de Privacidade</a>
           </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;