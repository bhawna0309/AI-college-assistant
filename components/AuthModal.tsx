import React, { useState, useEffect } from 'react';
import { User } from '../types';
import { CloseIcon } from './icons/CloseIcon';
import { PrivacyModal } from './PrivacyModal';
import { CheckIcon } from './icons/CheckIcon';
import { XIcon } from './icons/XIcon';
import { EyeIcon } from './icons/EyeIcon';
import { EyeOffIcon } from './icons/EyeOffIcon';


interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (user: User) => void;
  onSignUp: (user: User) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onLogin, onSignUp }) => {
  const [activeTab, setActiveTab] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [isPrivacyModalOpen, setIsPrivacyModalOpen] = useState(false);
  const [isPrivacyAgreed, setIsPrivacyAgreed] = useState(false);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const [passwordCriteria, setPasswordCriteria] = useState({
    minLength: false,
    uppercase: false,
    lowercase: false,
    number: false,
    specialChar: false,
  });

  useEffect(() => {
    setPasswordCriteria({
      minLength: password.length >= 8,
      uppercase: /[A-Z]/.test(password),
      lowercase: /[a-z]/.test(password),
      number: /\d/.test(password),
      specialChar: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]+/.test(password),
    });
  }, [password]);


  const handleClose = () => {
    setError('');
    setEmail('');
    setPassword('');
    setName('');
    setIsPrivacyAgreed(false);
    setActiveTab('login');
    setIsPasswordVisible(false);
    onClose();
  };
  
  const getUsers = (): (User & { passwordHash: string })[] => {
    try {
      const users = localStorage.getItem('ugi-chatbot-users');
      return users ? JSON.parse(users) : [];
    } catch {
      return [];
    }
  };

  const isPasswordStrong = Object.values(passwordCriteria).every(Boolean);
  
  const switchTab = (tab: 'login' | 'signup') => {
    setActiveTab(tab);
    setError('');
    setPassword('');
    setIsPasswordVisible(false);
  };

  const handleSignUpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!name || !email || !password) {
      setError('Please fill in all fields.');
      return;
    }
    if (!isPasswordStrong) {
      setError('Please ensure your password meets all criteria.');
      return;
    }
    if (!isPrivacyAgreed) {
      setError('You must agree to the privacy policy to sign up.');
      return;
    }

    const users = getUsers();
    if (users.some(user => user.email === email)) {
      setError('An account with this email already exists.');
      return;
    }
    
    // In a real app, hash the password. Here we simulate.
    const newUser = { id: Date.now().toString(), name, email, passwordHash: password };
    users.push(newUser);
    localStorage.setItem('ugi-chatbot-users', JSON.stringify(users));
    
    onSignUp({ id: newUser.id, name: newUser.name, email: newUser.email });
    handleClose();
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email || !password) {
      setError('Please enter email and password.');
      return;
    }
    const users = getUsers();
    const user = users.find(u => u.email === email && u.passwordHash === password);

    if (user) {
      onLogin({ id: user.id, name: user.name, email: user.email });
      handleClose();
    } else {
      setError('Invalid email or password.');
    }
  };

  if (!isOpen) return null;

  const isSignupDisabled = !name || !email || !password || !isPasswordStrong || !isPrivacyAgreed;

  return (
    <>
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
    >
      <div 
        className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6 w-full max-w-md"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-800 dark:text-white">
            {activeTab === 'login' ? 'Login' : 'Sign Up'}
          </h2>
          <button onClick={handleClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
            <CloseIcon />
          </button>
        </div>

        <div className="border-b border-gray-200 dark:border-gray-700">
          <nav className="-mb-px flex space-x-6">
            <button
              onClick={() => switchTab('login')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${activeTab === 'login' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
            >
              Login
            </button>
            <button
              onClick={() => switchTab('signup')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${activeTab === 'signup' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
            >
              Sign Up
            </button>
          </nav>
        </div>

        <div className="mt-6">
          {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
          {activeTab === 'login' ? (
            <form onSubmit={handleLoginSubmit}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Email</label>
                  <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Password</label>
                  <div className="relative mt-1">
                    <input 
                      type={isPasswordVisible ? 'text' : 'password'} 
                      value={password} onChange={e => setPassword(e.target.value)} 
                      className="block w-full px-3 py-2 pr-10 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white" 
                    />
                     <button
                        type="button"
                        className="absolute inset-y-0 right-0 flex items-center pr-3"
                        onClick={() => setIsPasswordVisible(!isPasswordVisible)}
                        aria-label={isPasswordVisible ? "Hide password" : "Show password"}
                    >
                        {isPasswordVisible ? (
                            <EyeOffIcon className="h-5 w-5 text-gray-400" />
                        ) : (
                            <EyeIcon className="h-5 w-5 text-gray-400" />
                        )}
                    </button>
                  </div>
                </div>
              </div>
              <button type="submit" className="w-full mt-6 py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                Login
              </button>
            </form>
          ) : (
            <form onSubmit={handleSignUpSubmit}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Full Name</label>
                  <input type="text" value={name} onChange={e => setName(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Email</label>
                  <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Password</label>
                   <div className="relative mt-1">
                    <input 
                      type={isPasswordVisible ? 'text' : 'password'} 
                      value={password} 
                      onChange={e => setPassword(e.target.value)} 
                      className="block w-full px-3 py-2 pr-10 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white" 
                    />
                     <button
                        type="button"
                        className="absolute inset-y-0 right-0 flex items-center pr-3"
                        onClick={() => setIsPasswordVisible(!isPasswordVisible)}
                        aria-label={isPasswordVisible ? "Hide password" : "Show password"}
                    >
                        {isPasswordVisible ? (
                            <EyeOffIcon className="h-5 w-5 text-gray-400" />
                        ) : (
                            <EyeIcon className="h-5 w-5 text-gray-400" />
                        )}
                    </button>
                  </div>
                </div>
                <div className="mt-2 text-xs text-gray-600 dark:text-gray-400 space-y-1">
                    <p className={`flex items-center ${passwordCriteria.minLength ? 'text-green-600' : ''}`}>
                      {passwordCriteria.minLength ? <CheckIcon /> : <XIcon />} At least 8 characters
                    </p>
                    <p className={`flex items-center ${passwordCriteria.lowercase ? 'text-green-600' : ''}`}>
                      {passwordCriteria.lowercase ? <CheckIcon /> : <XIcon />} Contains a lowercase letter
                    </p>
                    <p className={`flex items-center ${passwordCriteria.uppercase ? 'text-green-600' : ''}`}>
                      {passwordCriteria.uppercase ? <CheckIcon /> : <XIcon />} Contains an uppercase letter
                    </p>
                    <p className={`flex items-center ${passwordCriteria.number ? 'text-green-600' : ''}`}>
                      {passwordCriteria.number ? <CheckIcon /> : <XIcon />} Contains a number
                    </p>
                    <p className={`flex items-center ${passwordCriteria.specialChar ? 'text-green-600' : ''}`}>
                      {passwordCriteria.specialChar ? <CheckIcon /> : <XIcon />} Contains a special character (!@#...)
                    </p>
                </div>
                <div className="flex items-center mt-4">
                  <input
                    id="privacy"
                    type="checkbox"
                    checked={isPrivacyAgreed}
                    onChange={(e) => setIsPrivacyAgreed(e.target.checked)}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <label htmlFor="privacy" className="ml-2 block text-sm text-gray-900 dark:text-gray-300">
                    I agree to the{' '}
                    <button
                      type="button"
                      onClick={() => setIsPrivacyModalOpen(true)}
                      className="font-medium text-blue-600 hover:text-blue-500 underline"
                    >
                      Privacy Policy
                    </button>
                    .
                  </label>
                </div>
              </div>
              <button type="submit" disabled={isSignupDisabled} className="w-full mt-6 py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 disabled:cursor-not-allowed">
                Create Account
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
    <PrivacyModal isOpen={isPrivacyModalOpen} onClose={() => setIsPrivacyModalOpen(false)} />
    </>
  );
};