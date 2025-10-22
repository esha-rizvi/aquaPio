import React, { useState, useEffect } from 'react';
import { Product } from './ProductSection';

interface OrderModalProps {
    product: Product;
    onClose: () => void;
}

const OrderModal: React.FC<OrderModalProps> = ({ product, onClose }) => {
    const [quantity, setQuantity] = useState(1);
    const [isClosing, setIsClosing] = useState(false);

    const handleClose = () => {
        setIsClosing(true);
        setTimeout(() => {
            onClose();
        }, 300); // match transition duration
    };

    useEffect(() => {
        const handleEsc = (event: KeyboardEvent) => {
           if (event.key === 'Escape') {
            handleClose();
           }
        };
        window.addEventListener('keydown', handleEsc);
        document.body.style.overflow = 'hidden';

        return () => {
            window.removeEventListener('keydown', handleEsc);
            document.body.style.overflow = 'auto';
        };
    }, []);


    const total = product.price * quantity;

    return (
        <div 
            className={`fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 transition-opacity duration-300 ${isClosing ? 'opacity-0' : 'opacity-100'}`}
            onClick={handleClose}
            aria-modal="true"
            role="dialog"
        >
            <div 
                className={`bg-white rounded-lg shadow-2xl w-full max-w-md m-auto transition-all duration-300 ${isClosing ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}
                onClick={e => e.stopPropagation()}
            >
                <div className="p-6 relative">
                     <button onClick={handleClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors" aria-label="Close modal">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                    </button>

                    <h2 className="text-2xl font-bold text-gray-800 mb-4">Order Now</h2>
                    
                    <div className="flex items-center gap-4 mb-6 pb-6 border-b">
                        <img src={product.image} alt={product.size} className="w-20 h-20 object-cover rounded-md"/>
                        <div>
                            <h3 className="font-semibold text-lg">{product.size} Bottle</h3>
                            <p className="text-teal-600 font-bold">PKR {product.price}</p>
                        </div>
                    </div>

                    <form onSubmit={(e) => { e.preventDefault(); alert('Order placed!'); handleClose(); }}>
                        <div className="mb-4">
                            <label className="block text-sm font-medium text-gray-700 mb-2">Quantity</label>
                            <div className="flex items-center">
                                <button type="button" onClick={() => setQuantity(q => Math.max(1, q - 1))} className="px-3 py-1 bg-gray-200 rounded-l-md hover:bg-gray-300 transition-colors">-</button>
                                <input type="number" value={quantity} readOnly className="w-16 h-8 text-center border-t border-b border-gray-200 focus:outline-none"/>
                                <button type="button" onClick={() => setQuantity(q => q + 1)} className="px-3 py-1 bg-gray-200 rounded-r-md hover:bg-gray-300 transition-colors">+</button>
                            </div>
                        </div>
                        
                        <div className="mb-4">
                            <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name</label>
                            <input type="text" id="name" placeholder="John Doe" required className="mt-1 w-full px-4 py-2 bg-gray-100 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 transition" />
                        </div>
                         <div className="mb-6">
                            <label htmlFor="address" className="block text-sm font-medium text-gray-700">Delivery Address</label>
                            <textarea id="address" placeholder="123 Main St, City" rows={3} required className="mt-1 w-full px-4 py-2 bg-gray-100 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 transition"></textarea>
                        </div>

                        <div className="flex justify-between items-center bg-softgray -mx-6 -mb-6 px-6 py-4 rounded-b-lg">
                            <span className="font-bold text-xl">Total: PKR {total}</span>
                            <button type="submit" className="px-6 py-2 bg-teal-500 text-white font-semibold rounded-full hover:bg-teal-600 transition-colors duration-300">
                                Confirm Order
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default OrderModal;
