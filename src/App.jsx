import { useState } from "react";
import StartScreen from "./components/StartScreen";
import QuizCard from "./components/QuizCard";
import DonationScreen from "./components/DonationScreen";
import ResultScreen from "./components/ResultScreen";
import { questions, getResult } from "./data/questions";
import "primereact/resources/themes/lara-light-green/theme.css";
import "primeicons/primeicons.css";
import "./App.css";

export default function App() {
  const [phase, setPhase] = useState("start"); // start | quiz | donation | result
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);

  function handleStart() {
    setPhase("quiz");
    setCurrentQ(0);
    setScore(0);
  }

  function handleAnswer(points) {
    const newScore = score + points;
    setScore(newScore);

    if (currentQ + 1 < questions.length) {
      setCurrentQ(currentQ + 1);
    } else {
      setPhase("donation");
    }
  }

  function handleRestart() {
    setPhase("start");
    setCurrentQ(0);
    setScore(0);
  }

  return (
    <div className="app-container">
      {phase === "start" && <StartScreen onStart={handleStart} />}
      {phase === "quiz" && (
        <QuizCard
          key={currentQ}
          question={questions[currentQ]}
          questionIndex={currentQ}
          total={questions.length}
          onAnswer={handleAnswer}
        />
      )}
      {phase === "donation" && (
        <DonationScreen onContinue={() => setPhase("result")} />
      )}
      {phase === "result" && (
        <ResultScreen
          result={getResult(score)}
          score={score}
          onRestart={handleRestart}
        />
      )}
    </div>
  );
}
