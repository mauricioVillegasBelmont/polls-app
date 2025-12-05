import React from 'react';

import './progressBar.css';


interface ProgressBarProps {
  progress: number; // Value between 0 and 1
  className?: string;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ progress, className = '' }) => {
  const clampedProgress = Math.min(100,Math.max(0, progress));
  const percentage = clampedProgress * 100;

  return (
    <div className={`progress-bar-container ${className}`}>
      <div
        className="progress-bar"
      >
        <span className='meter' style={{ width: `${percentage}%` }} data-progress={`${Math.round(percentage)}%`}></span>
      </div>
    </div>
  );
};

export default ProgressBar;