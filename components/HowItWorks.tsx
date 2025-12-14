import React from 'react';
import { HOW_IT_WORKS } from '../constants';
import { ArrowDown } from 'lucide-react';

export const HowItWorks: React.FC = () => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900">
            Como funciona a Primeira Consulta
          </h2>
          <p className="text-gray-500 mt-2">Simples, rápido e sem custos.</p>
        </div>

        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-brand-100 -z-10"></div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {HOW_IT_WORKS.map((item, index) => (
              <div key={index} className="flex flex-col items-center text-center bg-white p-4">
                <div className="w-16 h-16 rounded-full bg-brand-600 text-white flex items-center justify-center text-2xl font-bold shadow-lg mb-4 relative">
                  {item.step}
                  {index < HOW_IT_WORKS.length - 1 && (
                     <div className="md:hidden absolute -bottom-8 text-brand-300">
                        <ArrowDown className="w-6 h-6" />
                     </div>
                  )}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};