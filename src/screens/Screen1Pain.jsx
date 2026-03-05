import { useNavigate } from 'react-router-dom';
import './screens.css';

const Screen1Pain = () => {
  const navigate = useNavigate();
  
  return (
    <div className="screen onboarding-screen">
      <div className="screen-content">
        <div className="mascot-container">
          <div className="mascot mascot-sad">
            <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="50" cy="45" r="35" fill="#1F2937"/>
              <circle cx="22" cy="18" r="10" fill="#1F2937"/>
              <circle cx="78" cy="18" r="10" fill="#1F2937"/>
              <circle cx="22" cy="18" r="6" fill="#374151"/>
              <circle cx="78" cy="18" r="6" fill="#374151"/>
              <ellipse cx="35" cy="42" rx="10" ry="12" fill="#374151" transform="rotate(-10 35 42)"/>
              <ellipse cx="65" cy="42" rx="10" ry="12" fill="#374151" transform="rotate(10 65 42)"/>
              <circle cx="35" cy="44" r="4" fill="#F8FAFC"/>
              <circle cx="65" cy="44" r="4" fill="#F8FAFC"/>
              <circle cx="35" cy="44" r="2" fill="#1F2937"/>
              <circle cx="65" cy="44" r="2" fill="#1F2937"/>
              <path d="M25 32 Q35 28 42 33" stroke="#374151" strokeWidth="2" fill="none"/>
              <path d="M58 33 Q65 28 75 32" stroke="#374151" strokeWidth="2" fill="none"/>
              <ellipse cx="50" cy="52" rx="5" ry="4" fill="#374151"/>
              <path d="M42 60 Q50 55 58 60" stroke="#374151" strokeWidth="2" fill="none"/>
              <ellipse cx="28" cy="52" rx="6" ry="3" fill="#EF4444" opacity="0.3"/>
              <ellipse cx="72" cy="52" rx="6" ry="3" fill="#EF4444" opacity="0.3"/>
              <ellipse cx="50" cy="85" rx="25" ry="18" fill="#374151"/>
              <ellipse cx="28" cy="75" rx="8" ry="12" fill="#374151"/>
              <ellipse cx="72" cy="75" rx="8" ry="12" fill="#374151"/>
            </svg>
          </div>
        </div>
        
        <h1 className="title">Still breaking promises to yourself?</h1>
        
        <p className="subtitle">
          You say you'll start tomorrow. Then tomorrow becomes next week. 
          The cycle keeps spinning—and you're still at square one.
        </p>
        
        <div className="continue-area">
          <button className="btn btn-primary" onClick={() => navigate('/hope')}>
            I need this
          </button>
        </div>
      </div>
    </div>
  );
};

export default Screen1Pain;
