// Button Component - Primary/Secondary variants
import React from 'react';
import { colors } from '../theme/colors.js';

const Button = ({
  children,
  variant = 'primary', // 'primary' | 'secondary' | 'outline' | 'ghost'
  size = 'medium', // 'small' | 'medium' | 'large'
  disabled = false,
  loading = false,
  fullWidth = false,
  onClick,
  type = 'button',
  className = '',
  ...props
}) => {
  const baseStyles = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    borderRadius: '12px',
    fontWeight: '600',
    cursor: disabled ? 'not-allowed' : 'pointer',
    transition: 'all 0.2s ease',
    border: 'none',
    outline: 'none',
    opacity: disabled ? 0.6 : 1,
    width: fullWidth ? '100%' : 'auto',
  };

  const sizeStyles = {
    small: {
      padding: '8px 16px',
      fontSize: '14px',
    },
    medium: {
      padding: '12px 24px',
      fontSize: '16px',
    },
    large: {
      padding: '16px 32px',
      fontSize: '18px',
    },
  };

  const variantStyles = {
    primary: {
      background: colors.gradient.primary,
      color: colors.text.light,
      boxShadow: '0 4px 14px rgba(123, 92, 255, 0.35)',
    },
    secondary: {
      background: colors.background.lavenderDark,
      color: colors.text.primary,
      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
    },
    outline: {
      background: 'transparent',
      color: colors.primary.DEFAULT,
      border: `2px solid ${colors.primary.DEFAULT}`,
      boxShadow: 'none',
    },
    ghost: {
      background: 'transparent',
      color: colors.text.secondary,
      boxShadow: 'none',
    },
  };

  const handleMouseEnter = (e) => {
    if (disabled || loading) return;
    if (variant === 'primary') {
      e.target.style.transform = 'translateY(-2px)';
      e.target.style.boxShadow = '0 6px 20px rgba(123, 92, 255, 0.45)';
    } else if (variant === 'secondary') {
      e.target.style.background = colors.background.lavender;
      e.target.style.transform = 'translateY(-1px)';
    } else if (variant === 'outline') {
      e.target.style.background = colors.primary.light + '20';
    } else if (variant === 'ghost') {
      e.target.style.background = colors.background.lavender;
    }
  };

  const handleMouseLeave = (e) => {
    if (disabled || loading) return;
    e.target.style.transform = 'translateY(0)';
    if (variant === 'primary') {
      e.target.style.boxShadow = '0 4px 14px rgba(123, 92, 255, 0.35)';
    } else if (variant === 'secondary') {
      e.target.style.background = colors.background.lavenderDark;
    } else if (variant === 'outline') {
      e.target.style.background = 'transparent';
    } else if (variant === 'ghost') {
      e.target.style.background = 'transparent';
    }
  };

  const buttonStyle = {
    ...baseStyles,
    ...sizeStyles[size],
    ...variantStyles[variant],
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      style={buttonStyle}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={className}
      {...props}
    >
      {loading && (
        <span
          style={{
            width: '16px',
            height: '16px',
            border: '2px solid currentColor',
            borderTopColor: 'transparent',
            borderRadius: '50%',
            animation: 'spin 0.8s linear infinite',
          }}
        />
      )}
      {children}
      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </button>
  );
};

export default Button;
