import { Routes, Route, Navigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { useStreak } from '../hooks/useStreak';
import OnboardingFlow from '../components/OnboardingFlow';
import Dashboard from '../screens/Dashboard';
import Premium from '../screens/Premium';
import Pricing from '../screens/Pricing';

// Wrapper component to access useStreak hook
function AppRoutes() {
  const { hasStarted } = useStreak();

  return (
    <AnimatePresence mode="wait">
      <Routes>
        <Route 
          path="/" 
          element={
            hasStarted ? <Dashboard /> : <OnboardingFlow />
          } 
        />
        <Route path="/premium" element={<Premium />} />
        <Route path="/pricing" element={<Pricing />} />
        {/* Redirect unknown routes to home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
}

export default AppRoutes;
