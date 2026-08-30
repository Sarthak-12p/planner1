import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'primary' | 'success' | 'emerald' | 'warning' | 'danger' | 'purple' | 'cyan';
  size?: 'sm' | 'md';
}

export const Badge: React.FC<BadgeProps> = ({ children, variant = 'default', size = 'sm' }) => {
  const variantStyles = {
    default: 'bg-bg-border text-gray-300 border-gray-700',
    primary: 'bg-accent-blue/10 text-accent-blue border-accent-blue/30',
    success: 'bg-accent-emerald/10 text-accent-emerald border-accent-emerald/30',
    emerald: 'bg-accent-emerald/10 text-accent-emerald border-accent-emerald/30',
    warning: 'bg-accent-amber/10 text-accent-amber border-accent-amber/30',
    danger: 'bg-accent-rose/10 text-accent-rose border-accent-rose/30',
    purple: 'bg-accent-purple/10 text-accent-purple border-accent-purple/30',
    cyan: 'bg-accent-cyan/10 text-accent-cyan border-accent-cyan/30',
  };

  const sizeStyles = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-xs font-medium',
  };

  return (
    <span className={`inline-flex items-center gap-1 rounded-md border font-mono tracking-tight ${variantStyles[variant]} ${sizeStyles[size]}`}>
      {children}
    </span>
  );
};
