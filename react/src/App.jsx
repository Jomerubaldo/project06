import { useState } from 'react';

function App() {
  const [count, setCount] = useState(0);

  const incrementFunction = () => {
    setCount((count) => count + 1);
  };

  const decrementFunction = () => {
    setCount((count) => count - 1);
  };

  const resetFunction = () => {
    setCount(0);
  };

  return (
    <>
      <div className="text-center">
        <h1>Counter App</h1>
        <div className="pt-16">
          <h1 className="font-bold text-3xl"> {count}</h1>
        </div>
        <div className="pt-16 space-x-2">
          <button
            onClick={incrementFunction}
            className="bg-red-500 w-10 h-10 font-bold text-3xl"
          >
            +
          </button>
          <button
            onClick={decrementFunction}
            className="bg-blue-500 w-10 h-10 font-bold text-3xl"
          >
            -
          </button>
          <button
            onClick={resetFunction}
            className="bg-yellow-500 w-10 h-10 font-bold text-3xl"
          >
            0
          </button>
        </div>
      </div>
    </>
  );
}

export default App;
