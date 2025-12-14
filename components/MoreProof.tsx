import React from 'react';
import { IMAGES } from '../constants';

export const MoreProof: React.FC = () => {
  return (
    <section className="py-16 bg-gray-50 overflow-hidden">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-10">
          Bastidores & Atendimento
        </h2>
        
        {/* Simple Horizontal Scroll for Mobile, Grid for Desktop */}
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-4 md:grid md:grid-cols-2 md:overflow-visible">
          {IMAGES.gallery.map((img, index) => (
            <div key={index} className="snap-center shrink-0 w-[85vw] md:w-auto rounded-2xl overflow-hidden shadow-lg border border-gray-100">
               <img 
                 src={img} 
                 alt={`Bastidores Dra Aline ${index + 1}`}
                 className="w-full h-64 md:h-96 object-cover" 
               />
               <div className="bg-white p-4">
                 <p className="text-brand-700 font-medium text-center">
                    {index === 0 ? "Atendimento personalizado" : "Estrutura completa para você"}
                 </p>
               </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};