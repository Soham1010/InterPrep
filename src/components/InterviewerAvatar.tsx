'use client';

import { useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import styles from './InterviewerAvatar.module.css';

interface InterviewerAvatarProps {
  questionText: string;
  autoPlay?: boolean;
}

const AVATARS = [
  "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200&h=200", // professional woman
  "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200&h=200", // professional man
  "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=200&h=200", // woman with glasses
  "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=200&h=200"  // man in suit
];

export default function InterviewerAvatar({ questionText, autoPlay = true }: InterviewerAvatarProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(!autoPlay);
  const [avatarUrl, setAvatarUrl] = useState(AVATARS[0]);

  useEffect(() => {
    // Pick a stable random avatar based on question length
    const index = questionText.length % AVATARS.length;
    setAvatarUrl(AVATARS[index]);
  }, [questionText]);

  useEffect(() => {
    // Cancel any ongoing speech when question changes
    window.speechSynthesis.cancel();
    
    if (!isMuted && questionText) {
      speakQuestion();
    }
    
    return () => {
      window.speechSynthesis.cancel();
    };
  }, [questionText, isMuted]);

  const speakQuestion = () => {
    if (typeof window === 'undefined') return;
    
    window.speechSynthesis.cancel();
    
    const trySpeak = () => {
      const utterance = new SpeechSynthesisUtterance(questionText);
      const voices = window.speechSynthesis.getVoices();
      
      const preferredVoice = voices.find(v => v.lang === 'en-US' && v.name.includes('Google')) 
        || voices.find(v => v.lang.startsWith('en-'));
        
      if (preferredVoice) {
        utterance.voice = preferredVoice;
      }
      
      utterance.rate = 0.9;
      utterance.pitch = 1;
      
      utterance.onstart = () => setIsPlaying(true);
      utterance.onend = () => setIsPlaying(false);
      utterance.onerror = () => setIsPlaying(false);
      
      window.speechSynthesis.speak(utterance);
    };

    if (window.speechSynthesis.getVoices().length === 0) {
      window.speechSynthesis.onvoiceschanged = () => {
        trySpeak();
        window.speechSynthesis.onvoiceschanged = null; // cleanup
      };
    } else {
      trySpeak();
    }
  };

  const toggleMute = () => {
    if (isMuted) {
      setIsMuted(false);
      // It will auto-play due to useEffect if text exists
    } else {
      setIsMuted(true);
      window.speechSynthesis.cancel();
      setIsPlaying(false);
    }
  };

  const replay = () => {
    if (!isMuted) {
      speakQuestion();
    }
  };

  return (
    <div className={styles.container}>
      <div className={`${styles.avatarWrapper} ${isPlaying ? styles.speaking : ''}`}>
        <img 
          src={avatarUrl} 
          alt="Interviewer" 
          className={styles.avatar}
        />
        <button 
          className={styles.muteButton} 
          onClick={toggleMute}
          title={isMuted ? "Unmute interviewer" : "Mute interviewer"}
        >
          {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
        </button>
      </div>
      
      <div className={styles.questionArea}>
        <h2>Interviewer</h2>
        <div className={styles.bubble}>
          <p>{questionText}</p>
          {!isMuted && !isPlaying && (
            <button className={styles.replayButton} onClick={replay}>
              <Volume2 size={14} /> Replay
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
