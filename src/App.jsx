import { useState } from "react";
import Card from "./Components/Card";
import questions from "./questions";
import confetti from "canvas-confetti";
import "./App.css";
import "./Components/ScoreCard";
import ScoreCard from "./Components/ScoreCard";
function App() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isCorrect, setIsCorrect] = useState(null);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [showAnswerMessage, setShowAnswerMessage] = useState(false);
  const [answeredQuestions, setAnsweredQuestions] = useState(0);

  function handleAnsweredQuestions() {
    setAnsweredQuestions((prevansweredQuestions) => prevansweredQuestions + 1);
    console.log(answeredQuestions);
  }

  function handleShowAnwerMessage() {
    if (selectedAnswer === null && playAgain !== false) {
      setShowAnswerMessage(true);
    }
  }

  function handleIsFinished() {
    if (currentQuestion === questions.length - 1 && selectedAnswer != null) {
      setIsFinished(true);
    }
  }
  function handleScore(isCorrect) {
    console.log(isCorrect);
    if (isCorrect === true) {
      setScore((prevScore) => prevScore + 1);
    }
  }

  const percentage = (score / questions.length) * 100;
  console.log(questions.length);

function handleClick(e) {
  const answer = e.target.innerText;
  const question = questions[currentQuestion];

  setSelectedAnswer(answer);
  handleAnsweredQuestions();

  if (answer === question.answer) {
    setIsCorrect(true);
    handleScore(true);
  } else {
    setIsCorrect(false);
  }

  // Ελέγχει αν είναι η τελευταία ερώτηση
  if (currentQuestion === questions.length - 1) {
    setIsFinished(true);
    confetti();
  }
}
  function handleCurrentQuestion() {
    if (selectedAnswer === null) {
      setShowAnswerMessage(true);
      return;
    }

    setShowAnswerMessage(false);

    if (currentQuestion === questions.length - 1) {
      setIsFinished(true);
      confetti();
    } else {
      setCurrentQuestion(currentQuestion + 1);
      setIsCorrect(null);
      setSelectedAnswer(null);
    }
  }

  return (
    <>
      {isFinished ? (
        <ScoreCard
          percentage={percentage}
          setCurrentQuestion={setCurrentQuestion}
          setIsFinished={setIsFinished}
          setScore={setScore}
          setIsCorrect={setIsCorrect}
          setSelectedAnswer={setSelectedAnswer}
          score={score}
          answeredQuestions={answeredQuestions}
        />
      ) : (
        <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center flex-col gap-3">
          <h1 className="text-4xl font-bold text-purple-600 mb-5">
            Test your knowledge
          </h1>
          <p>
            Question {currentQuestion + 1} of {questions.length}
          </p>
          <div className="w-80 bg-gray-700 rounded-full">
            <div className="bg-white text-xs font-medium text-[#4A399D] text-center p-0.5 leading-none rounded-full h-4 flex items-center justify-center">
              <div className="w-full border rounded-lg ">
                <div
                  className="  bg-[#4A399D] h-3  rounded-full"
                  style={{ width: `${percentage}%` }}
                >
                  <span className="p-2 text-center">
                    {percentage.toFixed(0)}%
                  </span>
                </div>
              </div>
            </div>
          </div>

          <Card
            question={questions[currentQuestion]}
            selectedAnswer={selectedAnswer}
            isCorrect={isCorrect}
            setSelectedAnswer={setSelectedAnswer}
            setIsCorrect={setIsCorrect}
            handleClick={handleClick}
            currentQuestion={currentQuestion}
            setCurrentQuestion={setCurrentQuestion}
            score={score}
            setScore={setScore}
            setShowAnswerMessage={setShowAnswerMessage}
          />
          {showAnswerMessage && (
            <p className="text-red-400 text-sm">
              Επίλεξε μία απάντηση για να συνεχίσεις.
            </p>
          )}
          <button
            onClick={handleCurrentQuestion}
            question={questions}
            className="bg-white text-purple-600 font-bold px-4 border-700 rounded-sm py-1 text-center  hover:bg-purple-600 shadow-purple-300/50 hover:text-white"
          >
            Next
          </button>
        </div>
      )}
    </>
  );
}

export default App;
