import React from 'react';
import './Button.css';

import type{ButtonProps} from './Button';


interface ButtonCTAProps extends ButtonProps{
  onClick: (value?: string | number) => void;
}

export const ButtonRDV: React.FC<ButtonCTAProps> = ({
  children,
  onClick,
  value,
  className = '',
  disabled = false,
  type = 'button'
}) => {
  return (
    <button
      className={`btn ${className} ${disabled ? 'disabled' : ''}`}
      type={type}
      onClick={() => onClick(value)}
      disabled={disabled}
    >
      {children}
    </button>
  );
};
