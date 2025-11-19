import { Question } from '../types/quiz';

export const questionsData: Question[] = [
  {
    id: 1,
    question: "What is 2 + 1?",
    options: ["1", "2", "3", "4"],
    correctAnswer: 2,
    category: 'general',
    difficulty: 'easy',
    timeLimit: 15
  },
  {
    id: 2,
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Mars", "Jupiter", "Saturn"],
    correctAnswer: 1,
    category: 'science',
    difficulty: 'easy',
    timeLimit: 15
  },
  {
    id: 3,
    question: "What is the capital of France?",
    options: ["London", "Berlin", "Paris", "Madrid"],
    correctAnswer: 2,
    category: 'geography',
    difficulty: 'easy',
    timeLimit: 15
  },
  {
    id: 4,
    question: "Who painted the Mona Lisa?",
    options: ["Vincent van Gogh", "Leonardo da Vinci", "Pablo Picasso", "Michelangelo"],
    correctAnswer: 1,
    category: 'history',
    difficulty: 'easy',
    timeLimit: 20
  },
  {
    id: 5,
    question: "What does HTML stand for?",
    options: ["Hyper Text Markup Language", "High Tech Modern Language", "Home Tool Markup Language", "Hyperlinks and Text Markup Language"],
    correctAnswer: 0,
    category: 'technology',
    difficulty: 'easy',
    timeLimit: 20
  },
  {
    id: 6,
    question: "What is the largest ocean on Earth?",
    options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
    correctAnswer: 3,
    category: 'geography',
    difficulty: 'medium',
    timeLimit: 20
  },
  {
    id: 7,
    question: "In which year did World War II end?",
    options: ["1943", "1944", "1945", "1946"],
    correctAnswer: 2,
    category: 'history',
    difficulty: 'medium',
    timeLimit: 20
  },
  {
    id: 8,
    question: "What is the chemical symbol for gold?",
    options: ["Go", "Gd", "Au", "Ag"],
    correctAnswer: 2,
    category: 'science',
    difficulty: 'medium',
    timeLimit: 20
  },
  {
    id: 9,
    question: "Which programming language is known as the 'mother of all languages'?",
    options: ["C", "Python", "Java", "Assembly"],
    correctAnswer: 0,
    category: 'technology',
    difficulty: 'medium',
    timeLimit: 25
  },
  {
    id: 10,
    question: "What is the square root of 144?",
    options: ["10", "11", "12", "13"],
    correctAnswer: 2,
    category: 'general',
    difficulty: 'medium',
    timeLimit: 15
  },
  {
    id: 11,
    question: "What is the speed of light in vacuum?",
    options: ["299,792 km/s", "150,000 km/s", "450,000 km/s", "199,792 km/s"],
    correctAnswer: 0,
    category: 'science',
    difficulty: 'hard',
    timeLimit: 30
  },
  {
    id: 12,
    question: "Who was the first Holy Roman Emperor?",
    options: ["Julius Caesar", "Augustus", "Charlemagne", "Constantine"],
    correctAnswer: 2,
    category: 'history',
    difficulty: 'hard',
    timeLimit: 30
  },
  {
    id: 13,
    question: "What is the time complexity of QuickSort in the average case?",
    options: ["O(n)", "O(n log n)", "O(n²)", "O(log n)"],
    correctAnswer: 1,
    category: 'technology',
    difficulty: 'hard',
    timeLimit: 30
  },
  {
    id: 14,
    question: "What is the smallest country in the world by area?",
    options: ["Monaco", "San Marino", "Vatican City", "Liechtenstein"],
    correctAnswer: 2,
    category: 'geography',
    difficulty: 'hard',
    timeLimit: 25
  },
  {
    id: 15,
    question: "What is the value of Pi to 5 decimal places?",
    options: ["3.14159", "3.14158", "3.14160", "3.14157"],
    correctAnswer: 0,
    category: 'general',
    difficulty: 'hard',
    timeLimit: 25
  }
];

export const getQuestionsByCategory = (category: string, difficulty: string): Question[] => {
  return questionsData.filter(q =>
    (category === 'general' || q.category === category) &&
    q.difficulty === difficulty
  );
};