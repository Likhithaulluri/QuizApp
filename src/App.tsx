import { useState } from 'react';
import LandingPage from './components/LandingPage';
import QuizPage from './components/QuizPage';
import ResultPage from './components/ResultPage';
import { QuizCategory, QuizDifficulty, QuizResult } from './types/quiz';

function App() {
  const [currentPage, setCurrentPage] = useState<'landing' | 'quiz' | 'result'>('landing');
  const [selectedCategory, setSelectedCategory] = useState<QuizCategory>('general');
  const [selectedDifficulty, setSelectedDifficulty] = useState<QuizDifficulty>('easy');
  const [quizResult, setQuizResult] = useState<QuizResult | null>(null);

  const handleStartQuiz = (category: QuizCategory, difficulty: QuizDifficulty) => {
    setSelectedCategory(category);
    setSelectedDifficulty(difficulty);
    setCurrentPage('quiz');
  };

  const handleQuizComplete = (result: QuizResult) => {
    setQuizResult(result);
    setCurrentPage('result');
  };

  const handleRestartQuiz = () => {
    setQuizResult(null);
    setCurrentPage('landing');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      {currentPage === 'landing' && (
        <LandingPage onStartQuiz={handleStartQuiz} />
      )}
      {currentPage === 'quiz' && (
        <QuizPage
          category={selectedCategory}
          difficulty={selectedDifficulty}
          onComplete={handleQuizComplete}
        />
      )}
      {currentPage === 'result' && quizResult && (
        <ResultPage result={quizResult} onRestart={handleRestartQuiz} />
      )}
    </div>
  );
}

export default App;