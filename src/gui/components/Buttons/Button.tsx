import React from 'react';
import './Button.css';


export interface ButtonProps {
  children: React.ReactNode;
  onClick: () => void;
  value?:string | number;
  className?: string;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  style?: React.CSSProperties;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  onClick,
  className = '',
  disabled = false,
  type = 'button'
}) => {
  return (
    <button
      className={`btn ${className} ${disabled ? 'disabled' : ''}`}
      type={type}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};
