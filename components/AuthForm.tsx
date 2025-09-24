import React, { useState } from 'react';
import Button from './Button';
import { motion, AnimatePresence } from 'framer-motion';

interface AuthFormProps {
  mode: 'login' | 'signup';
  onAuthSuccess: () => void;
  onClose: () => void;
  onSwitchMode: () => void;
}

const AuthForm: React.FC<AuthFormProps> = ({ mode, onAuthSuccess, onClose, onSwitchMode }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate successful authentication with a delay
    setTimeout(() => {
        onAuthSuccess();
        setIsLoading(false);
    }, 1000);
  };

  const title = mode === 'login' ? 'Welcome Back!' : 'Create an Account';
  const buttonText = mode === 'login' ? 'Log In' : 'Sign Up';
  const switchText = mode === 'login' ? "Don't have an account?" : 'Already have an account?';
  const switchLinkText = mode === 'login' ? 'Sign Up' : 'Log In';

  return (
     <AnimatePresence>
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.2 }}
            className="bg-white rounded-xl shadow-2xl p-8 w-full max-w-md border border-slate-200 relative"
          >
          <h2 className="text-2xl font-bold mb-6 text-center text-slate-800">{title}</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'signup' && (
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-600">Full Name</label>
                <input type="text" name="name" id="name" value={name} onChange={(e) => setName(e.target.value)} required className="mt-1 block w-full bg-slate-100 border border-slate-300 rounded-md shadow-sm py-2 px-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"/>
              </div>
            )}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-600">Email Address</label>
              <input type="email" name="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="mt-1 block w-full bg-slate-100 border border-slate-300 rounded-md shadow-sm py-2 px-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"/>
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-slate-600">Password</label>
              <input type="password" name="password" id="password" value={password} onChange={(e) => setPassword(e.target.value)} required className="mt-1 block w-full bg-slate-100 border border-slate-300 rounded-md shadow-sm py-2 px-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"/>
            </div>
            <div className="pt-4">
              <Button type="submit" isLoading={isLoading} className="w-full">
                {isLoading ? 'Processing...' : buttonText}
              </Button>
            </div>
          </form>
           <p className="mt-6 text-center text-sm text-slate-500">
            {switchText}{' '}
            <button onClick={onSwitchMode} className="font-medium text-indigo-600 hover:text-indigo-500">
              {switchLinkText}
            </button>
          </p>
          <div className="absolute top-4 right-4">
              <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
                  <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
              </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default AuthForm;