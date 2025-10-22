
import React from 'react';
import AnimatedElement from './AnimatedElement';

const GallerySection: React.FC = () => {
  const images = [
    'https://picsum.photos/seed/lifestyle1/600/800',
    'https://picsum.photos/seed/product1/600/800',
    'https://picsum.photos/seed/lifestyle2/600/800',
    'https://picsum.photos/seed/product2/600/800',
  ];

  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <AnimatedElement className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800">Pure Moments</h2>
          <p className="text-gray-600 mt-2">Experience the clarity and freshness of Aqua Pio.</p>
        </AnimatedElement>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {images.map((src, index) => (
            <AnimatedElement key={index} className="group overflow-hidden rounded-lg shadow-lg">
              <img
                src={src}
                alt={`Aqua Pio Gallery Image ${index + 1}`}
                className="w-full h-full object-cover transform transition-transform duration-500 ease-in-out group-hover:scale-110"
              />
            </AnimatedElement>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
