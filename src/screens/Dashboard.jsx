import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PandaMascot from '../components/PandaMascot';
import PremiumBadge from '../components/PremiumBadge';
import { useStreak } from '../hooks/useStreak';

// Evolution stages based on streak
const getEvolutionStage = (streak) => {
  if (streak >= 60) return 'transformed';
  if (streak >= 21) return 'consistent';
  if (streak >= 7) return 'stabilizing';
  return 'struggle';
};

const getEvolutionMessage = (stage) => {
  const messages = {
    struggle: "Keep going! Every day is a fresh start.",
    stabilizing: "You're building momentum! Stay consistent.",
    consistent: "You've got the habit now! Keep it up.",
    transformed: "You've transformed! You're unstoppable!",
  };
  return messages[stage];
};

// Button component
const Button = ({ 
  children, 
  onClick, 
  variant = 'primary', 
  disabled = false,
  className = ''
}) => {
  const baseStyles = {
    padding: '12px 24px',
    borderRadius: '12px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: disabled ? 'not-allowed' : 'pointer',
    transition: 'all 200ms ease',
    border: 'none',
    opacity: disabled ? 0.5 : 1,
    width: '100%',
  };

  const variants = {
    primary: {
      background: '#6366F1',
      color: '#F8FAFC',
      boxShadow: disabled ? 'none' : '0 0 20px rgb(99 102 241 / 0.3)',
    },
    secondary: {
      background: '#334155',
      color: '#F8FAFC',
    },
    success: {
      background: '#22C55E',
      color: '#F8FAFC',
    },
  };

  const style = { ...baseStyles, ...variants[variant] };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={style}
      className={className}
    >
      {children}
    </button>
  );
};

