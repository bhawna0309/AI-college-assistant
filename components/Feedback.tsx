
import React from 'react';
import { ThumbsUpIcon } from './icons/ThumbsUpIcon';
import { ThumbsDownIcon } from './icons/ThumbsDownIcon';

interface FeedbackProps {
  messageId: string;
  feedbackState?: 'good' | 'bad' | 'none';
  onFeedback: (messageId: string, feedback: 'good' | 'bad') => void;
}

export const Feedback: React.FC<FeedbackProps> = ({ messageId, feedbackState, onFeedback }) => {
  if (feedbackState === 'good' || feedbackState === 'bad') {
    return <p className="text-xs text-gray-500 dark:text-gray-400">Thank you for your feedback!</p>;
  }

  return (
    <div className="flex items-center space-x-2">
      <p className="text-xs text-gray-500 dark:text-gray-400">Was this helpful?</p>
      <button 
        onClick={() => onFeedback(messageId, 'good')} 
        className="text-gray-400 hover:text-green-500 transition"
        aria-label="Good response"
      >
        <ThumbsUpIcon />
      </button>
      <button 
        onClick={() => onFeedback(messageId, 'bad')} 
        className="text-gray-400 hover:text-red-500 transition"
        aria-label="Bad response"
      >
        <ThumbsDownIcon />
      </button>
    </div>
  );
};
