import { useState } from "react";
import trophy from "../assets/trophy.svg";
import questions from "../questions";

function ScoreCard({
  percentage,
  setCurrentQuestion,
  setIsFinished,
  setScore,
  setIsCorrect,
  isCorrect,
  setSelectedAnswer,
  answeredQuestions,
}) {
  function handlePlayAgain() {
    setCurrentQuestion(0);
    setIsFinished(false);
    setScore(0);
    setIsCorrect(null);
    setSelectedAnswer(null);
    setShowAnswerMessage(false);
    console.log(isCorrect);
  }

  return (
    <div className="w-full min-h-screen bg-gray-900 flex justify-center items-center flex-col gap-10">
      <div className=" items-center text-white ">
        <h1 className="text-white gap-4 font-bold p-8 text-2xl">
          Quiz Completed!
        </h1>
        <h3 className="text-white">
          You have answered {answeredQuestions} of {questions.length} questions
        </h3>
      </div>
      <div className="bg-white text-xs font-medium [#4A399D] text-center p-0.5 leading-none rounded-full h-4 flex items-center justify-center w-60">
              <div className="bg-[#D1D5DB] w-full border rounded-lg  ">
                <div
                  className="bg-[#4A399D]  h-3  rounded-full"
                  style={{ width: `${percentage}%` }}
                >
                  <span className="p-2 text-center">
                    {percentage.toFixed(0)}%
                  </span>
                </div>
              </div>
            </div>
      <img src={trophy} alt="Trophy" className="w-20" />
      <div>
        {" "}
        <h2 className="text-white font-bold">{percentage.toFixed(0)}%</h2>
      </div>
      <button
        className="bg-white text-blue-800 font-bold px-4 border-700 rounded-sm py-1 text-center  hover:bg-blue-800 shadow-blue-300/50 hover:text-white "
        onClick={handlePlayAgain}
      >
        <p>Play Again</p>
      </button>
    </div>
  );
}
export default ScoreCard;
