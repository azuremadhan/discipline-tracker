import { motion } from 'framer-motion';

const Panda = ({ stage = 'struggle', size = 180 }) => {
  // Stage-based expressions
  const getExpression = () => {
    switch (stage) {
      case 'struggle':
        return { eyebrows: 'worried', mouth: 'sad', eyes: 'sad', posture: 'hunched' };
      case 'early':
        return { eyebrows: 'neutral', mouth: 'neutral', eyes: 'neutral', posture: 'sitting' };
      case 'stabilization':
        return { eyebrows: 'determined', mouth: 'slight-smile', eyes: 'focused', posture: 'sitting' };
      case 'consistency':
        return { eyebrows: 'confident', mouth: 'smile', eyes: 'happy', posture: 'standing' };
      case 'transformation':
        return { eyebrows: 'proud', mouth: 'big-smile', eyes: 'glow', posture: 'confident' };
      default:
        return { eyebrows: 'neutral', mouth: 'neutral', eyes: 'neutral', posture: 'sitting' };
    }
  };

  const expr = getExpression();
  
  // Colors
  const purple = '#8B5CF6';
  const purpleDark = '#6D28D9';
  const orange = '#F97316';
  const white = '#FFFFFF';
  const black = '#1F2937';
  const pink = '#FBCFE8';

  // Eye styles
  const getEyes = () => {
    if (expr.eyes === 'sad') {
      return (
        <g>
          {/* Sad droopy eyes */}
          <ellipse cx="55" cy="75" rx="18" ry="20" fill="white" />
          <ellipse cx="125" cy="75" rx="18" ry="20" fill="white" />
          <circle cx="58" cy="78" r="8" fill="black" />
          <circle cx="122" cy="78" r="8" fill="black" />
          <circle cx="60" cy="75" r="3" fill="white" />
          <circle cx="124" cy="75" r="3" fill="white" />
          {/* Worried eyebrows */}
          <path d="M35 55 Q55 50 70 60" stroke={black} strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M145 55 Q125 50 110 60" stroke={black} strokeWidth="3" fill="none" strokeLinecap="round" />
        </g>
      );
    }
    if (expr.eyes === 'glow') {
      return (
        <g>
          {/* Glowing confident eyes */}
          <ellipse cx="55" cy="75" rx="18" ry="20" fill="white" />
          <ellipse cx="125" cy="75" rx="18" ry="20" fill="white" />
          <circle cx="58" cy="78" r="9" fill="black" />
          <circle cx="122" cy="78" r="9" fill="black" />
          <circle cx="61" cy="75" r="4" fill="white" />
          <circle cx="125" cy="75" r="4" fill="white" />
          {/* Sparkle effect */}
          <circle cx="50" cy="70" r="3" fill={orange} opacity="0.8" />
          <circle cx="120" cy="70" r="3" fill={orange} opacity="0.8" />
        </g>
      );
    }
    // Default neutral/happy/focused
    return (
      <g>
        <ellipse cx="55" cy="75" rx="18" ry="20" fill="white" />
        <ellipse cx="125" cy="75" rx="18" ry="20" fill="white" />
        <circle cx="58" cy="78" r="9" fill="black" />
        <circle cx="122" cy="78" r="9" fill="black" />
        <circle cx="61" cy="75" r="4" fill="white" />
        <circle cx="125" cy="75" r="4" fill="white" />
      </g>
    );
  };

  // Eyebrow styles
  const getEyebrows = () => {
    if (expr.eyebrows === 'worried') {
      return (
        <g>
          <path d="M35 55 Q55 50 70 60" stroke={black} strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M145 55 Q125 50 110 60" stroke={black} strokeWidth="3" fill="none" strokeLinecap="round" />
        </g>
      );
    }
    if (expr.eyebrows === 'determined') {
      return (
        <g>
          <path d="M38 52 L72 58" stroke={black} strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M142 52 L108 58" stroke={black} strokeWidth="3" fill="none" strokeLinecap="round" />
        </g>
      );
    }
    if (expr.eyebrows === 'confident' || expr.eyebrows === 'proud') {
      return (
        <g>
          <path d="M40 50 L70 52" stroke={black} strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M140 50 L110 52" stroke={black} strokeWidth="3" fill="none" strokeLinecap="round" />
        </g>
      );
    }
    // Neutral
    return (
      <g>
        <path d="M38 55 Q55 52 72 55" stroke={black} strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M142 55 Q125 52 108 55" stroke={black} strokeWidth="3" fill="none" strokeLinecap="round" />
      </g>
    );
  };

  // Mouth styles
  const getMouth = () => {
    if (expr.mouth === 'sad') {
      return (
        <path d="M80 115 Q90 105 100 115" stroke={black} strokeWidth="3" fill="none" strokeLinecap="round" />
      );
    }
    if (expr.mouth === 'slight-smile') {
      return (
        <path d="M78 110 Q90 118 102 110" stroke={black} strokeWidth="3" fill="none" strokeLinecap="round" />
      );
    }
    if (expr.mouth === 'smile' || expr.mouth === 'big-smile') {
      return (
        <g>
          <path d="M75 108 Q90 122 105 108" stroke={black} strokeWidth="3" fill="none" strokeLinecap="round" />
          {expr.mouth === 'big-smile' && (
            <ellipse cx="90" cy="112" rx="12" ry="6" fill={pink} />
          )}
        </g>
      );
    }
    // Neutral
    return (
      <path d="M82 112 L98 112" stroke={black} strokeWidth="3" fill="none" strokeLinecap="round" />
    );
  };

  // Posture transforms
  const getPosture = () => {
    switch (expr.posture) {
      case 'hunched':
        return { rotate: -5, translateY: 10 };
      case 'standing':
        return { rotate: 0, translateY: -10 };
      default:
        return { rotate: 0, translateY: 0 };
    }
  };

  const posture = getPosture();

  return (
    <motion.svg
      viewBox="0 0 180 180"
      className="panda-svg"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      style={{
        transform: `rotate(${posture.rotate}deg) translateY(${posture.translateY}px)`,
      }}
    >
      {/* Body */}
      <ellipse cx="90" cy="130" rx="55" ry="45" fill="white" />
      
      {/* Ears */}
      <circle cx="35" cy="45" r="20" fill="white" stroke={black} strokeWidth="2" />
      <circle cx="145" cy="45" r="20" fill="white" stroke={black} strokeWidth="2" />
      <circle cx="35" cy="45" r="12" fill={black} />
      <circle cx="145" cy="45" r="12" fill={black} />
      
      {/* Head */}
      <ellipse cx="90" cy="80" rx="60" ry="50" fill="white" stroke={black} strokeWidth="2" />
      
      {/* Eye patches */}
      <ellipse cx="55" cy="75" rx="22" ry="24" fill={black} transform="rotate(-10 55 75)" />
      <ellipse cx="125" cy="75" rx="22" ry="24" fill={black} transform="rotate(10 125 75)" />
      
      {/* Eyes */}
      {getEyes()}
      
      {/* Eyebrows (for non-default states) */}
      {expr.eyebrows !== 'neutral' && expr.eyes !== 'sad' && expr.eyes !== 'glow' && getEyebrows()}
      
      {/* Nose */}
      <ellipse cx="90" cy="98" rx="10" ry="7" fill={black} />
      <ellipse cx="87" cy="96" rx="3" ry="2" fill="#4B5563" />
      
      {/* Mouth */}
      {getMouth()}
      
      {/* Cheeks */}
      <ellipse cx="40" cy="95" rx="8" ry="5" fill={pink} opacity="0.5" />
      <ellipse cx="140" cy="95" rx="8" ry="5" fill={pink} opacity="0.5" />
      
      {/* Purple shorts */}
      <path d="M50 155 Q90 145 130 155 L130 175 Q90 165 50 175 Z" fill={purple} />
      <path d="M50 155 Q90 165 130 155" stroke={purpleDark} strokeWidth="2" fill="none" />
      
      {/* Arms */}
      <ellipse cx="40" cy="130" rx="15" ry="25" fill={white} stroke={black} strokeWidth="2" />
      <ellipse cx="140" cy="130" rx="15" ry="25" fill={white} stroke={black} strokeWidth="2" />
      
      {/* Purple headband */}
      <rect x="25" y="30" width="130" height="12" rx="6" fill={purple} />
      <rect x="25" y="30" width="130" height="4" rx="2" fill={purpleDark} opacity="0.3" />
      
      {/* Orange checkmark on headband */}
      <path 
        d="M75 33 L85 43 L105 27" 
        stroke={orange} 
        strokeWidth="5" 
        fill="none" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
      
      {/* Legs */}
      <ellipse cx="60" cy="172" rx="15" ry="8" fill={white} stroke={black} strokeWidth="2" />
      <ellipse cx="120" cy="172" rx="15" ry="8" fill={white} stroke={black} strokeWidth="2" />
    </motion.svg>
  );
};

export default Panda;
