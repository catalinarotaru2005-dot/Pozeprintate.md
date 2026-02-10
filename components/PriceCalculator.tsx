
import React, { useState } from 'react';
import { Calculator } from 'lucide-react';
import { PRICE_PER_PHOTO } from '../constants';

const PriceCalculator: React.FC = () => {
  const [count, setCount] = useState<number>(30);

  return (
    <section className="py-24 bg-[#0a0a0a]">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-gradient-to-br from-purple-900/20 to-black p-8 md:p-12 rounded-[2rem] border border-white/5 shadow-2xl">
          <div className="flex items-center space-x-4 mb-10">
            <div className="bg-purple-600 p-3 rounded-2xl">
              <Calculator className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-white">Calculator Preț</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <label className="block text-gray-400 mb-4 text-sm font-medium uppercase tracking-wider">
                Număr de poze dorit:
              </label>
              <input
                type="range"
                min="30"
                max="1000"
                step="1"
                value={count}
                onChange={(e) => setCount(parseInt(e.target.value))}
                className="w-full h-2 bg-purple-900 rounded-lg appearance-none cursor-pointer accent-purple-500 mb-4"
              />
              <input
                type="number"
                min="30"
                value={count}
                onChange={(e) => setCount(Math.max(30, parseInt(e.target.value) || 0))}
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-3xl font-black text-white focus:outline-none focus:border-purple-500 transition-colors"
              />
              <p className="mt-4 text-sm text-gray-500">
                * Comanda minimă este de 30 de poze. Preț: 5 MDL/poză.
              </p>
            </div>

            <div className="text-center md:text-right bg-white/5 p-8 rounded-3xl border border-white/10">
              <p className="text-gray-400 mb-2 uppercase tracking-widest text-xs font-bold">Total Estimativ</p>
              <div className="text-6xl font-black text-white mb-2">
                {count * PRICE_PER_PHOTO}
                <span className="text-2xl ml-2 text-purple-500">MDL</span>
              </div>
              <p className="text-gray-500 text-sm">
                + livrare de la 58 MDL
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PriceCalculator;
