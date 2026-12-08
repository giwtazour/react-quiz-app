import { useState } from "react";
import questions from "../questions";

function Card({
  isCorrect,
  question,
  selectedAnswer,
  handleClick,
 
}) {
 function getButtonStyles(option) {
  if (selectedAnswer === null) {
    return "bg-purple-600 hover:bg-purple-500";
  }

  if (option === question.answer) {
    return "bg-green-500";
  } 

  if (option === selectedAnswer) {
    return "bg-red-500";
  }

  return "bg-gray-600";
}
  return (
    <div className=" p-10 border border-grey-600 rounded-lg">
      <div>
        <h2 className="pb-8">{question.question}</h2>
      </div>

      <div className="flex flex-col  w-80">
        {question.options.map((option, index) => (
          <button
            className={`p-2 m-2 rounded-l text-left transition-all duration-200 shadow-sm ${
              isCorrect !== null ? "cursor-not-allowed" : "cursor-pointer"
            }
              ${getButtonStyles(option)}`}
            onClick={handleClick}
            disabled={isCorrect !== null}
            key={index}
            value={option}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}
export default Card;
