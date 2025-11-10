
import React, { useState } from 'react';
import { User } from '../../App';
import { NovaPayLogo } from '../icons';

interface RegisterScreenProps {
  onRegisterSuccess: (user: User) => void;
}

const RegisterScreen: React.FC<RegisterScreenProps> = ({ onRegisterSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const validateEmail = (email: string) => {
    return /\S+@\S+\.\S+/.test(email);
  };
  
  const validatePassword = (password: string) => {
    return /^\d{6}$/.test(password);
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!validateEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    if (!validatePassword(password)) {
      setError('Password must be exactly 6 digits.');
      return;
    }
    
    onRegisterSuccess({ email });
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 bg-gray-50">
      <div className="w-full max-w-sm">
        <div className="flex justify-center mb-8">
            <NovaPayLogo className="h-10 w-10 text-emerald-500" />
            <span className="text-3xl font-bold ml-2 text-gray-800">Novapay</span>
        </div>
        
        <div className="bg-white p-8 rounded-2xl shadow-md">
          <h2 className="text-2xl font-semibold text-center text-gray-700 mb-2">Create Account</h2>
          <p className="text-center text-gray-500 mb-6">Start your journey with Novapay.</p>

          {error && <p className="bg-red-100 text-red-700 p-3 rounded-lg mb-4 text-sm">{error}</p>}
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-600 mb-1">
                Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500 transition"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label htmlFor="password"className="block text-sm font-medium text-gray-600 mb-1">
                6-Digit PIN
              </label>
              <input
                id="password"
                name="password"
                type="password"
                inputMode="numeric"
                pattern="\d{6}"
                maxLength={6}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value.replace(/[^0-9]/g, ''))}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500 transition"
                placeholder="******"
              />
            </div>

            <div>
              <button
                type="submit"
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-emerald-500 hover:bg-emerald-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 transition transform hover:scale-105"
              >
                Register
              </button>
            </div>
          </form>
        </div>
        <p className="mt-6 text-center text-xs text-gray-400">
            By creating an account, you agree to our Terms of Service.
        </p>
      </div>
    </div>
  );
};

export default RegisterScreen;