const Dashboard = () => {
  const navigate = useNavigate();
  const [isPremium] = useState(false); // TODO: Connect to actual subscription state
  
  const {
    hasStarted,
    streak,
    currentDay,
    totalDays,
    progress,
    status,
    isTodayCheckedIn,
    checkIn,
    disciplineName,
    getMotivationalMessage,
  } = useStreak();

  const evolutionStage = getEvolutionStage(streak);
  const showCheckmark = status === 'checked_in';

  const handleCheckIn = () => {
    checkIn();
  };

  // Calculate progress bar segments (60 segments for 60 days)
  const renderProgressSegments = () => {
    const segments = [];
    const totalSegments = 60;
    
    for (let i = 1; i <= totalSegments; i++) {
      const isCompleted = i <= streak;
      const isCurrent = i === currentDay;
      
      let bgColor = '#334155'; // Default: incomplete
      if (isCompleted) {
        if (streak >= 60) bgColor = '#FBBF24'; // Gold for transformed
        else if (streak >= 21) bgColor = '#22C55E'; // Green for consistent
        else if (streak >= 7) bgColor = '#10B981'; // Emerald for stabilizing
        else bgColor = '#6366F1'; // Indigo for early
      }
      
      segments.push(
        <div
          key={i}
          style={{
            width: '4px',
            height: '24px',
            borderRadius: '2px',
            backgroundColor: bgColor,
            transition: 'background-color 300ms ease',
          }}
          title={`Day ${i}`}
        />
      );
    }
    
    return segments;
  };

  if (!hasStarted) {
    return (
      <div style={{
        minHeight: '100vh',
        backgroundColor: '#0F172A',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
        color: '#F8FAFC',
      }}>
        {/* Premium Link - subtle */}
        <button
          onClick={() => navigate('/premium')}
          style={{
            position: 'absolute',
            top: '16px',
            right: '16px',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: '8px',
          }}
          title="Unlock Premium"
        >
          <PremiumBadge size="small" />
        </button>
        <PandaMascot size="large" />
        <h1 style={{
          fontSize: '24px',
          fontWeight: '700',
          marginTop: '24px',
          marginBottom: '8px',
        }}>
          No Active Discipline
        </h1>
        <p style={{
          color: '#94A3B8',
          textAlign: 'center',
          maxWidth: '300px',
        }}>
          Start your 60-day journey from the onboarding flow.
        </p>
      </div>
    );
  }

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
      {/* Premium Link - subtle */}
      <button
        onClick={() => navigate('/premium')}
        style={{
          position: 'absolute',
          top: '16px',
          right: '16px',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          padding: '8px',
        }}
        title="Unlock Premium"
      >
        <PremiumBadge size="small" />
      </button>

      {/* Header */}
      <div style={{
        textAlign: 'center',
        marginBottom: '24px',
      }}>
        <h1 style={{
          fontSize: '20px',
          fontWeight: '600',
          color: '#F8FAFC',
          marginBottom: '4px',
        }}>
          {disciplineName || 'Your Discipline'}
        </h1>
        <p style={{
          fontSize: '14px',
          color: '#94A3B8',
        }}>
          Day {currentDay} of {totalDays}
        </p>
      </div>

      {/* Panda Mascot */}
      <div style={{
        marginBottom: '24px',
      }}>
        <PandaMascot 
          size="large" 
          showCheckmark={showCheckmark}
          animated={true}
        />
      </div>

      {/* Evolution Message */}
      <div style={{
        textAlign: 'center',
        marginBottom: '32px',
        padding: '16px',
        backgroundColor: '#1E293B',
        borderRadius: '12px',
        maxWidth: '320px',
      }}>
        <p style={{
          fontSize: '14px',
          fontWeight: '500',
          color: '#F8FAFC',
          marginBottom: '4px',
          textTransform: 'capitalize',
        }}>
          {evolutionStage} Panda
        </p>
        <p style={{
          fontSize: '13px',
          color: '#94A3B8',
          lineHeight: '1.5',
        }}>
          {getEvolutionMessage(evolutionStage)}
        </p>
      </div>

      {/* Progress Bar */}
      <div style={{
        width: '100%',
        maxWidth: '320px',
        marginBottom: '32px',
      }}>
        <div style={{
          display: 'flex',
          gap: '2px',
          flexWrap: 'wrap',
          justifyContent: 'center',
          marginBottom: '8px',
        }}>
          {renderProgressSegments()}
        </div>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: '12px',
          color: '#64748B',
        }}>
          <span>Day 1</span>
          <span style={{ color: '#F59E0B' }}>{Math.round(progress)}% Complete</span>
          <span>Day 60</span>
        </div>
      </div>

      {/* Stats Row */}
      <div style={{
        display: 'flex',
        gap: '24px',
        marginBottom: '32px',
      }}>
        <div style={{
          textAlign: 'center',
        }}>
          <p style={{
            fontSize: '24px',
            fontWeight: '700',
            color: '#F59E0B',
          }}>
            {streak}
          </p>
          <p style={{
            fontSize: '12px',
            color: '#64748B',
          }}>
            Day Streak
          </p>
        </div>
        <div style={{
          textAlign: 'center',
        }}>
          <p style={{
            fontSize: '24px',
            fontWeight: '700',
            color: '#6366F1',
          }}>
            {totalDays - currentDay}
          </p>
          <p style={{
            fontSize: '12px',
            color: '#64748B',
          }}>
            Days Left
          </p>
        </div>
      </div>

      {/* Motivational Message */}
      <p style={{
        fontSize: '14px',
        color: '#94A3B8',
        textAlign: 'center',
        maxWidth: '300px',
        marginBottom: '24px',
        fontStyle: 'italic',
      }}>
        "{getMotivationalMessage()}"
      </p>

      {/* Check-in Button */}
      <div style={{
        width: '100%',
        maxWidth: '280px',
      }}>
        <Button
          onClick={handleCheckIn}
          disabled={isTodayCheckedIn}
          variant={isTodayCheckedIn ? 'success' : 'primary'}
        >
          {isTodayCheckedIn ? '✓ Checked In Today!' : 'Daily Check-in'}
        </Button>
      </div>
    </div>
  );
};

export default Dashboard;
