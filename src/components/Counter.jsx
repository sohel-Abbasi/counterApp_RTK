import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  decrement,
  increment,
  incrementByValue,
  reset,
  resetHistory,
} from "../store/counterSlice";

const Counter = () => {
  const dispatch = useDispatch();
  const count = useSelector((state) => state.counter.value);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
      <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-4 text-center">
        Counter: <span className="text-blue-600">{count}</span>
      </h3>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        <button
          onClick={() => dispatch(increment())}
          className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white font-medium rounded-md transition-colors duration-200"
        >
          +1 Increment
        </button>
        <button
          onClick={() => dispatch(decrement())}
          className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-medium rounded-md transition-colors duration-200"
        >
          -1 Decrement
        </button>
        <button
          onClick={() => dispatch(reset())}
          className="px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white font-medium rounded-md transition-colors duration-200"
        >
          Reset
        </button>
        <button
          onClick={() => dispatch(incrementByValue(5))}
          className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white font-medium rounded-md transition-colors duration-200"
        >
          +5 Value
        </button>
        <button
          onClick={() => dispatch(resetHistory())}
          className="px-4 py-2 bg-yellow-600 hover:bg-yellow-700 text-white font-medium rounded-md transition-colors duration-200 col-span-2 md:col-span-1"
        >
          Clear History
        </button>
      </div>
    </div>
  );
};

export default Counter;
