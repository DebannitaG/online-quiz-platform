import "./styles/quiz.css";

import { useEffect, useState } from "react";
import "./styles/quiz.css";   // 👈 IMPORTANT (quiz UI styles)

function App() {
  const [quizzes, setQuizzes] = useState([]);
  const [activeQuiz, setActiveQuiz] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);

  useEffect(() => {
    fetch("http://localhost:5000/api/quizzes")
      .then(res => res.json())
      .then(data => setQuizzes(data));
  }, []);

  const startQuiz = (quiz) => {
    setActiveQuiz(quiz);
    setCurrentQuestion(0);
    setScore(0);
  };

  const answerQuestion = (index) => {
    if (index === activeQuiz.questions[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }

    const next = currentQuestion + 1;
    if (next < activeQuiz.questions.length) {
      setCurrentQuestion(next);
    } else {
      alert(`Quiz finished! Your score: ${score + 1}/${activeQuiz.questions.length}`);
      setActiveQuiz(null);
    }
  };

  return (
    <div className="app-container">

      {/* HOME PAGE */}
      {!activeQuiz && (
        <>
          <h1 className="main-title">Online Quiz Platform</h1>

          <div className="quiz-list">
            {quizzes.map(quiz => (
              <div key={quiz._id} className="quiz-card">
                <h3>{quiz.title}</h3>
                <p>{quiz.questions.length} questions</p>
                <button onClick={() => startQuiz(quiz)}>Start Quiz</button>
              </div>
            ))}
          </div>
        </>
      )}

      {/* QUIZ PAGE */}
      {activeQuiz && (
        <div className="quiz-container">

          {/* HEADER */}
          <div className="quiz-header">
            <h2 className="quiz-title">{activeQuiz.title}</h2>

            <p className="question-counter">
              Question {currentQuestion + 1} of {activeQuiz.questions.length}
            </p>

            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{
                  width: `${((currentQuestion + 1) / activeQuiz.questions.length) * 100}%`,
                }}
              ></div>
            </div>
            </div>

          {/* QUESTION */}
          <h3 className="question-text">
            {activeQuiz.questions[currentQuestion].question}
          </h3>

          {/* OPTIONS */}
          <div className="options">
            {activeQuiz.questions[currentQuestion].options.map((option, index) => (
              <button
                key={index}
                className="option-btn"
                onClick={() => answerQuestion(index)}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
