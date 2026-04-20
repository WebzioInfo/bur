import React from 'react';

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
  const btnClass = variant === 'primary' ? 'btn-pill-primary' : 'btn-pill-secondary';

  return (
    <button 
      className={`${btnClass} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
