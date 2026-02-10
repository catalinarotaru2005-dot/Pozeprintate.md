
import React from 'react';
import { FAQ_ITEMS } from '../constants';
import { ChevronDown, Shield, Truck, HelpCircle, FileText } from 'lucide-react';

interface InfoPagesProps {
  type: 'faq' | 'terms' | 'shipping';
}

const InfoPages: React.FC<InfoPagesProps> = ({ type }) => {
  const renderContent = () => {
    switch (type) {
      case 'faq':
        return (
          <div className="space-y-6">
            <div className="flex items-center space-x-4 mb-12">
              <HelpCircle className="w-10 h-10 text-purple-500" />
              <h1 className="text-4xl font-black text-white">Întrebări Frecvente</h1>
            </div>
            <div className="space-y-4">
              {FAQ_ITEMS.map((item, i) => (
                <details key={i} className="group bg-[#111] border border-white/5 rounded-2xl p-6 open:bg-purple-600/5 transition-all">
                  <summary className="flex items-center justify-between cursor-pointer list-none">
                    <h3 className="text-lg font-bold text-white group-open:text-purple-400 transition-colors">{item.question}</h3>
                    <ChevronDown className="w-5 h-5 text-gray-500 group-open:rotate-180 transition-transform" />
                  </summary>
                  <p className="mt-4 text-gray-400 leading-relaxed">
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        );
      case 'terms':
        return (
          <div className="prose prose-invert max-w-none">
            <div className="flex items-center space-x-4 mb-12">
              <FileText className="w-10 h-10 text-purple-500" />
              <h1 className="text-4xl font-black text-white">Termeni și Condiții</h1>
            </div>
            <div className="bg-[#111] p-8 md:p-12 rounded-3xl border border-white/5 space-y-8 text-gray-400">
              <section>
                <h2 className="text-xl font-bold text-white mb-4">1. Acceptarea Termenilor</h2>
                <p>Prin utilizarea acestui site și plasarea unei comenzi, sunteți de acord să respectați acești Termeni și Condiții. Serviciile noastre sunt destinate persoanelor fizice și juridice din Republica Moldova.</p>
              </section>
              <section>
                <h2 className="text-xl font-bold text-white mb-4">2. Calitatea Imaginilor</h2>
                <p>pozeprintate.md nu este responsabil pentru calitatea finală a printului dacă imaginile încărcate au o rezoluție scăzută sau sunt neclare. Recomandăm utilizarea fotografiilor originale direct din dispozitiv.</p>
              </section>
              <section>
                <h2 className="text-xl font-bold text-white mb-4">3. Drepturi de Autor</h2>
                <p>Clientul garantează că deține toate drepturile asupra imaginilor încărcate. pozeprintate.md nu va utiliza imaginile dvs. în scopuri publicitare fără acordul prealabil scris.</p>
              </section>
              <section>
                <h2 className="text-xl font-bold text-white mb-4">4. Politica de Returnare</h2>
                <p>Fiind produse personalizate, fotografiile nu pot fi returnate decât în cazul unor defecte de fabricație evidente sau erori logistice din partea noastră.</p>
              </section>
            </div>
          </div>
        );
      case 'shipping':
        return (
          <div className="prose prose-invert max-w-none">
            <div className="flex items-center space-x-4 mb-12">
              <Truck className="w-10 h-10 text-purple-500" />
              <h1 className="text-4xl font-black text-white">Politica de Livrare</h1>
            </div>
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <div className="bg-purple-600/10 p-8 rounded-3xl border border-purple-500/20">
                <h3 className="text-xl font-bold text-white mb-4">Timp de Procesare</h3>
                <p className="text-gray-400">Comenzile plasate până la ora 14:00 sunt procesate și predate curierului în aceeași zi lucrătoare (Luni-Vineri).</p>
              </div>
              <div className="bg-white/5 p-8 rounded-3xl border border-white/10">
                <h3 className="text-xl font-bold text-white mb-4">Metodă de Livrare</h3>
                <p className="text-gray-400">Livrăm exclusiv prin NovaPost pe tot teritoriul Republicii Moldova, atât la oficii cât și direct la ușă.</p>
              </div>
            </div>
            <div className="bg-[#111] p-8 md:p-12 rounded-3xl border border-white/5 space-y-8 text-gray-400">
              <section>
                <h2 className="text-xl font-bold text-white mb-4">Termeni de Livrare</h2>
                <p>Durata standard de livrare este de 24-48 ore lucrătoare. În zilele de sărbătoare sau perioade aglomerate (Ex: Black Friday), acest termen poate fi prelungit.</p>
              </section>
              <section>
                <h2 className="text-xl font-bold text-white mb-4">Costuri</h2>
                <ul className="list-disc pl-5 space-y-2">
                  <li>Oficiu NovaPost: 58 MDL</li>
                  <li>Livrare în orașe (Curier): 77 MDL</li>
                  <li>Livrare în sate (Curier): 87 MDL</li>
                </ul>
              </section>
              <section>
                <h2 className="text-xl font-bold text-white mb-4">Verificarea Coletului</h2>
                <p>Vă rugăm să verificați integritatea ambalajului la primire. În caz de deteriorări vizibile, vă rugăm să completați un proces verbal cu reprezentantul NovaPost.</p>
              </section>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-20 animate-in fade-in duration-700">
      {renderContent()}
    </div>
  );
};

export default InfoPages;
