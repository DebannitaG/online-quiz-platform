import { useState } from "react";

function QuizAttempt({ quiz, goBack }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const handleAnswer = (index) => {
    if (quiz.questions[currentQuestion].correctAnswer === index) {
      setScore(score + 1);
    }

    if (currentQuestion + 1 < quiz.questions.length) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setFinished(true);
    }
  };

  if (finished) {
    return (
      <div>
        <h2>Quiz Finished!</h2>
        <p>
          Your Score: {score} / {quiz.questions.length}
        </p>
        <button onClick={goBack}>Back to Quizzes</button>
      </div>
    );
  }

  const question = quiz.questions[currentQuestion];

  return (
    <div>
      <h2>{quiz.title}</h2>
      <h3>
        Question {currentQuestion + 1}: {question.question}
      </h3>
      {question.options.map((option, idx) => (
        <div key={idx} style={{ marginBottom: "8px" }}>
          <button onClick={() => handleAnswer(idx)}>{option}</button>
        </div>
      ))}
    </div>
  );
}

export default QuizAttempt;
