// Premium Badge Component - Shows "PRO" indicator
import React from 'react';

const PremiumBadge = ({ 
  size = 'medium', 
  showLabel = false,
  style = {} 
}) => {
  const sizes = {
    small: {
      padding: '2px 8px',
      fontSize: '10px',
    },
    medium: {
      padding: '4px 12px',
      fontSize: '12px',
    },
    large: {
      padding: '6px 16px',
      fontSize: '14px',
    },
  };

  const containerStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    background: 'linear-gradient(135deg, #F59E0B 0%, #FBBF24 100%)',
    borderRadius: '20px',
    color: '#0F172A',
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
    ...sizes[size],
    ...style,
  };

  const iconStyle = {
    width: size === 'small' ? 10 : size === 'large' ? 16 : 12,
    height: size === 'small' ? 10 : size === 'large' ? 16 : 12,
  };

  return (
    <div style={containerStyle}>
      <svg 
        style={iconStyle} 
        viewBox="0 0 24 24" 
        fill="currentColor"
      >
        <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
      </svg>
      {showLabel && <span>Pro</span>}
    </div>
  );
};

export default PremiumBadge;
