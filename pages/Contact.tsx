
import React from 'react';
import { Mail, Phone, MapPin, Send, MessageCircle } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-20 animate-in fade-in duration-700">
      <div className="text-center mb-20">
        <h1 className="text-5xl font-black text-white mb-6">Contactează-ne</h1>
        <p className="text-xl text-gray-400">Suntem aici să te ajutăm cu orice întrebare legată de comanda ta.</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-16">
        <div className="bg-[#111] p-8 md:p-12 rounded-[2.5rem] border border-white/5 shadow-2xl">
          <h2 className="text-2xl font-bold text-white mb-8">Trimite-ne un mesaj</h2>
          <form className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Nume</label>
                <input 
                  type="text" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-purple-500 transition-colors"
                  placeholder="Numele tău"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Email</label>
                <input 
                  type="email" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-purple-500 transition-colors"
                  placeholder="adresa@email.com"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Subiect</label>
              <input 
                type="text" 
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-purple-500 transition-colors"
                placeholder="Ex: Întrebare despre livrare"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Mesaj</label>
              <textarea 
                rows={5}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-purple-500 transition-colors"
                placeholder="Cum te putem ajuta?"
              ></textarea>
            </div>
            <button className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-4 rounded-xl flex items-center justify-center space-x-2 transition-all transform hover:scale-[1.02]">
              <Send className="w-5 h-5" />
              <span>Trimite Mesajul</span>
            </button>
          </form>
        </div>

        <div className="space-y-12">
          <div className="space-y-8">
            <h2 className="text-2xl font-bold text-white">Informații de Contact</h2>
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="bg-purple-600/10 p-4 rounded-2xl text-purple-400 border border-purple-500/20">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-white font-bold">Telefon</h4>
                  <p className="text-gray-400">067 574 039</p>
                  <p className="text-xs text-gray-600">Luni-Sâmbătă, 09:00 - 18:00</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="bg-purple-600/10 p-4 rounded-2xl text-purple-400 border border-purple-500/20">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-white font-bold">Email</h4>
                  <p className="text-gray-400">contact@pozeprintate.md</p>
                  <p className="text-xs text-gray-600">Răspundem în maxim 2 ore</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="bg-purple-600/10 p-4 rounded-2xl text-purple-400 border border-purple-500/20">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-white font-bold">Locație Studio</h4>
                  <p className="text-gray-400">Str. Mihai Eminescu 12, Chișinău</p>
                  <p className="text-xs text-gray-600">Doar pentru ridicări programate</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-purple-600 p-8 rounded-[2rem] text-white">
            <div className="flex items-center space-x-4 mb-4">
              <MessageCircle className="w-8 h-8" />
              <h3 className="text-2xl font-black">Ai nevoie de ajutor rapid?</h3>
            </div>
            <p className="mb-6 opacity-90">Suntem disponibili și pe WhatsApp pentru orice întrebări urgente legate de comanda ta.</p>
            <a 
              href="https://wa.me/37367574039" 
              target="_blank" 
              rel="noreferrer"
              className="inline-block bg-white text-purple-600 px-8 py-3 rounded-xl font-bold hover:bg-gray-100 transition-colors"
            >
              Contact WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
