
import React from 'react';

const HeroSection: React.FC = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center text-white">
      <div className="absolute inset-0 bg-black/50 z-10"></div>
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('https://picsum.photos/seed/water/1920/1080')" }}
      ></div>
      <div className="relative z-20 text-center animate-fade-in-up">
        <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-4">
          Stay Pure. Stay Hydrated.
        </h1>
        <p className="text-lg md:text-xl font-light text-white/90">
          Aqua Pio — A Product of Aqua Support.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <button className="px-8 py-3 bg-teal-500 text-white font-semibold rounded-full hover:bg-teal-600 transition-transform transform hover:scale-105 duration-300">
            Order Now
          </button>
          <button className="px-8 py-3 bg-white/20 backdrop-blur-sm text-white font-semibold rounded-full hover:bg-white/30 transition-transform transform hover:scale-105 duration-300">
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
