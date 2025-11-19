import { useState } from 'react';
import { BookOpen, Beaker, Clock, Globe, Cpu } from 'lucide-react';
import { QuizCategory, QuizDifficulty } from '../types/quiz';

interface LandingPageProps {
  onStartQuiz: (category: QuizCategory, difficulty: QuizDifficulty) => void;
}

const categories = [
  { value: 'general' as QuizCategory, label: 'General Knowledge', icon: BookOpen, color: 'bg-blue-500' },
  { value: 'science' as QuizCategory, label: 'Science', icon: Beaker, color: 'bg-green-500' },
  { value: 'history' as QuizCategory, label: 'History', icon: Clock, color: 'bg-amber-500' },
  { value: 'geography' as QuizCategory, label: 'Geography', icon: Globe, color: 'bg-teal-500' },
  { value: 'technology' as QuizCategory, label: 'Technology', icon: Cpu, color: 'bg-violet-500' },
];

const difficulties = [
  { value: 'easy' as QuizDifficulty, label: 'Easy', description: '15-20 seconds per question' },
  { value: 'medium' as QuizDifficulty, label: 'Medium', description: '20-25 seconds per question' },
  { value: 'hard' as QuizDifficulty, label: 'Hard', description: '25-30 seconds per question' },
];

function LandingPage({ onStartQuiz }: LandingPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<QuizCategory>('general');
  const [selectedDifficulty, setSelectedDifficulty] = useState<QuizDifficulty>('easy');

  const handleStartQuiz = () => {
    onStartQuiz(selectedCategory, selectedDifficulty);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-4xl w-full bg-white rounded-2xl shadow-xl p-8 md:p-12">
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Dynamic Quiz Challenge
          </h1>
          <p className="text-gray-600 text-lg">
            Test your knowledge across various categories and difficulty levels
          </p>
        </div>

        <div className="mb-10">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Select Category</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {categories.map((category) => (
              <button
                key={category.value}
                onClick={() => setSelectedCategory(category.value)}
                className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                  selectedCategory === category.value
                    ? 'border-blue-500 bg-blue-50 shadow-md'
                    : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'
                }`}
              >
                <div className="flex flex-col items-center">
                  <div className={`${category.color} p-3 rounded-full mb-2`}>
                    <category.icon className="w-6 h-6 text-white" />
                  </div>
                  <span className="font-medium text-gray-800">{category.label}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="mb-10">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Select Difficulty</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {difficulties.map((difficulty) => (
              <button
                key={difficulty.value}
                onClick={() => setSelectedDifficulty(difficulty.value)}
                className={`p-4 rounded-lg border-2 transition-all duration-200 text-left ${
                  selectedDifficulty === difficulty.value
                    ? 'border-blue-500 bg-blue-50 shadow-md'
                    : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'
                }`}
              >
                <div className="font-semibold text-lg text-gray-800 mb-1">
                  {difficulty.label}
                </div>
                <div className="text-sm text-gray-600">{difficulty.description}</div>
              </button>
            ))}
          </div>
        </div>

        <div className="text-center">
          <button
            id="start-quiz-btn"
            onClick={handleStartQuiz}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold text-lg px-12 py-4 rounded-xl shadow-lg transition-all duration-200 transform hover:scale-105"
          >
            Start Quiz
          </button>
        </div>
      </div>
    </div>
  );
}

export default LandingPage;