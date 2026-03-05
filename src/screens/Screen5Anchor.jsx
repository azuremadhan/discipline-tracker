import { useNavigate } from 'react-router-dom';
import PandaMascot from '../components/PandaMascot';

const Screen5Anchor = () => {
  const navigate = useNavigate();
  
  return (
    <div className="screen onboarding-screen">
      <div className="screen-content">
        <PandaMascot state="confident" />
        
        <h1 className="title">I grow when you show up.</h1>
        
        <p className="subtitle">
          Your commitment shapes my journey.
        </p>
        
        <div className="continue-area">
          <button className="btn btn-primary" onClick={() => navigate('/auth')}>
            Let's begin
          </button>
        </div>
      </div>
    </div>
  );
};

export default Screen5Anchor;
