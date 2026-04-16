import { useState } from "react";
const App = () => {
  const [num, setNum] = useState(0);
  const increase = () => {
    if (num >= 0) {
      setNum(num + 1 * 2);
    }
  };
  const dicrease = () => {
    if (num > 0) {
      setNum(num - 1 * 2);
    }
  };
  const reset = () => {
    setNum(0);
  };
  return (
    <div className="w-full h-full flex flex-col justify-center items-center">
      <h1 className="value text-9xl">{num}</h1>
      <div className="buttons">
        <button onClick={increase}>Increase</button>
        <button onClick={dicrease}>Dicrease</button>
        <button onClick={reset}>Reset</button>
      </div>
    </div>
  );
};

export default App;
