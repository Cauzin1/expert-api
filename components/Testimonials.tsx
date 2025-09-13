
import React from 'react';

const testimonials = [
  {
    quote: "Viajando Bem planned the trip of a lifetime for our family! Every detail was perfect, from the accommodations to the tours. We can't wait to book with them again.",
    name: 'Maria & Joao S.',
    location: 'Rio de Janeiro, Brazil',
    image: 'https://picsum.photos/100/100?random=20',
  },
  {
    quote: "The entire process was seamless and stress-free. The team was incredibly responsive and tailored the itinerary perfectly to our interests. Highly recommended!",
    name: 'Carlos P.',
    location: 'Lisbon, Portugal',
    image: 'https://picsum.photos/100/100?random=21',
  },
  {
    quote: "An absolutely unforgettable experience in the mountains. The guide was knowledgeable, and the views were breathtaking. Thank you, Viajando Bem, for the amazing memories.",
    name: 'Ana L.',
    location: 'Sao Paulo, Brazil',
    image: 'https://picsum.photos/100/100?random=22',
  },
];

const TestimonialCard: React.FC<typeof testimonials[0]> = ({ quote, name, location, image }) => (
  <div className="bg-white rounded-lg shadow-lg p-8 text-center flex flex-col items-center">
    <img src={image} alt={name} className="w-24 h-24 rounded-full mb-4 border-4 border-accent" />
    <div className="text-yellow-400 mb-4">
      <i className="fas fa-star"></i>
      <i className="fas fa-star"></i>
      <i className="fas fa-star"></i>
      <i className="fas fa-star"></i>
      <i className="fas fa-star"></i>
    </div>
    <p className="text-gray-600 italic mb-6">"{quote}"</p>
    <h4 className="font-bold text-primary text-lg">{name}</h4>
    <p className="text-gray-500">{location}</p>
  </div>
);

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-20 bg-light">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-primary">What Our Clients Say</h2>
          <p className="text-gray-600 mt-2">Real stories from our happy travelers.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.name} {...testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
