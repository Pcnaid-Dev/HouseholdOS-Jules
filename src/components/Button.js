import React from 'react';

const Button = ({ children, onClick, className }) => {
  return (
    <button
      onClick={onClick}
      className={`bg-primary text-text-main font-bold py-2 px-4 rounded-lg hover:bg-primary-dark transition-colors ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;