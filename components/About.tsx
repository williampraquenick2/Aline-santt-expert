import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { IMAGES } from '../constants';

export const About: React.FC = () => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center gap-10">
          
          <div className="w-full md:w-1/2">
            <div className="relative rounded-2xl overflow-hidden shadow-xl aspect-[3/4] max-w-sm mx-auto">
              <img 
                src={IMAGES.about} 
                alt="Dra. Aline Santt atendendo" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end p-6">
                <p className="text-white font-medium text-lg">
                  Especialista pela São Leopoldo Mandic
                </p>
              </div>
            </div>
          </div>

          <div className="w-full md:w-1/2">
            <h3 className="text-brand-600 font-bold uppercase tracking-wider text-sm mb-2">
              Quem sou eu
            </h3>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Mais do que dentista, sua parceira nessa transformação.
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              Sou apaixonada pela ortodontia e pelo poder que um sorriso tem de mudar vidas. Minha formação na <strong>Faculdade São Leopoldo Mandic</strong>, referência nacional, me permite oferecer tratamentos seguros e eficazes.
            </p>
            
            <ul className="space-y-4 mb-8">
              {[
                "Especialista em Ortodontia",
                "Foco em alinhamento estético e funcional",
                "Atendimento exclusivo e individualizado",
                "Ambiente acolhedor e moderno"
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-brand-500 shrink-0 mt-0.5" />
                  <span className="text-gray-700 font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
};