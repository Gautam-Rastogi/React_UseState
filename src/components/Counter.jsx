import { useState } from "react";

function Counter() {
  let [count, setCount] = useState(0);
  function incrementHandler() {
    setCount((prev) => prev + 1);
  }
  function decrementHandler() {
    count > 0 ? setCount((prev) => prev - 1) : setCount(0);
  }
  return (
    <div className="w-[400px] mx-auto mt-24">
      <h1 className="text-3xl font-bold underline text-center mt-16 bg-amber-400 w-[400px] p-4 mx-auto">
        This is a simple Counter Component
      </h1>
      <h1 className="font-bold text-6xl text-center mt-12">{count}</h1>
      <div className="mt-5 flex gap-2 justify-center">
        <button
          onClick={incrementHandler}
          className="px-4 py-2 bg-orange-600 text-white cursor-pointer hover:bg-orange-700 rounded-lg transition-transform duration-150 active:scale-95"
        >
          Increment
        </button>
        <button
          onClick={decrementHandler}
          className="px-4 py-2 bg-orange-600 text-white cursor-pointer hover:bg-orange-700 rounded-lg transition-transform duration-150 active:scale-95"
        >
          Decrement
        </button>
      </div>
    </div>
  );
}

export default Counter;
