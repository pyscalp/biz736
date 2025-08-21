import React from 'react';

/**
 * @param {object} props
 * @param {React.ElementType} [props.as='button'] - The component to render.
 * @param {'primary' | 'secondary'} [props.variant='primary'] - The button style variant.
 * @param {string} [props.className] - Additional CSS classes.
 * @param {React.ReactNode} props.children - The button content.
 */
const Button = ({ as: Component = 'button', variant = 'primary', className = '', children, ...props }) => {
  const baseClasses = 'inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-primary transition-colors duration-300';
  
  const variantClasses = {
    primary: 'bg-accent text-white hover:bg-accent-hover',
    secondary: 'bg-secondary text-text-main hover:bg-slate-600',
  };

  const combinedClasses = `${baseClasses} ${variantClasses[variant]} ${className}`;

  return (
    <Component className={combinedClasses} {...props}>
      {children}
    </Component>
  );
};

export default Button;