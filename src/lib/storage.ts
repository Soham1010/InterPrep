import { Question } from '@/data/questions';

const CUSTOM_QUESTIONS_KEY = 'interprep_custom_questions';

export function getCustomQuestions(): Question[] {
  if (typeof window === 'undefined') return [];
  const stored = localStorage.getItem(CUSTOM_QUESTIONS_KEY);
  if (!stored) return [];
  try {
    return JSON.parse(stored);
  } catch {
    return [];
  }
}

export function saveCustomQuestion(question: Omit<Question, 'id' | 'category'>): Question {
  const questions = getCustomQuestions();
  const newQuestion: Question = {
    ...question,
    id: `custom-${Date.now()}`,
    category: 'behavioral'
  };
  questions.push(newQuestion);
  localStorage.setItem(CUSTOM_QUESTIONS_KEY, JSON.stringify(questions));
  return newQuestion;
}

export function deleteCustomQuestion(id: string): void {
  const questions = getCustomQuestions();
  const filtered = questions.filter(q => q.id !== id);
  localStorage.setItem(CUSTOM_QUESTIONS_KEY, JSON.stringify(filtered));
}

export function updateCustomQuestion(id: string, text: string): void {
  const questions = getCustomQuestions();
  const updated = questions.map(q => q.id === id ? { ...q, text } : q);
  localStorage.setItem(CUSTOM_QUESTIONS_KEY, JSON.stringify(updated));
}