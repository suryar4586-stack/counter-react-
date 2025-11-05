import { useState } from "react";
import "./App.css"; // Import CSS

function App() {
  const [count, setCount] = useState(0);

  // Increase count
  const increase = () => setCount(count + 1);

  // Decrease count (but not below 0)
  const decrease = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };

  // Reset count
  const reset = () => setCount(0);

  return (
    <div className="container">
      <div className="card">
        <h1>React Counter App</h1>
        <h2>Count: {count}</h2>

        <div className="buttons">
          <button className="btn increase" onClick={increase}>Increase</button>
          <button className="btn decrease" onClick={decrease}>Decrease</button>
          <button className="btn reset" onClick={reset}>Reset</button>
        </div>
      </div>
    </div>
  );
}

export default App;
