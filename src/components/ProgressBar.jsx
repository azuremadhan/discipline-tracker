import React from 'react';

const ProgressBar = ({ current = 0, total = 60, showLabels = true }) => {
  const percentage = Math.min((current / total) * 100, 100);
  
  return (
    <div style={styles.container}>
      <div style={styles.barContainer}>
        <div style={{ ...styles.bar, width: `${percentage}%` }} />
      </div>
      {showLabels && (
        <div style={styles.labels}>
          <span>Day 1</span>
          <span>{Math.round(percentage)}%</span>
          <span>Day 60</span>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    width: '100%',
    maxWidth: '320px',
  },
  barContainer: {
    height: '8px',
    backgroundColor: '#E5E7EB',
    borderRadius: '4px',
    overflow: 'hidden',
  },
  bar: {
    height: '100%',
    background: 'linear-gradient(90deg, #6B4E9E 0%, #9B7ED9 100%)',
    borderRadius: '4px',
    transition: 'width 300ms ease',
  },
  labels: {
    display: 'flex',
    justifyContent: 'space-between',
    marginTop: '8px',
    fontSize: '12px',
    color: '#9B9BAB',
  },
};

export default ProgressBar;
