import { useState } from "react";

import Bootstrap from "./components/Bootstrap";
import Button from "./components/Button";
import Greetings from "./components/Greetings";

function App() {
  const [count, setCount] = useState(0);

  const handleDecrement = () => {
    setCount(count - 1);
  };
  return (
    <>
      <h2>Count: {count}</h2>
      <button onClick={() => setCount(count + 1)} className="btn btn-primary">
        +Add
      </button>
      <button onClick={handleDecrement} className="btn btn-info">
        {" "}
        - Minus
      </button>
      <button onClick={() => setCount(0)} className="btn btn-warning">
        Reset
      </button>
      <hr />
      <Bootstrap />
    </>
  );
}

export default App;
