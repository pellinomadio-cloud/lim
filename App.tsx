
import React, { useState } from 'react';
import RegisterScreen from './components/auth/RegisterScreen';
import DashboardScreen from './components/dashboard/DashboardScreen';

export interface User {
  email: string;
}

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);

  const handleLoginSuccess = (loggedInUser: User) => {
    setUser(loggedInUser);
  };

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <div className="bg-gray-50 min-h-screen font-sans">
      <div className="max-w-md mx-auto bg-white shadow-lg min-h-screen">
        {user ? (
          <DashboardScreen user={user} onLogout={handleLogout} />
        ) : (
          <RegisterScreen onRegisterSuccess={handleLoginSuccess} />
        )}
      </div>
    </div>
  );
};

export default App;
