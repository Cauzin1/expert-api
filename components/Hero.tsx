
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center text-white">
      <div className="absolute inset-0 bg-black opacity-40 z-10"></div>
      <div 
        className="absolute inset-0 bg-cover bg-center" 
        style={{ backgroundImage: "url('https://picsum.photos/1920/1080?grayscale&blur=2&random=1')" }}
      ></div>
      <div className="relative z-20 text-center px-4">
        <h1 className="text-5xl md:text-7xl font-bold mb-4 leading-tight" style={{textShadow: '2px 2px 8px rgba(0,0,0,0.7)'}}>
          Discover the World with <span className="text-accent">Viajando Bem</span>
        </h1>
        <p className="text-xl md:text-2xl mb-8 font-light" style={{textShadow: '1px 1px 4px rgba(0,0,0,0.7)'}}>
          Custom travel experiences for unforgettable moments
        </p>
        <a 
          href="#contact" 
          className="bg-accent hover:bg-yellow-500 text-dark font-bold py-4 px-10 rounded-full text-lg transition-all duration-300 transform hover:scale-110 shadow-lg"
        >
          Plan Your Trip Now
        </a>
      </div>
    </section>
  );
};

export default Hero;
