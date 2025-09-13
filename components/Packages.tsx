
import React from 'react';

const packages = [
  {
    title: 'Beach Paradise',
    price: '$1,999',
    duration: '7 Days / 6 Nights',
    features: ['Luxury Resort Stay', 'Scuba Diving Session', 'Private Beach Dinner', 'Airport Transfers'],
    icon: 'fa-sun',
    color: 'bg-cyan-500',
  },
  {
    title: 'Mountain Escape',
    price: '$1,499',
    duration: '5 Days / 4 Nights',
    features: ['Cozy Cabin Lodging', 'Guided Hiking Tours', 'Bonfire Nights', 'Scenic Viewpoints'],
    icon: 'fa-mountain',
    color: 'bg-green-500',
  },
  {
    title: 'City Explorer',
    price: '$2,499',
    duration: '10 Days / 9 Nights',
    features: ['5-Star Hotel', 'City Tour Pass', 'Museum & Gallery Tickets', 'Gourmet Dining'],
    icon: 'fa-city',
    color: 'bg-indigo-500',
  },
];

const PackageCard: React.FC<typeof packages[0]> = ({ title, price, duration, features, icon, color }) => (
  <div className="bg-white rounded-xl shadow-lg p-8 flex flex-col hover:shadow-2xl hover:scale-105 transition-all duration-300">
    <div className={`w-16 h-16 rounded-full ${color} text-white flex items-center justify-center text-3xl mb-4`}>
      <i className={`fas ${icon}`}></i>
    </div>
    <h3 className="text-2xl font-bold text-dark mb-2">{title}</h3>
    <p className="text-gray-500 mb-4">{duration}</p>
    <p className="text-4xl font-bold text-primary mb-6">{price}<span className="text-lg font-normal text-gray-500">/person</span></p>
    <ul className="space-y-3 text-gray-600 mb-8 flex-grow">
      {features.map((feature, index) => (
        <li key={index} className="flex items-center">
          <i className="fas fa-check-circle text-green-500 mr-3"></i>
          {feature}
        </li>
      ))}
    </ul>
    <a href="#contact" className="mt-auto bg-secondary text-white font-bold py-3 px-6 rounded-full text-center hover:bg-primary transition-colors duration-300">
      Book Now
    </a>
  </div>
);

const Packages: React.FC = () => {
  return (
    <section id="packages" className="py-20 bg-white">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-primary mb-2">Our Travel Packages</h2>
        <p className="text-gray-600 mb-12 max-w-2xl mx-auto">We offer a variety of packages to suit every traveler's dream. Find the perfect fit for your next adventure.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {packages.map((pkg) => (
            <PackageCard key={pkg.title} {...pkg} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Packages;
