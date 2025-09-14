import { useDispatch, useSelector } from "react-redux";
import "./App.css";
import Counter from "./components/Counter";
import History from "./components/History";
import { toggleTheme } from "./store/counterSlice";

function App() {
  const dispatch = useDispatch();
  const theme = useSelector((state) => state.counter.theme);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-center mb-8">
          <button
            onClick={() => dispatch(toggleTheme())}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-md transition-colors duration-200 flex items-center gap-2"
          >
            {theme === "light" ? (
              <>
                <span>🌙</span>
                <span>Switch to Dark</span>
              </>
            ) : (
              <>
                <span>☀️</span>
                <span>Switch to Light</span>
              </>
            )}
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-8 ">
          <Counter />
          <History />
        </div>
      </div>
    </div>
  );
}

export default App;
