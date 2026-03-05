import { useNavigate } from 'react-router-dom';
import { useStreak } from '../hooks/useStreak';
import Button from '../components/Button';

const Screen6Auth = () => {
  const navigate = useNavigate();
  const { startDiscipline } = useStreak();
  
  const handleStart = (provider) => {
    // For now, just start the discipline (auth can be added later)
    startDiscipline('My 60-Day Discipline');
    navigate('/');
  };
  
  return (
    <div className="screen onboarding-screen">
      <div className="screen-content">
        <h1 className="title">Ready to begin?</h1>
        
        <p className="subtitle">
          Choose how you'd like to continue
        </p>
        
        <div className="auth-buttons">
          <Button variant="primary" onClick={() => handleStart('email')}>
            Continue with Email
          </Button>
          <Button variant="secondary" onClick={() => handleStart('google')}>
            Continue with Google
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Screen6Auth;
