import { useState } from "react";
import { ProgressBar } from "primereact/progressbar";

export default function QuizCard({ question, questionIndex, total, onAnswer }) {
  const [selected, setSelected] = useState(null);
  const [animating, setAnimating] = useState(false);
  const progress = ((questionIndex + 1) / total) * 100;

  function handleSelect(choice, index) {
    if (animating) return;
    setSelected(index);
    setAnimating(true);
    setTimeout(() => {
      onAnswer(choice.score);
      setSelected(null);
      setAnimating(false);
    }, 400);
  }

  return (
    <div className={`quiz-screen ${animating ? "quiz-exit" : "quiz-enter"}`}>
      <div className="quiz-progress-wrapper">
        <span className="quiz-progress-label">
          ข้อ {questionIndex + 1} / {total}
        </span>
        <ProgressBar
          value={progress}
          showValue={false}
          className="quiz-progress-bar"
        />
      </div>

      <div className="quiz-card">
        <h2 className="quiz-question">{question.question}</h2>

        <div className="quiz-choices">
          {question.choices.map((choice, i) => (
            <button
              key={i}
              className={`quiz-choice ${selected === i ? "selected" : ""}`}
              onClick={() => handleSelect(choice, i)}
            >
              <span className="choice-text">{choice.text}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
