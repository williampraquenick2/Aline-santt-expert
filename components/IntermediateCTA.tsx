import React from 'react';
import { Button } from './Button';

export const IntermediateCTA: React.FC = () => {
  return (
    <section className="py-16 bg-brand-700 text-white text-center">
      <div className="container mx-auto px-4 max-w-2xl">
        <h2 className="text-2xl md:text-3xl font-bold mb-4">
          Não adie mais o sorriso que você merece
        </h2>
        <p className="text-brand-100 mb-8 text-lg">
          A primeira consulta é 100% gratuita. Vamos conversar sem compromisso para entender o que você precisa?
        </p>
        <Button 
          text="Quero agendar agora" 
          variant="secondary"
          subtext="Clique para falar no WhatsApp"
        />
      </div>
    </section>
  );
};