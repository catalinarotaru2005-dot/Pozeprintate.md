
import React, { useState } from 'react';

const Gallery: React.FC = () => {
  const [filter, setFilter] = useState<'all' | '10x15' | 'polaroid'>('all');

  const items = [
    { src: 'https://images.unsplash.com/photo-1551033406-611cf9a28f67?auto=format&fit=crop&q=80&w=600', type: '10x15', title: 'Peisaj de munte' },
    { src: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=600', type: 'polaroid', title: 'Portret prieteni' },
    { src: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&q=80&w=600', type: '10x15', title: 'Natură toamnă' },
    { src: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=600', type: 'polaroid', title: 'Moment urban' },
    { src: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&q=80&w=600', type: '10x15', title: 'Nuntă' },
    { src: 'https://images.unsplash.com/photo-1511367461989-f85a21fda167?auto=format&fit=crop&q=80&w=600', type: 'polaroid', title: 'Vacanță mare' },
  ];

  const filteredItems = filter === 'all' ? items : items.filter(i => i.type === filter);

  return (
    <section className="py-24 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">Exemple Reale</h2>
          <p className="text-xl text-gray-400 mb-10">Vezi calitatea și formatele noastre de printare</p>
          
          <div className="flex justify-center flex-wrap gap-4 mb-12">
            {(['all', '10x15', 'polaroid'] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-8 py-3 rounded-xl font-bold transition-all text-sm uppercase tracking-widest border ${
                  filter === f 
                  ? 'bg-purple-600 border-purple-600 text-white shadow-lg shadow-purple-600/20' 
                  : 'bg-transparent border-white/10 text-gray-500 hover:border-white/30'
                }`}
              >
                {f === 'all' ? 'Toate' : f === 'polaroid' ? 'Stil Polaroid' : 'Clasic 10x15'}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-16">
          {filteredItems.map((item, i) => (
            <div key={i} className="flex flex-col items-center group">
              <div className="relative mb-6">
                {item.type === 'polaroid' ? (
                  /* Polaroid Style Card */
                  <div className="bg-white p-4 pb-12 shadow-2xl transform rotate-[-2deg] group-hover:rotate-0 transition-transform duration-500 w-full max-w-[300px]">
                    <div className="aspect-square bg-gray-200 overflow-hidden">
                      <img src={item.src} className="w-full h-full object-cover" alt={item.title} />
                    </div>
                    <div className="mt-4 flex flex-col items-center">
                      <div className="h-0.5 w-1/2 bg-gray-100 mb-1"></div>
                      <div className="h-0.5 w-1/3 bg-gray-100"></div>
                    </div>
                  </div>
                ) : (
                  /* 10x15 Classic Style */
                  <div className="relative shadow-2xl transform rotate-[2deg] group-hover:rotate-0 transition-transform duration-500 w-full max-w-[380px]">
                    <div className="aspect-[3/2] border-[10px] border-white overflow-hidden bg-black shadow-inner">
                      <img src={item.src} className="w-full h-full object-cover" alt={item.title} />
                    </div>
                  </div>
                )}
                
                {/* Format Badge Overlay */}
                <div className="absolute -bottom-3 -right-3 bg-purple-600 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest shadow-xl opacity-0 group-hover:opacity-100 transition-opacity">
                  {item.type}
                </div>
              </div>
              
              <h4 className="text-gray-400 font-medium text-sm mt-2 opacity-60 group-hover:opacity-100 transition-opacity">
                {item.title}
              </h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
