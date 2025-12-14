import React from 'react';
import { MapPin } from 'lucide-react';
import { Button } from './Button';
import { IMAGES } from '../constants';

export const Hero: React.FC = () => {
  return (
    <section className="relative pt-8 pb-16 bg-gradient-to-b from-brand-50 to-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center text-center">
          
          {/* Badge Location */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-100 text-brand-800 text-sm font-medium mb-6 animate-fade-in-down">
            <MapPin className="w-4 h-4" />
            Americana e Mogi Mirim
          </div>

          {/* Headline */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-4 max-w-3xl">
            Olá! Eu sou a <span className="text-brand-600">Dra. Aline Santt</span>
          </h1>
          
          <h2 className="text-lg md:text-xl text-gray-600 mb-8 max-w-xl leading-relaxed">
            Especialista em transformar sorrisos e devolver a sua confiança com um tratamento ortodôntico personalizado.
          </h2>

          {/* Image Mobile First Approach - High Impact */}
          <div className="relative w-64 h-64 md:w-80 md:h-80 mb-8 rounded-full border-4 border-white shadow-2xl overflow-hidden shrink-0">
             <img 
               src={IMAGES.hero} 
               alt="Dra. Aline Santt" 
               className="w-full h-full object-cover object-top"
             />
          </div>

          {/* CTA */}
          <div className="w-full max-w-md space-y-3">
            <Button 
              text="Agendar 1ª consulta gratuita" 
              subtext="Resposta rápida • Sem compromisso"
              fullWidth={true}
            />
          </div>

        </div>
      </div>
    </section>
  );
};