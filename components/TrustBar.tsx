
import React from 'react';
import { ShieldCheck, Zap, Wallet, Package } from 'lucide-react';

const TrustBar: React.FC = () => {
  const items = [
    { icon: <ShieldCheck className="w-6 h-6" />, text: 'Calitate foto premium' },
    { icon: <Zap className="w-6 h-6" />, text: 'Livrare rapidă' },
    { icon: <Wallet className="w-6 h-6" />, text: 'Plată ramburs' },
    { icon: <Package className="w-6 h-6" />, text: 'Ambalare sigură' },
  ];

  return (
    <div className="bg-white/5 border-y border-white/5 py-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {items.map((item, i) => (
            <div 
              key={i} 
              className={`flex items-center justify-center space-x-3 text-gray-300 animate-fade-up`}
              style={{ animationDelay: `${i * 150}ms` }}
            >
              <div className="text-purple-500 bg-purple-500/10 p-2 rounded-lg">
                {item.icon}
              </div>
              <span className="font-medium text-sm md:text-base uppercase tracking-tight">{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TrustBar;
