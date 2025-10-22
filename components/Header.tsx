
import React, { useState, useEffect } from 'react';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#about', label: 'About' },
    { href: '#product', label: 'Product' },
    { href: '#why-us', label: 'Why Us' },
    { href: '#gallery', label: 'Gallery' },
    { href: '#contact', label: 'Contact' },
  ];

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/80 backdrop-blur-sm shadow-md' : 'bg-transparent'}`}>
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#" className={`font-bold text-2xl transition-colors duration-300 ${scrolled ? 'text-teal-600' : 'text-white'}`}>
          Aqua Pio
        </a>
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => scrollToSection(e, link.href)}
              className={`text-sm font-medium transition-colors duration-300 ${scrolled ? 'text-gray-700 hover:text-teal-500' : 'text-white/90 hover:text-white'}`}
            >
              {link.label}
            </a>
          ))}
        </nav>
        <button className={`hidden md:block px-5 py-2 text-sm font-semibold rounded-full transition-all duration-300 ${scrolled ? 'bg-teal-500 text-white hover:bg-teal-600' : 'bg-white/90 text-teal-600 hover:bg-white'}`}>
          Order Now
        </button>
      </div>
    </header>
  );
};

export default Header;
