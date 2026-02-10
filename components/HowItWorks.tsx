
import React from 'react';
import { Upload, Printer, Truck } from 'lucide-react';

const HowItWorks: React.FC = () => {
  const steps = [
    {
      icon: <Upload className="w-10 h-10" />,
      title: 'Încarci pozele',
      description: 'Selectezi pozele preferate direct de pe telefon sau PC.'
    },
    {
      icon: <Printer className="w-10 h-10" />,
      title: 'Noi le printăm',
      description: 'Echipamentele noastre de top asigură culori vii și rezistente.'
    },
    {
      icon: <Truck className="w-10 h-10" />,
      title: 'Primești comanda',
      description: 'Livrare prin curier sau oficiu în toată Moldova în 1-2 zile.'
    }
  ];

  return (
    <section id="how-it-works" className="py-24 bg-[#0a0a0a] relative">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16 animate-fade-up">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4 uppercase tracking-tighter">Cum funcționează</h2>
          <div className="w-20 h-1.5 bg-purple-600 mx-auto rounded-full"></div>
        </div>
        
        <div className="grid md:grid-cols-3 gap-12 relative">
          {/* Connecting Lines for Desktop */}
          <div className="hidden md:block absolute top-24 left-0 w-full h-0.5 border-t-2 border-dashed border-white/10 -z-0"></div>
          
          {steps.map((step, i) => (
            <div 
              key={i} 
              className="relative z-10 flex flex-col items-center text-center group animate-fade-up"
              style={{ animationDelay: `${(i + 1) * 200}ms` }}
            >
              <div className="w-24 h-24 bg-[#111] border border-white/5 rounded-[2rem] flex items-center justify-center text-purple-500 mb-8 transition-all duration-500 group-hover:bg-purple-600 group-hover:text-white group-hover:scale-110 group-hover:rotate-6 shadow-xl">
                {step.icon}
              </div>
              <h3 className="text-2xl font-black text-white mb-4 uppercase tracking-tight">{step.title}</h3>
              <p className="text-gray-400 text-lg max-w-[250px] leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
