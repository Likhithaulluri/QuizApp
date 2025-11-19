import { CheckCircle, XCircle, RotateCcw, Clock, Target } from 'lucide-react';
import { QuizResult } from '../types/quiz';
import PerformanceChart from './PerformanceChart';
import TimeAnalysisChart from './TimeAnalysisChart';

interface ResultPageProps {
  result: QuizResult;
  onRestart: () => void;
}

function ResultPage({ result, onRestart }: ResultPageProps) {
  const averageTime = Math.round(result.totalTimeSpent / result.totalQuestions);
  const correctPercentage = Math.round(
    (result.correctAnswers / result.totalQuestions) * 100
  );
  const incorrectPercentage = 100 - correctPercentage;

  return (
    <div className="min-h-screen p-4 py-12">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-800 mb-2">Quiz Results</h1>
            <p className="text-gray-600 text-lg">
              {result.category.charAt(0).toUpperCase() + result.category.slice(1)} -{" "}
              {result.difficulty.charAt(0).toUpperCase() + result.difficulty.slice(1)}
            </p>
          </div>

          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
              <Target className="w-8 h-8 mb-2" />
              <div className="text-3xl font-bold mb-1" id="score">
                {result.score}%
              </div>
              <div className="text-blue-100">Overall Score</div>
            </div>

            <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white">
              <CheckCircle className="w-8 h-8 mb-2" />
              <div className="text-3xl font-bold mb-1" id="correct-answers">
                {result.correctAnswers}
              </div>
              <div className="text-green-100">Correct Answers</div>
            </div>

            <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-xl p-6 text-white">
              <XCircle className="w-8 h-8 mb-2" />
              <div className="text-3xl font-bold mb-1" id="incorrect-answers">
                {result.incorrectAnswers}
              </div>
              <div className="text-red-100">Incorrect Answers</div>
            </div>

            <div className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl p-6 text-white">
              <Clock className="w-8 h-8 mb-2" />
              <div className="text-3xl font-bold mb-1">{averageTime}s</div>
              <div className="text-amber-100">Avg. Time/Question</div>
            </div>
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">
                Performance Breakdown
              </h3>
              <PerformanceChart
                correctPercentage={correctPercentage}
                incorrectPercentage={incorrectPercentage}
              />
            </div>

            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">
                Time Analysis
              </h3>
              <TimeAnalysisChart answers={result.answers} />
            </div>
          </div>

          {/* Detailed Breakdown */}
          <div className="bg-gray-50 rounded-xl p-6 mb-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">
              Detailed Breakdown
            </h3>

            <div className="space-y-3">
              {result.answers.map((answer, index) => (
                <div
                  key={answer.questionId}
                  className={`p-4 rounded-lg border-2 ${
                    answer.isCorrect
                      ? "border-green-200 bg-green-50"
                      : "border-red-200 bg-red-50"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      {answer.isCorrect ? (
                        <CheckCircle className="w-6 h-6 text-green-600" />
                      ) : (
                        <XCircle className="w-6 h-6 text-red-600" />
                      )}

                      <span className="font-medium text-gray-800">
                        Question {index + 1}
                      </span>
                    </div>

                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {answer.timeSpent}s
                      </span>

                      {/* 🔥 FIXED ERROR HERE */}
                      <span
                        className={`font-medium ${
                          answer.isCorrect
                            ? "text-green-700"
                            : answer.selectedAnswer === -1
                            ? "text-gray-600"
                            : "text-red-700"
                        }`}
                      >
                        {answer.isCorrect
                          ? "Correct"
                          : answer.selectedAnswer === -1
                          ? "Skipped"
                          : "Incorrect"}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Restart Button */}
          <div className="text-center">
            <button
              onClick={onRestart}
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-lg px-8 py-4 rounded-xl shadow-lg transition-all duration-200 transform hover:scale-105"
            >
              <RotateCcw className="w-5 h-5" />
              Take Another Quiz
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ResultPage;
