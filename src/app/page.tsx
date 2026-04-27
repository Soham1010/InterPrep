'use client';

import { useState, useMemo, useEffect } from 'react';
import { questions as allQuestions, Question } from '@/data/questions';
import { getCustomQuestions } from '@/lib/storage';
import QuestionCard from '@/components/QuestionCard';
import CategoryTabs from '@/components/CategoryTabs';
import WebcamRecorder from '@/components/WebcamRecorder';
import InterviewerAvatar from '@/components/InterviewerAvatar';
import styles from './page.module.css';

type Category = 'behavioral' | 'technical' | 'situational';

export default function Home() {
  const [activeCategory, setActiveCategory] = useState<Category>('behavioral');
  const [selectedQuestion, setSelectedQuestion] = useState<Question | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const [customQuestions, setCustomQuestions] = useState<Question[]>([]);

  useEffect(() => {
    setCustomQuestions(getCustomQuestions());
  }, []);

  const questionsByCategory = useMemo(() => {
    const filtered = allQuestions.filter(q => q.category === activeCategory);
    const customFiltered = customQuestions.filter(q => q.category === activeCategory);
    return [...filtered, ...customFiltered];
  }, [activeCategory, customQuestions]);

  const counts = useMemo(() => ({
    behavioral: allQuestions.filter(q => q.category === 'behavioral').length + customQuestions.filter(q => q.category === 'behavioral').length,
    technical: allQuestions.filter(q => q.category === 'technical').length + customQuestions.filter(q => q.category === 'technical').length,
    situational: allQuestions.filter(q => q.category === 'situational').length + customQuestions.filter(q => q.category === 'situational').length,
  }), [customQuestions]);

  const handleUploadComplete = () => {
    setRefreshKey(k => k + 1);
  };

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.leftPanel}>
          <CategoryTabs
            activeCategory={activeCategory}
            onChange={setActiveCategory}
            counts={counts}
          />
          <div className={styles.questionList}>
            {questionsByCategory.map((question, index) => (
              <QuestionCard
                key={question.id}
                question={question}
                number={index + 1}
                isActive={selectedQuestion?.id === question.id}
                onClick={() => setSelectedQuestion(question)}
              />
            ))}
          </div>
        </div>

        <div className={styles.rightPanel}>
          {selectedQuestion ? (
            <div className={styles.recordingArea}>
              <InterviewerAvatar questionText={selectedQuestion.text} key={selectedQuestion.id} />
              <WebcamRecorder
                key={refreshKey}
                questionId={selectedQuestion.id}
                questionText={selectedQuestion.text}
                onUploadComplete={handleUploadComplete}
              />
            </div>
          ) : (
            <div className={styles.placeholder}>
              <h2>Select a question to practice</h2>
              <p>Choose a question from the list to start recording your response</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}