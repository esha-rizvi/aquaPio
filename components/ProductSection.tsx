import React, { useState } from 'react';
import AnimatedElement from './AnimatedElement';
import OrderModal from './OrderModal';

export interface Product {
    id: number;
    size: string;
    price: number;
    image: string;
    description: string;
}

const products: Product[] = [
  {
    id: 1,
    size: '250ml',
    price: 20,
    image: 'https://picsum.photos/seed/bottle250/500/500',
    description: 'Perfect for a quick refreshment on the go. Fits easily in any bag.'
  },
  {
    id: 2,
    size: '500ml',
    price: 35,
    image: 'https://picsum.photos/seed/bottle500/500/500',
    description: 'The ideal companion for your daily activities, from gym sessions to office work.'
  },
  {
    id: 3,
    size: '1 Liter',
    price: 50,
    image: 'https://picsum.photos/seed/bottle1000/500/500',
    description: 'Stay hydrated throughout the day with our popular 1-liter bottle.'
  },
  {
    id: 4,
    size: '6 Liter',
    price: 100,
    image: 'https://picsum.photos/seed/bottle6000/500/500',
    description: 'The family-size pack, ensuring pure water for everyone at home.'
  },
];

const ProductSection: React.FC = () => {
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

    return (
        <section id="product" className="py-20 bg-softgray">
            <div className="container mx-auto px-6">
                <AnimatedElement className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-gray-800">Choose Your Refreshment</h2>
                    <p className="text-gray-600 mt-2 max-w-2xl mx-auto">Pure, crisp, and revitalizing water, available in a size that's perfect for you.</p>
                </AnimatedElement>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {products.map((product, index) => (
                        <AnimatedElement key={product.id} delay={index * 150} duration="duration-700">
                            <div className="bg-white rounded-lg shadow-lg overflow-hidden h-full group flex flex-col transition-all duration-300 hover:shadow-2xl hover:-translate-y-2">
                                <div className="relative overflow-hidden">
                                    <img src={product.image} alt={`Aqua Pio ${product.size} Bottle`} className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300" />
                                </div>
                                <div className="p-6 flex-grow flex flex-col">
                                    <h3 className="font-bold text-xl text-gray-800 mb-2">{product.size} Bottle</h3>
                                    <p className="text-gray-600 text-sm leading-relaxed flex-grow">{product.description}</p>
                                    <div className="mt-4 pt-4 border-t border-gray-200 flex justify-between items-center">
                                        <p className="font-bold text-lg text-teal-600">PKR {product.price}</p>
                                        <button onClick={() => setSelectedProduct(product)} className="px-4 py-2 bg-teal-500 text-white text-sm font-semibold rounded-full hover:bg-teal-600 transition-all duration-300 transform hover:scale-105">
                                            Shop Now
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </AnimatedElement>
                    ))}
                </div>
            </div>
            {selectedProduct && <OrderModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />}
        </section>
    );
};

export default ProductSection;
