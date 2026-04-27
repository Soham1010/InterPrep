'use client';

import { Mic, Square } from 'lucide-react';
import styles from './RecordButton.module.css';

interface RecordButtonProps {
  isRecording: boolean;
  onRecord: () => void;
  onStop: () => void;
  disabled?: boolean;
}

export default function RecordButton({
  isRecording,
  onRecord,
  onStop,
  disabled
}: RecordButtonProps) {
  if (isRecording) {
    return (
      <button
        className={`${styles.button} ${styles.recording}`}
        onClick={onStop}
        disabled={disabled}
      >
        <Square size={24} />
      </button>
    );
  }

  return (
    <button
      className={`${styles.button} ${styles.idle}`}
      onClick={onRecord}
      disabled={disabled}
    >
      <Mic size={24} />
    </button>
  );
}