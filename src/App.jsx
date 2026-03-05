import { Routes, Route, Navigate } from 'react-router-dom';
import { useStreak } from './hooks/useStreak';

// Screens
import Screen1Pain from './screens/Screen1Pain';
import Screen2Hope from './screens/Screen2Hope';
import Screen3Structure from './screens/Screen3Structure';
import Screen4Identity from './screens/Screen4Identity';
import Screen5Anchor from './screens/Screen5Anchor';
import Screen6Auth from './screens/Screen6Auth';
import Dashboard from './screens/Dashboard';

// Onboarding wrapper
function Onboarding() {
  return (
    <Routes>
      <Route path="/" element={<Screen1Pain />} />
      <Route path="/hope" element={<Screen2Hope />} />
      <Route path="/structure" element={<Screen3Structure />} />
      <Route path="/identity" element={<Screen4Identity />} />
      <Route path="/anchor" element={<Screen5Anchor />} />
      <Route path="/auth" element={<Screen6Auth />} />
    </Routes>
  );
}

function App() {
  const { hasStarted } = useStreak();
  
  return (
    <Routes>
      {/* If user has started, go to dashboard, otherwise onboarding */}
      <Route 
        path="/*" 
        element={hasStarted ? <Dashboard /> : <Onboarding />} 
      />
    </Routes>
  );
}

export default App;
