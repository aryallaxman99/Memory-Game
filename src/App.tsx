import { useState } from "react";
import ImageSection from "./components/imageSection/ImageSection";

function App() {
  const [score, setScore] = useState<number>(0);

  return (
    <div className="bg-gray-700 text-white">
      <div className="flex text-center justify-between px-5">
        <h1>Memory Game</h1>
        <h4 className="mt-4">Score: {score}</h4>
      </div>

      <ImageSection setScore={setScore} />
    </div>
  );
}

export default App;
