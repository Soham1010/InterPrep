'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Plus, Trash2, Play } from 'lucide-react';
import { getCustomQuestions, saveCustomQuestion, deleteCustomQuestion } from '@/lib/storage';
import { Question } from '@/data/questions';
import styles from './page.module.css';

export default function CustomQuestionsPage() {
  const [newQuestion, setNewQuestion] = useState('');
  const [questions, setQuestions] = useState<Question[]>([]);

  useEffect(() => {
    setQuestions(getCustomQuestions());
  }, []);

  const handleAdd = () => {
    if (!newQuestion.trim()) return;
    saveCustomQuestion({ text: newQuestion.trim() });
    setQuestions(getCustomQuestions());
    setNewQuestion('');
  };

  const handleDelete = (id: string) => {
    deleteCustomQuestion(id);
    setQuestions(getCustomQuestions());
  };

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1>Custom Questions</h1>
          <p>Add your own interview questions to practice</p>
        </div>

        <div className={styles.addSection}>
          <input
            type="text"
            value={newQuestion}
            onChange={(e) => setNewQuestion(e.target.value)}
            placeholder="Enter your custom question..."
            className={styles.input}
            onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
          />
          <button onClick={handleAdd} className={styles.addButton} disabled={!newQuestion.trim()}>
            <Plus size={20} />
            Add Question
          </button>
        </div>

        <div className={styles.listSection}>
          <h2>Your Questions ({questions.length})</h2>

          {questions.length === 0 ? (
            <div className={styles.empty}>
              <p>No custom questions yet. Add your first question above!</p>
            </div>
          ) : (
            <div className={styles.list}>
              {questions.map((question, index) => (
                <div key={question.id} className={styles.questionItem}>
                  <div className={styles.questionNumber}>{index + 1}</div>
                  <p className={styles.questionText}>{question.text}</p>
                  <div className={styles.questionActions}>
                    <Link href={`/?question=${encodeURIComponent(question.text)}`} className={styles.practiceButton}>
                      <Play size={16} />
                      Practice
                    </Link>
                    <button onClick={() => handleDelete(question.id)} className={styles.deleteButton}>
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}