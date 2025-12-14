import React from 'react';
import { Instagram, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300 py-12 pb-24 md:pb-12">
      <div className="container mx-auto px-4 text-center">
        <h3 className="text-2xl font-bold text-white mb-2">Dra. Aline Santt</h3>
        <p className="text-brand-500 font-medium mb-6">Ortodontia Especializada</p>
        
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 mb-8 text-sm">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-brand-500" />
            <span>Americana - SP</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-brand-500" />
            <span>Mogi Mirim - SP</span>
          </div>
        </div>

        <a 
          href="//www.instagram.com/alinesantt_ortodontia/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-white bg-gradient-to-tr from-purple-600 to-pink-600 px-6 py-2 rounded-full hover:opacity-90 transition-opacity mb-8"
        >
          <Instagram className="w-5 h-5" />
          <span>Siga no Instagram</span>
        </a>

        <div className="border-t border-gray-800 pt-8 text-xs text-gray-500">
          <p>© {currentYear} Dra. Aline Santt. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};