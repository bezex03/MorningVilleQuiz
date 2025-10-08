import { useState } from "react";
import "../styles.css";

const questions = [
  { q: "What is Morning Ville?", a: "A NFT project" },
  { q: "How many NFTs are in Morning Ville?", a: "10,000" },
  { q: "Which blockchain is Morning Ville on?", a: "Ethereum" },
  { q: "What is the symbol of Morning Ville?", a: "MV" },
  { q: "What is the main goal of Morning Ville?", a: "Community growth" },
  { q: "Can you stake Morning Ville NFTs?", a: "Yes" },
  { q: "Is Morning Ville a public mint?", a: "Yes" },
  { q: "Does Morning Ville have a roadmap?", a: "Yes" },
  { q: "Can you earn rewards in Morning Ville?", a: "Yes" },
  { q: "Is there a whitelist for Morning Ville?", a: "Yes" },
  { q: "Does Morning Ville have a secondary market?", a: "Yes" },
  { q: "Can Morning Ville NFTs be used in games?", a: "Yes" }
];

export default function Home() {
  const [current, setCurrent] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  const nextQuestion = () => {
    setShowAnswer(false);
    setCurrent((prev) => (prev + 1) % questions.length);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-purple-400 to-blue-400 text-white p-4">
      <h1 className="text-4xl font-bold mb-8">Morning Ville Quiz</h1>
      <div className="bg-white text-black p-6 rounded-xl shadow-lg max-w-md w-full text-center">
        <p className="text-xl font-semibold">{questions[current].q}</p>
        {showAnswer && <p className="mt-4 text-green-600 font-bold">{questions[current].a}</p>}
        <button
          onClick={() => setShowAnswer(!showAnswer)}
          className="mt-6 bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-md transition"
        >
          {showAnswer ? "Hide Answer" : "Show Answer"}
        </button>
        <button
          onClick={nextQuestion}
          className="mt-4 ml-4 bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-md transition"
        >
          Next Question
        </button>
      </div>
    </div>
  );
}
