import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Panda from './Panda';
import { setOnboarded } from '../utils/storage';

const fadeTransition = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: { duration: 0.3 }
};

const OnboardingFlow = () => {
  const navigate = useNavigate();
  const [screen, setScreen] = useState(1);
  const [discipline, setDiscipline] = useState('');

  const nextScreen = () => {
    if (screen < 6) {
      setScreen(screen + 1);
    }
  };

  const prevScreen = () => {
    if (screen > 1) {
      setScreen(screen - 1);
    }
  };

  const handleComplete = () => {
    if (discipline.trim()) {
      setOnboarded(discipline.trim());
      navigate('/');
    }
  };

  const renderScreen = () => {
    switch (screen) {
      case 1:
        return (
          <motion.div key="screen1" {...fadeTransition} className="screen-content">
            <div className="progress-dots">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} className={`progress-dot ${i === screen ? 'active' : ''}`} />
              ))}
            </div>
            
            <div className="mascot-container">
              <Panda stage="struggle" size={180} />
            </div>
            
            <h1 className="title">Still breaking promises to yourself?</h1>
            <p className="subtitle">
              Every day you say "tomorrow." Tomorrow becomes next week. 
              Next week becomes never.
            </p>
            
            <div className="continue-area">
              <button className="btn btn-primary" onClick={nextScreen}>
                I&apos;m ready
              </button>
            </div>
          </motion.div>
        );

      case 2:
        return (
          <motion.div key="screen2" {...fadeTransition} className="screen-content">
            <div className="progress-dots">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} className={`progress-dot ${i === screen ? 'active' : i < screen ? 'completed' : ''}`} />
              ))}
            </div>
            
            <div className="mascot-container">
              <Panda stage="early" size={180} />
            </div>
            
            <h1 className="title">What if 60 days changed everything?</h1>
            <p className="subtitle">
              Not a magic number. But enough time for your brain to build a new pathway. 
              Enough time to become someone who shows up.
            </p>
            
            <div className="continue-area">
              <button className="btn btn-primary" onClick={nextScreen}>
                Show me how
              </button>
            </div>
          </motion.div>
        );

      case 3:
        return (
          <motion.div key="screen3" {...fadeTransition} className="screen-content">
            <div className="progress-dots">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} className={`progress-dot ${i === screen ? 'active' : i < screen ? 'completed' : ''}`} />
              ))}
            </div>
            
            <div className="mascot-container">
              <Panda stage="stabilization" size={180} />
            </div>
            
            <h1 className="title">Discipline compounds.</h1>
            <p className="subtitle">
              Day 1: You choose to try.<br />
              Day 7: It gets easier.<br />
              Day 21: It becomes normal.<br />
              Day 60: You become the person who just does it.
            </p>
            
            <div className="continue-area">
              <button className="btn btn-primary" onClick={nextScreen}>
                I understand
              </button>
            </div>
          </motion.div>
        );

      case 4:
        return (
          <motion.div key="screen4" {...fadeTransition} className="screen-content">
            <div className="progress-dots">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} className={`progress-dot ${i === screen ? 'active' : i < screen ? 'completed' : ''}`} />
              ))}
            </div>
            
            <div className="mascot-container">
              <Panda stage="consistency" size={180} />
            </div>
            
            <h1 className="title">This is your future self.</h1>
            <p className="subtitle">
              The one who didn&apos;t wait for motivation.<br />
              The one who built something real.
            </p>
            
            <div className="continue-area">
              <button className="btn btn-primary" onClick={nextScreen}>
                I want that
              </button>
            </div>
          </motion.div>
        );

      case 5:
        return (
          <motion.div key="screen5" {...fadeTransition} className="screen-content">
            <div className="progress-dots">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} className={`progress-dot ${i === screen ? 'active' : i < screen ? 'completed' : ''}`} />
              ))}
            </div>
            
            <div className="mascot-container">
              <Panda stage="transformation" size={180} />
            </div>
            
            <h1 className="title">I grow when you show up.</h1>
            <p className="subtitle">
              Not for rewards. Not for streaks.<br />
              For the version of you that&apos;s waiting on the other side of 60 days.
            </p>
            
            <div className="continue-area">
              <button className="btn btn-primary" onClick={nextScreen}>
                Let&apos;s start
              </button>
            </div>
          </motion.div>
        );

      case 6:
        return (
          <motion.div key="screen6" {...fadeTransition} className="screen-content">
            <div className="progress-dots">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} className={`progress-dot ${i === screen ? 'active' : i < screen ? 'completed' : ''}`} />
              ))}
            </div>
            
            <h1 className="title">Choose your discipline</h1>
            <p className="subtitle">
              One focus. 60 days. One check-in per day.
            </p>
            
            <input
              type="text"
              className="input-field"
              placeholder="e.g., Morning meditation, No social media, Exercise..."
              value={discipline}
              onChange={(e) => setDiscipline(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleComplete()}
            />
            
            <div className="auth-options">
              <button 
                className="btn btn-email" 
                onClick={handleComplete}
                disabled={!discipline.trim()}
              >
                Continue with Email
              </button>
              
              <div className="divider">
                <div className="divider-line" />
                <span className="divider-text">or</span>
                <div className="divider-line" />
              </div>
              
              <button className="btn btn-google">
                <svg width="20" height="20" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Continue with Google
              </button>
            </div>
          </motion.div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="screen onboarding-screen">
      <AnimatePresence mode="wait">
        {renderScreen()}
      </AnimatePresence>
    </div>
  );
};

export default OnboardingFlow;
