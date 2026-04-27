'use client';

import { Question, categoryColors } from '@/data/questions';
import styles from './QuestionCard.module.css';

interface QuestionCardProps {
  question: Question;
  number: number;
  isActive: boolean;
  onClick: () => void;
}

export default function QuestionCard({ question, number, isActive, onClick }: QuestionCardProps) {
  return (
    <button
      className={`${styles.card} ${isActive ? styles.active : ''}`}
      onClick={onClick}
    >
      <div className={styles.header}>
        <span className={styles.number}>{String(number).padStart(2, '0')}</span>
        <span
          className={styles.tag}
          style={{ backgroundColor: categoryColors[question.category] + '20', color: categoryColors[question.category] }}
        >
          {question.category}
        </span>
      </div>
      <p className={styles.text}>{question.text}</p>
    </button>
  );
}