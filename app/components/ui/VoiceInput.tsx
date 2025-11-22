'use client';

import React, { useState, useEffect } from 'react';
import { Mic, MicOff } from 'lucide-react';
import { Button } from './Button';

interface VoiceInputProps {
  onTranscript: (text: string) => void;
  onError?: (error: string) => void;
  buttonSize?: 'sm' | 'md' | 'lg';
  className?: string;
}

/**
 * Voice Input Component
 * Uses Web Speech API for speech-to-text
 * Falls back gracefully if not supported
 */
export function VoiceInput({
  onTranscript,
  onError,
  buttonSize = 'md',
  className = ''
}: VoiceInputProps) {
  const [isListening, setIsListening] = useState(false);
  const [isSupported, setIsSupported] = useState(false);
  const [recognition, setRecognition] = useState<any>(null);

  useEffect(() => {
    // Check for Web Speech API support
    if (typeof window !== 'undefined') {
      const SpeechRecognition =
        (window as any).SpeechRecognition ||
        (window as any).webkitSpeechRecognition;

      if (SpeechRecognition) {
        setIsSupported(true);
        const recognitionInstance = new SpeechRecognition();

        // Configure recognition
        recognitionInstance.continuous = false; // Stop after one phrase
        recognitionInstance.interimResults = false; // Only final results
        recognitionInstance.lang = 'en-US';

        // Event handlers
        recognitionInstance.onresult = (event: any) => {
          const transcript = event.results[0][0].transcript;
          onTranscript(transcript);
          setIsListening(false);
        };

        recognitionInstance.onerror = (event: any) => {
          console.error('Speech recognition error:', event.error);
          setIsListening(false);

          if (onError) {
            const errorMessage =
              event.error === 'no-speech'
                ? 'No speech detected. Please try again.'
                : event.error === 'not-allowed'
                ? 'Microphone access denied. Please allow microphone access.'
                : 'Voice recognition error. Please try again.';
            onError(errorMessage);
          }
        };

        recognitionInstance.onend = () => {
          setIsListening(false);
        };

        setRecognition(recognitionInstance);
      }
    }
  }, [onTranscript, onError]);

  const toggleListening = () => {
    if (!recognition) return;

    if (isListening) {
      recognition.stop();
      setIsListening(false);
    } else {
      try {
        recognition.start();
        setIsListening(true);
      } catch (error) {
        console.error('Failed to start recognition:', error);
        if (onError) {
          onError('Failed to start voice recognition. Please try again.');
        }
      }
    }
  };

  if (!isSupported) {
    return null; // Don't show button if not supported
  }

  return (
    <Button
      onClick={toggleListening}
      variant={isListening ? 'primary' : 'outline'}
      size={buttonSize}
      className={className}
      title={isListening ? 'Stop recording' : 'Start voice input'}
      type="button"
    >
      {isListening ? (
        <>
          <MicOff className="h-4 w-4" />
          <span className="ml-2">Listening...</span>
        </>
      ) : (
        <>
          <Mic className="h-4 w-4" />
          {buttonSize !== 'sm' && <span className="ml-2">Voice</span>}
        </>
      )}
    </Button>
  );
}
