import { useState, useEffect } from 'react';
import { Clock, ChevronLeft, ChevronRight } from 'lucide-react';
import { QuizCategory, QuizDifficulty, QuizResult, Answer } from '../types/quiz';
import { getQuestionsByCategory } from '../data/questions';

interface QuizPageProps {
  category: QuizCategory;
  difficulty: QuizDifficulty;
  onComplete: (result: QuizResult) => void;
}

function QuizPage({ category, difficulty, onComplete }: QuizPageProps) {
  const questions = getQuestionsByCategory(category, difficulty);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Map<number, number>>(new Map());
  const [timeRemaining, setTimeRemaining] = useState(questions[0]?.timeLimit || 15);
  const [questionStartTime, setQuestionStartTime] = useState(Date.now());
  const [timesSpent, setTimesSpent] = useState<Map<number, number>>(new Map());

  const currentQuestion = questions[currentQuestionIndex];

  useEffect(() => {
    setTimeRemaining(currentQuestion.timeLimit);
    setQuestionStartTime(Date.now());
  }, [currentQuestionIndex, currentQuestion.timeLimit]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          handleNextQuestion();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [currentQuestionIndex]);

  const handleAnswerSelect = (optionIndex: number) => {
    const timeSpent = Math.floor((Date.now() - questionStartTime) / 1000);
    setSelectedAnswers(new Map(selectedAnswers.set(currentQuestion.id, optionIndex)));
    setTimesSpent(new Map(timesSpent.set(currentQuestion.id, timeSpent)));
  };

  const handleNextQuestion = () => {
    if (!timesSpent.has(currentQuestion.id)) {
      const timeSpent = Math.floor((Date.now() - questionStartTime) / 1000);
      setTimesSpent(new Map(timesSpent.set(currentQuestion.id, timeSpent)));
    }

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleSubmitQuiz = () => {
    const answers: Answer[] = questions.map((q) => {
      const selectedAnswer = selectedAnswers.get(q.id) ?? -1;
      const timeSpent = timesSpent.get(q.id) ?? 0;
      return {
        questionId: q.id,
        selectedAnswer,
        timeSpent,
        isCorrect: selectedAnswer === q.correctAnswer,
      };
    });

    const correctAnswers = answers.filter((a) => a.isCorrect).length;
    const totalTimeSpent = Array.from(timesSpent.values()).reduce((sum, time) => sum + time, 0);

    const result: QuizResult = {
      answers,
      totalQuestions: questions.length,
      correctAnswers,
      incorrectAnswers: questions.length - correctAnswers,
      totalTimeSpent,
      score: Math.round((correctAnswers / questions.length) * 100),
      category,
      difficulty,
    };

    onComplete(result);
  };

  const progressPercentage = ((currentQuestionIndex + 1) / questions.length) * 100;

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-3xl w-full bg-white rounded-2xl shadow-xl p-8">
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-600">
              Question {currentQuestionIndex + 1} of {questions.length}
            </span>
            <div className="flex items-center gap-2 text-blue-600 font-semibold">
              <Clock className="w-5 h-5" />
              <span id="timer">{timeRemaining}s</span>
            </div>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>

        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6" id="question-text">
            {currentQuestion.question}
          </h2>
          <div className="space-y-3">
            {currentQuestion.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswerSelect(index)}
                className={`w-full p-4 rounded-lg border-2 text-left transition-all duration-200 ${
                  selectedAnswers.get(currentQuestion.id) === index
                    ? 'border-blue-600 bg-blue-50 shadow-md'
                    : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center">
                  <div
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center mr-3 ${
                      selectedAnswers.get(currentQuestion.id) === index
                        ? 'border-blue-600 bg-blue-600'
                        : 'border-gray-300'
                    }`}
                  >
                    {selectedAnswers.get(currentQuestion.id) === index && (
                      <div className="w-2 h-2 rounded-full bg-white" />
                    )}
                  </div>
                  <span className="text-gray-800 font-medium">{option}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="flex justify-between items-center">
          <button
            onClick={handlePreviousQuestion}
            disabled={currentQuestionIndex === 0}
            className="flex items-center gap-2 px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-300 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
            Previous
          </button>

          {currentQuestionIndex === questions.length - 1 ? (
            <button
              id="submit-quiz-btn"
              onClick={handleSubmitQuiz}
              className="px-8 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-colors shadow-lg"
            >
              Submit Quiz
            </button>
          ) : (
            <button
              onClick={handleNextQuestion}
              className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              Next
              <ChevronRight className="w-5 h-5" />
            </button>
          )}
        </div>

        <div className="mt-6 flex flex-wrap gap-2 justify-center">
          {questions.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentQuestionIndex(index)}
              className={`w-10 h-10 rounded-lg font-medium transition-colors ${
                index === currentQuestionIndex
                  ? 'bg-blue-600 text-white'
                  : selectedAnswers.has(questions[index].id)
                  ? 'bg-green-200 text-green-800 border border-green-400'
                  : 'bg-gray-200 text-gray-600'
              }`}
            >
              {index + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default QuizPage;