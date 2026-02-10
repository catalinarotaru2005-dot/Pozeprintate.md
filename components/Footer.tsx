
import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Send } from 'lucide-react';
import Logo from './Logo';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#050505] pt-20 pb-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 md:col-span-1">
          <Link to="/" className="mb-6 block">
            <Logo size="sm" />
          </Link>
          <p className="text-gray-500 text-sm leading-relaxed mb-6">
            Păstrăm amintirile tale pe hârtie premium. Servicii profesionale de printare foto cu livrare în toată Republica Moldova.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="p-2 bg-white/5 hover:bg-purple-600 rounded-lg transition-colors text-white">
              <span className="sr-only">Instagram</span>
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" className="p-2 bg-white/5 hover:bg-purple-600 rounded-lg transition-colors text-white">
              <span className="sr-only">Facebook</span>
              <Facebook className="w-5 h-5" />
            </a>
            <a href="#" className="p-2 bg-white/5 hover:bg-purple-600 rounded-lg transition-colors text-white">
              <span className="sr-only">Telegram</span>
              <Send className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Link-uri utile</h4>
          <ul className="space-y-4 text-sm">
            <li><Link to="/despre-noi" className="text-gray-500 hover:text-purple-400 transition-colors">Despre noi</Link></li>
            <li><Link to="/comanda" className="text-gray-500 hover:text-purple-400 transition-colors">Comandă acum</Link></li>
            <li><Link to="/faq" className="text-gray-500 hover:text-purple-400 transition-colors">Întrebări frecvente</Link></li>
            <li><Link to="/contact" className="text-gray-500 hover:text-purple-400 transition-colors">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Legal</h4>
          <ul className="space-y-4 text-sm">
            <li><Link to="/termeni" className="text-gray-500 hover:text-purple-400 transition-colors">Termeni și condiții</Link></li>
            <li><Link to="/politica-livrare" className="text-gray-500 hover:text-purple-400 transition-colors">Politica de livrare</Link></li>
            <li><Link to="/admin" className="text-gray-500 hover:text-purple-400 transition-colors">Administrare</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Contact</h4>
          <ul className="space-y-4 text-sm text-gray-500">
            <li>Chișinău, Republica Moldova</li>
            <li><a href="tel:067574039" className="hover:text-purple-400">067 574 039</a></li>
            <li>contact@pozeprintate.md</li>
            <li className="pt-4">
              <span className="text-purple-400 font-bold block mb-2">Program:</span>
              Luni - Sâmbătă: 09:00 - 18:00
            </li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 pt-10 border-t border-white/5 text-center">
        <p className="text-gray-600 text-xs">
          © {new Date().getFullYear()} POZEPRINTATE.MD Moldova. Toate drepturile rezervate.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
