import React from "react";

function Result({ score }) {
  const total = 3;
  const percentage = ((score / total) * 100).toFixed(0);

  return (
    <div className="result">
      <h2>Exam Completed!</h2>
      <p>Your Score: {score} / {total}</p>
      <p>Percentage: {percentage}%</p>
      <p>{percentage >= 50 ? "🎉 Passed!" : "❌ Failed"}</p>
    </div>
  );
}

export default Result;
