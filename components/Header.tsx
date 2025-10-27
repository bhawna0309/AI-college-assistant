import React from 'react';
import { Language, User } from '../types';

interface HeaderProps {
  currentUser: User | null;
  onAuthClick: () => void;
  onLogout: () => void;
  selectedLanguage: Language;
  onLanguageChange: (language: Language) => void;
}

export const Header: React.FC<HeaderProps> = ({ 
  currentUser, 
  onAuthClick, 
  onLogout,
  selectedLanguage, 
  onLanguageChange 
}) => {
  return (
    <header className="bg-white dark:bg-gray-800 shadow-md p-4 flex justify-between items-center">
      <div>
        <h1 className="text-xl font-bold text-gray-800 dark:text-white">UGI Chatbot</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          {currentUser ? `Welcome, ${currentUser.name}!` : 'Welcome!'}
        </p>
      </div>
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2">
          <label htmlFor="language-select" className="text-sm text-gray-600 dark:text-gray-300">Language:</label>
          <select
            id="language-select"
            value={selectedLanguage}
            onChange={(e) => onLanguageChange(e.target.value as Language)}
            className="p-2 border rounded-md bg-gray-50 dark:bg-gray-700 dark:text-white dark:border-gray-600"
          >
            <option value="English">English</option>
            <option value="Spanish">Spanish</option>
            <option value="French">French</option>
            <option value="Mandarin">Mandarin</option>
            <option value="Hindi">Hindi</option>
            <option value="Punjabi">Punjabi</option>
          </select>
        </div>
        <div className="flex items-center space-x-2">
            {currentUser ? (
              <button 
                onClick={onLogout}
                className="px-4 py-2 text-sm font-medium text-white bg-red-600 border border-transparent rounded-md shadow-sm hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
              >
                Logout
              </button>
            ) : (
              <>
                <button 
                  onClick={onAuthClick}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-gray-200 dark:border-gray-600 dark:hover:bg-gray-600"
                >
                    Login
                </button>
                <button 
                  onClick={onAuthClick}
                  className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                    Sign Up
                </button>
              </>
            )}
        </div>
      </div>
    </header>
  );
};