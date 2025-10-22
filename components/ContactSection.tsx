import React from 'react';
import AnimatedElement from './AnimatedElement';

const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="py-20 bg-softgray">
      <div className="container mx-auto px-6">
        <div className="bg-white p-8 md:p-12 rounded-lg shadow-xl max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <AnimatedElement>
              <h2 className="text-3xl font-bold text-gray-800 mb-4">Become a Partner</h2>
              <p className="text-gray-600 mb-6">
                Join us in our mission to deliver pure hydration. We are looking for partners and distributors. For business inquiries, please fill out the form.
              </p>
              <div className="mt-8">
                <p className="text-sm text-gray-500 mb-2">A proud product of:</p>
                <a href="#" target="_blank" rel="noopener noreferrer" className="inline-block">
                  <img src="https://picsum.photos/seed/logo/150/40" alt="Aqua Support Logo" className="opacity-70 hover:opacity-100 transition-opacity" />
                </a>
              </div>
            </AnimatedElement>
            <AnimatedElement duration="duration-1000">
              <form>
                <div className="space-y-4">
                  <input type="text" placeholder="Your Name" className="w-full px-4 py-3 bg-gray-100 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 transition" />
                  <input type="email" placeholder="Email Address" className="w-full px-4 py-3 bg-gray-100 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 transition" />
                  <input type="text" placeholder="Company Name" className="w-full px-4 py-3 bg-gray-100 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 transition" />
                  <textarea placeholder="Your Message" rows={4} className="w-full px-4 py-3 bg-gray-100 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 transition"></textarea>
                </div>
                <button type="submit" className="mt-6 w-full px-8 py-3 bg-teal-500 text-white font-semibold rounded-full hover:bg-teal-600 transition-colors duration-300">
                  Submit Inquiry
                </button>
              </form>
            </AnimatedElement>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
