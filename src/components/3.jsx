import React, { useState } from 'react';
import './components.css';

function App() {
  const [counter, setCounter] = useState(0);
  const [step, setStep] = useState(1);
  const minValue = 0;

  const handleIncrement = () => {
    setCounter(prevCounter => prevCounter + step);
  };

  const handleDecrement = () => {
    if (counter - step >= minValue) {
      setCounter(prevCounter => prevCounter - step);
    }
  };

  const handleReset = () => {
    setCounter(0);
  };

  const handleStepChange = (event) => {
    setStep(Number(event.target.value));
  };

  return (
    <div className="counter-container">
      <h1>Counter Application</h1>
      <div className="counter-display">
        <span>{counter}</span>
      </div>

      <div className="counter-buttons">
        <button className="counter-btn increment" onClick={handleIncrement}>Increase by {step}</button>
        <button className="counter-btn decrement" onClick={handleDecrement}>Decrease by {step}</button>
        <button className="counter-btn reset" onClick={handleReset}>Reset</button>
      </div>

      <div className="counter-step-control">
        <label>
          Set Increment/Decrement Step:
          <input 
            type="number" 
            value={step} 
            onChange={handleStepChange} 
            min="1" 
          />
        </label>
      </div>
    </div>
  );
}

export default App;
