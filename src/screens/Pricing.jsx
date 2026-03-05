// Pricing Page - Subscription tiers
import React from 'react';
import { useNavigate } from 'react-router-dom';
import PremiumBadge from '../components/PremiumBadge';

const Pricing = () => {
  const navigate = useNavigate();

  const handleSubscribe = (tier) => {
    // In a real app, this would trigger payment flow
    alert(`Thanks for your interest! This would open payment for ${tier} tier.`);
  };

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
          color: '#F8FAFC',
        }}>
          Choose Your Plan
        </h1>
        <p style={{
          fontSize: '16px',
          color: '#64748B',
          maxWidth: '320px',
        }}>
          Unlock your full potential with Premium.
        </p>
      </div>

      {/* Pricing Cards */}
      <div style={{
        width: '100%',
        maxWidth: '400px',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
        marginBottom: '32px',
      }}>
        {/* Monthly Plan */}
        <div style={{
          padding: '24px',
          backgroundColor: '#1E293B',
          borderRadius: '16px',
          border: '2px solid #334155',
          transition: 'all 200ms ease',
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '16px',
          }}>
            <div>
              <h3 style={{
                fontSize: '18px',
                fontWeight: '600',
                color: '#F8FAFC',
                marginBottom: '4px',
              }}>
                Monthly
              </h3>
              <p style={{
                fontSize: '13px',
                color: '#64748B',
              }}>
                Flexible, cancel anytime
              </p>
            </div>
            <div style={{
              textAlign: 'right',
            }}>
              <p style={{
                fontSize: '32px',
                fontWeight: '700',
                color: '#F8FAFC',
              }}>
                $9.99
              </p>
              <p style={{
                fontSize: '12px',
                color: '#64748B',
              }}>
                per month
              </p>
            </div>
          </div>
          
          <ul style={{
            listStyle: 'none',
            padding: 0,
            margin: '0 0 20px 0',
          }}>
            {['Unlimited disciplines', 'All panda evolutions', 'Premium themes', 'Advanced analytics', '60-day programs'].map((feature, i) => (
              <li key={i} style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '14px',
                color: '#94A3B8',
                marginBottom: '8px',
              }}>
                <span style={{ color: '#22C55E' }}>✓</span>
                {feature}
              </li>
            ))}
          </ul>

          <button
            onClick={() => handleSubscribe('monthly')}
            style={{
              width: '100%',
              padding: '14px 24px',
              borderRadius: '12px',
              fontSize: '16px',
              fontWeight: '600',
              background: '#334155',
              color: '#F8FAFC',
              border: 'none',
              cursor: 'pointer',
              transition: 'all 200ms ease',
            }}
          >
            Get Monthly
          </button>
        </div>

        {/* Yearly Plan */}
        <div style={{
          padding: '24px',
          backgroundColor: '#1E293B',
          borderRadius: '16px',
          border: '2px solid #F59E0B',
          position: 'relative',
          overflow: 'hidden',
        }}>
          {/* Best Value Badge */}
          <div style={{
            position: 'absolute',
            top: '12px',
            right: '-24px',
            background: '#F59E0B',
            color: '#0F172A',
            fontSize: '10px',
            fontWeight: '700',
            padding: '4px 32px',
            transform: 'rotate(45deg)',
          }}>
            BEST VALUE
          </div>
          
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '16px',
          }}>
            <div>
              <h3 style={{
                fontSize: '18px',
                fontWeight: '600',
                color: '#F8FAFC',
                marginBottom: '4px',
              }}>
                Yearly
              </h3>
              <p style={{
                fontSize: '13px',
                color: '#64748B',
              }}>
                Save 33% compared to monthly
              </p>
            </div>
            <div style={{
              textAlign: 'right',
            }}>
              <p style={{
                fontSize: '32px',
                fontWeight: '700',
                color: '#F8FAFC',
              }}>
                $79.99
              </p>
              <p style={{
                fontSize: '12px',
                color: '#64748B',
              }}>
                per year
              </p>
            </div>
          </div>
          
          <ul style={{
            listStyle: 'none',
            padding: 0,
            margin: '0 0 20px 0',
          }}>
            {['Everything in Monthly', 'Priority support', 'Early access to new features'].map((feature, i) => (
              <li key={i} style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '14px',
                color: '#94A3B8',
                marginBottom: '8px',
              }}>
                <span style={{ color: '#22C55E' }}>✓</span>
                {feature}
              </li>
            ))}
          </ul>

          <button
            onClick={() => handleSubscribe('yearly')}
            style={{
              width: '100%',
              padding: '14px 24px',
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
            Get Yearly — Save $39.89
          </button>
        </div>
      </div>

      {/* Back link */}
      <button
        onClick={() => navigate(-1)}
        style={{
          background: 'none',
          border: 'none',
          color: '#64748B',
          fontSize: '14px',
          cursor: 'pointer',
        }}
      >
        ← Back
      </button>
    </div>
  );
};

export default Pricing;
