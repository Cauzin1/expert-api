
import React, { useState } from 'react';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { href: '#home', label: 'Home' },
    { href: '#destinations', label: 'Destinations' },
    { href: '#packages', label: 'Packages' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <header className="bg-white/80 backdrop-blur-md shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#home" className="text-2xl font-bold text-primary flex items-center">
          <i className="fas fa-paper-plane mr-2"></i>
          Viajando Bem
        </a>
        
        <nav className="hidden md:flex space-x-8 items-center">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="text-gray-600 hover:text-primary transition-colors duration-300 font-medium">
              {link.label}
            </a>
          ))}
        </nav>

        <a href="#contact" className="hidden md:inline-block bg-accent hover:bg-yellow-500 text-dark font-bold py-2 px-6 rounded-full transition-transform duration-300 hover:scale-105">
          Plan Your Trip
        </a>
        
        <div className="md:hidden">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-primary focus:outline-none">
            <i className={`fas ${isMenuOpen ? 'fa-times' : 'fa-bars'} text-2xl`}></i>
          </button>
        </div>
      </div>
      
      {isMenuOpen && (
        <div className="md:hidden bg-white">
          <nav className="flex flex-col items-center space-y-4 py-4">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setIsMenuOpen(false)} className="text-gray-600 hover:text-primary transition-colors duration-300 font-medium text-lg">
                {link.label}
              </a>
            ))}
            <a href="#contact" onClick={() => setIsMenuOpen(false)} className="bg-accent hover:bg-yellow-500 text-dark font-bold py-3 px-8 rounded-full transition-transform duration-300 hover:scale-105 w-3/4 text-center">
              Plan Your Trip
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
