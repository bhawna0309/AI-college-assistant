import React, { useState, useRef, useEffect } from 'react';
import { Header } from './components/Header';
import { ChatWindow } from './components/ChatWindow';
import { ChatInput } from './components/ChatInput';
import { AuthModal } from './components/AuthModal';
import { Message, Language, User } from './types';
import { getBotResponse } from './services/geminiService';
import { collegeData } from './data/collegeData';

const App: React.FC = () => {
  // Helper to generate a unique ID
  const generateId = () => `${Date.now()}-${Math.random()}`;
  
  const getInitialMessage = (userName?: string): Message => ({
    id: generateId(),
    text: `Hello${userName ? `, ${userName}` : ''}! I'm the UGI Chatbot, your assistant for the Universal Group of Institutions, Ballopur (Lalru), Mohali. How can I help you today?`,
    sender: 'bot',
    timestamp: new Date(),
    feedback: 'none',
  });

  const [messages, setMessages] = useState<Message[]>([getInitialMessage()]);
  const [isLoading, setIsLoading] = useState(false);
  const [language, setLanguage] = useState<Language>('English');
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  
  const chatWindowRef = useRef<HTMLDivElement>(null);
  const appRef = useRef<HTMLDivElement>(null);
  
  // Check for logged-in user on initial load
  useEffect(() => {
    try {
      const loggedInUser = localStorage.getItem('ugi-chatbot-user');
      if (loggedInUser) {
        const user: User = JSON.parse(loggedInUser);
        setCurrentUser(user);
        setMessages([getInitialMessage(user.name)]);
      }
    } catch (error) {
      console.error("Failed to parse user from localStorage", error);
    }
  }, []);

  // Set theme color CSS variable to ensure user messages are visible
  useEffect(() => {
    if (appRef.current) {
        appRef.current.style.setProperty('--primary-color', '#2563EB');
    }
  }, []);

  // Scroll to bottom of chat window when messages change
  useEffect(() => {
    if (chatWindowRef.current) {
      chatWindowRef.current.scrollTop = chatWindowRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = async (payload: { text: string; image?: string }) => {
    const { text, image } = payload;
    const userMessage: Message = {
      id: generateId(),
      text,
      sender: 'user',
      timestamp: new Date(),
      image,
    };
    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const botResponse = await getBotResponse(text, messages, language, collegeData, image);
      const botMessage: Message = {
        id: generateId(),
        text: botResponse.text,
        image: botResponse.image,
        sender: 'bot',
        timestamp: new Date(),
        feedback: 'none',
      };
      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error('Error getting bot response:', error);
      const errorMessage: Message = {
        id: generateId(),
        text: "Sorry, I encountered an error. Please try again.",
        sender: 'bot',
        timestamp: new Date(),
        feedback: 'none',
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleFeedback = (messageId: string, feedback: 'good' | 'bad') => {
    setMessages(messages.map(msg => 
      msg.id === messageId ? { ...msg, feedback } : msg
    ));
  };
  
  const handleEscalate = () => {
    const escalationMessage: Message = {
      id: generateId(),
      text: "I'm connecting you to a human staff member. Please wait a moment.",
      sender: 'bot',
      timestamp: new Date(),
      feedback: 'none'
    };
    setMessages(prev => [...prev, escalationMessage]);
    setIsLoading(true); 
  };
  
  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
    const langChangeMessage: Message = {
        id: generateId(),
        text: `Language switched to ${lang}.`,
        sender: 'bot',
        timestamp: new Date(),
        feedback: 'none',
    };
    setMessages(prev => [...prev, langChangeMessage]);
  };

  const handleLogin = (user: User) => {
    localStorage.setItem('ugi-chatbot-user', JSON.stringify(user));
    setCurrentUser(user);
    setMessages([getInitialMessage(user.name)]);
    setIsAuthModalOpen(false);
  }

  const handleSignUp = (user: User) => {
    localStorage.setItem('ugi-chatbot-user', JSON.stringify(user));
    setCurrentUser(user);
    setMessages([getInitialMessage(user.name)]);
    setIsAuthModalOpen(false);
  }

  const handleLogout = () => {
    localStorage.removeItem('ugi-chatbot-user');
    setCurrentUser(null);
    setMessages([getInitialMessage()]);
  }


  return (
    <div ref={appRef} className="flex flex-col h-screen font-sans bg-gray-50 dark:bg-gray-950">
      <Header 
        currentUser={currentUser}
        onAuthClick={() => setIsAuthModalOpen(true)}
        onLogout={handleLogout}
        selectedLanguage={language} 
        onLanguageChange={handleLanguageChange} 
      />
      <ChatWindow
        ref={chatWindowRef}
        messages={messages}
        isLoading={isLoading}
        onFeedback={handleFeedback}
        onEscalate={handleEscalate}
      />
      <ChatInput 
        onSendMessage={handleSendMessage} 
        isLoading={isLoading || !!currentUser && isAuthModalOpen}
        language={language} 
      />
      <AuthModal 
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onLogin={handleLogin}
        onSignUp={handleSignUp}
      />
    </div>
  );
};

export default App;