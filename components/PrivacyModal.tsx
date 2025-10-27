import React from 'react';
import { CloseIcon } from './icons/CloseIcon';

interface PrivacyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PrivacyModal: React.FC<PrivacyModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-policy-title"
    >
      <div
        className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6 w-full max-w-lg relative"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center pb-3 border-b border-gray-200 dark:border-gray-700">
          <h2 id="privacy-policy-title" className="text-xl font-bold text-gray-800 dark:text-white">
            Privacy Policy
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200" aria-label="Close privacy policy">
            <CloseIcon />
          </button>
        </div>
        <div className="mt-4 space-y-4 text-gray-600 dark:text-gray-300">
          <p>
            Your privacy is important to us. This policy explains how we handle your personal information when you create an account and use the UGI Chatbot.
          </p>
          <h3 className="font-semibold text-gray-800 dark:text-white">Data Collection and Storage</h3>
          <p>
            When you sign up, we collect your name and email address. This information, along with your password (in a simulated hashed format), is stored securely in your browser's local storage.
          </p>
           <h3 className="font-semibold text-gray-800 dark:text-white">Use of Information</h3>
          <p>
            Your name and email are used solely to personalize your experience with the chatbot (e.g., greeting you by name). We do not use this information for marketing or any other purpose.
          </p>
           <h3 className="font-semibold text-gray-800 dark:text-white">Data Sharing</h3>
          <p>
            We do not share your personal information with any third parties. All data remains on your local device.
          </p>
           <h3 className="font-semibold text-gray-800 dark:text-white">Data Deletion</h3>
           <p>
            You can clear your browser's local storage at any time to remove your account information from your device. Logging out does not remove the stored user list but does clear your active session.
           </p>
        </div>
        <div className="mt-6 text-right">
          <button 
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
