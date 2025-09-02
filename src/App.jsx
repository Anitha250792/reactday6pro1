import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);

  const increment = () => setCount(c => c + 1);
  const decrement = () => setCount(c => c - 1);
  const reset     = () => setCount(0);

  return (
    <div className="container">
      <div className="card">
        <h1>Counter</h1>

        <div
          className="counter"
          aria-live="polite"
          aria-atomic="true"
          role="status"
        >
          {count}
        </div>

        <div className="buttons">
          <button onClick={decrement} aria-label="Decrease count">−</button>
          <button onClick={reset} aria-label="Reset count">Reset</button>
          <button onClick={increment} aria-label="Increase count">+</button>
        </div>
      </div>
    </div>
  );
}
