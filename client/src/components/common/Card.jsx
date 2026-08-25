import React from 'react';

export const Card = ({
  children,
  className = '',
  hoverEffect = false,
  bordered = true,
  ...props
}) => {
  return (
    <div
      className={`bg-white rounded-2xl ${bordered ? 'border border-slate-200/90' : ''} shadow-soft ${
        hoverEffect ? 'hover:shadow-card hover:-translate-y-0.5 transition-all duration-300' : ''
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};
