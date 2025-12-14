import React from 'react';
import { MessageCircle } from 'lucide-react';
import { WHATSAPP_LINK } from '../constants';

interface ButtonProps {
  text: string;
  subtext?: string;
  variant?: 'primary' | 'secondary' | 'outline';
  fullWidth?: boolean;
  className?: string;
}

export const Button: React.FC<ButtonProps> = ({ 
  text, 
  subtext, 
  variant = 'primary', 
  fullWidth = false,
  className = '' 
}) => {
  const baseStyles = "inline-flex flex-col items-center justify-center py-4 px-8 rounded-full transition-all duration-300 transform hover:-translate-y-1 shadow-lg font-bold text-lg group";
  
  const variants = {
    primary: "bg-brand-600 hover:bg-brand-500 text-white shadow-brand-500/30",
    secondary: "bg-white text-brand-700 hover:bg-gray-50 border-2 border-transparent shadow-gray-200/50",
    outline: "bg-transparent border-2 border-brand-600 text-brand-700 hover:bg-brand-50"
  };

  return (
    <a 
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      className={`${baseStyles} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
    >
      <div className="flex items-center gap-2">
        <MessageCircle className="w-6 h-6 animate-pulse" />
        <span>{text}</span>
      </div>
      {subtext && (
        <span className="text-xs font-normal opacity-90 mt-1 uppercase tracking-wide">
          {subtext}
        </span>
      )}
    </a>
  );
};