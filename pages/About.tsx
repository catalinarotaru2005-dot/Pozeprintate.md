
import React from 'react';
import { Heart, ShieldCheck, Zap, Star } from 'lucide-react';

const About: React.FC = () => {
  const values = [
    {
      icon: <Star className="w-6 h-6" />,
      title: "Calitate Premium",
      desc: "Folosim doar hârtie foto de înaltă densitate și cerneluri rezistente la UV pentru rezultate care durează o viață."
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Viteză Maximă",
      desc: "Știm că abia aștepți pozele. De aceea, procesăm orice comandă în aceeași zi în care a fost plasată."
    },
    {
      icon: <ShieldCheck className="w-6 h-6" />,
      title: "Integritate",
      desc: "Fără plăți în avans ascunse. Plătești doar când ai coletul în mână și ești mulțumit de rezultat."
    },
    {
      icon: <Heart className="w-6 h-6" />,
      title: "Pasiune",
      desc: "Fiecare poză este verificată manual de un operator înainte de printare pentru a asigura încadrarea perfectă."
    }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-20 animate-in fade-in duration-700">
      <div className="text-center mb-16">
        <h1 className="text-5xl md:text-6xl font-black text-white mb-6">Povestea Noastră</h1>
        <p className="text-xl text-gray-400 font-light">Păstrăm amintirile tale vii, o fotografie pe rând.</p>
      </div>
      
      <div className="relative mb-20 rounded-[2.5rem] overflow-hidden aspect-video shadow-2xl border border-white/5">
        <img 
          src="https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&q=80&w=1200" 
          className="w-full h-full object-cover" 
          alt="Our workspace"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
      </div>

      <div className="prose prose-invert max-w-none space-y-8 text-gray-400 text-lg leading-relaxed mb-20">
        <p>
          pozeprintate.md s-a născut din pasiunea pentru fotografie și dorința de a păstra amintirile vii într-o eră digitală efemeră. Credem că o fotografie printată are o valoare sentimentală pe care un ecran nu o poate replica niciodată. O poză pe care o poți atinge, pe care o poți pune într-un album sau într-o ramă pe noptieră, devine parte din casa ta.
        </p>
        
        <p>
          Misiunea noastră este să oferim clienților din Republica Moldova un serviciu de printare foto de cea mai înaltă calitate, rapid și accesibil. Am investit în cele mai noi tehnologii de printare pentru a ne asigura că fiecare nuanță, fiecare zâmbet și fiecare peisaj surprins de tine este redat cu o fidelitate uluitoare.
        </p>

        <p>
          Suntem o echipă mică, dar dedicată, situată în inima Chișinăului, pregătită să transforme miile de poze din telefonul tău în obiecte de artă palpabile.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {values.map((v, i) => (
          <div key={i} className="bg-white/5 p-8 rounded-3xl border border-white/10 hover:border-purple-500/30 transition-all group">
            <div className="w-12 h-12 bg-purple-600/20 text-purple-400 rounded-xl flex items-center justify-center mb-6 group-hover:bg-purple-600 group-hover:text-white transition-colors">
              {v.icon}
            </div>
            <h3 className="text-xl font-bold text-white mb-3">{v.title}</h3>
            <p className="text-gray-500 text-base">{v.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default About;
