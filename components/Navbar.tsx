import React, { useState, useEffect } from 'react';
import { Menu, X, Globe, User } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Destinations', href: '#destinations' },
    { name: 'Packages', href: '#packages' },
    { name: 'Offers', href: '#offers' },
    { name: 'About Us', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-4 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="bg-gradient-to-tr from-teal-500 to-cyan-400 p-2 rounded-lg">
            <Globe className="w-6 h-6 text-white" />
          </div>
          <span className={`text-2xl font-bold tracking-tight ${scrolled ? 'text-gray-800' : 'text-white'}`}>
            Alkatech
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className={`font-medium text-sm transition-colors hover:text-teal-500 ${scrolled ? 'text-gray-600' : 'text-white/90'}`}
            >
              {link.name}
            </a>
          ))}
          <button className={`flex items-center gap-2 px-4 py-2 rounded-full border ${scrolled ? 'border-teal-500 text-teal-600' : 'border-white/40 text-white'} hover:bg-teal-500 hover:text-white transition-all`}>
            <User className="w-4 h-4" />
            <span>Login</span>
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-gray-600 focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="w-8 h-8 text-gray-800" /> : <Menu className={`w-8 h-8 ${scrolled ? 'text-gray-800' : 'text-white'}`} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl border-t border-gray-100 flex flex-col p-6 gap-4 animate-in slide-in-from-top-5">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-lg font-medium text-gray-700 hover:text-teal-600 py-2 border-b border-gray-50 last:border-0"
            >
              {link.name}
            </a>
          ))}
          <button className="w-full bg-teal-500 text-white py-3 rounded-lg font-semibold mt-2">
            Login / Sign Up
          </button>
        </div>
      )}
    </nav>
  );
};
