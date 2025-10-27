import React, { useState, KeyboardEvent, useRef, useEffect } from 'react';
import { SendIcon } from './icons/SendIcon';
import { ImageIcon } from './icons/ImageIcon';
import { CloseIcon } from './icons/CloseIcon';
import { MicrophoneIcon } from './icons/MicrophoneIcon';
import { StopIcon } from './icons/StopIcon';
import { Language } from '../types';

interface ChatInputProps {
  onSendMessage: (message: { text: string; image?: string }) => void;
  isLoading: boolean;
  language: Language;
}

export const ChatInput: React.FC<ChatInputProps> = ({ onSendMessage, isLoading, language }) => {
  const [inputText, setInputText] = useState('');
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [isSpeechSupported, setIsSpeechSupported] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const recognitionRef = useRef<any>(null); // Using 'any' for SpeechRecognition

  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      setIsSpeechSupported(true);
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = true;

      const langCode = {
          'English': 'en-US',
          'Spanish': 'es-ES',
          'French': 'fr-FR',
          'Mandarin': 'zh-CN',
          'Hindi': 'hi-IN',
          'Punjabi': 'pa-IN'
      }[language];
      recognition.lang = langCode;

      recognition.onstart = () => setIsRecording(true);
      recognition.onend = () => setIsRecording(false);
      recognition.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error);
        setIsRecording(false);
      };

      recognition.onresult = (event: any) => {
        const transcript = Array.from(event.results)
          .map((result: any) => result[0])
          .map((result: any) => result.transcript)
          .join('');
        setInputText(transcript);
      };

      recognitionRef.current = recognition;
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, [language]);


  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSendMessage = () => {
    if ((inputText.trim() || previewImage) && !isLoading) {
      onSendMessage({ text: inputText, image: previewImage || undefined });
      setInputText('');
      setPreviewImage(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleKeyPress = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const removePreview = () => {
    setPreviewImage(null);
    if (fileInputRef.current) {
        fileInputRef.current.value = '';
    }
  }

  const toggleRecording = () => {
    if (!recognitionRef.current) return;
    if (isRecording) {
      recognitionRef.current.stop();
    } else {
      recognitionRef.current.start();
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-4 border-t border-gray-200 dark:border-gray-700">
      {previewImage && (
        <div className="relative mb-2 w-24 h-24 p-1 border rounded-md">
            <img src={previewImage} alt="Preview" className="w-full h-full object-cover rounded-md" />
            <button 
                onClick={removePreview}
                className="absolute -top-2 -right-2 bg-gray-700 text-white rounded-full p-0.5 hover:bg-gray-900"
                aria-label="Remove image"
            >
                <CloseIcon className="w-4 h-4" />
            </button>
        </div>
      )}
      <div className="flex items-center space-x-2 sm:space-x-4">
        <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileSelect}
            accept="image/png, image/jpeg, image/webp, image/gif"
            className="hidden"
        />
        <button
            onClick={() => fileInputRef.current?.click()}
            disabled={isLoading}
            className="p-2 rounded-full text-gray-500 hover:bg-gray-200 dark:hover:bg-gray-700 disabled:cursor-not-allowed"
            aria-label="Attach an image"
        >
            <ImageIcon />
        </button>
        {isSpeechSupported && (
           <button
            onClick={toggleRecording}
            disabled={isLoading}
            className={`p-2 rounded-full text-gray-500 hover:bg-gray-200 dark:hover:bg-gray-700 disabled:cursor-not-allowed transition-colors ${isRecording ? 'bg-red-500 text-white hover:bg-red-600' : ''}`}
            aria-label={isRecording ? "Stop recording" : "Start recording"}
          >
            {isRecording ? <StopIcon /> : <MicrophoneIcon />}
          </button>
        )}
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder={isRecording ? "Listening..." : "Type your message or upload an image..."}
          className="flex-1 p-3 border rounded-full focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)] dark:bg-gray-700 dark:text-white dark:border-gray-600"
          disabled={isLoading}
          aria-label="Chat input"
        />
        <button
          onClick={handleSendMessage}
          disabled={isLoading || (!inputText.trim() && !previewImage)}
          className="p-3 rounded-full bg-[var(--primary-color)] text-white disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
          aria-label="Send message"
        >
          <SendIcon />
        </button>
      </div>
    </div>
  );
};