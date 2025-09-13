
import React, { useState } from 'react';
import { FormData, DestinationOption } from '../types';

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    destination: DestinationOption.BEACH,
    travelDates: '',
    travelers: 1,
    message: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof FormData, string>> = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setSubmitted(true);
      const message = `
*New Travel Inquiry - Viajando Bem*

*Name:* ${formData.name}
*Email:* ${formData.email}
*Phone:* ${formData.phone}
*Destination:* ${formData.destination}
*Travel Dates:* ${formData.travelDates || 'Not specified'}
*Number of Travelers:* ${formData.travelers}
*Message:* ${formData.message || 'No additional message.'}
      `.trim();

      const encodedMessage = encodeURIComponent(message);
      const whatsappNumber = '5511999999999';
      const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
      
      window.open(whatsappUrl, '_blank');
      
      setTimeout(() => {
        setFormData({
          name: '',
          email: '',
          phone: '',
          destination: DestinationOption.BEACH,
          travelDates: '',
          travelers: 1,
          message: '',
        });
        setSubmitted(false);
      }, 3000);
    }
  };
  
  const InputField: React.FC<{name: keyof FormData, label: string, type: string, required?: boolean}> = ({name, label, type, required}) => (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-gray-700">{label}</label>
      <input
        type={type}
        id={name}
        name={name}
        value={formData[name] as string | number}
        onChange={handleChange}
        required={required}
        className={`mt-1 block w-full px-3 py-2 bg-white border ${errors[name] ? 'border-red-500' : 'border-gray-300'} rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm`}
      />
      {errors[name] && <p className="mt-1 text-xs text-red-600">{errors[name]}</p>}
    </div>
  );

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-primary">Plan Your Dream Trip</h2>
          <p className="text-gray-600 mt-2">Fill out the form below and our experts will contact you with a personalized quote.</p>
        </div>
        
        <div className="max-w-3xl mx-auto bg-light p-8 rounded-lg shadow-xl">
          {submitted && <div className="bg-green-100 border-l-4 border-green-500 text-green-700 p-4 mb-6" role="alert"><p>Thank you! We're redirecting you to WhatsApp to send your inquiry.</p></div>}
          <form onSubmit={handleSubmit} noValidate>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <InputField name="name" label="Full Name" type="text" required />
              <InputField name="email" label="Email Address" type="email" required />
              <InputField name="phone" label="Phone Number" type="tel" required />
              
              <div>
                <label htmlFor="destination" className="block text-sm font-medium text-gray-700">Desired Destination</label>
                <select
                  id="destination"
                  name="destination"
                  value={formData.destination}
                  onChange={handleChange}
                  className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
                >
                  {Object.values(DestinationOption).map(opt => <option key={opt} value={opt}>{opt}</option>)}
                </select>
              </div>

              <InputField name="travelDates" label="Preferred Travel Dates" type="date" />
              
              <div>
                <label htmlFor="travelers" className="block text-sm font-medium text-gray-700">Number of Travelers</label>
                <input
                  type="number"
                  id="travelers"
                  name="travelers"
                  value={formData.travelers}
                  onChange={handleChange}
                  min="1"
                  className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
                />
              </div>

              <div className="md:col-span-2">
                <label htmlFor="message" className="block text-sm font-medium text-gray-700">Additional Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
                  placeholder="Tell us about your dream trip, special requests, or any questions you have."
                ></textarea>
              </div>
            </div>
            <div className="mt-8 text-center">
              <button 
                type="submit"
                className="w-full md:w-auto bg-accent hover:bg-yellow-500 text-dark font-bold py-3 px-12 rounded-full text-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Get Quote via WhatsApp
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
