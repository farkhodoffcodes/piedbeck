import React from 'react';
import { audioService } from '../services/audioService';

interface InteractiveButtonProps {
  text: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
  className?: string;
}

const InteractiveButton: React.FC<InteractiveButtonProps> = ({ text, onClick, variant = 'primary', className = '' }) => {
  
  const handleClick = () => {
    audioService.playClickSound();
    if (onClick) onClick();
  };

  const handleMouseEnter = () => {
    audioService.playHoverSound();
  };

  const baseStyle = "relative overflow-hidden group cursor-pointer font-display uppercase tracking-wide transition-transform active:scale-95";
  
  const styles = {
    primary: "bg-brand-yellow text-black px-8 py-3 rounded-full border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px]",
    secondary: "bg-brand-orange text-white px-6 py-2 rounded-lg"
  };

  return (
    <button
      onClick={handleClick}
      onMouseEnter={handleMouseEnter}
      className={`${baseStyle} ${styles[variant]} ${className}`}
    >
      <span className="relative z-10 flex items-center gap-2">
        {text}
        {variant === 'primary' && (
            <div className="w-6 h-6 bg-brand-orange rounded-full flex items-center justify-center text-white text-sm leading-none">
                +
            </div>
        )}
      </span>
    </button>
  );
};

export default InteractiveButton;