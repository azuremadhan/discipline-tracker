import { useNavigate } from 'react-router-dom';
import PandaMascot from '../components/PandaMascot';

const Screen2Hope = () => {
  const navigate = useNavigate();
  
  return (
    <div className="screen onboarding-screen">
      <div className="screen-content">
        <PandaMascot state="hopeful" />
        
        <h1 className="title">What if 60 days changed everything?</h1>
        
        <p className="subtitle">
          One check-in. One discipline. A new you.
        </p>
        
        <div className="continue-area">
          <button className="btn btn-primary" onClick={() => navigate('/structure')}>
            Show me how
          </button>
        </div>
      </div>
    </div>
  );
};

export default Screen2Hope;
