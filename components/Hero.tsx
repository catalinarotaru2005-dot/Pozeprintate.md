
import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden pt-20 pb-20 lg:pt-32 lg:pb-40">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full opacity-20 pointer-events-none">
        <div className="absolute top-10 left-1/4 w-96 h-96 bg-purple-600 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-purple-900 rounded-full blur-[120px] animate-pulse delay-500"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full text-purple-400 text-sm font-medium mb-8 animate-fade-scale">
          <Sparkles className="w-4 h-4" />
          <span>Servicii Premium de Printare Foto</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tight stagger-1">
          Amintirile tale <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-purple-600">
            printate pe hârtie
          </span>
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto mb-4 font-light stagger-2">
          Tu faci comanda – noi printăm în aceeași zi!
        </p>
        
        <p className="text-lg text-gray-500 mb-10 stagger-3">
          Livrare rapidă în 1–2 zile lucrătoare prin toată Moldova.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4 stagger-4">
          <Link
            to="/comanda"
            className="w-full sm:w-auto px-10 py-5 bg-purple-600 hover:bg-purple-700 text-white text-lg font-bold rounded-2xl shadow-xl shadow-purple-600/20 transition-all transform hover:scale-105 active:scale-95 flex items-center justify-center space-x-2 animate-pulse-glow"
          >
            <span>COMANDĂ ACUM</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <a
            href="#how-it-works"
            className="w-full sm:w-auto px-10 py-5 bg-white/5 hover:bg-white/10 text-white text-lg font-bold rounded-2xl border border-white/10 transition-all hover:border-white/20"
          >
            Cum funcționează?
          </a>
        </div>

        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 opacity-50 px-4">
          <img src="https://picsum.photos/seed/photo1/300/400" className="rounded-xl rotate-[-3deg] shadow-2xl animate-float" style={{ animationDelay: '0s' }} alt="Example" />
          <img src="https://picsum.photos/seed/photo2/300/400" className="rounded-xl rotate-[5deg] translate-y-8 shadow-2xl animate-float" style={{ animationDelay: '1s' }} alt="Example" />
          <img src="https://picsum.photos/seed/photo3/300/400" className="rounded-xl rotate-[-2deg] shadow-2xl animate-float" style={{ animationDelay: '0.5s' }} alt="Example" />
          <img src="https://picsum.photos/seed/photo4/300/400" className="rounded-xl rotate-[4deg] translate-y-4 shadow-2xl animate-float" style={{ animationDelay: '1.5s' }} alt="Example" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
