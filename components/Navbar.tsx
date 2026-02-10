
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Acasă', path: '/' },
    { name: 'Comandă', path: '/comanda' },
    { name: 'Despre noi', path: '/despre-noi' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center">
            <Logo size="md" />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:block">
            <div className="flex items-center space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`${
                    isActive(link.path)
                      ? 'text-purple-400 font-semibold'
                      : 'text-gray-300 hover:text-purple-400'
                  } transition-colors duration-200 text-sm uppercase tracking-wider`}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/comanda"
                className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-full font-bold transition-all transform hover:scale-105"
              >
                COMANDĂ ACUM
              </Link>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-400 hover:text-white focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-[#0a0a0a] border-b border-white/5 pb-4 px-4 space-y-2">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={`block px-3 py-3 rounded-md text-base font-medium ${
                isActive(link.path) ? 'bg-purple-900/20 text-purple-400' : 'text-gray-300'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/comanda"
            onClick={() => setIsOpen(false)}
            className="block w-full text-center bg-purple-600 text-white px-3 py-3 rounded-md font-bold"
          >
            COMANDĂ ACUM
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
