import React from 'react';
import { Button } from './Button';
import { CalendarCheck } from 'lucide-react';

export const FinalCTA: React.FC = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 max-w-3xl text-center">
        <div className="w-16 h-16 bg-brand-100 text-brand-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <CalendarCheck className="w-8 h-8" />
        </div>
        
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
          Vamos cuidar do seu sorriso?
        </h2>
        
        <p className="text-gray-600 text-lg mb-8 leading-relaxed">
          Você está a um clique de iniciar sua transformação. Agende sua avaliação gratuita e venha tomar um café comigo enquanto planejamos o seu melhor sorriso.
        </p>
        
        <div className="max-w-md mx-auto">
          <Button 
            text="Agendar minha visita gratuita" 
            subtext="Falar no WhatsApp"
            fullWidth={true}
          />
        </div>
        
        <p className="mt-4 text-sm text-gray-400">
          Vagas limitadas para avaliação gratuita nesta semana.
        </p>
      </div>
    </section>
  );
};