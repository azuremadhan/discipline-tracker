import { useNavigate } from 'react-router-dom';

const Screen3Structure = () => {
  const navigate = useNavigate();
  
  return (
    <div className="screen onboarding-screen">
      <div className="screen-content">
        <div className="progress-visual">
          <div className="stage">
            <span className="day">Day 0</span>
            <span className="label">Start</span>
          </div>
          <span className="arrow">→</span>
          <div className="stage">
            <span className="day">Day 7</span>
            <span className="label">Stabilize</span>
          </div>
          <span className="arrow">→</span>
          <div className="stage">
            <span className="day">Day 21</span>
            <span className="label">Consistent</span>
          </div>
          <span className="arrow">→</span>
          <div className="stage">
            <span className="day">Day 60</span>
            <span className="label">Transformed</span>
          </div>
        </div>
        
        <h1 className="title">Discipline compounds.</h1>
        
        <p className="subtitle">
          Small daily actions create massive results.
        </p>
        
        <div className="continue-area">
          <button className="btn btn-primary" onClick={() => navigate('/identity')}>
            I understand
          </button>
        </div>
      </div>
    </div>
  );
};

export default Screen3Structure;
