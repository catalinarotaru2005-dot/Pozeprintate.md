
import React from 'react';
import { Link } from 'react-router-dom';
import { Check, Maximize2, RotateCcw } from 'lucide-react';

const Products: React.FC = () => {
  const products = [
    {
      id: '10x15',
      name: 'Poze Clasic 10x15',
      description: 'Formatul universal, perfect pentru albumele foto tradiționale și rame standard. Printare pe toată suprafața, fără margini albe.',
      image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=1000',
      price: '5 MDL / poză',
      features: ['Hârtie lucioasă/mată', 'Fără margini albe (Borderless)', 'Culori naturale și vii'],
      icon: <Maximize2 className="w-5 h-5" />,
      style: "border-none"
    },
    {
      id: 'Polaroid',
      name: 'Poze tip Polaroid',
      description: 'Stil vintage iconic cu margini albe late. Oferă un aspect retro fotografiilor tale, fiind ideale pentru decor sau cadouri personalizate.',
      image: 'https://images.unsplash.com/photo-1520182205149-1e5e4e7329b4?auto=format&fit=crop&q=80&w=1000',
      price: '5 MDL / poză',
      features: ['Aspect retro iconic', 'Margine albă specifică', 'Perfecte pentru mesaje scrise'],
      icon: <RotateCcw className="w-5 h-5" />,
      style: "border-[12px] border-white shadow-inner"
    }
  ];

  return (
    <section className="py-24 bg-white/5" id="produse">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4 uppercase tracking-tight">Formate Disponibile</h2>
          <p className="text-xl text-gray-400">Alege stilul care transformă momentele tale în obiecte de artă</p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {products.map((product) => (
            <div key={product.id} className="bg-[#111] rounded-[2.5rem] overflow-hidden border border-white/5 hover:border-purple-500/30 transition-all duration-500 group flex flex-col">
              <div className="h-80 relative overflow-hidden flex items-center justify-center bg-black/40 p-4">
                <div className={`relative transition-transform duration-700 group-hover:scale-105 ${product.id === 'Polaroid' ? 'w-3/4 aspect-[4/5] bg-white p-3 pb-12 shadow-2xl rotate-[-2deg]' : 'w-full h-full'}`}>
                  <img
                    src={product.image}
                    className={`w-full h-full object-cover ${product.id === '10x15' ? 'border-none' : ''}`}
                    alt={product.name}
                  />
                  {product.id === 'Polaroid' && (
                     <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-1/2 h-1 bg-gray-100 rounded-full opacity-50"></div>
                  )}
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-transparent to-transparent opacity-40"></div>
                <div className="absolute top-6 right-6 bg-purple-600 text-white px-5 py-2 rounded-full font-black text-sm shadow-xl z-10">
                  {product.price}
                </div>
              </div>
              
              <div className="p-8 md:p-10 flex-grow flex flex-col">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="p-2 bg-purple-500/10 text-purple-400 rounded-lg">
                    {product.icon}
                  </div>
                  <h3 className="text-3xl font-black text-white">{product.name}</h3>
                </div>
                
                <p className="text-gray-400 text-lg leading-relaxed mb-8 flex-grow">
                  {product.description}
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                  {product.features.map((feature) => (
                    <div key={feature} className="flex items-center space-x-3 text-gray-300">
                      <div className="w-5 h-5 rounded-full bg-purple-600/20 flex items-center justify-center flex-shrink-0">
                        <Check className="w-3 h-3 text-purple-500" />
                      </div>
                      <span className="text-sm font-medium">{feature}</span>
                    </div>
                  ))}
                </div>

                <Link
                  to={`/comanda?type=${product.id}`}
                  className="w-full text-center bg-white text-black hover:bg-purple-600 hover:text-white py-5 rounded-2xl font-black text-lg transition-all transform hover:translate-y-[-2px] shadow-lg active:scale-95 uppercase tracking-widest"
                >
                  ALEGE PRODUSUL
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
