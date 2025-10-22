
import React from 'react';
import AnimatedElement from './AnimatedElement';

const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-softgray">
      <div className="container mx-auto px-6 text-center max-w-3xl">
        <AnimatedElement>
          <h2 className="text-3xl font-bold text-gray-800 mb-6">
            Pure Water, Pure Trust
          </h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            Aqua Pio is dedicated to providing the freshest, most revitalizing mineral-filtered water. Our mission combines advanced purification technology with the essential minerals your body needs, ensuring every sip is crisp, clean, and healthy.
          </p>
          <p className="text-gray-600 leading-relaxed font-medium">
            Backed by <span className="text-teal-600">Aqua Support’s</span> years of expertise in water solutions, Aqua Pio represents a new standard in hydration and quality you can depend on.
          </p>
        </AnimatedElement>
      </div>
    </section>
  );
};

export default AboutSection;
