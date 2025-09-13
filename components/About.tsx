
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <img 
              src="https://picsum.photos/600/400?random=2" 
              alt="Happy travelers" 
              className="rounded-lg shadow-2xl w-full"
            />
          </div>
          <div className="md:w-1/2 text-center md:text-left">
            <h2 className="text-4xl font-bold text-primary mb-4">About Viajando Bem</h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              At Viajando Bem, we believe that travel is more than just visiting new places; it's about creating lasting memories. Our passion is to craft personalized travel experiences that go beyond the ordinary. With our expert knowledge and attention to detail, we design journeys that are as unique as you are, ensuring every trip is a seamless and unforgettable adventure.
            </p>
            <div className="flex justify-center md:justify-start space-x-6 text-secondary">
              <div className="text-center">
                <i className="fas fa-map-marked-alt text-4xl mb-2"></i>
                <p className="font-semibold">Tailored Itineraries</p>
              </div>
              <div className="text-center">
                <i className="fas fa-headset text-4xl mb-2"></i>
                <p className="font-semibold">24/7 Support</p>
              </div>
              <div className="text-center">
                <i className="fas fa-star text-4xl mb-2"></i>
                <p className="font-semibold">Exceptional Value</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
