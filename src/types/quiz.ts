export type QuizCategory = 'general' | 'science' | 'history' | 'geography' | 'technology';
export type QuizDifficulty = 'easy' | 'medium' | 'hard';

export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  category: QuizCategory;
  difficulty: QuizDifficulty;
  timeLimit: number;
}

export interface Answer {
  questionId: number;
  selectedAnswer: number;
  timeSpent: number;
  isCorrect: boolean;
}

export interface QuizResult {
  answers: Answer[];
  totalQuestions: number;
  correctAnswers: number;
  incorrectAnswers: number;
  totalTimeSpent: number;
  score: number;
  category: QuizCategory;
  difficulty: QuizDifficulty;
}