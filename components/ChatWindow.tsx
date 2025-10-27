
import React, { forwardRef } from 'react';
import { Message as MessageType } from '../types';
import { Message } from './Message';
import { TypingIndicator } from './TypingIndicator';

interface ChatWindowProps {
  messages: MessageType[];
  isLoading: boolean;
  onFeedback: (messageId: string, feedback: 'good' | 'bad') => void;
  onEscalate: () => void;
}

export const ChatWindow = forwardRef<HTMLDivElement, ChatWindowProps>(
  ({ messages, isLoading, onFeedback, onEscalate }, ref) => {
    return (
      <div 
        ref={ref}
        className="flex-1 p-4 sm:p-6 overflow-y-auto bg-gray-100 dark:bg-gray-900"
        aria-live="polite"
      >
        <div className="space-y-4">
          {messages.map((msg) => (
            <Message key={msg.id} message={msg} onFeedback={onFeedback} onEscalate={onEscalate} />
          ))}
          {isLoading && <TypingIndicator />}
        </div>
      </div>
    );
  }
);

ChatWindow.displayName = 'ChatWindow';
