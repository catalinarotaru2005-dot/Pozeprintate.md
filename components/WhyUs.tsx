
import React from 'react';
import { Zap, Heart, Star, MapPin, CreditCard, CheckCircle2 } from 'lucide-react';

const WhyUs: React.FC = () => {
  const perks = [
    { icon: <Star className="w-5 h-5" />, title: 'Calitate Premium', desc: 'Print profesional pe hârtie foto premium de înaltă densitate.' },
    { icon: <Heart className="w-5 h-5" />, title: 'Culori Vii', desc: 'Tehnologie de printare rezistentă în timp la raze UV.' },
    { icon: <Zap className="w-5 h-5" />, title: 'Procesare Rapidă', desc: 'Printezi azi, livrăm în aceeași zi prin NovaPost.' },
    { icon: <MapPin className="w-5 h-5" />, title: 'Toată Moldova', desc: 'Livrăm în orice oraș sau sat din țară în 24-48h.' },
    { icon: <CreditCard className="w-5 h-5" />, title: 'Fără Avans', desc: 'Plătești doar când primești coletul în mână (Ramburs).' },
  ];

  return (
    <section className="py-24 bg-[#0a0a0a] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="animate-fade-up">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-10 uppercase tracking-tighter">
              De ce să alegi <br />
              <span className="text-purple-500">POZEPRINTATE.MD?</span>
            </h2>
            <div className="space-y-8">
              {perks.map((perk, i) => (
                <div 
                  key={i} 
                  className="flex space-x-6 group animate-fade-up"
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  <div className="flex-shrink-0 w-14 h-14 bg-purple-600/10 rounded-2xl flex items-center justify-center text-purple-400 border border-purple-500/20 group-hover:bg-purple-600 group-hover:text-white transition-all duration-300 transform group-hover:scale-110">
                    {perk.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1 group-hover:text-purple-400 transition-colors">{perk.title}</h3>
                    <p className="text-gray-400 text-lg leading-relaxed">{perk.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative animate-fade-scale delay-300">
            <div className="absolute inset-0 bg-purple-600/20 blur-[120px] rounded-full animate-pulse"></div>
            <div className="relative z-10 p-4 bg-white/5 border border-white/10 rounded-[3rem] shadow-2xl animate-float">
              <img 
                src="https://images.unsplash.com/photo-1554048612-b6a482bc67e5?auto=format&fit=crop&q=80&w=1000" 
                className="rounded-[2.5rem] shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
                alt="Professional printing equipment"
              />
              <div className="absolute -bottom-6 -left-6 bg-purple-600 text-white p-6 rounded-3xl shadow-2xl flex items-center space-x-4">
                <div className="bg-white/20 p-2 rounded-lg">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-black text-2xl">100%</p>
                  <p className="text-sm font-bold opacity-80 uppercase">Calitate Garantată</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
