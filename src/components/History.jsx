import React from "react";
import { useSelector } from "react-redux";

const History = () => {
  const history = useSelector((state) => state.counter.history);
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
      <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-4 text-center">
        History
      </h3>
      {history.length === 0 ? (
        <p className="text-gray-500 dark:text-gray-400 text-center italic">
          No history yet
        </p>
      ) : (
        <ul className="max-h-64 overflow-y-auto border border-gray-200 dark:border-gray-700 rounded-lg divide-y divide-gray-200 dark:divide-gray-700">
          {history.map((value, index) => (
            <li
              key={index}
              className="px-4 py-3 bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors duration-150"
            >
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 dark:text-gray-300">
                  Operation {index + 1}:
                </span>
                <span className="font-mono text-lg font-bold text-blue-600 dark:text-blue-400">
                  {value}
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default History;
