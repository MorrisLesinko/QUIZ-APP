"use client";
import { useState } from "react";
import quizQuestions from "@/questions";
import styles from "./page.module.css";

export default function Home() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState(Array(quizQuestions.length).fill("")); // track selections
  const [showFeedback, setShowFeedback] = useState(false);
  const [quizFinished, setQuizFinished] = useState(false);

  const currentQuestion = quizQuestions[currentIndex];

  const handleOptionClick = (option) => {
    const newAnswers = [...answers];
    newAnswers[currentIndex] = option;
    setAnswers(newAnswers);
    setShowFeedback(true);
  };

  const handleNext = () => {
    if (!answers[currentIndex]) {
      alert("Please select an answer before proceeding!");
      return;
    }

    setShowFeedback(false);

    if (currentIndex < quizQuestions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setQuizFinished(true);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setShowFeedback(!!answers[currentIndex - 1]);
    }
  };

  // Calculate score dynamically
  const score = answers.reduce(
    (total, ans, idx) => (ans === quizQuestions[idx].correctAnswer ? total + 1 : total),
    0
  );

  if (quizFinished) {
    return (
      <div className="quiz-app">
        <div className="quiz-header">
          <h2 className="quiz-title">Quiz Completed!</h2>
        </div>
        <div className="quiz-questions">
          <p>
            Your score: {score} out of {quizQuestions.length}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="quiz-app">
      <div className="quiz-header">
        <h2 className="quiz-title">
          {currentIndex + 1}. {currentQuestion.question}
        </h2>
      </div>

      <div className="quiz-questions">
        <div className="quiz-options">
          {currentQuestion.options.map((option, idx) => {
            let className = "quiz-option";
            if (answers[currentIndex]) {
              if (option === currentQuestion.correctAnswer) className += " correct";
              else if (option === answers[currentIndex]) className += " wrong";
            }

            return (
              <button
                key={idx}
                className={className}
                onClick={() => handleOptionClick(option)}
                disabled={answers[currentIndex]}
              >
                {option}
              </button>
            );
          })}
        </div>

        {answers[currentIndex] && (
          <p
            style={{
              color: answers[currentIndex] === currentQuestion.correctAnswer ? "green" : "red",
            }}
          >
            {answers[currentIndex] === currentQuestion.correctAnswer
              ? "Correct! 🎉"
              : `Wrong! Correct answer: ${currentQuestion.correctAnswer}`}
          </p>
        )}
      </div>

      <div className="quiz-footer">
        <button
          className="quiz-button"
          onClick={handlePrevious}
          disabled={currentIndex === 0}
        >
          Previous
        </button>
        <p>
          {currentIndex + 1} out of {quizQuestions.length}
        </p>
        <button className="quiz-button" onClick={handleNext}>
          {currentIndex === quizQuestions.length - 1 ? "Finish" : "Next"}
        </button>
      </div>
    </div>
  );
}
