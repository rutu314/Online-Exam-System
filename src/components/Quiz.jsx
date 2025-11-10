import React, { useState, useEffect } from "react";

const questions = [
  { q: "HTML stands for?", options: ["HyperText Markup Language", "HighText Machine Language", "Hyper Transfer Markup Language"], answer: "HyperText Markup Language" },
  { q: "Which language is used for styling web pages?", options: ["HTML", "CSS", "Python"], answer: "CSS" },
  { q: "React is developed by?", options: ["Google", "Facebook", "Microsoft"], answer: "Facebook" },
];

function Quiz({ setScore, setShowResult }) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState("");
  const [timeLeft, setTimeLeft] = useState(30); // seconds per exam

  // ⏱ Timer countdown
  useEffect(() => {
    if (timeLeft <= 0) {
      finishExam();
      return;
    }
    const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  const handleNext = () => {
    if (selected === questions[index].answer) setScore(prev => prev + 1);
    if (index + 1 < questions.length) {
      setIndex(index + 1);
      setSelected("");
    } else finishExam();
  };

  const finishExam = () => {
    setShowResult(true);
  };

  return (
    <div className="quiz">
      <h3>Time Left: {timeLeft}s</h3>
      <h2>
        Q{index + 1}. {questions[index].q}
      </h2>
      {questions[index].options.map((opt) => (
        <label key={opt}>
          <input
            type="radio"
            name="option"
            value={opt}
            checked={selected === opt}
            onChange={(e) => setSelected(e.target.value)}
          />
          {opt}
        </label>
      ))}
      <br />
      <button onClick={handleNext}>Next</button>
    </div>
  );
}

export default Quiz;
