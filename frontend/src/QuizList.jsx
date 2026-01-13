import { useState, useEffect } from "react";

function QuizList({ selectQuiz }) {
  const [quizzes, setQuizzes] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/quiz")
      .then((res) => res.json())
      .then((data) => setQuizzes(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div>
      <h2>Available Quizzes</h2>
      {quizzes.length === 0 ? (
        <p>No quizzes available.</p>
      ) : (
        quizzes.map((quiz) => (
          <div
            key={quiz._id}
            style={{
              marginBottom: "15px",
              border: "1px solid #ccc",
              padding: "10px",
            }}
          >
            <h3>{quiz.title}</h3>
            <p>Questions: {quiz.questions.length}</p>
            <button onClick={() => selectQuiz(quiz)}>Start Quiz</button>
          </div>
        ))
      )}
    </div>
  );
}

export default QuizList;
