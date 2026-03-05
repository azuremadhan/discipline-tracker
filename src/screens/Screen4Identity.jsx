import { useNavigate } from 'react-router-dom';
import PandaMascot from '../components/PandaMascot';

const Screen4Identity = () => {
  const navigate = useNavigate();
  
  return (
    <div className="screen onboarding-screen">
      <div className="screen-content">
        <PandaMascot state="confident" />
        
        <p className="subtitle">This is who you're becoming.</p>
        
        <div className="continue-area">
          <button className="btn btn-primary" onClick={() => navigate('/anchor')}>
            I'm ready
          </button>
        </div>
      </div>
    </div>
  );
};

export default Screen4Identity;
