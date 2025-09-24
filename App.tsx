import React, { useState, useEffect } from 'react';
import AuthPage from './components/AuthPage';
import MainApp from './components/MainApp';
import { AnimatePresence } from 'framer-motion';
import { useToasts } from './hooks/useToasts';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    // Initialize auth state from localStorage
    try {
      return localStorage.getItem('isUserAuthenticated') === 'true';
    } catch (error) { {
      console.error("Could not read auth state from localStorage", error);
      return false;
    }}
  });
  const { addToast } = useToasts();
  
  useEffect(() => {
    // Persist auth state to localStorage whenever it changes
    try {
      localStorage.setItem('isUserAuthenticated', String(isAuthenticated));
    } catch (error) {
      console.error("Could not save auth state to localStorage", error);
    }
  }, [isAuthenticated]);

  const handleLogin = () => {
    setIsAuthenticated(true);
    addToast({ type: 'success', message: 'Successfully logged in!' });
  };
  
  const handleLogout = () => {
    setIsAuthenticated(false);
    // Note: We are not clearing job application data from localStorage on logout,
    // so the user's data persists for their next session, simulating a real account experience.
  };
  
  return (
    <AnimatePresence mode="wait">
      {!isAuthenticated ? (
        <AuthPage key="auth-page" onLoginSuccess={handleLogin} />
      ) : (
        <MainApp key="main-app" onLogout={handleLogout} />
      )}
    </AnimatePresence>
  );
};

export default App;