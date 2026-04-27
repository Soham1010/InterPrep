'use client';

import styles from './Timer.module.css';

interface TimerProps {
  seconds: number;
  isRunning: boolean;
}

export default function Timer({ seconds, isRunning }: TimerProps) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;

  return (
    <div className={`${styles.timer} ${isRunning ? styles.running : ''}`}>
      {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
    </div>
  );
}