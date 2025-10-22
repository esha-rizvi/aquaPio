import React from 'react';
import AnimatedElement from './AnimatedElement';

const WhyChooseSection: React.FC = () => {
    const benefits = [
        {
            title: "Unmatched Purity",
            description: "Advanced filtration technology removes impurities while retaining beneficial minerals.",
            image: "https://picsum.photos/seed/pure/500/300"
        },
        {
            title: "Health Benefits",
            description: "Proper hydration with mineral-rich water boosts energy, improves skin, and aids digestion.",
            image: "https://picsum.photos/seed/health/500/300"
        },
        {
            title: "Quality Control",
            description: "Rigorous testing at every stage ensures every bottle meets the highest quality standards.",
            image: "https://picsum.photos/seed/quality/500/300"
        },
        {
            title: "Trusted Heritage",
            description: "As a product of Aqua Support, we bring decades of trust and expertise in water solutions.",
            image: "https://picsum.photos/seed/trust/500/300"
        }
    ];

    return (
        <section id="why-us" className="py-20 bg-softgray">
            <div className="container mx-auto px-6">
                <AnimatedElement className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-gray-800">The Aqua Pio Difference</h2>
                    <p className="text-gray-600 mt-2 max-w-2xl mx-auto">Discover why Aqua Pio is the superior choice for your hydration needs.</p>
                </AnimatedElement>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {benefits.map((benefit, index) => (
                        <AnimatedElement key={index} delay={index * 150}>
                            <div className="bg-white rounded-lg shadow-lg overflow-hidden h-full group">
                                <img src={benefit.image} alt={benefit.title} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300" />
                                <div className="p-6">
                                    <h3 className="font-bold text-xl text-gray-800 mb-2">{benefit.title}</h3>
                                    <p className="text-gray-600 text-sm leading-relaxed">{benefit.description}</p>
                                </div>
                            </div>
                        </AnimatedElement>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyChooseSection;
