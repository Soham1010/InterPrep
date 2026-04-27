'use client';

import { useState } from 'react';
import { Sparkles, Trophy, AlertCircle, Loader2 } from 'lucide-react';
import styles from './AIReview.module.css';

interface AIReviewProps {
  transcript: string;
  questionText: string;
}

interface ReviewResult {
  grade: 'Gold' | 'Silver' | 'Bronze';
  feedback: string;
  fillerWordsCount: number;
  pace: string;
}

export default function AIReview({ transcript, questionText }: AIReviewProps) {
  const [result, setResult] = useState<ReviewResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getReview = async () => {
    if (!transcript.trim()) {
      setError("No speech was detected. Please try recording again.");
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/review', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ question: questionText, transcript }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to fetch review');
      }

      const data = await response.json();
      setResult(data);
    } catch (err: any) {
      setError(err.message || 'An error occurred while analyzing your response. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const getGradeIcon = (grade: string) => {
    switch (grade) {
      case 'Gold': return <Trophy className={styles.gold} size={48} />;
      case 'Silver': return <Trophy className={styles.silver} size={48} />;
      case 'Bronze': return <Trophy className={styles.bronze} size={48} />;
      default: return <Trophy size={48} />;
    }
  };

  return (
    <div className={styles.container}>
      {!result && !isLoading && !error && (
        <button className={styles.analyzeButton} onClick={getReview}>
          <Sparkles size={20} />
          Analyze Answer with AI
        </button>
      )}

      {isLoading && (
        <div className={styles.loading}>
          <Loader2 className={styles.spinner} size={32} />
          <p>Analyzing your response...</p>
        </div>
      )}

      {error && (
        <div className={styles.error}>
          <AlertCircle size={20} />
          <p>{error}</p>
        </div>
      )}

      {result && (
        <div className={styles.result}>
          <div className={styles.gradeSection}>
            {getGradeIcon(result.grade)}
            <h3>{result.grade} Medal</h3>
          </div>
          
          <div className={styles.statsGrid}>
            <div className={styles.statCard}>
              <span className={styles.statLabel}>Filler Words</span>
              <span className={styles.statValue}>{result.fillerWordsCount}</span>
            </div>
            <div className={styles.statCard}>
              <span className={styles.statLabel}>Pace</span>
              <span className={styles.statValue}>{result.pace}</span>
            </div>
          </div>

          <div className={styles.feedbackSection}>
            <h4>Feedback</h4>
            <p>{result.feedback}</p>
          </div>

          <div className={styles.transcriptSection}>
            <h4>Transcript</h4>
            <p>{transcript}</p>
          </div>
        </div>
      )}
    </div>
  );
}
