import React from 'react';
import './ConfirmButton.css';

interface ConfirmButtonProps {
  onClick: () => void;
  disabled?: boolean;
  children?: React.ReactNode;
}

const ConfirmButton: React.FC<ConfirmButtonProps> = ({ onClick, disabled = false, children = 'Submit' }) => {
  return (
    <button
      className={`btn confirm-button ${disabled ? 'disabled' : ''}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

export {ConfirmButton};