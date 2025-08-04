import React, { useState } from 'react';

// App is the main component of our application.
// In React, we build user interfaces by composing components like this one.
function App() {
  // --- State ---
  // 'useState' is a React Hook that lets you add state to functional components.
  // It returns a pair: the current state value and a function that lets you update it.
  // Here, 'count' is our state variable, and 'setCount' is the function to update it.
  // We initialize 'count' to 0.
  const [count, setCount] = useState(0);

  // --- Event Handlers ---
  // This function is called when the user clicks the "Increment" button.
  const handleIncrement = () => {
    // We call setCount and pass it a new value for the 'count' state.
    // React will then re-render the component with the new count value.
    setCount(prevCount => prevCount + 1);
  };

  // This function is called when the user clicks the "Decrement" button.
  const handleDecrement = () => {
    // It's good practice to ensure the count doesn't go below zero.
    if (count > 0) {
      setCount(prevCount => prevCount - 1);
    }
  };

  // This function resets the counter to its initial value.
  const handleReset = () => {
    setCount(0);
  };

  // --- Render ---
  // The 'return' statement contains the JSX (JavaScript XML) that describes the UI.
  // It looks like HTML, but it's actually JavaScript.
  // We use Tailwind CSS classes for styling to make it look clean and modern.
  return (
    <div className="bg-gray-900 text-white min-h-screen flex flex-col items-center justify-center font-sans">
      <div className="bg-gray-800 p-8 rounded-2xl shadow-2xl text-center max-w-sm w-full">
        
        {/* Header Section */}
        <h1 className="text-5xl font-bold text-cyan-400 mb-2">React Counter</h1>
        <p className="text-gray-400 mb-8">A simple example of state.</p>

        {/* Display the current count */}
        <div className="text-8xl font-mono font-extrabold text-white mb-8 bg-gray-700/50 rounded-lg p-4">
          {count}
        </div>

        {/* Action Buttons */}
        <div className="flex justify-center space-x-4">
          {/* Decrement Button */}
          <button
            onClick={handleDecrement}
            className="bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-6 rounded-lg transition-transform transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={count === 0}
          >
            - Decrement
          </button>

          {/* Increment Button */}
          <button
            onClick={handleIncrement}
            className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-lg transition-transform transform hover:scale-105"
          >
            + Increment
          </button>
        </div>

        {/* Reset Button */}
        <button
          onClick={handleReset}
          className="mt-6 bg-gray-600 hover:bg-gray-700 text-white font-semibold py-2 px-8 rounded-lg transition-all"
        >
          Reset
        </button>

      </div>
    </div>
  );
}

// We export the App component so it can be imported and used in other files,
// typically in your 'index.js' file.
export default App;
