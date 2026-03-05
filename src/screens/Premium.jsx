// Premium Screen - Shows premium features and upgrade option
import React from 'react';
import { useNavigate } from 'react-router-dom';
import PremiumBadge from '../components/PremiumBadge';
import PandaMascot from '../components/PandaMascot';

const PremiumFeatures = [
  {
    icon: '∞',
    title: 'Unlimited Disciplines',
    description: 'Track multiple habits and goals at once',
  },
  {
    icon: '📊',
    title: 'Advanced Analytics',
    description: 'Detailed insights and progress patterns',
  },
  {
    icon: '🎨',
    title: 'Premium Themes',
    description: 'Customize your app with beautiful themes',
  },
  {
    icon: '🐼',
    title: 'All Panda Evolutions',
    description: 'Unlock every panda stage and special forms',
  },
  {
    icon: '📅',
    title: '60-Day Programs',
    description: 'Access all discipline programs without limits',
  },
  {
    icon: '🔔',
    title: 'Smart Reminders',
    description: 'Personalized notification schedule',
  },
];

const PremiumScreen = () => {
  const navigate = useNavigate();

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#0F172A',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '32px 24px',
      color: '#F8FAFC',
    }}>
      {/* Header */}
      <div style={{
        textAlign: 'center',
        marginBottom: '32px',
      }}>
        <PremiumBadge size="large" showLabel style={{ marginBottom: '16px' }} />
        <h1 style={{
          fontSize: '28px',
          fontWeight: '700',
          marginBottom: '8px',
          background: 'linear-gradient(135deg, #F8FAFC 0%, #94A3B8 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}>
          Unlock Your Full Potential
        </h1>
        <p style={{
          fontSize: '16px',
          color: '#64748B',
          maxWidth: '320px',
        }}>
          Upgrade to Premium and take your discipline journey to the next level.
        </p>
      </div>

      {/* Panda with crown */}
      <div style={{
        marginBottom: '32px',
        position: 'relative',
      }}>
        <PandaMascot size="large" animated />
        <div style={{
          position: 'absolute',
          top: '-20px',
          right: '-20px',
          fontSize: '40px',
        }}>
          👑
        </div>
      </div>

      {/* Features List */}
      <div style={{
        width: '100%',
        maxWidth: '400px',
        marginBottom: '32px',
      }}>
        {PremiumFeatures.map((feature, index) => (
          <div
            key={index}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              padding: '16px',
              backgroundColor: '#1E293B',
              borderRadius: '12px',
              marginBottom: '12px',
            }}
          >
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '10px',
              backgroundColor: '#334155',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '20px',
              flexShrink: 0,
            }}>
              {feature.icon}
            </div>
            <div>
              <h3 style={{
                fontSize: '15px',
                fontWeight: '600',
                color: '#F8FAFC',
                marginBottom: '2px',
              }}>
                {feature.title}
              </h3>
              <p style={{
                fontSize: '13px',
                color: '#64748B',
              }}>
                {feature.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Pricing Button */}
      <button
        onClick={() => navigate('/pricing')}
        style={{
          width: '100%',
          maxWidth: '320px',
          padding: '16px 24px',
          borderRadius: '12px',
          fontSize: '16px',
          fontWeight: '600',
          background: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
          color: '#0F172A',
          border: 'none',
          cursor: 'pointer',
          transition: 'all 200ms ease',
          boxShadow: '0 0 20px rgb(245 158 11 / 0.3)',
        }}
      >
        View Pricing
      </button>

      {/* Back link */}
      <button
        onClick={() => navigate(-1)}
        style={{
          marginTop: '16px',
          background: 'none',
          border: 'none',
          color: '#64748B',
          fontSize: '14px',
          cursor: 'pointer',
          textDecoration: 'underline',
        }}
      >
        Maybe later
      </button>
    </div>
  );
};

export default PremiumScreen;
