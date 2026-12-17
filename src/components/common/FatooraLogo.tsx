import React from 'react';
import fatooraLogoImg from '../../assets/images/fatoora_ai_logo_1786142203811.jpg';

interface FatooraLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  className?: string;
  variant?: 'light' | 'dark';
}

export const FatooraLogo: React.FC<FatooraLogoProps> = ({
  size = 'md',
  showText = true,
  className = '',
  variant = 'light',
}) => {
  const containerClasses = {
    sm: 'w-8 h-8 rounded-[10px]',
    md: 'w-10 h-10 rounded-[12px]',
    lg: 'w-12 h-12 rounded-[14px]',
    xl: 'w-16 h-16 rounded-[18px]',
  }[size];

  const imageSizes = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16',
  }[size];

  const textSizes = {
    sm: 'text-base',
    md: 'text-lg',
    lg: 'text-2xl',
    xl: 'text-3xl',
  }[size];

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      {/* 3D Gold & Orange FatooraAI Logo Badge */}
      <div
        className={`${containerClasses} flex items-center justify-center shrink-0 relative overflow-hidden shadow-xs border border-[#EFE6DD] bg-white group hover:scale-105 transition-transform duration-200`}
      >
        <img
          src={fatooraLogoImg}
          alt="FatooraAI Logo"
          className={`${imageSizes} object-cover rounded-[inherit]`}
          referrerPolicy="no-referrer"
        />
      </div>

      {showText && (
        <div className="flex flex-col">
          <span className={`font-extrabold tracking-tight ${textSizes} ${variant === 'dark' ? 'text-white' : 'text-gray-900'} leading-none flex items-center gap-0.5`}>
            Fatoora<span className="text-[#FF6B00]">AI</span>
          </span>
          <span className="text-[9px] font-bold tracking-widest text-[#D4AF37] uppercase mt-0.5">
            Enterprise Accounting
          </span>
        </div>
      )}
    </div>
  );
};
