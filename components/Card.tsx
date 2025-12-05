import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'strong' | 'colored';
}

const Card: React.FC<CardProps> = ({ children, className = '', variant = 'default' }) => {
  const baseClass = "rounded-3xl transition-all duration-300 hover:shadow-lg";
  
  let variantClass = "glass-card p-6";
  if (variant === 'strong') variantClass = "glass-card-strong p-8";
  if (variant === 'colored') variantClass = "bg-gradient-to-br from-white/80 to-white/40 backdrop-blur-xl border border-white/60 p-6";

  return (
    <div className={`${baseClass} ${variantClass} ${className}`}>
      {children}
    </div>
  );
};

export default Card;