
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import OrderPage from './pages/Order';
import Admin from './pages/Admin';
import About from './pages/About';
import Contact from './pages/Contact';
import InfoPages from './pages/InfoPages';
import WhatsAppButton from './components/WhatsAppButton';

const App: React.FC = () => {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/comanda" element={<OrderPage />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/despre-noi" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/faq" element={<InfoPages type="faq" />} />
            <Route path="/termeni" element={<InfoPages type="terms" />} />
            <Route path="/politica-livrare" element={<InfoPages type="shipping" />} />
          </Routes>
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </Router>
  );
};

export default App;
