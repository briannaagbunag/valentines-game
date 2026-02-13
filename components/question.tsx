"use client";

import { useState } from "react";

type Question = {
  question: string;
  correctAnswer: string;
  options: string[];
};

type Props = {
  onComplete: () => void;
};

export default function QuestionRound({ onComplete }: Props) {
  const questions: Question[] = [
    {
      question: "When is our anniversary?",
      correctAnswer: "November 23 2022",
      options: ["November 23 2022", "November 22 2022", "November 23 2023", "November 22 2023"],
    },
    {
      question: "When did we break up?",
      correctAnswer: "July 31 2023",
      options: ["July 31 2023", "July 13 2023", "August 01 2023", "July 29 2023"],
    },
    {
      question: "When did we get back together?",
      correctAnswer: "Sep 19 2023",
      options: ["Sep 19 2023", "Sep 29 2023", "Sept 20 2023", "Sep 9 2023"],
    },
  ];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [lives, setLives] = useState(3);
  const [shakingIndex, setShakingIndex] = useState<number | null>(null);
  const [gameOver, setGameOver] = useState(false);

  const handleAnswer = (option: string, index: number) => {
    if (gameOver) return;

    if (option === questions[currentQuestion].correctAnswer) {
      if (currentQuestion === questions.length - 1) {
        onComplete(); // move to next stage
      } else {
        setCurrentQuestion((prev) => prev + 1);
      }
    } else {
      setShakingIndex(index);
      setLives((prev) => prev - 1);

      setTimeout(() => {
        setShakingIndex(null);
      }, 300);

      if (lives - 1 === 0) {
        setGameOver(true);
      }
    }
  };

  if (gameOver) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-red-700 text-white px-4">
        <h1 className="text-3xl sm:text-4xl font-bold mb-4 text-center">
          Game Over 💔
        </h1>
        <p className="mb-6 text-center">Wala na, may iba na ata toh??</p>
        <button
          onClick={() => window.location.reload()}
          className="px-6 py-3 bg-white text-red-600 font-bold rounded-lg"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-red-700 text-white flex flex-col items-center justify-center px-4 py-6">
      {/* Hearts */}
      <div className="flex space-x-2 text-2xl mb-4">
        {Array.from({ length: lives }).map((_, i) => (
          <span key={i}>❤️</span>
        ))}
      </div>

      {/* Question */}
      <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-6 text-center px-2">
        {questions[currentQuestion].question}
      </h2>

      {/* Options */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 w-full max-w-md">
        {questions[currentQuestion].options.map((option, index) => (
          <div
            key={index}
            onClick={() => handleAnswer(option, index)}
            className={`
              relative flex items-center justify-center
              w-full aspect-[2/1] sm:aspect-square
              bg-white text-red-600
              font-bold
              text-[clamp(0.7rem,2vw,1rem)]
              text-center
              cursor-pointer
              rounded-xl
              border-4 border-white
              hover:scale-105
              transition-transform
              ${shakingIndex === index ? "shake" : ""}
              p-2
            `}
          >
            {option}
          </div>
        ))}
      </div>
    </div>
  );
}