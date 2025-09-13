
import React from 'react';

const destinations = [
  { name: 'Maldives', image: 'https://picsum.photos/400/500?random=10' },
  { name: 'Swiss Alps', image: 'https://picsum.photos/400/500?random=11' },
  { name: 'Kyoto, Japan', image: 'https://picsum.photos/400/500?random=12' },
  { name: 'Santorini, Greece', image: 'https://picsum.photos/400/500?random=13' },
];

const DestinationCard: React.FC<{ name: string; image: string }> = ({ name, image }) => (
  <div className="relative rounded-lg overflow-hidden shadow-lg group">
    <img src={image} alt={name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
    <h3 className="absolute bottom-4 left-4 text-white text-2xl font-bold">{name}</h3>
  </div>
);

const Destinations: React.FC = () => {
  return (
    <section id="destinations" className="py-20 bg-light">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-primary mb-2">Popular Destinations</h2>
        <p className="text-gray-600 mb-12 max-w-2xl mx-auto">Explore breathtaking locations curated by our travel experts. Your next great story starts here.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {destinations.map((dest) => (
            <DestinationCard key={dest.name} {...dest} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Destinations;
