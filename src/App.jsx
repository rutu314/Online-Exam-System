import React, { useState } from "react";
import Quiz from "./components/Quiz";
import Result from "./components/Result";

function App() {
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  return (
    <div className="app">
      <h1>Timed Online Examination</h1>
      {showResult ? (
        <Result score={score} />
      ) : (
        <Quiz setScore={setScore} setShowResult={setShowResult} />
      )}
    </div>
  );
}

export default App;
