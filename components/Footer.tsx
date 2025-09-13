
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-dark text-light pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center md:text-left">
          
          <div>
            <h3 className="text-xl font-bold mb-4 flex items-center justify-center md:justify-start">
              <i className="fas fa-paper-plane mr-2"></i> Viajando Bem
            </h3>
            <p className="text-gray-400">Crafting your unforgettable travel stories since 2010.</p>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4 text-white">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#home" className="text-gray-400 hover:text-accent transition-colors">Home</a></li>
              <li><a href="#destinations" className="text-gray-400 hover:text-accent transition-colors">Destinations</a></li>
              <li><a href="#packages" className="text-gray-400 hover:text-accent transition-colors">Packages</a></li>
              <li><a href="#contact" className="text-gray-400 hover:text-accent transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-white">Contact Us</h4>
            <ul className="space-y-2 text-gray-400">
              <li className="flex items-center justify-center md:justify-start"><i className="fas fa-map-marker-alt mr-2 w-4"></i>123 Travel Lane, Adventure City</li>
              <li className="flex items-center justify-center md:justify-start"><i className="fas fa-phone mr-2 w-4"></i>+55 (11) 99999-9999</li>
              <li className="flex items-center justify-center md:justify-start"><i className="fas fa-envelope mr-2 w-4"></i>contact@viajandobem.com</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-white">Follow Us</h4>
            <div className="flex justify-center md:justify-start space-x-4 text-2xl">
              <a href="#" className="text-gray-400 hover:text-accent transition-colors"><i className="fab fa-facebook-f"></i></a>
              <a href="#" className="text-gray-400 hover:text-accent transition-colors"><i className="fab fa-instagram"></i></a>
              <a href="#" className="text-gray-400 hover:text-accent transition-colors"><i className="fab fa-twitter"></i></a>
              <a href="#" className="text-gray-400 hover:text-accent transition-colors"><i className="fab fa-whatsapp"></i></a>
            </div>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-gray-700 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Viajando Bem. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
