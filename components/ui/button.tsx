import React from 'react';

export const Button = ({ 
  children, 
  variant = 'primary', 
  className = "", 
  onClick,
  type = 'button'
}: { 
  children: React.ReactNode; 
  variant?: 'primary' | 'secondary' | 'ghost' | 'full'; 
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
}) => {
  const baseStyles = "px-7 py-3 rounded-[4px] font-sans font-medium text-[0.95rem] transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer active:scale-95";
  const variants = {
    primary: "bg-terra text-white hover:bg-terra-dark",
    secondary: "bg-transparent border-[1.5px] border-terra text-terra hover:bg-terra hover:text-white",
    ghost: "bg-transparent border border-border text-text-primary hover:bg-surface",
    full: "bg-terra text-white hover:bg-terra-dark w-full"
  };

  return (
    <button type={type} onClick={onClick} className={`${baseStyles} ${variants[variant]} ${className}`}>
      {children}
    </button>
  );
};
