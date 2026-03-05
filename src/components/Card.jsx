// Card Component - for content containers
import React from 'react';
import { colors } from '../theme/colors.js';

const Card = ({
  children,
  variant = 'default', // 'default' | 'elevated' | 'outlined' | 'gradient'
  padding = 'medium', // 'none' | 'small' | 'medium' | 'large'
  hoverable = false,
  onClick,
  className = '',
  style = {},
  ...props
}) => {
  const baseStyles = {
    borderRadius: '16px',
    backgroundColor: colors.neutral[50],
    transition: 'all 0.3s ease',
    cursor: onClick ? 'pointer' : 'default',
    overflow: 'hidden',
  };

  const paddingSizes = {
    none: '0',
    small: '12px',
    medium: '20px',
    large: '32px',
  };

  const variantStyles = {
    default: {
      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.08)',
      border: `1px solid ${colors.border.light}`,
    },
    elevated: {
      boxShadow: '0 8px 30px rgba(0, 0, 0, 0.12)',
      border: 'none',
    },
    outlined: {
      boxShadow: 'none',
      border: `2px solid ${colors.border.DEFAULT}`,
    },
    gradient: {
      background: colors.gradient.primary,
      boxShadow: '0 8px 30px rgba(123, 92, 255, 0.25)',
      border: 'none',
    },
  };

  const handleMouseEnter = (e) => {
    if (!hoverable && !onClick) return;
    
    if (variant === 'default') {
      e.currentTarget.style.transform = 'translateY(-4px)';
      e.currentTarget.style.boxShadow = '0 12px 40px rgba(0, 0, 0, 0.15)';
    } else if (variant === 'elevated') {
      e.currentTarget.style.transform = 'translateY(-6px)';
      e.currentTarget.style.boxShadow = '0 16px 50px rgba(0, 0, 0, 0.2)';
    } else if (variant === 'outlined') {
      e.currentTarget.style.borderColor = colors.primary.DEFAULT;
      e.currentTarget.style.backgroundColor = colors.background.lavender;
    } else if (variant === 'gradient') {
      e.currentTarget.style.transform = 'translateY(-4px)';
      e.currentTarget.style.boxShadow = '0 12px 40px rgba(123, 92, 255, 0.4)';
    }
  };

  const handleMouseLeave = (e) => {
    if (!hoverable && !onClick) return;
    
    e.currentTarget.style.transform = 'translateY(0)';
    
    if (variant === 'default') {
      e.currentTarget.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.08)';
    } else if (variant === 'elevated') {
      e.currentTarget.style.boxShadow = '0 8px 30px rgba(0, 0, 0, 0.12)';
    } else if (variant === 'outlined') {
      e.currentTarget.style.borderColor = colors.border.DEFAULT;
      e.currentTarget.style.backgroundColor = colors.neutral[50];
    } else if (variant === 'gradient') {
      e.currentTarget.style.boxShadow = '0 8px 30px rgba(123, 92, 255, 0.25)';
    }
  };

  const cardStyle = {
    ...baseStyles,
    padding: paddingSizes[padding],
    ...variantStyles[variant],
    ...style,
  };

  // If gradient variant, adjust text colors for contrast
  const isGradient = variant === 'gradient';

  return (
    <div
      style={cardStyle}
      onClick={onClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`card card-${variant} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

// Card Header component for structured content
Card.Header = ({ children, style = {} }) => (
  <div style={{ marginBottom: '16px', ...style }}>{children}</div>
);

// Card Title
Card.Title = ({ children, style = {} }) => (
  <h3 style={{ 
    margin: 0, 
    fontSize: '20px', 
    fontWeight: '700',
    color: colors.text.primary,
    ...style 
  }}>{children}</h3>
);

// Card Subtitle
Card.Subtitle = ({ children, style = {} }) => (
  <p style={{ 
    margin: '4px 0 0', 
    fontSize: '14px', 
    color: colors.text.muted,
    ...style 
  }}>{children}</p>
);

// Card Body
Card.Body = ({ children, style = {} }) => (
  <div style={{ ...style }}>{children}</div>
);

// Card Footer
Card.Footer = ({ children, style = {} }) => (
  <div style={{ 
    marginTop: '16px', 
    paddingTop: '16px', 
    borderTop: `1px solid ${colors.border.light}`,
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    ...style 
  }}>{children}</div>
);

export default Card;
