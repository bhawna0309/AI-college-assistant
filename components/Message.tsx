import React from 'react';
import { Message as MessageType } from '../types';
import { Feedback } from './Feedback';

interface MessageProps {
  message: MessageType;
  onFeedback: (messageId: string, feedback: 'good' | 'bad') => void;
  onEscalate: () => void;
}

// Simple markdown to HTML renderer
const renderText = (text: string) => {
  const bolded = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  const linked = bolded.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" class="text-[var(--primary-color)] hover:underline">$1</a>');
  return { __html: linked.replace(/\n/g, '<br />') };
};


export const Message: React.FC<MessageProps> = ({ message, onFeedback, onEscalate }) => {
  const isBot = message.sender === 'bot';
  const showEscalateButton = message.text.includes('[ESCALATE]');
  const messageText = message.text.replace('[ESCALATE]', '').trim();
  
  const time = new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: 'numeric',
    hour12: true,
  }).format(message.timestamp);

  return (
    <div className={`flex items-end gap-2 ${isBot ? 'justify-start' : 'justify-end'}`}>
      {isBot && (
        <div className="w-8 h-8 rounded-full bg-[var(--primary-color)] flex items-center justify-center text-white font-bold flex-shrink-0">
          AI
        </div>
      )}
      <div className={`max-w-md lg:max-w-2xl px-4 py-3 rounded-2xl ${isBot ? 'bg-white dark:bg-gray-700 rounded-bl-none' : 'bg-[var(--primary-color)] text-white rounded-br-none'}`}>
        {message.image && (
          <img 
            src={message.image} 
            alt="Chat image" 
            className="rounded-lg mb-2 max-w-xs max-h-64 object-contain" 
          />
        )}
        {messageText && <p className="text-sm" dangerouslySetInnerHTML={renderText(messageText)}></p>}
        <div className="text-xs mt-1 text-right opacity-70">{time}</div>
         {isBot && (messageText || message.image) && (
          <div className="mt-2 pt-2 border-t border-gray-200 dark:border-gray-600 flex items-center justify-between">
            {showEscalateButton ? (
                <button
                  onClick={onEscalate}
                  className="text-xs text-[var(--primary-color)] hover:underline"
                >
                  Click here to talk to a staff member.
                </button>
            ) : (
              message.feedback !== undefined && (
                <Feedback 
                  messageId={message.id} 
                  feedbackState={message.feedback} 
                  onFeedback={onFeedback} 
                />
              )
            )}
          </div>
        )}
      </div>
    </div>
  );
};